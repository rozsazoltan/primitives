# Sources and verified versions

Research date: 2026-12-23. All URLs below are primary official documentation or package registry metadata, fetched and checked with HTTPS. Treat docs as current for this date and re-check them against the repository's installed versions before changing production config.

## Vitest official guides and APIs

- [Getting Started](https://vitest.dev/guide/) — installation and initial workflow.
- [Config](https://vitest.dev/config/) — runtime, build and test options.
- [Test Projects](https://vitest.dev/guide/projects) — `test.projects`, inline inheritance, config files, names and CLI `--project` filters.
- [Test Environment](https://vitest.dev/guide/environment) — `node`, `jsdom`, `happy-dom` and browser boundaries.
- [CLI](https://vitest.dev/guide/cli) — `vitest run`, `--project`, `--shard`, `--coverage`, `--changed`, `--since-last-run`, reporters and watch behavior.
- [Writing Tests](https://vitest.dev/guide/learn/writing-tests) — basic test and assertion workflow.
- [Testing Asynchronous Code](https://vitest.dev/guide/learn/async) — async/await, `.resolves`, `.rejects`, assertion counting, timeouts and unhandled rejections.
- [Test Context](https://vitest.dev/guide/test-context) — per-test `expect`, `signal`, `onTestFinished` and fixtures.
- [Mocking Functions](https://vitest.dev/guide/mocking/functions) — `vi.fn` and `vi.spyOn`.
- [Mocking Modules](https://vitest.dev/guide/mocking/modules) — `vi.mock`, factories, `importOriginal`, `{ spy: true }` and browser namespace limits.
- [Mocking Requests](https://vitest.dev/guide/mocking/requests) — MSW setup with `setupServer` and `onUnhandledRequest: 'error'`.
- [Timers](https://vitest.dev/guide/mocking/timers) — `vi.useFakeTimers`, advancement and automatic timer advancement in waiting APIs.
- [Waiting for Async Conditions](https://vitest.dev/guide/recipes/wait-for) — `expect.poll`, `vi.waitFor` and `vi.waitUntil`.
- [Cancellable Test Resources](https://vitest.dev/guide/recipes/cancellable) — test-context `signal` and resource cleanup.
- [Test Context API: `vi`](https://vitest.dev/api/vi) — `vi.fn`, `vi.mock`, timer controls, `vi.getTimerCount`, `vi.waitFor`, `vi.waitUntil`.
- [Test Context API: `expect`](https://vitest.dev/api/expect) — matchers, `expect.poll`, `.resolves` and `.rejects`.
- [Testing Types](https://vitest.dev/guide/testing-types) — `expectTypeOf`, `assertType` and `--typecheck`.
- [Snapshot](https://vitest.dev/guide/snapshot) — inline, file, visual and ARIA snapshots, CI update behavior.
- [Coverage](https://vitest.dev/guide/coverage) — V8 and Istanbul providers, include/exclude and setup.
- [Migrating to Vitest 5](https://vitest.dev/guide/migration) — prerequisites and breaking changes cited in the upgrade guide.

## Browser and component testing

- [Browser Mode](https://vitest.dev/guide/browser/) — provider configuration, browser instances, compatibility, limitations and headless behavior.
- [Component Testing](https://vitest.dev/guide/browser/component-testing) — component-test scope, browser mode rationale and testing strategies.
- [vitest-browser-vue API](https://vitest.dev/api/browser/vue) — async `render`, locators, `rerender`, `unmount`, `emitted`, cleanup and `vitest-browser-vue/pure`.
- [Playwright provider config](https://vitest.dev/config/browser/playwright) — provider setup and options.
- [Vue Testing guide](https://vuejs.org/guide/scaling-up/testing) — unit, component and E2E testing guidance and implementation-detail cautions.
- [Vue Test Utils guide](https://test-utils.vuejs.org/guide/) — mounting and wrapper API entry point.
- [Vue Test Utils crash course](https://test-utils.vuejs.org/guide/essentials/a-crash-course.html) — `mount`, `get`, `findAll`, `setValue`, `trigger` and async DOM updates.
- [Vue Test Utils event handling](https://test-utils.vuejs.org/guide/essentials/event-handling.html) — `emitted()` and event argument assertions.
- [Vue Test Utils async behavior](https://test-utils.vuejs.org/guide/advanced/async-suspense.html) — `nextTick`, awaiting updates and `flushPromises`.

## Package metadata checked on 2026-12-23

Registry metadata is authoritative for the versions below; documentation pages are stable under `vitest.dev` and may move ahead of a pinned package.

| Package | Verified version | Relevant metadata |
| --- | --- | --- |
| [`vitest` on npm](https://registry.npmjs.org/vitest/5.1.2) | 5.1.2 | `engines.node`: `^22.12.0`, `^24.0.0` or `>=26.0.0`; peer `vite`: `^6.4.0`, `^7.0.0` or `^8.0.0`; peer `@vitest/coverage-v8` and `@vitest/browser-playwright`: `5.1.2` |
| [`vite` on npm](https://registry.npmjs.org/vite/latest) | 8.4.5 | `engines.node`: `^20.19.0` or `>=22.12.0`; used by the bundled example |
| [`@vitejs/plugin-vue` on npm](https://registry.npmjs.org/@vitejs/plugin-vue/latest) | 6.1.2 | peers `vue`: `^3.2.25` or `^3.6.0-rc.15`; `vite`: `^5.0.0`, `^6.0.0`, `^7.0.0` or `^8.0.0` |
| [`vue` on npm](https://registry.npmjs.org/vue/latest) | 3.5.48 | used by the bundled example |
| [`@vue/test-utils` on npm](https://registry.npmjs.org/@vue/test-utils/latest) | 2.6.0 | peers `vue`: `3.x`; compatible with Vue 3 and Vitest's jsdom project |
| [`jsdom` 28.0.0 on npm](https://registry.npmjs.org/jsdom/28.0.0) | 28.0.0 | `engines.node`: `^20.19.0`, `^22.12.0` or `>=24.0.0`; chosen for the example to stay within Vitest's Node 22.12 floor. Latest `jsdom` 31.3.0 requires `^22.22.2`, `^24.15.0` or `>=26.0.0` |
| [`@vitest/browser-playwright` on npm](https://registry.npmjs.org/@vitest/browser-playwright/5.1.2) | 5.1.2 | peer `vitest`: `5.1.2`; peer `playwright`: `*`; not installed in the bundled example |
| [`vitest-browser-vue` on npm](https://registry.npmjs.org/vitest-browser-vue/3.1.0) | 3.1.0 | peers `vue`: `^3.0.0`; `vitest`: `^4.0.0` or `^5.0.0`; not installed in the bundled example |

## Verification boundary

The research verified documentation content, package versions and registry peer/engine metadata on 2026-12-23. Browser Mode, Playwright browser binaries, type-checking and real network or backend behavior were not run by the bundled example; see [examples/README.md](../examples/README.md) for the executed checks and limits.
