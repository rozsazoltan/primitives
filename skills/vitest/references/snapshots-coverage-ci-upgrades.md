# Snapshots, type tests, coverage, CI and upgrades

Use this guide for quality gates beyond the test body. Official references: [Snapshot](https://vitest.dev/guide/snapshot), [Testing Types](https://vitest.dev/guide/testing-types), [Coverage](https://vitest.dev/guide/coverage), [CLI](https://vitest.dev/guide/cli), [Test Context](https://vitest.dev/guide/test-context), and [Migrating to Vitest 5](https://vitest.dev/guide/migration).

## Snapshots: stable output, reviewed changes

- Use `toMatchSnapshot()` for stable serializable output and `toMatchInlineSnapshot()` for a small, locally readable value. Use `toMatchFileSnapshot(path)` for a dedicated file such as generated HTML; never target Vitest's `__snapshots__` path with it.
- Commit snapshot artifacts and review every changed line. A snapshot proves only that output matches; add behavior assertions for correctness.
- Vitest does not write snapshots in CI by default (`process.env.CI` truthy). Missing, mismatched and obsolete snapshots fail the run.
- Update snapshots intentionally with `vitest run -u` (or `--update`), then inspect the diff. Do not update snapshots to silence an unexplained failure.
- With concurrent tests, use the `expect` from the local test context for snapshots so each test is tracked correctly.
- Use browser visual and ARIA snapshots only when the project has stable fixtures, fonts and viewport settings. Review baseline changes like any other code.

## Type tests and static checks

- Use `expectTypeOf` or `assertType` in `*.test-d.ts` files. Vitest discovers those files as type tests by default; adjust `typecheck.include` only when the layout requires it.
- Run type checks with `vitest --typecheck` or a separate `tsc --noEmit` / `vue-tsc --noEmit` script as the project prefers. Type tests are statically analyzed, not executed; a type-test file can still fail with a syntax error or uncollected test name.
- Vitest uses `tsc` or `vue-tsc` for type checking depending on configuration. Include test files in the type-check scope so invalid usage is caught, and use `@ts-expect-error` only where the error is the assertion.
- Keep lint, format, typecheck, tests and build as separate CI steps. A passing test run does not prove types, and a green build does not prove tests.

## Coverage: find gaps, not a target

- Enable coverage with `vitest run --coverage`; the default provider is V8, which requires the optional `@vitest/coverage-v8` package. Use the Istanbul provider when the runtime is not V8-based or when its instrumentation behavior is required.
- Set `coverage.include` to source files so untested files appear in the report; otherwise coverage reflects only imported files. Exclude generated code, declarations and test fixtures deliberately.
- Set thresholds per repository policy, not by copying a 100% target. Review uncovered branches and error paths with the team.
- In Vitest 5, glob coverage thresholds do not inherit the top-level `perFile` setting; set `perFile` on each glob that needs it. `coverage.include` and `coverage.exclude` match paths relative to the project root more precisely than earlier versions, so review them after upgrading.
- Coverage does not prove runtime safety, accessibility or real-browser behavior. A high number with weak assertions is still a gap.

## CI and sharding

- Run `vitest run` in CI. Use the repository's Node version and frozen lockfile install, and keep the browser or OS matrix explicit.
- Use `--project` to select suites and `--shard=<index>/<count>` to divide a suite across jobs. Shards must cover all indexes and should run against the same code and dependency versions.
- For merged reports across shards or jobs, use the documented blob reporter and `--merge-reports` workflow; do not merge ad hoc console output. Vitest 5 defaults blob, HTML, JSON and JUnit reports plus attachments and failure screenshots to `.vitest`; check custom and coverage output directories separately and ignore generated paths in Git.
- Diagnose flaky tests before enabling `--retry.count`. Retries can hide races, leaked state, network dependence or real timeouts. If retries are required for a known external dependency, scope them narrowly and report why.
- Useful focused flags include `--changed`, `--since-last-run` (5.1.0), `--testNamePattern` (`-t`) and `--bail`. Do not make a partial run the only CI gate.
- Report every check not run, especially browser tests, type checks, coverage thresholds and E2E suites. A skipped check is not a pass.

## Upgrading Vitest and its peers

1. Record the current Node, Vite, Vitest, Vue, plugin and browser-provider versions and run the existing checks before changing them.
2. Check the Vitest peer range and Node engine range for the target release. For Vitest 5.1.2, the verified baseline is Node `^22.12.0 || ^24.0.0 || >=26.0.0` and Vite `^6.4.0 || ^7.0.0 || ^8.0.0`; install Vite explicitly if the package manager does not install peers.
3. Upgrade one toolchain layer at a time with the package manager and lockfile, reviewing peer warnings. Do not mix a Vitest major upgrade with an unrelated Vue or Vite major unless the project explicitly plans it.
4. Read the [Vitest 5 migration guide](https://vitest.dev/guide/migration) and check these high-impact changes:
   - `clearMocks` is enabled by default; call history no longer leaks between tests.
   - `vi.mock`, `vi.unmock` and `vi.hoisted` must be at module top level.
   - `testNamePattern` matches `Suite > test` names joined by `>`.
   - Inline projects inherit root config by default (`extends: true`); referenced configs may introduce nested projects.
   - Unawaited async assertions fail, `expect.poll` rejects on timeout and receives an abort signal, and `toThrow("")` matches any message.
   - `test.sequential` and `describe.sequential`/the `sequential` option are removed; use explicit concurrency controls where needed.
   - Coverage glob thresholds no longer inherit `perFile`; coverage include/exclude matching is stricter.
   - Config files are not searched in parent directories; pass `--config` from subdirectories.
   - Browser `api` is top-level, built-in reports and attachments default under `.vitest`, browser automocks stay automocked, and old entrypoints were removed.
5. Re-run the full suite, type checks, coverage policy, lint and build. Fix root causes; update snapshots only after reviewing intentional output changes. Record remaining warnings and unverified environments.

## Review checklist

- Are snapshots small, intentional, committed and reviewed rather than used as the only correctness assertion?
- Do type tests run in the same CI gate as runtime tests, and do they prove invalid usage fails?
- Are coverage include/exclude and thresholds configured for the actual source tree?
- Does CI run `vitest run`, shard correctly if used, and report skipped browser and E2E checks?
- Did the upgrade review cover Vitest defaults, peer versions, config lookup and removed APIs?
