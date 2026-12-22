# Vue upgrade guide

Use when changing Vue, Vue Router, Pinia, VueUse, Vite, Vitest, `vue-tsc` or `@vue/test-utils` versions.

## 1. Inventory first

Read `package.json`, lockfile, `vite.config.*`, `vitest.config.*`, tsconfig files, `engines`, CI Node version and any SSR setup. Check current peer warnings:

```bash
npm ls vue vue-router pinia @vueuse/core vite vitest vue-tsc @vue/test-utils
npm outdated
```

Run baseline checks before changing versions: type-check, unit tests, lint and production build. Record failures caused by the existing state.

## 2. Follow the official path

- Vue 3 docs and migration notes: https://vuejs.org/guide/ and https://blog.vuejs.org/ .
- Vue 2 is end-of-life since 2023-12-31 (https://blog.vuejs.org/posts/vue-2-eol). Vue 2 projects need a migration plan to Vue 3; do not treat Vue 2 answers as current Vue 3 guidance.
- Vue Router: https://router.vuejs.org/ ; Pinia: https://pinia.vuejs.org/ ; VueUse: https://vueuse.org/guide/ .
- Vite: https://vite.dev/guide/ ; Vitest: https://vitest.dev/guide/ ; check release notes for breaking config changes.
- Read `vue-tsc` and `@vue/test-utils` release notes with TypeScript/Vue upgrades; version mismatches are a common source of false type/test errors.

Observed baseline on 2026-12-22: Vue 3.5.48, Vue Router 5.7.6, Pinia 4.1.1 (peer `@vue/devtools-api`), VueUse 15.1.0, Vite 8.4.5, Vitest 5.1.2, `@vue/test-utils` 2.6.0, `vue-tsc` 3.4.4. Verify current registry metadata again before upgrading.

## 3. Upgrade sequence

1. Upgrade the runtime/tooling prerequisites first: intersect Node engines and Vite, TypeScript, `vue-tsc` and Vitest peer ranges. Check the [version snapshot](sources.md) and installed manifests; a minimum Node number can hide unsupported majors.
2. Upgrade Vue and official libraries together where peer ranges require it; do not upgrade `vue-tsc`, Vue and Vitest in isolation without checking their peer matrix.
3. Resolve peer dependency warnings instead of suppressing them. Pinia 4's `@vue/devtools-api` peer requirement must be installed or resolved by the package manager.
4. Apply deprecations and migration notes: router guards should return decisions; replace removed APIs; update removed/deprecated config options in Vite/Vitest.
5. For Vue 2 migration, use the official migration guide incrementally: first get the build and tests working with the migration build/approach, then remove compatibility shims and migrate global APIs to app instances, filters to aliases/computed/helpers, and event bus patterns to external state/composables.
6. Run type-check, tests, lint and production build; smoke-test SSR/hydration if present; inspect bundle changes and console warnings.

## 4. Common traps

- `v-model` and event/prop naming changes after major package upgrades; update component contracts and tests.
- Router guard signatures/return values and async navigation errors; verify login redirects and 404 handling.
- Pinia store setup and SSR: each request needs its own Pinia instance; do not share store state across requests.
- Future-proofing ESM-only dependencies: Node/Vite ESM resolution can surface CJS interop issues. Fix imports rather than adding duplicate builds unless packaging requires it.
- Dev server passes while `vue-tsc` fails: run the type-check command before merging.
- Old Stack Overflow answers may target Vue 2 / Vue CLI / older Pinia; check package major versions and official docs before applying them.

## 5. Upgrade checklist

- [ ] Baseline checks recorded.
- [ ] Node/Vite/TypeScript matrix verified.
- [ ] Vue, Router, Pinia, VueUse, test and type-check packages satisfy peer ranges.
- [ ] Migration guide read for every major jump.
- [ ] Deprecations removed and SSR/hydration checked when applicable.
- [ ] `vue-tsc`, tests, lint and build pass.
- [ ] Bundle/runtime smoke check done; rollback plan noted.
