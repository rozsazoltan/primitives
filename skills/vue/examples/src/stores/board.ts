import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Task, TaskStatus } from '../types/task'

export const useBoardStore = defineStore('board', () => {
  const tasks = ref<Task[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const openCount = computed(() => tasks.value.filter(task => task.status !== 'done').length)
  let generation = 0
  let activeController: AbortController | null = null

  async function load(fetcher: (signal: AbortSignal) => Promise<Task[]>): Promise<void> {
    const request = ++generation
    activeController?.abort()
    const controller = new AbortController()
    activeController = controller
    loading.value = true
    error.value = null
    try {
      const result = await fetcher(controller.signal)
      if (request === generation) tasks.value = result
    } catch (cause) {
      if (request === generation && !controller.signal.aborted) {
        error.value = cause instanceof Error ? cause.message : 'Unable to load tasks'
      }
    } finally {
      if (request === generation) {
        loading.value = false
        activeController = null
      }
    }
  }

  function cancelLoad(): void {
    generation += 1
    activeController?.abort()
    activeController = null
    tasks.value = []
    loading.value = false
    error.value = null
  }

  function moveTask(id: number, status: TaskStatus): void {
    const task = tasks.value.find(item => item.id === id)
    if (task) task.status = status
  }

  return { tasks, loading, error, openCount, load, cancelLoad, moveTask }
})
