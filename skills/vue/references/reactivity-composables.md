# Vue reactivity and composables

Use this guide for `ref`, `reactive`, `computed`, watchers, lifecycle hooks and reusable stateful logic. Baseline: Vue 3.5.x; reactive props destructure is stable from 3.5, while `defineModel` is stable from 3.4.

## State choices

| Need | Prefer | Avoid |
| --- | --- | --- |
| Local primitive/state | `ref(value)` | Wrapping every scalar in `reactive` |
| Related local fields | `reactive({ ... })` or separate refs | Mutating raw objects behind Vue's back |
| Derived value | `computed(() => ...)` | Duplicated state synchronised by a watcher |
| Read-only view of state | `readonly(state)` / `toRef` | Passing mutable store internals everywhere |
| Large external object/class instance | `shallowRef(obj)` / `shallowReactive` | Deep proxying third-party instances |
| Cross-component state | Pinia store or explicit composable | Ad-hoc exported module refs with no owner |
| Two-way component input | `defineModel` or explicit `modelValue` + update event | Mutating the prop object |

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)

function increment(): void {
  count.value++
}
</script>
```

Destructuring from `reactive()` breaks reactivity unless refs are extracted with `toRefs()`; destructured `defineProps` values are reactive from Vue 3.5. If the project supports Vue <3.5, use `props.x` or `toRefs(props)` instead.

## Computed versus watchers

- `computed` caches and derives values; it must be pure and should return a value from every branch.
- `watch` observes one or more specific sources and runs a side effect. Use `watchEffect` only when dependency tracking should be implicit and all reactive reads are intentional.
- Use `{ immediate: true }` only when the initial side effect is required. Use `{ deep: true }` sparingly; deep traversal is expensive on large collections.
- Clean up stale requests with `onCleanup`. Pass a signal to the transport and guard state changes even if the transport ignores cancellation.
- Prefer event handlers/actions over watchers for explicit user actions. Do not use watchers to synchronise derived values that can be computed.

For filters replaced as a whole, let the watcher own the result. `fetchTasks` here returns data without updating the store. If several callers can write to one store, guard the write there instead, as in the [task board](examples.md).

```ts
watch(
  () => filters.value,
  async (next, _prev, onCleanup) => {
    const controller = new AbortController()
    onCleanup(() => {
      controller.abort()
      loading.value = false
    })
    const { signal } = controller
    loading.value = true
    error.value = null
    try {
      const rows = await fetchTasks(next, { signal })
      if (!signal.aborted) tasks.value = rows
    } catch (cause) {
      if (!signal.aborted) error.value = String(cause)
    } finally {
      if (!signal.aborted) loading.value = false
    }
  },
  { deep: false },
)
```

### A list changes only after an unrelated edit

In Vue's [computed dependency tracking](https://vuejs.org/guide/essentials/computed.html), the result updates only when reactive reads made during evaluation change. A merge of one reactive array with one plain array appears to work while only the reactive side changes; mutating the plain array never invalidates the computation. Change **only** the suspect source in a test. If the result updates only after touching the second source, trace which reactive reads the getter actually made.

For large immutable responses, follow the [VueUse authoring guidelines](https://vueuse.org/guidelines): store a snapshot in `shallowRef` and replace its root. If callers need to edit individual records in place, use deep reactivity instead. A shallow ref does not observe `push()` on a plain array.

```ts
type DocumentRow = { id: string }
const documents = shallowRef<readonly DocumentRow[]>([])
const recent = ref<DocumentRow[]>([])
const activity = computed(() => [...documents.value, ...recent.value])

function appendDocument(row: DocumentRow) {
  documents.value = [...documents.value, row]
}
```

In [Evan You's Vue 3.5 release notes](https://blog.vuejs.org/posts/vue-3-5), destructured props are reactive through a compiler transform in the same `<script setup>` block. Passing `count` to another function still passes its current value. Pass `() => count` to a composable that needs to track later changes. On older versions read `() => props.count` directly. Test by updating the parent prop without remounting.

### Stop, pause or invalidate?

The Vue 3.5 [watch handle](https://vuejs.org/api/reactivity-core.html#watch) exposes `pause()` to suspend the watcher, `resume()` to enable it again and `stop()` to end it. Do not rely on replaying every intermediate edit. For pre-3.5 projects keep the callable stop handle and create another watcher if needed.

```ts
const handle = watch(search, runSearch)
handle.pause()
try {
  restoreFilters()
} finally {
  handle.resume()
}
```

Pausing does not cancel a request already sent. Register cleanup before suspension, invalidate stale results and guard `data`, `error` and `loading` together. Vue 3.5's `onWatcherCleanup` must run synchronously before the first `await`. A watcher created synchronously during setup stops with its scope; retain and call `handle.stop()` for a shorter lifetime or an asynchronously created watcher. Test completion in reverse order, including a rejected stale request.

## Lifecycle and template refs

- `onMounted` runs after DOM insertion; `onUpdated` after reactive DOM updates; `onUnmounted` is final cleanup.
- Create DOM listeners/observers inside `onMounted` and remove them in `onUnmounted` or via VueUse `useEventListener`/`useMediaQuery` etc.
- In Vue 3.5+, use `useTemplateRef('name')` for template refs; older projects can use `ref(null)` with the matching template name.
- Keep DOM access out of `setup` body before mount. Avoid imperative DOM manipulation unless integrating a third-party library or measuring layout.
- Components that use lifecycle hooks inside a composable must make the composable called from `setup()` or an active effect scope. Call hooks unconditionally at the top level of `setup`, not inside conditions/loops.

## Composables

A composable is a function that uses Vue's reactivity APIs to encapsulate stateful logic.

- Name it `useSomething`, return refs/computed/functions explicitly, and accept refs/getters as inputs so callers control reactivity.
- Keep one logical concern per composable. Do not turn a composable into an untyped service locator.
- Return cleanup behavior or register it with lifecycle hooks inside the composable so callers cannot forget it.
- Accept async/cancellation explicitly; do not fire requests as an implicit side effect of reading a ref.
- Test composables directly with `effectScope` or through a host component.

```ts
import { computed, toValue, type ComputedRef, type MaybeRefOrGetter } from 'vue'

export function useFilteredTasks<T extends { status: string }>(
  tasks: MaybeRefOrGetter<T[]>,
  status: MaybeRefOrGetter<string | 'all'>,
): ComputedRef<T[]> {
  return computed(() => {
    const list = toValue(tasks)
    const selected = toValue(status)
    return selected === 'all' ? list : list.filter(task => task.status === selected)
  })
}
```

## Performance signals

- Use `computed` for derivations and `shallowRef`/`shallowReactive` for large external data that is replaced as a whole.
- Avoid creating deep watchers or large computed graphs over lists that update per tick.
- Keep components small enough that updates stay local; `v-once` and `v-memo` are selective tools, not defaults.
- For lists with expensive items, split into child components with stable `:key` and props, and measure with Vue DevTools/production build.

## Review checklist

- [ ] Every derived value is a computed or explicitly stored state with one owner.
- [ ] Watchers have a concrete side effect, cleanup and cancellation path.
- [ ] Composables return refs/explicit APIs and work outside a component only when they do not require lifecycle hooks.
- [ ] Listeners, timers, observers and async requests are cleaned up.
- [ ] No prop mutation, deep reactive wrapping of third-party instances, or index keys on reorderable lists.
