# Testing and code quality

Use this guide for Vitest configuration, Node's built-in test runner, async and error tests, type tests, typed linting and CI checks. Choose the test runner already used by the project; new standalone packages can use Vitest 5.x or Node's `node:test`.

## Choose the test scope

| Level | What to prove | Typical target |
| --- | --- | --- |
| Unit | Pure rules, parsers, reducers, guards, calculations | Functions/modules with no real I/O |
| Contract/integration | Boundary adapter obeys the API/error contract | Client + fake fetch, CLI + filesystem temp dir, store + reducer |
| Type-level | Public types accept valid usage and reject invalid usage | `tsc --noEmit` over test files and `@ts-expect-error` assertions |
| End-to-end | Real wiring across processes/browser/server | Minimal smoke paths only; slower and flakier |

Test behavior at the public boundary. A test that mirrors the implementation line by line will break on safe refactors and miss contract bugs.

## Vitest projects

Vitest 5 uses `test.projects` for monorepos and multi-environment suites. The old workspace file is deprecated; declare projects in config or `projects` entries instead. Keep project globs narrow enough that the root config is not also treated as a test project.

```ts
// vitest.config.ts (workspace root)
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: ['packages/*'],
  },
})
```

```ts
// packages/catalog/vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    name: 'catalog',
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
})
```

- Use `environment: 'node'` for libraries/CLIs; use `jsdom` or `happy-dom` only when the code needs browser globals, and remember they do not implement layout or every Web API.
- Keep test files next to packages or under each package's `test/` directory; config `include` paths from the project root, not the repository root by accident.
- If tests run twice, inspect `projects` patterns and the root `include`. A root config that also matches the project glob becomes an extra project.
- Import `defineConfig` from `vitest/config`. Check [the Vite, Vitest and Node intersection](upgrading.md) before changing test configuration.

### Vitest fails on an external `.css` import

Native Node ESM cannot load a stylesheet, so a test that imports a UI package can fail before any component renders; see [Node's ESM resolution](https://nodejs.org/api/esm.html) and the [Vitest environment guide](https://vitest.dev/guide/environment.html). Check the **first external import** in the failure, not only the CSS filename. For `jsdom` or `happy-dom`, Vitest calls for inlining the complete external dependency chain. For `test → ui-kit → date-picker → theme.css`:

```ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    server: { deps: { inline: ['ui-kit', 'date-picker'] } },
  },
})
```

Substitute actual package names. Reproduce with one failing component import and rerun it in the affected project. Do not copy an old `transformCss` flag without checking the installed version, inline every dependency, or change a pure Node test to jsdom to hide a browser-only dependency. If the assertion depends on computed layout, run it in a real browser.
- Prefer one test API and assertion style in a package; mixing Vitest and Node assertions in the same suite makes failures harder to read.

## Node built-in test runner

For a small Node 22+ package without a bundler, `node:test` avoids another dependency:

```ts
// test/parse.test.ts
import assert from 'node:assert/strict'
import test from 'node:test'
import { parseBooks } from '../src/parse.js'

test('parseBooks rejects non-array payloads', () => {
  assert.throws(() => parseBooks({}), /array/)
})
```

Node's type stripping may execute supported TypeScript directly depending on the installed Node release; verify the current Node docs and CI version. Run tests with `node --test` (or `node --test --experimental-strip-types` only if the installed version requires it).

## Test design

- Inject I/O: pass `fetch`, clock, random source, filesystem adapter or ID generator as arguments/options instead of reaching for globals. This makes timeout, cancellation and failure paths deterministic.
- One reason to fail per test; arrange/act/assert in a few clear lines. Use descriptive test names that state the behavior.
- Assert errors precisely: type/name, message fragment or status code. Do not assert only that something throws.
- Use table-driven cases only when inputs share the same behavior; do not hide important differences in huge arrays.
- Cover empty, boundary, malformed and unauthorized cases where the code handles them. Do not chase coverage percentages as a target.

```ts
// Fake boundary without mocking internal modules.
const calls: Array<{ url: string; init?: RequestInit }> = []
const fakeFetch = async (url: string, init?: RequestInit): Promise<Response> => {
  calls.push({ url, init })
  return new Response(JSON.stringify([]), { status: 200 })
}
```

- Use `vi.fn()` for spies/mocks at module boundaries. Restore or reset mocks between tests so order cannot leak state.
- Use fake timers only after understanding the code's scheduling. Prefer injectable clocks and explicit `AbortSignal` tests; advance timers and flush promises deterministically.
- For streaming, workers, servers or files, close/clean up in `finally` or test hooks so a failure does not hang the suite.

## Async, abort and failure tests

- Assert both resolved values and rejected errors. A test that only checks "does not throw synchronously" does not test an async path.
- Test cancellation: create an `AbortController`, abort before/after the awaited operation and verify the operation stops and cleans up.
- Test timeout composition when the client creates its own timeout; see [examples.md](examples.md).
- Avoid real network calls and real wall-clock delays. Fake the adapter or use a local test server bound to an ephemeral port.

## Type tests and strictness

- Include test files in the type-check config so invalid test usage is caught. A separate `tsconfig.test.json` is fine if the production tsconfig excludes tests.
- Use `@ts-expect-error` to prove invalid code is rejected; the compiler fails if the expected error disappears. Never use `@ts-ignore` for expected failures because it hides unexpected changes.
- Test runtime guards with malformed `unknown` values: missing fields, wrong types, extra fields if rejected, duplicate IDs and prototype/null cases.
- Keep `satisfies`/`as const` usage in tests consistent with application code; test public types, not private implementation details.

## Linting quality and CI order

- Run Prettier check, ESLint, typecheck, tests and build as separate steps. A green build does not prove tests or lint pass.
- Enable type-aware rules selectively; focus first on rules that catch real async, promise, unsafe-any and nullability defects in touched files.
- In CI, install from the lockfile with a frozen command, use the Node version declared in `engines`, and cache the package-manager store rather than `node_modules`.
- Run the fastest deterministic checks first (format, lint, typecheck) then tests and build; fail with readable logs and preserve test artifacts only on failure.
- Upgrade checks one tool at a time with the existing suite as the baseline. Record any check that was not run in the final change report.

## Review checklist

- Are tests isolated from network, clock, randomness and shared mutable state?
- Do tests cover success, error, malformed input, cancellation and boundary values that the code claims to handle?
- Does `vitest` run each project once, with no root duplicate project?
- Do type tests fail when the contract is weakened, and do runtime tests cover `unknown` payloads?
- Are format, lint, typecheck, tests and build all wired into CI with a frozen install?
- Were any tests or checks skipped, and is that gap reported explicitly?
