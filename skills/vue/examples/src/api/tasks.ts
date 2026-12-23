import type { Task } from '../types/task'

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return typeof item.id === 'number'
    && typeof item.title === 'string'
    && (item.status === 'todo' || item.status === 'doing' || item.status === 'done')
}

export async function fetchTasks(signal?: AbortSignal): Promise<Task[]> {
  const response = await fetch('/api/tasks', {
    headers: { Accept: 'application/json' },
    signal,
  })
  if (!response.ok) throw new Error(`Task request failed (${response.status})`)

  const data: unknown = await response.json()
  if (!Array.isArray(data) || !data.every(isTask)) {
    throw new Error('Invalid task response')
  }
  return data
}
