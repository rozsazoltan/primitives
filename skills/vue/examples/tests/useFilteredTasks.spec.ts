import { ref } from 'vue'
import { describe, expect, it } from 'vitest'
import { useFilteredTasks } from '../src/composables/useFilteredTasks'
import type { Task, TaskStatus } from '../src/types/task'

describe('useFilteredTasks', () => {
  it('reacts to tasks and status changes', () => {
    const tasks = ref<Task[]>([
      { id: 1, title: 'One', status: 'todo' },
      { id: 2, title: 'Two', status: 'done' },
    ])
    const status = ref<TaskStatus | 'all'>('todo')
    const filtered = useFilteredTasks(tasks, status)

    expect(filtered.value.map(task => task.id)).toEqual([1])
    status.value = 'all'
    expect(filtered.value).toHaveLength(2)
    tasks.value.push({ id: 3, title: 'Three', status: 'todo' })
    expect(filtered.value).toHaveLength(3)
  })
})
