# Projects, configuration and environments

Use this guide when setting up Vitest, choosing an environment, splitting node and Vue tests, or filtering a run. Official references: [Config](https://vitest.dev/config/), [Test Projects](https://vitest.dev/guide/projects), [Test Environment](https://vitest.dev/guide/environment), [CLI](https://vitest.dev/guide/cli), and [Migration](https://vitest.dev/guide/migration).

## Inspect the current toolchain first

- Read `package.json`, the lockfile, Node version, Vite version and existing Vite/Vitest configs before editing. Do not add a second config loader when the repository already has one.
- Vitest 5.1.2 requires Node `^22.12.0 || ^24.0.0 || >=26.0.0` and has a peer dependency on Vite `^6.4.0 || ^7.0.0 || ^8.0.0`. Vite is no longer a direct Vitest dependency; declare the project's own Vite version, especially with Yarn.
- Vitest 5 does not search parent directories for config files. From a subdirectory, pass `--config` explicitly and scope discovery with `--dir` when needed.
- Keep one package manager and lockfile. Change versions with the project's existing package-manager command, not by editing a lockfile by hand.

## Split work into explicit projects

Vitest 5 uses `test.projects` for monorepos and mixed environments. The older `workspace` name is deprecated. Inline projects, config files and glob patterns can coexist.

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    clearMocks: true,
    restoreMocks: true,
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'node',
          include: ['tests/unit/**/*.test.ts'],
        },
      },
      {
        test: {
          name: 'vue',
          environment: 'jsdom',
          include: ['tests/vue/**/*.test.ts'],
        },
      },
    ],
  },
})
```

- Give every project a unique `name`. Duplicate names fail startup; unnamed inline projects receive numbers, which makes filtering and reports hard to read.
- The root config is not itself a project when `projects` is declared. Add an explicit entry for root-level tests if they exist, rather than relying on the root `include`.
- Inline projects inherit root Vite and test options by default in Vitest 5 (`extends: true`). Arrays such as `setupFiles` are merged, not replaced. Set `extends: false` on a project that needs a clean slate.
- A referenced config file can declare its own projects in Vitest 5 and becomes a nested project. Do not merge a root config that contains `test.projects` into a project config; merge a shared config without `projects` instead.
- Use `defineProject` from `vitest/config` in project config files. Project configs reject options that only make sense at the root, such as reporters.
- Do not assume `process.cwd()` changes to each project root; by default it stays where Vitest was started. Resolve files from the config file's directory or an explicit root.
- Inline projects that do not change Vite config share the root Vite server by default in Vitest 5. This changes plugin lifecycle frequency; set `sharedViteServer: false` only when a plugin requires a separate server.

## Choose the cheapest environment that proves the behavior

| Environment | Use for | Do not claim |
| --- | --- | --- |
| `node` (default) | Pure functions, parsers, stores, clients, server code, injected adapters | Browser DOM, CSS or layout |
| `jsdom` or `happy-dom` | Component props/events, forms, DOM APIs, Vue Test Utils in Node | Real CSS layout, focus behavior, every browser API or cross-browser rendering |
| `browser` | Real browser rendering, CSS visibility, user events, browser APIs, component integration | Full E2E flows by itself |

- Keep pure logic in `node`. Move a test to jsdom only when it needs DOM globals, not to make a failing import disappear.
- For an external package that imports CSS or browser assets, check the first failing import and inline only the needed dependency chain with `test.server.deps.inline`; do not inline the whole dependency tree or switch every test to a browser environment.
- Browser mode is configured separately with a provider and at least one browser instance. See [Vue and browser tests](vue-browser.md).

## Run focused commands

```bash
# CI or one-shot local run
vitest run

# One project, or exclude one
vitest run --project vue
vitest run --project 'unit*' --project '!unit (slow)'

# One file or test name; v5 full names join suites with " > "
vitest run tests/unit/retry.test.ts
vitest run -t 'retry > aborts a pending wait'

# Explicit config from a subdirectory
vitest run --config ../vitest.config.ts --dir .
```

- Use `vitest run` in CI and scripts. Bare `vitest` enters watch mode locally and falls back to a run in CI or non-interactive sessions.
- Use `--changed` for affected tests when the repository supports it; do not rely on it as the only CI gate. `--since-last-run` is available in 5.1.0 for tests whose previously loaded dependencies changed.
- Use `--reporter`, `--outputFile`, `--coverage` and sharding deliberately. CI details belong in [operations and upgrades](snapshots-coverage-ci-upgrades.md).
- Add `test.include` and project `include` patterns that match the agreed layout. If a test runs twice, inspect both root and project patterns; an overly broad glob can add the same file to two projects.

## Review checklist

- Does each project have a unique name, an explicit environment and a narrow `include` pattern?
- Are root config inheritance and any referenced project configs understood, with `extends` set deliberately?
- Does the chosen environment prove only what it can, with browser-only behavior left to browser mode?
- Do CI commands use `vitest run` and the repository's pinned tool versions?
