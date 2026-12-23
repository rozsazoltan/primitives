# Core Cargo tests

Scope: test layout, assertions, commands, feature coverage, deterministic fixtures and seams. Sources were verified on 2026-12-23 against Rust/Cargo 1.100.1 documentation; see [sources](sources.md). The only compiled example is [examples/rust-testing-demo](../examples/README.md). Snippets in this guide are illustrative and are not compiled or executed by the verifier.

## Choose the test layer

| Need | Layer | Location | Access |
| --- | --- | --- | --- |
| Focused module behavior and private helpers | Unit test | `#[cfg(test)] mod tests` next to code in `src/` | Private and public items via `use super::*` |
| Public contract, multiple modules, CLI or binary behavior | Integration test | Files directly under `tests/` | Public API, with `[dependencies]` and `[dev-dependencies]` |
| Shared integration helpers | Helper module | `tests/common/mod.rs` | Imported with `mod common;`; not a test binary |
| Runnable documentation examples | Doc test | Doc comments and `//!` docs on library items | Compiled and run by rustdoc |

- Each file directly under `tests/` compiles as its own crate and executable. Files in subdirectories such as `tests/common/mod.rs` do not become separate test crates.
- Cargo runs integration test executables serially, but the libtest harness runs tests inside each binary in parallel by default. Keep every test independent in either case.
- Cargo builds binary targets when integration tests exist and sets `CARGO_BIN_EXE_<name>` for a binary target named `<name>`. Use that path with `std::process::Command` instead of guessing `target/debug`.
- Doctests are handled by rustdoc and are relevant to library targets. Cargo tests library doctests by default; set `doctest = false` on the library target only when intentionally disabling them.
- `[[test]]` targets can set `harness = false` for a custom test harness or `required-features = [...]` to skip targets whose features are disabled. Only add these when the project already uses them.

## Write assertions and failure checks

- Use `#[test]` with `assert!`, `assert_eq!` or `assert_ne!`. Prefer `assert_eq!` for values because it prints both sides.
- `#[should_panic(expected = "substring")]` passes only if the test panics with a message containing that substring. Use it for a documented panic invariant, not as a substitute for `Result` error tests.
- Tests can return `Result<(), E>` instead of panicking; the test fails when it returns `Err`. Use `?` to propagate setup or assertion errors.
- Mark slow or environment-dependent tests `#[ignore]`. Run them explicitly with `cargo test -- --ignored`, or include them with `cargo test -- --include-ignored`. Ignoring a test does not make it bounded; keep loop, time and memory caps.
- Prefer testing the public error value or exit status over matching full error strings. Keep failure messages bounded and free of secrets.

## Document examples and doc tests

Doc blocks default to Rust and are extracted, compiled and run by rustdoc:

| Attribute or form | Behavior |
| --- | --- |
| No attribute | Compile and run the example |
| `no_run` | Compile only; use for examples that need network, files or services |
| `should_panic` | Compile and require a panic |
| `compile_fail` | Compile and require failure; it does not prove the exact error or that it stays invalid in future releases |
| `ignore` | Do not compile or run; avoid for examples that should stay working unless prerequisites make execution impossible |
| `edition2018`, `edition2021`, `edition2024` (also `edition2015`) | Compile that block with the named edition |
| Line starting with `# ` | Hidden from rendered docs but compiled with the example |

- Write examples against the public API. Use hidden `#` lines only for setup noise, not to hide behavior being demonstrated.
- Run doctests explicitly with `cargo test --doc`; use `cargo test --doc -- --show-output` to show warnings. Keep a compile-only example `no_run` rather than leaving it broken.
- Doctest snippets execute as separate test cases and can be counted separately from unit and integration tests.

## Run the right targets and features

