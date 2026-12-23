import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import BoardView from '../src/views/BoardView.vue'
import { useBoardStore } from '../src/stores/board'
import type { Task } from '../src/types/task'

const { fetchTasksMock } = vi.hoisted(() => ({ fetchTasksMock: vi.fn() }))
vi.mock('../src/api/tasks', () => ({ fetchTasks: fetchTasksMock }))

describe('BoardView', () => {
  beforeEach(() => {
    fetchTasksMock.mockReset()
  })

  it('cancels its load and clears task state when unmounted', async () => {
    let resolve!: (tasks: Task[]) => void
    const pinia = createPinia()
    const store = useBoardStore(pinia)
    let signal: AbortSignal | undefined
    fetchTasksMock.mockImplementation((requestSignal: AbortSignal) => {
      signal = requestSignal
      return new Promise<Task[]>((resolvePromise) => {
        resolve = resolvePromise
      })
    })

    const wrapper = mount(BoardView, { global: { plugins: [pinia] } })
    expect(store.loading).toBe(true)
    wrapper.unmount()
    expect(signal?.aborted).toBe(true)
    expect(store.loading).toBe(false)
    expect(store.tasks).toEqual([])

    resolve([{ id: 1, title: 'Late response', status: 'todo' }])
    await flushPromises()
    expect(store.tasks).toEqual([])
  })
})
