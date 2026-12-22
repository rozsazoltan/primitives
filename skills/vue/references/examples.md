# Worked Vue example: task board

A runnable Vue 3 + TypeScript slice using Composition API, a Pinia setup store, Vue Router, VueUse persistence, runtime response validation and Vitest component/composable tests. Adapt it to the existing project; do not add a new router or store if the application already has one.

## Starting point

Baseline checked on 2026-12-22: Vue 3.5.48, Vue Router 5.7.6, Pinia 4.1.1, VueUse 15.1.0, Vite 8.4.0, Vitest 5.1.2, Vue Test Utils 2.6.0, `vue-tsc` 3.4.0 and TypeScript 5.9.3. Keep these compatible pins or use versions already selected by your project.

Create the root `package.json`:

```json
{
  "name": "vue-task-board-example",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vue-tsc --noEmit && vite build",
    "test": "vitest run",
    "type-check": "vue-tsc --noEmit"
  },
  "dependencies": {
    "@vue/devtools-api": "8.2.1",
    "@vueuse/core": "15.1.0",
    "pinia": "4.1.1",
    "vue": "3.5.48",
    "vue-router": "5.7.6"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "6.1.2",
    "@vue/test-utils": "2.6.0",
    "happy-dom": "21.0.4",
    "typescript": "5.9.3",
    "vite": "8.4.0",
    "vitest": "5.1.2",
    "vue-tsc": "3.4.0"
  }
}
```

Install the pinned dependencies and run the checks:

```bash
npm install
npm run type-check
npm test
npm run build
```

Start the app after installing dependencies:

```bash
npm run dev
```

## File plan

```text
index.html
package.json
tsconfig.json
vite.config.ts
vitest.config.ts
src/
  api/tasks.ts
  components/TaskFilter.vue
  composables/useFilteredTasks.ts
  router/index.ts
  stores/board.ts
  stores/session.ts
  types/task.ts
  views/BoardView.vue
  views/LoginView.vue
  App.vue
  main.ts
tests/
  BoardView.spec.ts
  TaskFilter.spec.ts
  boardStore.spec.ts
  useFilteredTasks.spec.ts
```

## Types and API boundary

```ts
// src/types/task.ts
export type TaskStatus = 'todo' | 'doing' | 'done'

export interface Task {
  id: number
  title: string
  status: TaskStatus
}
```

```ts
// src/api/tasks.ts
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
```

The `/api/tasks` route is a backend placeholder; provide it in your app or replace the fetcher before expecting task data.

## Pinia stores and composable

```ts
// src/stores/session.ts
import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSessionStore = defineStore('session', () => {
  const isAuthenticated = ref(false)
  function signIn(): void {
    isAuthenticated.value = true
  }
  function signOut(): void {
    isAuthenticated.value = false
  }
  return { isAuthenticated, signIn, signOut }
})
```

```ts
// src/stores/board.ts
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
```

```ts
// src/composables/useFilteredTasks.ts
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
```

## Components and view

```vue
<!-- src/components/TaskFilter.vue -->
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
```

```vue
<!-- src/views/BoardView.vue -->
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
```

```ts
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import { useSessionStore } from '../stores/session'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    title?: string
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/board' },
    {
      path: '/board',
      name: 'board',
      component: () => import('../views/BoardView.vue'),
      meta: { requiresAuth: true, title: 'Task board' },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: { title: 'Sign in' },
    },
  ],
})

router.beforeEach((to) => {
  const session = useSessionStore()
  if (to.meta.requiresAuth && !session.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  return true
})

export default router
```

```vue
<!-- src/App.vue -->
<script setup lang="ts">
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useSessionStore } from './stores/session'

const router = useRouter()
const session = useSessionStore()

function signOut(): void {
  session.signOut()
  void router.push({ name: 'login' })
}
</script>

<template>
  <header>
    <RouterLink to="/board">Board</RouterLink>
    <button v-if="session.isAuthenticated" type="button" @click="signOut">Sign out</button>
  </header>
  <RouterView />
</template>
```

```ts
// src/main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
```

```vue
<!-- src/views/LoginView.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSessionStore } from '../stores/session'

const route = useRoute()
const router = useRouter()
const session = useSessionStore()
const name = ref('')

function submit(): void {
  if (!name.value.trim()) return
  session.signIn()
  const requested = route.query.redirect
  const target = typeof requested === 'string' && requested.startsWith('/') && !requested.startsWith('//')
    ? requested
    : '/board'
  void router.push(target)
}
</script>

<template>
  <form @submit.prevent="submit">
    <label>
      Name
      <input v-model="name" autocomplete="username" required>
    </label>
    <button type="submit">Sign in</button>
  </form>
</template>
```

The sign-in form is a local demo boundary: replace `session.signIn()` with a server request, validate the response, and let the server enforce authorization. Keep redirect targets on the current origin as shown; do not forward arbitrary URLs.

## Project configuration

```html
<!-- index.html -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Task board</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

Create the root `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "jsx": "preserve",
    "resolveJsonModule": true,
    "esModuleInterop": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": ["vite/client"],
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": [
    "src/**/*.ts",
    "src/**/*.vue",
    "tests/**/*.ts",
    "vite.config.ts",
    "vitest.config.ts"
  ]
}
```

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
})
```

## Tests

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'happy-dom',
    include: ['tests/**/*.spec.ts'],
  },
})
```

```ts
// tests/boardStore.spec.ts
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
```

```ts
// tests/BoardView.spec.ts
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
```

```ts
// tests/useFilteredTasks.spec.ts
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
```

```ts
// tests/TaskFilter.spec.ts
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TaskFilter from '../src/components/TaskFilter.vue'

describe('TaskFilter', () => {
  it('emits model updates when the select changes', async () => {
    const wrapper = mount(TaskFilter, {
      props: { modelValue: 'all', counts: { todo: 2, doing: 1, done: 3 } },
    })

    await wrapper.find('select').setValue('doing')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['doing'])
  })
})
```

## Verification

```bash
npm run type-check
npm test
npm run build
```

## Extension and upgrade exercises

- Add a route `/board/:status` and derive the filter from `route.params` with validation instead of `useStorage`; add a test for invalid status values.
- Add retry and request timeouts; keep the latest-request guard around every state update.
- Upgrade Vue, Pinia, VueUse and Vitest following [upgrading.md](upgrading.md); update tests and the baseline date after verification.
