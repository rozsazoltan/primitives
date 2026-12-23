---
name: vue
description: "Use for Vue 3 app work: components, reactivity and composables, routing and state, API or offline behavior, TypeScript, testing, security, SSR, performance, or upgrades."
---

# Vue 3 workflow

Treat Vue 2 migration as separate work. First inspect the app's package manager, lockfile, Vue major, configs, router/store, and nearby component patterns; don't copy the worked example's versions as project defaults.

## Route by task

Read only the matching guide. Use official docs and named practitioners for current behavior; archived answers are historical leads, not API contracts.

| Task | Read first |
| --- | --- |
| Reactivity, watchers, cleanup, composables | [references/reactivity-composables.md](references/reactivity-composables.md) |
| SFCs, props/emits, forms, slots, accessibility | [references/components-patterns.md](references/components-patterns.md) |
| Router, Pinia, VueUse, API and offline/cache behavior | [references/routing-state-vueuse.md](references/routing-state-vueuse.md) |
| TypeScript, tests, security, SSR, performance, deployment | [references/quality-testing.md](references/quality-testing.md) |
| End-to-end task-board and offline-capture examples | [references/examples.md](references/examples.md) and runnable [examples/README.md](examples/README.md) |
| Vue, Router, Pinia, VueUse, Vite or Vitest upgrade | [references/upgrading.md](references/upgrading.md) |
| Official links, release evidence and source hierarchy | [references/sources.md](references/sources.md) |
| Historical symptom lookup only | [references/cases.md](references/cases.md) |

## Workflow and safety

1. Choose one state owner: component, composable, Pinia, route, or server. Type props/emits; prefer existing patterns, use `<script setup>` where it fits, and retain coherent Options API code.
2. Keep `computed` pure; run effects in explicit actions, never templates/getters. Clean up watchers/composables, keep props immutable, and use stable domain keys.
3. Validate API/import data at runtime. Bound bytes, item counts, cache size/age, work and time; cancel obsolete requests and prevent stale responses from replacing newer state.
4. Make loading, empty, ready, stale/offline and error states explicit. Authorize user and tenant access on the server; route guards are not authorization. Keep secrets out of browser config, storage and URLs.
5. Avoid untrusted `v-html`, runtime template compilation or eval-like generation. In SSR, keep request-specific state out of module globals; preserve keyboard and screen-reader behavior.
6. Review dependency provenance, install scripts and lockfile changes. Measure before optimizing; load heavy UI lazily.
7. For a feature brief, copy [assets/feature-contract.md](assets/feature-contract.md). For cross-stack Laravel/Rust/TypeScript decisions, use `architecture-designer`; for Tailwind work, use its skill when available.
8. Verify changed behavior with project tests, `vue-tsc`, lint and build scripts as applicable. Vite does not replace `vue-tsc`; report checks not run.
9. For repeatable offline documentation-link checks of the bundled examples, run `node scripts/verify-docs.mjs` from this skill root. It reads local Markdown only, installs nothing and writes no files; see [scripts/verify-docs.mjs](scripts/verify-docs.mjs).
