<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useStorage } from '@vueuse/core'
import { fetchTasks } from '../api/tasks'
import TaskFilter from '../components/TaskFilter.vue'
import { useFilteredTasks } from '../composables/useFilteredTasks'
import { useBoardStore } from '../stores/board'
import type { TaskStatus } from '../types/task'

const status = useStorage<TaskStatus | 'all'>('task-board:filter', 'all')
const store = useBoardStore()
const filtered = useFilteredTasks(computed(() => store.tasks), status)

const counts = computed<Record<TaskStatus, number>>(() => ({
  todo: store.tasks.filter(task => task.status === 'todo').length,
  doing: store.tasks.filter(task => task.status === 'doing').length,
  done: store.tasks.filter(task => task.status === 'done').length,
}))

function advance(id: number, current: TaskStatus): void {
  const next: Record<TaskStatus, TaskStatus> = { todo: 'doing', doing: 'done', done: 'done' }
  store.moveTask(id, next[current])
}

onMounted(() => {
  void store.load(fetchTasks)
})

onUnmounted(() => {
  store.cancelLoad()
})
</script>

<template>
  <section>
    <h1>Task board</h1>
    <p>Open tasks: {{ store.openCount }}</p>
    <TaskFilter v-model="status" :counts="counts" />

    <p v-if="store.loading">Loading…</p>
    <p v-else-if="store.error" role="alert">{{ store.error }}</p>
    <ul v-else>
      <li v-for="task in filtered" :key="task.id">
        {{ task.title }} — {{ task.status }}
        <button v-if="task.status !== 'done'" type="button" @click="advance(task.id, task.status)">
          Advance
        </button>
      </li>
    </ul>
  </section>
</template>
