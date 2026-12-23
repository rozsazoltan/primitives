---
name: vitest
description: "Use for Vitest 5 work: config and projects, deterministic unit tests, assertions, mocks, fake timers, async abort cleanup, snapshots, coverage, CI, upgrades, and Vue component or browser tests."
---

# Vitest workflow

Inspect installed Vitest, Vite, Node, Vue, package manager, config and nearby tests first. This skill covers Vitest 5.x, verified against 5.1.2 on 2026-12-23; never copy example pins into another repository. For language and runtime concerns use `javascript-typescript`; for Vue application architecture use `vue`.

## Route by task

Read only the matching guide. Use official docs and the installed version for current behavior; old answers are leads, not contracts.

| Task | Read first |
| --- | --- |
| Config, environments, inline or file projects, CLI filters, isolation | [references/projects-config.md](references/projects-config.md) |
| Tests, assertions, mocks, requests, fake timers, async waits, abort and cleanup | [references/tests-mocks-async.md](references/tests-mocks-async.md) |
| Vue Test Utils, DOM-simulation limits, real-browser component tests, Playwright | [references/vue-browser.md](references/vue-browser.md) |
| Snapshots, type tests, coverage, CI and sharding, debugging and upgrades | [references/snapshots-coverage-ci-upgrades.md](references/snapshots-coverage-ci-upgrades.md) |
| Official links and verified package metadata | [references/sources.md](references/sources.md) |
| Runnable example and exact install and run commands | [examples/README.md](examples/README.md) |
| Scratch-copy verifier for the example | [scripts/verify-examples.mjs](scripts/verify-examples.mjs) |

## Safety gate

1. Make tests deterministic and isolated. Inject or fake time, randomness, network and filesystem adapters; reset state between tests.
2. Do not use real secrets or external network unless the contract explicitly requires it. If required, use local or ephemeral targets, test credentials and bounded timeouts.
3. Bound every wait and timeout. Use `AbortSignal` and cleanup hooks; never leave intervals, listeners, workers, browsers or temp files running.
4. Keep node, DOM-simulation and real-browser boundaries honest. Do not use jsdom or happy-dom for layout, CSS rendering or browser-only APIs; do not call browser tests a replacement for E2E coverage.
5. Never weaken assertions, skip failing tests, add retries or update snapshots just to get green. Investigate flakes and report skipped checks.
6. Verify only the changed scope with the project's pinned commands. Report the exact commands run and any unrun browser, typecheck or CI checks.
