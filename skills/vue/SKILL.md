---
name: vue
description: Use when building, reviewing, debugging, testing or upgrading Vue 3 applications. Covers Composition API and reactivity, components, composables, Vue Router, Pinia, VueUse, TypeScript and vue-tsc, Vitest and Vue Test Utils, performance, security, SSR and a worked example, grounded in current Vue docs and practitioner sources.
---

# Vue

Check the project's `package.json`, lockfile and installed versions before using version-specific features. The [worked example](references/examples.md) pins a tested combination; [sources](references/sources.md) lists individual releases observed during research. Vue 2 reached end of life on 2023-12-31; keep migration work separate from Vue 3 feature changes.

## Core stance

Vue is designed to be progressive and incrementally adoptable; there is no single architecture for every application. Choose the simplest composition style that fits the codebase: `<script setup>` with Composition API for new components, Options API where it is already coherent, and standalone/embedded usage when a full SPA is not justified.

- Keep derived state in `computed`; use `watch`/`watchEffect` only for side effects.
- Put reusable stateful logic in composables named `useX`, returning explicit refs and cleanup.
- Keep component props and emits typed and explicit. Use `defineModel` for simple two-way binding, events for actions.
- Prefer official ecosystem packages for routing, state and utilities. Do not hide shared state in arbitrary module globals.
- Measure and load lazily before micro-optimising; follow Vue's security guidance, especially around `v-html` and untrusted templates.

## Choose the load path

Read only the row that matches the current task; do not preload every reference. Current official docs and named practitioners are the first authority; archived cases are a supplemental lookup for historical symptoms.

| Task | Read first |
| --- | --- |
| Reactivity, refs, computed, watchers, composables | [references/reactivity-composables.md](references/reactivity-composables.md) |
| SFCs, props, emits, v-model, slots, provide/inject, performance | [references/components-patterns.md](references/components-patterns.md) |
| Vue Router, Pinia, VueUse and data boundaries | [references/routing-state-vueuse.md](references/routing-state-vueuse.md) |
| TypeScript, testing, linting, security, SSR, deployment | [references/quality-testing.md](references/quality-testing.md) |
| Complete TypeScript application with store, router, VueUse and tests | [references/examples.md](references/examples.md) |
| Upgrading Vue, Router, Pinia, VueUse, Vite or Vitest | [references/upgrading.md](references/upgrading.md) |
| Verified links and evidence | [references/sources.md](references/sources.md) |
| Optional archive lookup: supplemental Stack Overflow Vue cases | [references/cases.md](references/cases.md) |

## Working loop

1. Read `package.json`, Vite/Vitest config, router, stores and the target component. Check installed major versions and whether SSR or a backend framework such as Laravel/Inertia is present.
2. Identify state ownership: local component state, composable state, Pinia store state, route state or server state. Keep it in one place.
3. Implement with typed props/emits and a small composable or store action. Avoid layering watchers over watchers.
4. Test behavior with Vitest + Vue Test Utils, type-check with `vue-tsc`, and verify the production build with the project's script.
5. Review reactivity boundaries, cleanup, accessibility, bundle impact and security before finishing.

## Non-negotiables

- Never mutate props. Emit an event or use an explicit model/composable update.
- Never use `v-html` or runtime template compilation on untrusted input. Do not use `eval`-like template generation.
- Keep `computed` pure: no requests, DOM writes or state mutation inside it.
- Register cleanup for global listeners, timers, observers and async requests created by a composable.
- Use `:key` with a stable domain ID in lists; never use array index as key for reorderable data.
- Do not fetch or mutate server state inside templates or getters. Keep explicit actions in stores/composables.
- Do not assume Vite type-checks: run `vue-tsc` separately.

## Default verification commands

Use the scripts in the target project; these are common equivalents:

```bash
npm run type-check    # vue-tsc --noEmit or vue-tsc --build
npm run test:unit -- --run
npm run lint
npm run build
```

For a focused test: `npx vitest run tests/boardStore.spec.ts`. Inspect the diff and report checks that could not run.

## Sources and upgrade rules

- Verify API claims against [references/sources.md](references/sources.md) and the installed Vue version. [references/cases.md](references/cases.md) is an optional historical lookup, not an API guarantee; official docs and named practitioners take precedence.
- Before major upgrades, read [references/upgrading.md](references/upgrading.md).
- For cross-stack decisions with Laravel or TypeScript packages, use the `architecture-designer` skill. For Tailwind styling, use the Tailwind CSS skill when available.