| Goal | Command |
| --- | --- |
| Default unit, integration and library doc tests | `cargo test` |
| Filter by test name or module path | `cargo test NAME`; add `-- --exact` for a full-path match |
| One layer or target | `cargo test --lib`, `cargo test --test NAME`, `cargo test --doc` |
| Compile tests without running | `cargo test --no-run` |
| All non-doc targets | `cargo test --all-targets` (lib, bins, tests, benches, examples); run `--doc` separately |
| Workspace or one package | `cargo test --workspace`, `cargo test -p PACKAGE` |
| Test features | `cargo test --features a,b`, `cargo test --all-features`, `cargo test --no-default-features` |
| Deterministic offline run | `cargo test --offline --locked` |

- Pass libtest flags after `--`: `--test-threads=1` to diagnose shared state, `--ignored`, `--include-ignored`, `--show-output`, `--no-capture` (`--nocapture` is its deprecated alias), `--exact`, `--skip FILTER`.
- Cargo features are additive and enabled by default only through the `default` feature. Test important combinations, especially `--no-default-features`, because feature-gated code changes the compiled API and tests.
- `required-features` disables a test target when its features are absent. A plain `cargo test` can therefore skip that target; include the needed feature flags in the verification command.
- `--locked` requires the exact dependency versions already recorded in `Cargo.lock`; Cargo fails if the lockfile is missing or resolution would change. `--offline` prevents network access. Together they make cached, reproducible verification explicit.
- `--test-threads=1` is a diagnostic, not isolation between test binaries or processes. Fix shared-state leaks instead of relying on serial execution.

## Make fixtures and seams deterministic

- Pass a root path, clock, ID generator and configuration into code under test. Do not call `SystemTime::now()`, random generators or process cwd inside logic that assertions depend on.
- Locate checked-in fixtures from `CARGO_MANIFEST_DIR` with `env!("CARGO_MANIFEST_DIR")` or embed small fixtures with `include_str!`/`include_bytes!`. Avoid assuming the shell's working directory.
- Integration tests receive `CARGO_TARGET_TMPDIR`, a scratch directory inside the target directory. For unit tests or more control, create a unique directory under `std::env::temp_dir()` using a process-unique and test-unique name.
- Clean temporary directories with a `Drop` guard so cleanup runs when assertions panic. Never write test outputs into the source tree or depend on leftovers from another test.
- Invoke child processes with `std::process::Command`; set environment variables per child with `.env(...)` instead of mutating process-global environment, and bound arguments, output and runtime.
- Use tiny synthetic fixtures for edge cases (empty input, whitespace-only, maximum length, malformed bytes) and keep large or sensitive fixtures out of the repository.

Illustrative RAII temp-directory helper; not compiled by the verifier:

```rust
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};

static NEXT_ID: AtomicU64 = AtomicU64::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(label: &str) -> Self {
        let id = NEXT_ID.fetch_add(1, Ordering::Relaxed);
        let path = std::env::temp_dir().join(format!(
            "rust-testing-{label}-{}-{id}",
            std::process::id()
        ));
        std::fs::create_dir_all(&path).expect("create scratch directory");
        Self(path)
    }

    fn path(&self) -> &Path {
        &self.0
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = std::fs::remove_dir_all(&self.0);
    }
}
```

Illustrative injected clock; not compiled by the verifier:

```rust
trait Clock {
    fn now_secs(&self) -> u64;
}

struct FixedClock(u64);

impl Clock for FixedClock {
    fn now_secs(&self) -> u64 {
        self.0
    }
}

fn is_expired(clock: &impl Clock, expires_at: u64) -> bool {
    clock.now_secs() >= expires_at
}
```

## Core test checklist

1. Does the test name state the behavior and expected result?
2. Does it exercise the failure or boundary path, not only the happy path?
3. Is it independent of test order, cwd, wall-clock time, network and leftover files?
4. Are input sizes, loops, child processes and temporary files bounded?
5. Do integration tests use only public APIs, and do doctests compile as written?
6. Were feature combinations, offline/locked mode and library doctests run explicitly?
