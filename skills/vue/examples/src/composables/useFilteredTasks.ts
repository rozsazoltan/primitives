import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import type { Task, TaskStatus } from '../types/task'

export function useFilteredTasks(
  tasks: MaybeRefOrGetter<Task[]>,
  status: MaybeRefOrGetter<TaskStatus | 'all'>,
) {
  return computed(() => {
    const list = toValue(tasks)
    const selected = toValue(status)
    return selected === 'all' ? list : list.filter(task => task.status === selected)
  })
}
