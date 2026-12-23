# Vue TypeScript, testing and quality

Use this guide when adding types, tests, linting, build or SSR checks.

## TypeScript

- Vite transpiles TypeScript but does not type-check it. Run `vue-tsc --noEmit` (or the project's `vue-tsc --build` script) in CI and locally.
- Use `<script setup lang="ts">` with typed `defineProps<Props>()`, `defineEmits<{ ... }>()`, `defineSlots<{ ... }>()` and typed `defineModel<T>()`.
- Type injection keys with `InjectionKey<T>`; avoid untyped `inject('name')` lookups.
- Keep API response types in one contract module and validate untrusted runtime data at the boundary (schema or explicit guards). A type assertion does not validate JSON.
- Enable `strict` in `tsconfig`; for Vue SFCs make sure the project's tsconfig includes `vue` types and `env.d.ts`. Use `import type` for type-only imports.
- Generic components use `<script setup lang="ts" generic="T extends { id: string }">`. If using Vue <3.5, check the generic component support in the installed `vue-tsc`.
- Type-only features are erased; do not rely on decorators or runtime type reflection.

## Testing with Vitest and Vue Test Utils

Baseline: Vitest 5.1 and `@vue/test-utils` 2.6. Use the project's existing setup; the minimal shape is:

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

- Test outcomes from a user's perspective: rendered text, enabled/disabled state, emitted events, navigation and visible errors.
- Mount small components with `mount`; use `shallowMount` sparingly when child isolation is the point. Pass props and attach event listeners or inspect `wrapper.emitted()`.
- Use `await flushPromises()` after async interactions; use `vi.useFakeTimers()` for debounce/interval logic and always restore timers.
- Mock network at the fetch/API module boundary. Avoid asserting internal hook calls or private component state when behavior can be observed.
- Test stores directly with `setActivePinia(createPinia())`; test composables through `effectScope` or a small host component.
- Snapshot tests are useful for small stable markup; do not snapshot huge layouts. Prefer explicit assertions for accessible text and behavior.
- Check the exact Vitest, Vite and Node ranges in [sources](sources.md) against the lockfile. Vitest projects replace the old workspace configuration for monorepos.

## Linting, formatting and CI

- Use ESLint flat config with Vue and TypeScript rules; keep Prettier (if used) isolated from stylistic ESLint conflicts. `@antfu/eslint-config` is a valid opinionated choice, but do not mix it blindly with another stylistic config.
- Scripts should be explicit: `type-check`, `lint`, `test:unit`, `build`. CI order: install from lockfile, type-check, test, lint, then production build.
- Run `eslint --max-warnings=0` or the project threshold; fix warnings rather than accumulating them.
- Add a `vue-tsc` check to the build pipeline so type errors do not ship because Vite only transpiles.

## Build, deployment and performance

- Use Vite's production build; set `base` and environment variables deliberately. Only `VITE_`-prefixed env values reach client code and are therefore public.
- Lazy-load routes and heavy widgets. Inspect bundle output and route chunks; avoid importing a large UI kit globally when tree-shaken imports exist.
- Prefer `computed` for derivations, stable list keys, `shallowRef` for large external payloads and lazy loading for below-the-fold heavy components.
- Measure Web Vitals/performance in a production build. Do not add `v-memo`/`v-once` speculatively without a profiler signal.
- Configure source maps and cache headers for hashed assets; do not expose source maps publicly if they reveal sensitive code.

## Security and SSR

- **XSS**: never use `v-html`, `innerHTML` or runtime template compilation with untrusted content. Sanitize rich text server-side/client-side with a maintained library and render in a controlled component.
- **URLs**: validate schemes before binding user-provided links; use `noopener noreferrer` for `target="_blank"`.
- **Env/secrets**: Vite client env is public; server secrets stay in server code. Do not interpolate server data into inline scripts without escaping.
- **SSR**: no direct `window`, `document` or browser-only libraries during SSR at module/setup time; use `onMounted` or SSR guards. Create fresh app, Pinia and router instances per request and avoid shared module-level mutable state.
- **Hydration**: initial state must be deterministic between server and client; do not branch on client-only values before hydration. Test SSR output and hydration warnings when SSR is enabled.
- **CSP/dependencies**: keep dependencies current, audit third-party scripts, avoid `eval`/`new Function`; review any plugin that injects arbitrary runtime templates.

## Release checklist

- [ ] `vue-tsc` clean (or the project's documented type-check command).
- [ ] Unit/component tests pass, including async and error paths.
- [ ] Lint/format checks pass.
- [ ] Production build succeeds and route chunks are reasonable.
- [ ] Security review covers `v-html`, URLs, env vars and SSR state if applicable.
