import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useBoardStore } from '../src/stores/board'
import type { Task } from '../src/types/task'

describe('board store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  function deferred<T>() {
    let resolve!: (value: T) => void
    let reject!: (reason?: unknown) => void
    const promise = new Promise<T>((resolvePromise, rejectPromise) => {
      resolve = resolvePromise
      reject = rejectPromise
    })
    return { promise, resolve, reject }
  }

  it('loads tasks and computes open count', async () => {
    const store = useBoardStore()
    await store.load(async () => [
      { id: 1, title: 'Write tests', status: 'todo' },
      { id: 2, title: 'Ship feature', status: 'done' },
    ])
    expect(store.tasks).toHaveLength(2)
    expect(store.openCount).toBe(1)
    expect(store.error).toBeNull()
  })

  it('reports a failed load without leaving loading stuck', async () => {
    const store = useBoardStore()
    await store.load(async () => { throw new Error('offline') })
    expect(store.error).toBe('offline')
    expect(store.loading).toBe(false)
  })

  it('keeps the newest result when responses resolve out of order', async () => {
    const store = useBoardStore()
    const older = deferred<Task[]>()
    const newer = deferred<Task[]>()
    const olderLoad = store.load(() => older.promise)
    const newerLoad = store.load(() => newer.promise)

    newer.resolve([{ id: 2, title: 'Newest', status: 'done' }])
    await newerLoad
    older.resolve([{ id: 1, title: 'Stale', status: 'todo' }])
    await olderLoad

    expect(store.tasks.map(task => task.title)).toEqual(['Newest'])
    expect(store.error).toBeNull()
    expect(store.loading).toBe(false)
  })

  it('ignores an older failure while the newest request is pending', async () => {
    const store = useBoardStore()
    const older = deferred<Task[]>()
    const newer = deferred<Task[]>()
    const olderLoad = store.load(() => older.promise)
    const newerLoad = store.load(() => newer.promise)

    older.reject(new Error('stale failure'))
    await olderLoad
    expect(store.error).toBeNull()
    expect(store.loading).toBe(true)

    newer.resolve([{ id: 2, title: 'Newest', status: 'todo' }])
    await newerLoad
    expect(store.error).toBeNull()
    expect(store.loading).toBe(false)
  })

  it('aborts and clears a pending load when cancelled', async () => {
    const store = useBoardStore()
    const pending = deferred<Task[]>()
    let signal: AbortSignal | undefined
    const load = store.load((requestSignal) => {
      signal = requestSignal
      return pending.promise
    })

    store.cancelLoad()
    expect(signal?.aborted).toBe(true)
    expect(store.tasks).toEqual([])
    expect(store.loading).toBe(false)
    expect(store.error).toBeNull()

    pending.resolve([{ id: 1, title: 'Late', status: 'todo' }])
    await load
    expect(store.tasks).toEqual([])
  })
})
