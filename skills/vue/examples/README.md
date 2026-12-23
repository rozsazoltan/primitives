# Vue task board and offline capture example

Illustrative Vue 3 + TypeScript project for [the worked example guide](../references/examples.md). It shows Composition API, a Pinia setup store, Vue Router, VueUse persistence, runtime response validation and Vitest component/composable tests.

This is not a production app. The sign-in form flips a local boolean, and `/api/tasks` is a backend placeholder; enforce authentication and tenant access on the server. The offline capture module stores only synthetic task IDs and status values in an injected durable store. Do not persist names, tokens, task content or other personal data with this sample as written; use approved durable, encrypted storage in a real application.

## Project files

- Configuration and entry: [package.json](package.json), [tsconfig.json](tsconfig.json), [vite.config.ts](vite.config.ts), [vitest.config.ts](vitest.config.ts), [index.html](index.html).
- Domain and transport: [src/types/task.ts](src/types/task.ts), [src/api/tasks.ts](src/api/tasks.ts).
- State: [src/stores/session.ts](src/stores/session.ts), [src/stores/board.ts](src/stores/board.ts), [src/composables/useFilteredTasks.ts](src/composables/useFilteredTasks.ts), [src/composables/useOfflineCapture.ts](src/composables/useOfflineCapture.ts).
- UI and routing: [src/App.vue](src/App.vue), [src/main.ts](src/main.ts), [src/router/index.ts](src/router/index.ts), [src/components/TaskFilter.vue](src/components/TaskFilter.vue), [src/views/BoardView.vue](src/views/BoardView.vue), [src/views/LoginView.vue](src/views/LoginView.vue).
- Tests: [tests/boardStore.spec.ts](tests/boardStore.spec.ts), [tests/BoardView.spec.ts](tests/BoardView.spec.ts), [tests/LoginView.spec.ts](tests/LoginView.spec.ts), [tests/TaskFilter.spec.ts](tests/TaskFilter.spec.ts), [tests/useFilteredTasks.spec.ts](tests/useFilteredTasks.spec.ts), [tests/offlineCapture.spec.ts](tests/offlineCapture.spec.ts).

## Run and verify

The baseline checked on 2026-12-22 is pinned in `package.json`: Vue 3.5.48, Vue Router 5.7.6, Pinia 4.1.1, VueUse 15.1.0, Vite 8.4.0, Vitest 5.1.2, Vue Test Utils 2.6.0, `vue-tsc` 3.4.0 and TypeScript 5.9.3. Keep these compatible pins or use versions already selected by the host project.

```bash
npm install
npm run dev
npm run type-check
npm test
npm run build
```

`npm run dev` serves the illustrative task board. A local `/api/tasks` response is required before task data appears. `npm run type-check` runs `vue-tsc`; `npm test` runs all six Vitest files; `npm run build` type-checks and builds with Vite.

## Focused offline capture example

[useOfflineCapture.ts](src/composables/useOfflineCapture.ts) and [offlineCapture.spec.ts](tests/offlineCapture.spec.ts) demonstrate a small capture queue without turning this repository into a production offline app.

- **Durable before success:** `capture(taskId, status)` awaits the injected `CaptureStorage.setItem` before updating reactive `pending` state or resolving to the caller. A failed write rejects and leaves both lists unchanged; a slow write remains visibly unconfirmed.
- **Pending is not accepted:** `pending` and `accepted` are separate lists. `accept(clientId)` models the caller invoking it after server acknowledgement; it persists the accepted record with an `acceptedAt` timestamp before removing the pending entry and updating UI state.
- **User and tenant boundary:** storage keys encode both `tenantId` and `userId`. A scope change clears reactive state and increments a generation counter, so an older load or write cannot resolve into the new user's state. Old captures reject rather than being shown as saved for the new scope.
- **No unprotected personal data:** the sample persists only `clientId`, numeric `taskId`, status and `acceptedAt`. It has no browser storage adapter and is not wired to the task board UI. A real app must inject an approved durable, encrypted store, enforce server authorization and make sync idempotent; tests use an in-memory fake that can delay or fail writes.
