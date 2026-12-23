# Runnable Vitest example

This is the small example referenced by [the Vitest skill](../SKILL.md). It is an illustrative test project, not a production application. Versions are pinned to the verified set: Vitest 5.1.2, Vite 8.4.5, Vue 3.5.48, `@vitejs/plugin-vue` 6.1.2, `@vue/test-utils` 2.6.0 and jsdom 28.0.0.

## What it demonstrates

- Two Vitest projects in [vitest.config.ts](vitest.config.ts): `unit` on `node` and `vue` on `jsdom`.
- Fake timers, bounded attempts and abort cleanup in [retry.ts](src/retry.ts) and [timers-abort.test.ts](tests/unit/timers-abort.test.ts).
- A latest-request race with abort and late-result rejection in [latest.ts](src/latest.ts) and [latest-request.test.ts](tests/unit/latest-request.test.ts).
- A module mock, call assertions and async rejection assertions in [notify.ts](src/notify.ts) and [notify.test.ts](tests/unit/notify.test.ts).
- Vue props, DOM updates and emitted events in [StatusCard.vue](src/StatusCard.vue) and [StatusCard.test.ts](tests/vue/StatusCard.test.ts).

## Verify with preinstalled dependencies

From the skill root, pass an existing dependency directory. The verifier copies this directory to a scratch path under `TMPDIR` (or the OS temp directory), links the provided `node_modules` entries without writing the skill package, and runs the tests. It never installs packages.

```bash
node scripts/verify-examples.mjs --node-modules /path/to/node_modules
```

Add `--keep` to retain the scratch copy for inspection. The script requires `vitest/vitest.mjs` inside the supplied dependency directory and exits with status 2 for missing or unknown arguments.

## Install and run manually in scratch

Never install or create build output inside the skill directory. Copy the example outside the repository first. The commands below install the exact pinned versions into the copy; use a local npm cache or offline mirror if required by the environment.

```bash
cp -R examples /tmp/vitest-skill-example
cd /tmp/vitest-skill-example
npm install --no-audit --no-fund
npm test
```

Focused runs:

```bash
npm run test:unit
npm run test:vue
npm run test:watch
```

The example was exercised on Node 26.15.0 with npm 11.21.3. The declared Node range matches Vitest 5.1.2.

## Limits

- The example runs Vue component tests in jsdom. It does not install or run Playwright, Vitest Browser Mode, visual/ARIA snapshots or E2E flows.
- It does not run `tsc` or `vue-tsc`, coverage thresholds, lint or formatting checks. Vite transpiles TypeScript for the test run; this is not a type check.
- `transport.ts` makes no live request in the tests because the module is mocked. No real backend, credentials or network behavior is verified.
- The verifier links existing dependencies instead of installing or packing them, so it does not prove a clean install from the registry or a production build.
