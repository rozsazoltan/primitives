import { flushPromises } from '@vue/test-utils'
import { ref } from 'vue'
import { describe, expect, it } from 'vitest'
import {
  useOfflineCapture,
  type CaptureStorage,
} from '../src/composables/useOfflineCapture'

interface QueuedWrite {
  key: string
  value: string
  commit: () => void
  fail: (cause: unknown) => void
}

class TestStorage implements CaptureStorage {
  readonly data = new Map<string, string>()
  readonly writes: QueuedWrite[] = []
  autoCommit = true

  async getItem(key: string): Promise<string | null> {
    return this.data.get(key) ?? null
  }

  setItem(key: string, value: string): Promise<void> {
    if (this.autoCommit) {
      this.data.set(key, value)
      return Promise.resolve()
    }
    return new Promise<void>((resolve, reject) => {
      this.writes.push({
        key,
        value,
        commit: () => {
          this.data.set(key, value)
          resolve()
        },
        fail: reject,
      })
    })
  }
}

describe('useOfflineCapture', () => {
  it('persists a capture before reporting success and keeps it pending', async () => {
    const storage = new TestStorage()
    storage.autoCommit = false
    const scope = ref({ tenantId: 'tenant-a', userId: 'user-a' })
    const offline = useOfflineCapture(scope, storage)
    await flushPromises()

    let settled = false
    const saving = offline.capture(7, 'done').then((entry) => {
      settled = true
      return entry
    })
    await flushPromises()

    expect(storage.writes).toHaveLength(1)
    expect(offline.pending.value).toEqual([])
    expect(offline.accepted.value).toEqual([])
    expect(settled).toBe(false)

    storage.writes[0].commit()
    const entry = await saving

    expect(settled).toBe(true)
    expect(offline.pending.value).toEqual([entry])
    expect(offline.accepted.value).toEqual([])
    expect(JSON.parse(storage.data.get('task-board:capture:tenant-a:user-a')!)).toEqual({
      pending: [entry],
      accepted: [],
    })
  })

  it('leaves state unchanged when the durable write fails', async () => {
    const storage = new TestStorage()
    storage.autoCommit = false
    const scope = ref({ tenantId: 'tenant-a', userId: 'user-a' })
    const offline = useOfflineCapture(scope, storage)
    await flushPromises()

    const saving = offline.capture(9, 'todo')
    await flushPromises()
    storage.writes[0].fail(new Error('quota exceeded'))

    await expect(saving).rejects.toThrow('quota exceeded')
    expect(offline.pending.value).toEqual([])
    expect(offline.accepted.value).toEqual([])
    expect(storage.data.size).toBe(0)
  })

  it('moves a capture from pending to accepted only after durable acceptance', async () => {
    const storage = new TestStorage()
    const scope = ref({ tenantId: 'tenant-a', userId: 'user-a' })
    const offline = useOfflineCapture(scope, storage)
    await flushPromises()

    const entry = await offline.capture(4, 'doing')
    expect(offline.pending.value).toEqual([entry])
    expect(offline.accepted.value).toEqual([])

    storage.autoCommit = false
    const accepting = offline.accept(entry.clientId)
    await flushPromises()

    expect(offline.pending.value).toEqual([entry])
    expect(offline.accepted.value).toEqual([])

    storage.writes[0].commit()
    const accepted = await accepting

    expect(offline.pending.value).toEqual([])
    expect(offline.accepted.value).toEqual([
      { ...entry, acceptedAt: expect.any(Number) },
    ])
    expect(accepted.clientId).toBe(entry.clientId)
  })

  it('isolates pending and accepted records by tenant and user scope', async () => {
    const storage = new TestStorage()
    const scope = ref({ tenantId: 'tenant-a', userId: 'user-a' })
    const offline = useOfflineCapture(scope, storage)
    await flushPromises()

    const first = await offline.capture(1, 'todo')
    await offline.accept(first.clientId)

    scope.value = { tenantId: 'tenant-a', userId: 'user-b' }
    await flushPromises()
    expect(offline.pending.value).toEqual([])
    expect(offline.accepted.value).toEqual([])
    await offline.capture(2, 'doing')

    scope.value = { tenantId: 'tenant-b', userId: 'user-a' }
    await flushPromises()
    expect(offline.pending.value).toEqual([])
    await offline.capture(3, 'done')

    scope.value = { tenantId: 'tenant-a', userId: 'user-b' }
    await flushPromises()
    expect(offline.pending.value).toMatchObject([{ taskId: 2, status: 'doing' }])
    expect(offline.accepted.value).toEqual([])

    scope.value = { tenantId: 'tenant-a', userId: 'user-a' }
    await flushPromises()
    expect(offline.pending.value).toEqual([])
    expect(offline.accepted.value).toEqual([
      expect.objectContaining({
        clientId: first.clientId,
        taskId: 1,
        status: 'todo',
      }),
    ])
    expect(storage.data.size).toBe(3)
  })

  it('refuses to confirm a capture whose user scope changed mid-write', async () => {
    const storage = new TestStorage()
    storage.autoCommit = false
    const scope = ref({ tenantId: 'tenant-a', userId: 'user-a' })
    const offline = useOfflineCapture(scope, storage)
    await flushPromises()

    const saving = offline.capture(5, 'done')
    await flushPromises()

    scope.value = { tenantId: 'tenant-a', userId: 'user-b' }
    await flushPromises()
    expect(offline.pending.value).toEqual([])

    storage.writes[0].commit()
    await expect(saving).rejects.toThrow('scope changed')
    expect(offline.pending.value).toEqual([])
    expect(offline.accepted.value).toEqual([])
    expect(storage.data.has('task-board:capture:tenant-a:user-b')).toBe(false)
  })
})
