# Vue routing, state and VueUse

Use this guide when adding routes, shared client state, persistence or browser APIs. Baseline checked 2026-12-22: Vue Router 5.7, Pinia 4.1, VueUse 15.1. Verify APIs against the installed major versions first.

## Choose where state lives

| State kind | Owner | Notes |
| --- | --- | --- |
| Component-local UI state | `ref` / `reactive` in the component | Keep close to the UI that owns it |
| Reusable stateful behavior | Composable `useX` | Return refs/computed and cleanup |
| Cross-page app state | Pinia store | Setup store by default; one store per bounded concern |
| URL/filter/page state | Vue Router route params/query | Shareable, bookmarkable and back-button friendly |
| Server data | Explicit API/data layer, store or query cache | Pinia is not automatically a server cache; define invalidation explicitly |
| Global browser settings | VueUse composable (`useStorage`, `useMediaQuery`) | SSR-safe defaults and cleanup |

Do not keep the same value in two owners. Derive views with `computed` and synchronise to URL/persistence through explicit actions.

## Consume a PHP or Rust API offline

Give the API client ownership of transport, validation, cancellation and persistent snapshots. Inject the client per application or SSR request. Expose a small view model: visible rows, last sync, stale status and pending changes. Do not copy every response into component refs, Pinia and a second module cache.

If a composable reuses instances by ID, scope the key by account and tenant. Establish who releases the entry, subscriptions and injection keys. Reusing an instance saves work; a permanent `Map` still grows with every distinct ID. Cap entries, release unused ones, and invalidate pending writes and requests on logout or scope change. Test switching users while an old request resolves.

Use `useStorage` for non-sensitive preferences, not private records or session credentials. For offline relaunch, cache the app shell separately from approved, expiring [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) snapshots. A [service worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) requires prior installation; a completely disconnected first launch needs bundled assets. Browser storage is inspectable. Do not persist sensitive records without an approved encryption and unlock design.

Show an expired or unavailable state when no usable snapshot exists. A cached slot is not a confirmed booking. On reconnect let the client revalidate once, not once per mounted component. Verify a disconnected restart or a storage failure if that behavior changed.

The focused [offline capture composable](../examples/src/composables/useOfflineCapture.ts) and its [tests](../examples/tests/offlineCapture.spec.ts) show the durable-before-success write, pending versus accepted boundary and tenant/user-scoped invalidation on scope change. They store only synthetic IDs and statuses in an injected store, not personal data or a production UI; see the [worked example note](../examples/README.md#focused-offline-capture-example).

## Vue Router

**A parameter disappears on refresh.** [Dynamic route matching](https://router.vuejs.org/guide/essentials/dynamic-matching.html) defines params in the route path, and [named routes](https://router.vuejs.org/guide/essentials/named-routes.html) make navigation explicit. Declare `/users/:id`, then use `{ name: 'user', params: { id } }` as shown in [programmatic navigation](https://router.vuejs.org/guide/essentials/navigation.html). `path` plus `params` ignores the params; arbitrary payloads do not become durable route state. Test `router.resolve(...)` and open its URL in a fresh session. Load the authorized record by ID rather than passing an object or secret in a query.

```ts
import { createRouter, createWebHistory } from 'vue-router'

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
    { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
  ],
})
```

- Lazy-load route views with dynamic imports; keep shared layout and critical screens eager when needed.
- Use named routes (`{ name: 'board' }`) rather than hand-built paths.
- Navigation guards (`beforeEach`) should make a decision and return `true`, `false`, a route location or a redirect. Keep guards fast; avoid fetching page data in every guard.
- Put authentication/permission guards in one module; read the store after Pinia is installed. For API authorization, still enforce permissions on the server.
- Use route params/query for filters, pagination and deep links when users should be able to share and restore the view.
- Handle navigation failures and loading/error routes deliberately; `router.isReady()` is useful in tests/SSR.

```ts
router.beforeEach((to) => {
  const session = useSessionStore()
  if (to.meta.requiresAuth && !session.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  return true
})
```

## Pinia stores

**The screen changes but hydration or devtools still sees old data.** [Eduardo San Martin Morote's Pinia examples](https://masteringpinia.com/blog/top-5-mistakes-to-avoid-when-using-pinia) distinguish mutating a reactive collection from replacing it. In a setup store, use `ref<Task[]>([])` if consumers replace the array. Reassigning an exposed `reactive([])` property can disconnect it from the store's internal state. Verify both the rendered list and `store.$state` after replacement and reset.

For SSR, resolve the store in the active app context or pass that request's Pinia instance explicitly. Render concurrent requests for different accounts and assert that neither result contains the other's data. An empty object cast to `User` hides the unauthenticated state; use `ref<User | null>(null)` and handle it.

Prefer setup stores: they read like composables, use refs/computed/functions directly, and avoid `this` typing issues.

```ts
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)
  function increment(): void {
    count.value++
  }
  return { count, double, increment }
})
```

- One store owns one concern; avoid a single "god store" containing auth, UI, forms and API data.
- Destructure with `storeToRefs(store)` for reactive state/getters; call actions directly from the store object.
- Keep actions responsible for async lifecycle (`loading`, `error`) and cancellation/race handling.
- Persist only what deserves persistence (e.g. theme/filter preference) and version keys if the shape can change. Do not persist secrets or entire server payloads by default.
- Pinia 4 declares a peer dependency on `@vue/devtools-api`; verify install warnings and lockfile resolution after upgrading.
- Tests: create a fresh Pinia per test with `setActivePinia(createPinia())`; test actions and getters without mounting a component unless DOM behavior is involved.

## VueUse

[Anthony Fu's Composable Vue](https://antfu.me/posts/composable-vue-vueday-2021) connects state ownership with cleanup. Apply the [current VueUse guidelines](https://vueuse.org/guidelines) when extending a composable: accept a configurable browser dependency, register scope cleanup, and keep the return shape small. For a resize observer, test a missing window during SSR, mount twice, then unmount one consumer. The remaining consumer must still receive updates. Sharing a module-level singleton without an owner can break both disposal and request isolation.

Import from `@vueuse/core` (or the documented subpath) and keep only the composables the feature needs; VueUse is tree-shakeable and designed for Vue 3 with SSR-aware cleanup.

Common choices:

- `useEventListener` — DOM/window listeners with automatic cleanup.
- `useStorage` — reactive typed `localStorage`/`sessionStorage` with serialization and SSR defaults.
- `useMediaQuery` — responsive behavior, test with polyfilled `matchMedia`.
- `useDebounceFn` / `useThrottleFn` — wrap event callbacks, not derived values.
- `useIntersectionObserver` — lazy reveal/load observers; provide fallback behavior.
- `useFetch` — simple fetch state for small cases; for shared server state, centralize caching, invalidation and auth handling in your data layer.

VueUse v12 and later dropped Vue 2 support; current v15 is a Vue 3-only dependency. Check the installed docs for exact return shapes and options before copying snippets.

## Integration notes

- Keep API calls in one module (`api/`) that handles base URL, credentials, error normalization and cancellation. Components/stores call that module, not raw `fetch` scattered across views.
- For Laravel/Inertia pages, use the framework's page props/forms rather than adding a second fetch path for the same data unless you intentionally need client-side fetching.
- Route-driven filters and store state should have a clear write direction: URL -> store -> view or store -> URL; avoid dual writers that fight each other.
- On SSR, create a fresh Pinia/router instance per request; never share request state through module-level singletons.
