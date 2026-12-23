<script setup lang="ts">
import type { TaskStatus } from '../types/task'

const status = defineModel<TaskStatus | 'all'>({ default: 'all' })
defineProps<{ counts: Record<TaskStatus, number> }>()

const options: Array<{ value: TaskStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'Todo' },
  { value: 'doing', label: 'Doing' },
  { value: 'done', label: 'Done' },
]
</script>

<template>
  <label>
    Status
    <select v-model="status">
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }} ({{ option.value === 'all' ? counts.todo + counts.doing + counts.done : counts[option.value] }})
      </option>
    </select>
  </label>
</template>
