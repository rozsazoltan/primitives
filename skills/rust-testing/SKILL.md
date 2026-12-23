---
name: rust-testing
description: "Use for Rust testing: Cargo unit, integration and doc tests, deterministic fixtures, Tokio async tests with paused time, proptest properties, and proportionate fuzzing, mutation or coverage checks. Routes only the matching guide; verified with Cargo 1.100.1 and pinned dependencies."
---

# Rust testing

Inspect `Cargo.toml`, toolchain, lockfile, test layout and available tools before adding tests or dependencies. Keep the project's conventions and verify versions against [sources](references/sources.md).

Open only the reference matching the task. Load another guide only when a concrete uncertainty remains.

| Task | Read |
| --- | --- |
| Unit, integration or doc tests, features, fixtures, deterministic clock/fs seams, CLI tests | [Core Cargo tests](references/core-cargo-tests.md) |
| Tokio async tests, paused time, timeouts, bounded concurrency, property tests and shrinking | [Async and property tests](references/async-property-testing.md) |
| Fuzzing, mutation testing, coverage, CI limits and resource safety | [Fuzz, mutation, coverage and CI](references/fuzz-mutation-coverage-ci.md) |
| Versions, URLs, access dates and evidence scope | [Sources](references/sources.md) |
| Runnable example and offline verifier | [Examples](examples/README.md), [verify script](scripts/verify.sh) |

## Safety gate

- Bound every input, allocation, loop, queue and test runtime. Never run unbounded fuzzing, mutation testing or waits in verification or routine CI.
- Run fuzzing only in an isolated, disposable environment with a pinned nightly toolchain, resource caps and no production credentials or network.
- Mutation testing can trigger buggy test side effects. Run it on a disposable copy or with `--output` in scratch; avoid `--in-place` on a worktree with valuable changes.
- Use synthetic test data and fake credentials. Never commit secrets, real corpus data or generated crash artifacts; redact output and logs.
- Treat coverage, mutation score and fuzzing as evidence of gaps, not proof of correctness. Do not skip prerequisites or report unrun checks as passing.

## Workflow

1. Test observable behavior and failure paths first. For a bug, add a focused failing test, fix the cause, then run the relevant target.
2. Keep tests deterministic and parallel-safe: inject clock, filesystem root, IDs and configuration; create unique temp directories; avoid process-wide cwd/env changes.
3. For async code, use `#[tokio::test]`. Default is current-thread; use `start_paused = true` (requires `test-util`) for time, add timeouts, and bound concurrency with `Semaphore`.
4. For parsers, normalizers and invariants, add bounded `proptest` properties with shrinking and commit regression files. Keep properties pure and synchronous.
5. Choose proportionate tools: `cargo mutants` on selected files or a diff; `cargo fuzz` in isolation; coverage from `-C instrument-coverage` as a gap finder.
6. Run focused tests, then project format, Clippy, tests and docs. For this skill's example, `sh scripts/verify.sh` copies to scratch, requires an existing `CARGO_HOME` cache and runs `--offline --locked`; it compiles no fuzz targets and executes no reference snippets.

For crate or toolchain changes load the `rust` skill package; for test-boundary strategy load `architecture-designer`.
