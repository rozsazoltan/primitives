# Worked TypeScript example: reading-list package and CLI

The runnable package in [examples/README.md](../examples/README.md) is a Node ESM package with strict TypeScript, runtime response validation, an injectable `fetch` boundary, composed cancellation/timeout, a CLI, a retry/sync model and Vitest tests. Adapt paths and scripts to the existing repository; do not add a second package manager or test runner just to match this layout. The plain JavaScript variant lives in the same package and is type-checked with JSDoc.

## Contents
- [Starting point and file plan](#starting-point-and-file-plan)
- [Package and compiler configuration](#package-and-compiler-configuration)
- [Domain and runtime parsing](#domain-and-runtime-parsing)
- [Client boundary and cancellation](#client-boundary-and-cancellation)
- [CLI](#cli)
- [Retry and sync identity](#retry-and-sync-identity)
- [Tests](#tests)
- [Plain JavaScript variant](#plain-javascript-variant)
- [Verification](#verification)
- [Extension exercises](#extension-exercises)

## Starting point and file plan

The upstream TypeScript release cited here is 7.1.2; this repository has no TypeScript manifest, so do not treat it as a repository baseline. This example pins TypeScript 6.0.3 because typescript-eslint 8.77.0 declares `typescript: >=4.8.4 <6.1.0`; see [upgrading.md](upgrading.md) for toolchain intersections. Its dependency set was tested only on Node 26.15.0; the `engines` range in [package.json](../examples/package.json) is not a claim that every listed Node version was tested.

Runnable files:

- Configuration: [package.json](../examples/package.json), [tsconfig.json](../examples/tsconfig.json), [tsconfig.build.json](../examples/tsconfig.build.json), [jsconfig.json](../examples/jsconfig.json), [eslint.config.js](../examples/eslint.config.js), [vitest.config.ts](../examples/vitest.config.ts)
- TypeScript source: [domain.ts](../examples/src/domain.ts), [parse.ts](../examples/src/parse.ts), [client.ts](../examples/src/client.ts), [sync.ts](../examples/src/sync.ts), [index.ts](../examples/src/index.ts), [cli.ts](../examples/src/cli.ts)
- JavaScript variant: [parse.js](../examples/src/parse.js)
- Tests: [parse.test.ts](../examples/test/parse.test.ts), [client.test.ts](../examples/test/client.test.ts), [cli.test.ts](../examples/test/cli.test.ts), [sync.test.ts](../examples/test/sync.test.ts), [parse-js.test.js](../examples/test/parse-js.test.js)
- Verification: [verify-examples.mjs](../scripts/verify-examples.mjs)

## Package and compiler configuration

[package.json](../examples/package.json) is private, ESM-only and exposes `dist/index.js` plus declarations through `exports`; its `bin` entry points at the built CLI. [tsconfig.json](../examples/tsconfig.json) enables strict Node ESM checking for source, tests and config, with `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` and `verbatimModuleSyntax`. [tsconfig.build.json](../examples/tsconfig.build.json) emits declarations and source maps for `src` only, keeping tests out of `dist`.

[eslint.config.js](../examples/eslint.config.js) uses flat config with type-aware TypeScript rules and plain JavaScript rules. [vitest.config.ts](../examples/vitest.config.ts) runs both `.test.ts` and `.test.js` files in the Node environment. Keep the type-check, lint, format, test and build commands separate; a passing build does not prove the other checks.

## Domain and runtime parsing

[domain.ts](../examples/src/domain.ts) defines narrow domain unions and the generic sync state. [parse.ts](../examples/src/parse.ts) treats payloads as `unknown` and validates every field before returning `Book[]`; types do not validate runtime data. [parse.test.ts](../examples/test/parse.test.ts) covers a non-array payload and an invalid status with its item index.

## Client boundary and cancellation

[client.ts](../examples/src/client.ts) accepts an injectable `fetch` and strips a trailing slash from `baseUrl`. `readJsonBody` validates `Content-Length` when present, caps the actual streamed bytes independently of the header, uses a fatal streaming UTF-8 decoder, cancels the stream on failure and releases the reader lock in `finally`. The client composes the caller `AbortSignal` with `AbortSignal.timeout`; the timeout budget and fetch boundary are deterministic in tests.

[client.test.ts](../examples/test/client.test.ts) covers success, non-OK HTTP status, malformed payloads, missing or underreported and oversized declared lengths, UTF-8 characters split across chunks, incomplete UTF-8, stream cancellation on decode failure and an already aborted caller signal. `AbortSignal.any` and `AbortSignal.timeout` require the Node 22+ baseline; add a compatibility helper or document a different browser baseline if the package targets older browsers.

## CLI

[cli.ts](../examples/src/cli.ts) exports `runCli` with injectable output, exit-code handling and client factory, then runs only when invoked as the entry module. It prefers the positional base URL over `READING_LIST_URL`, uses a 10-second timeout and exits with code 1 for usage or request errors. [cli.test.ts](../examples/test/cli.test.ts) covers usage, argument precedence, environment fallback and failure reporting without starting a server.

The installed binary expects an HTTP service exposing `GET /books`; run `node dist/cli.js http://localhost:3000` against a local API when one is available. The test suite does not require network access.

## Retry and sync identity

[sync.ts](../examples/src/sync.ts) focuses on offline report sync without turning the example into a full sync engine. It separates retry identity from independent reports:

- `operationId` identifies one logical submission across retries. `SyncLedger.receive` returns the prior `duplicate` receipt when the same operation ID and payload arrives again, and rejects a changed payload under the same operation ID.
- A separate report from another device has a different `operationId`, even when it reports the same count for the same event. Both reports are retained independently; `SyncLedger.eventState` reports the agreed total once instead of summing reports. Conflicting totals produce a `disputed` state with `officialTotal: null` for review, not an average or latest-wins value.
- `createSyncClient` retries only network failures, HTTP 429 and 5xx responses, sends the same serialized body and `Idempotency-Key` derived from `operationId` on every attempt, caps attempts and accepts an injectable `sleep` for deterministic backoff tests. Caller cancellation propagates before and during retry waits. `parseSyncReceipt` validates the returned identity and status before trusting the receipt.

[sync.test.ts](../examples/test/sync.test.ts) covers duplicate retry receipts, changed-payload rejection, independent matching and conflicting reports, invalid receipts, stable retry identity, non-retryable status, attempt caps, cancellation during backoff and a lost-acknowledgement replay that must not merge a second device's independent report.

## Tests

All tests live under [examples/test/](../examples/test/) and use injected fetch, IO, clock-independent retry delays and no real network calls. [parse.test.ts](../examples/test/parse.test.ts) and [client.test.ts](../examples/test/client.test.ts) cover the reading-list boundary; [cli.test.ts](../examples/test/cli.test.ts) covers CLI orchestration; [sync.test.ts](../examples/test/sync.test.ts) covers retry identity and event matching; [parse-js.test.js](../examples/test/parse-js.test.js) exercises the JavaScript variant.

## Plain JavaScript variant

[jsconfig.json](../examples/jsconfig.json) type-checks JavaScript with JSDoc and `checkJs`; [parse.js](../examples/src/parse.js) keeps the same runtime checks and documented object shape as the TypeScript parser. [parse-js.test.js](../examples/test/parse-js.test.js) runs under Vitest and is included in the JavaScript type-check. Use `// @ts-check` plus JSDoc in JavaScript-only files; do not rely on a TypeScript annotation that has no runtime guard.

## Verification

The verification script copies `examples/` into a temporary scratch directory, links existing dependencies read-only into the scratch package, and runs the checks there. It never installs packages, does not use network access and does not write inside the skill directory. It runs the package type-check, JavaScript variant type-check, lint, format check, Vitest suite and build, then creates a clean consumer fixture that imports the built package through its `exports` map (runtime import and TypeScript declaration resolution) and smoke-checks CLI usage.

From the skill root, with an existing dependency directory:

```bash
node scripts/verify-examples.mjs --node-modules /path/to/node_modules
```

`--node-modules` may point to a `node_modules` directory or a package root containing one; `JS_TS_EXAMPLES_NODE_MODULES` is an equivalent environment variable. Add `--keep` to retain the scratch directory for inspection. The script checks a symlinked built package rather than an `npm pack` tarball, so it does not replace a release-time packed-artifact install check.

For manual development, copy `examples/` outside the installed skill first, install its pinned dependencies in that disposable copy and run the scripts from [package.json](../examples/package.json): `typecheck`, `typecheck:js`, `lint`, `format:check`, `test`, `build`, then invoke the built CLI or import `dist/index.js`. Do not run installs or write build output in an installed skill directory.

## Extension exercises

- Add pagination with `URL`/`URLSearchParams`, validate the response envelope and reject non-integer page values before making the request.
- Add a retry policy to `listBooks` only for idempotent reads and network/5xx failures; cap attempts, respect `Retry-After`, and test that caller cancellation stops backoff.
- Replace the symlinked consumer check with a packed artifact in a workspace package and run the same contract tests against the installed package.
- Upgrade TypeScript, Vitest, ESLint or Node following [upgrading.md](upgrading.md), then update this baseline and re-run all checks.
