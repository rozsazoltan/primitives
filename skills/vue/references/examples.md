# Worked Vue example: task board and offline capture

A runnable Vue 3 + TypeScript slice using Composition API, a Pinia setup store, Vue Router, VueUse persistence, runtime response validation and Vitest component/composable tests. The complete project lives in [examples/](../examples/README.md); adapt it to the existing project instead of adding a second router or store.

## Contents
- [Starting point](#starting-point)
- [File plan](#file-plan)
- [Types and API boundary](#types-and-api-boundary)
- [Pinia stores and composable](#pinia-stores-and-composable)
- [Components and view](#components-and-view)
- [Focused offline capture example](#focused-offline-capture-example)
- [Project configuration](#project-configuration)
- [Tests](#tests)
- [Verification](#verification)
- [Extension and upgrade exercises](#extension-and-upgrade-exercises)

## Starting point

Baseline checked on 2026-12-22: Vue 3.5.48, Vue Router 5.7.6, Pinia 4.1.1, VueUse 15.1.0, Vite 8.4.0, Vitest 5.1.2, Vue Test Utils 2.6.0, `vue-tsc` 3.4.0 and TypeScript 5.9.3. These pins are in [package.json](../examples/package.json); keep them or use versions already selected by the project. Install, development and verification commands live in [examples/README.md](../examples/README.md#run-and-verify) so they have one maintained home.

## File plan

The example root is [examples/](../examples/README.md). Source paths map directly to the sections below:

- Configuration: [index.html](../examples/index.html), [package.json](../examples/package.json), [tsconfig.json](../examples/tsconfig.json), [vite.config.ts](../examples/vite.config.ts), [vitest.config.ts](../examples/vitest.config.ts).
- Source: [src/types/task.ts](../examples/src/types/task.ts), [src/api/tasks.ts](../examples/src/api/tasks.ts), [src/stores/board.ts](../examples/src/stores/board.ts), [src/stores/session.ts](../examples/src/stores/session.ts), [src/composables/useFilteredTasks.ts](../examples/src/composables/useFilteredTasks.ts), [src/composables/useOfflineCapture.ts](../examples/src/composables/useOfflineCapture.ts), [src/components/TaskFilter.vue](../examples/src/components/TaskFilter.vue), [src/views/BoardView.vue](../examples/src/views/BoardView.vue), [src/views/LoginView.vue](../examples/src/views/LoginView.vue), [src/router/index.ts](../examples/src/router/index.ts), [src/App.vue](../examples/src/App.vue), [src/main.ts](../examples/src/main.ts).
- Tests: [tests/BoardView.spec.ts](../examples/tests/BoardView.spec.ts), [tests/LoginView.spec.ts](../examples/tests/LoginView.spec.ts), [tests/TaskFilter.spec.ts](../examples/tests/TaskFilter.spec.ts), [tests/boardStore.spec.ts](../examples/tests/boardStore.spec.ts), [tests/useFilteredTasks.spec.ts](../examples/tests/useFilteredTasks.spec.ts), [tests/offlineCapture.spec.ts](../examples/tests/offlineCapture.spec.ts).

## Types and API boundary

[src/types/task.ts](../examples/src/types/task.ts) defines the task shape and status union. [src/api/tasks.ts](../examples/src/api/tasks.ts) is the single transport boundary: it sends `Accept: application/json`, rejects non-OK responses, parses the body as `unknown`, and validates every item before returning `Task[]`. Add byte, item-count and timeout limits in production.

The `/api/tasks` route is a backend placeholder; provide it in the host app or replace the fetcher before expecting task data.

## Pinia stores and composable

[src/stores/session.ts](../examples/src/stores/session.ts) is a local demo flag only. Replace it with a server-backed session and let the server enforce authorization.

[src/stores/board.ts](../examples/src/stores/board.ts) keeps `loading`, `error` and `tasks` explicit. Each `load` increments a request generation and aborts the previous `AbortController`, so only the newest success or failure updates state; `cancelLoad` invalidates the generation, aborts work and clears task state during disposal. [src/composables/useFilteredTasks.ts](../examples/src/composables/useFilteredTasks.ts) derives filtered tasks with `computed` and accepts refs or getters through `toValue`.

## Components and view

- [TaskFilter.vue](../examples/src/components/TaskFilter.vue) uses `defineModel` for the selected status and typed counts.
- [BoardView.vue](../examples/src/views/BoardView.vue) loads on mount, cancels on unmount, derives counts from the store and stores only the non-sensitive filter preference through `useStorage`. A production screen should also handle an empty task list separately from loading and errors.
- [router/index.ts](../examples/src/router/index.ts) lazy-loads views, declares `requiresAuth` metadata and redirects unauthenticated navigation with a route name, never a raw URL.
- [LoginView.vue](../examples/src/views/LoginView.vue) accepts only names in `redirectAllowlist`; missing, array, unknown, path-like, protocol-relative and absolute URL values fall back to `board`. Add each approved destination to the allowlist. This client-side filter prevents open redirects; it does not authorize API requests.
- The sign-in form is a local demo boundary: replace `session.signIn()` with a server request, validate the response and enforce authorization on the server.
- [App.vue](../examples/src/App.vue) and [main.ts](../examples/src/main.ts) wire the header, sign-out navigation, Pinia and router.

## Focused offline capture example

[useOfflineCapture.ts](../examples/src/composables/useOfflineCapture.ts) shows one narrow pattern for capturing changes while offline; [offlineCapture.spec.ts](../examples/tests/offlineCapture.spec.ts) verifies it. It is illustrative, not a production app or a complete sync layer.

- **Durable before success:** `capture()` waits for the injected storage's `setItem` before exposing the entry or resolving. A failed write rejects without changing `pending` or `accepted`; a slow write is not reported as saved.
- **Pending versus accepted:** `pending` and `accepted` are separate state lists and persisted fields. `accept()` is called only after the server acknowledges a capture; it persists the accepted record with a timestamp before removing the pending entry and updating reactive state.
- **User-scoped boundary:** the storage key includes both tenant and user. Changing scope clears visible state and invalidates earlier loads and writes, so an old request or capture cannot land in the new user's state. Old pending work stays isolated under its own scope.
- **No unprotected personal data:** the example stores only `clientId`, numeric `taskId`, status and `acceptedAt`, never titles, names, emails, tokens or other personal data. It deliberately ships no browser storage adapter and is not wired into the UI; production must inject an approved durable, encrypted store and enforce server authorization and idempotency.

## Project configuration

[index.html](../examples/index.html) mounts `#app` and loads [src/main.ts](../examples/src/main.ts). [tsconfig.json](../examples/tsconfig.json) uses strict bundler resolution and checks `src`, `tests` and Vite/Vitest configs. [vite.config.ts](../examples/vite.config.ts) enables the Vue plugin; [vitest.config.ts](../examples/vitest.config.ts) runs `tests/**/*.spec.ts` in `happy-dom`.

## Tests

All task-board tests are preserved in the runnable project:

- [LoginView.spec.ts](../examples/tests/LoginView.spec.ts) checks the allowlisted named redirect and fallback for path-like, protocol-relative, absolute, unknown and array values.
- [boardStore.spec.ts](../examples/tests/boardStore.spec.ts) covers loading, open count, failed loads, out-of-order success, stale failure while the newest request is pending, and cancellation/discarding late results.
- [BoardView.spec.ts](../examples/tests/BoardView.spec.ts) proves unmount aborts the pending request and clears state even when a late response resolves.
- [useFilteredTasks.spec.ts](../examples/tests/useFilteredTasks.spec.ts) checks reactive tasks and status updates.
- [TaskFilter.spec.ts](../examples/tests/TaskFilter.spec.ts) checks `v-model` emission when the select changes.
- [offlineCapture.spec.ts](../examples/tests/offlineCapture.spec.ts) checks durable-before-success, write-failure rollback, the pending-to-accepted transition, tenant/user isolation and scope changes during a pending write.

## Verification

Run the project commands from [examples/README.md](../examples/README.md#run-and-verify). For an offline check of relative Markdown links in this skill, run `node scripts/verify-docs.mjs` from the skill root; it only reads files, installs nothing and does not write into the installed skill.

## Extension and upgrade exercises

- Add a route `/board/:status` and derive the filter from `route.params` with validation instead of `useStorage`; add a test for invalid status values.
- Add retry and request timeouts; keep the latest-request guard around every state update.
- Replace the offline capture test storage with an approved durable store, add server acknowledgement/idempotency and test duplicate acknowledgements and logout during a write.
- Upgrade Vue, Pinia, VueUse and Vitest following [upgrading.md](upgrading.md); update tests and the baseline date after verification.
