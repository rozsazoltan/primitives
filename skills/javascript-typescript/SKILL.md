---
name: javascript-typescript
description: Use for JavaScript or TypeScript work involving runtime or browser APIs, type design, packages and tooling, tests, API clients, security, or upgrades.
---

# JavaScript and TypeScript workflow

Inspect the runtime, package manager, lockfile, compiler, bundler and test config before choosing APIs or versions. The worked example targets TypeScript 6; use [upgrading.md](references/upgrading.md) for the current toolchain intersection.

## Route by task

Read only the matching guide. Use official docs, release notes and named practitioners for current behavior; archived answers are historical leads, not contracts.

| Task | Read first |
| --- | --- |
| Runtime, modules, browser/DOM, async, API or offline behavior | [references/javascript-language.md](references/javascript-language.md) |
| Type modeling, narrowing, generics, declarations and errors | [references/typescript-types.md](references/typescript-types.md) |
| tsconfig, ESM, package boundaries, dependencies and builds | [references/tooling-packages.md](references/tooling-packages.md) |
| Vitest, Node tests, async/type tests, lint and CI | [references/testing-quality.md](references/testing-quality.md) |
| Complete package/CLI, bounded API client, retry/sync model and tests | [references/examples.md](references/examples.md); runnable package in [examples/README.md](examples/README.md) |
| Verify examples, package exports and clean consumer without installs or network | [scripts/verify-examples.mjs](scripts/verify-examples.mjs) |
| Runtime, compiler, package or test-tool upgrades | [references/upgrading.md](references/upgrading.md) |
| Historical symptom lookup only | [references/cases.md](references/cases.md) |
| Official references and evidence | [references/sources.md](references/sources.md) |

## Workflow and safety

1. Match the module format and compiler settings to the actual host. Prefer narrow domain unions and simple types; types do not validate runtime data.
2. Parse untrusted JSON, forms, storage and messages at entry points. Keep guards beside the types they establish; inject I/O for deterministic timeout, cancellation and failure tests.
3. For API clients, copy [assets/api-client-contract.md](assets/api-client-contract.md). Set byte, item, depth, work, time, concurrency, queue and retry budgets before buffering or parsing; do not trust `Content-Length` alone.
4. Define cancellation and stale-response behavior. Specify offline cache scope, maximum age/size, invalidation and user-visible stale/offline/error states rather than implying online success.
5. Authenticate and authorize each operation server-side using verified identity and tenant ownership. Keep secrets out of source, logs, errors, browser config, fixtures and artifacts.
6. Review dependency provenance, release, install scripts, transitive risk and license; use the repository lockfile and frozen installs. Keep lint, format, type-check, tests and build separate.
7. Test the changed contract and its highest-risk negative case: malformed/oversized input, access denial, timeout, abort, race or dependency failure. Use project scripts and report gaps.
