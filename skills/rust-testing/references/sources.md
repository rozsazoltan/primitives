# Sources

All primary URLs below were fetched and read on 2026-12-23 and returned HTTP 200 unless noted. This records the evidence for the skill's claims; it is not a substitute for checking the project's pinned toolchain and dependencies.

## Local toolchain and crate versions

| Item | Verified value | Evidence |
| --- | --- | --- |
| Rust compiler | rustc 1.100.1 (20ddd0171 2026-11-25) | `rustc --version` on 2026-12-23 |
| Cargo | cargo 1.100.1 (3acc79c0c 2026-11-05) | `cargo --version` on 2026-12-23 |
| rustfmt / Clippy | rustfmt 1.11.0-stable; clippy 0.1.100 | local toolchain output |
| proptest | 1.12.0 stable (published 2026-10-10) | [crates.io API](https://crates.io/api/v1/crates/proptest) |
| Tokio | 1.55.0 stable (published 2026-12-20) | [crates.io API](https://crates.io/api/v1/crates/tokio) |
| cargo-mutants | 27.1.0 stable (published 2026-06-02) | [crates.io API](https://crates.io/api/v1/crates/cargo-mutants) |
| cargo-fuzz | 0.13.2 stable (published 2026-06-09) | [crates.io API](https://crates.io/api/v1/crates/cargo-fuzz) |
| libfuzzer-sys | 0.4.13 stable (published 2026-06-04) | [crates.io API](https://crates.io/api/v1/crates/libfuzzer-sys) |

The example pins `proptest = "=1.12.0"` in [Cargo.toml](../examples/rust-testing-demo/Cargo.toml) and commits the resolved [Cargo.lock](../examples/rust-testing-demo/Cargo.lock). Tokio, cargo-fuzz, libfuzzer-sys and cargo-mutants are documented but not dependencies of the example and were not installed or run by its verifier.

## Official Rust documentation

Accessed 2026-12-23 against the Rust 1.100.1 stable documentation set.

- The Rust Programming Language, Chapter 11: [Testing](https://doc.rust-lang.org/book/ch11-00-testing.html), [Writing tests](https://doc.rust-lang.org/book/ch11-01-writing-tests.html), [Running tests](https://doc.rust-lang.org/book/ch11-02-running-tests.html), [Test organization](https://doc.rust-lang.org/book/ch11-03-test-organization.html).
- The Cargo Book: [Cargo targets](https://doc.rust-lang.org/cargo/reference/cargo-targets.html), [cargo test](https://doc.rust-lang.org/cargo/commands/cargo-test.html), [Features](https://doc.rust-lang.org/cargo/reference/features.html), [Environment variables](https://doc.rust-lang.org/cargo/reference/environment-variables.html).
- The rustdoc Book: [Documentation tests](https://doc.rust-lang.org/rustdoc/write-documentation/documentation-tests.html).
- The rustc Book: [Tests](https://doc.rust-lang.org/rustc/tests/index.html) (libtest flags) and [Instrumentation-based code coverage](https://doc.rust-lang.org/rustc/instrument-coverage.html).
- LLVM: [LibFuzzer options](https://llvm.org/docs/LibFuzzer.html) for `-max_total_time`, `-max_len`, `-timeout` and `-rss_limit_mb`.

## Tokio (1.55.0)

Checked against docs.rs 1.55.0 and the Tokio tutorial on 2026-12-23. Tokio is not pinned by the example crate; use the project's version and feature set when applying these details.

- [`#[tokio::test]`](https://docs.rs/tokio/1.55.0/tokio/attr.test.html)
- [Testing topic: paused time and mocking](https://tokio.rs/tokio/topics/testing)
- [`tokio::time::pause`](https://docs.rs/tokio/1.55.0/tokio/time/fn.pause.html) and [`advance`](https://docs.rs/tokio/1.55.0/tokio/time/fn.advance.html)
- [`tokio::time::timeout`](https://docs.rs/tokio/1.55.0/tokio/time/fn.timeout.html)
- [`tokio::sync::Semaphore`](https://docs.rs/tokio/1.55.0/tokio/sync/struct.Semaphore.html)
- [`tokio::task::JoinSet`](https://docs.rs/tokio/1.55.0/tokio/task/struct.JoinSet.html)
- [`tokio::task::spawn_blocking`](https://docs.rs/tokio/1.55.0/tokio/task/fn.spawn_blocking.html)

## proptest (1.12.0)

API fields and macros were checked against docs.rs 1.12.0 on 2026-12-23; the Proptest Book is version-agnostic and can describe older releases.

- [Proptest Book: Getting started](https://proptest-rs.github.io/proptest/proptest/getting-started.html), [Strategy basics](https://proptest-rs.github.io/proptest/proptest/tutorial/strategy-basics.html), [Shrinking basics](https://proptest-rs.github.io/proptest/proptest/tutorial/shrinking-basics.html)
- [Configuring Proptest](https://proptest-rs.github.io/proptest/proptest/tutorial/config.html), [Failure persistence](https://proptest-rs.github.io/proptest/proptest/failure-persistence.html), [Filtering](https://proptest-rs.github.io/proptest/proptest/tutorial/filtering.html), [Test timeouts and forking](https://proptest-rs.github.io/proptest/proptest/forking.html), [Tips and best practices](https://proptest-rs.github.io/proptest/proptest/tips-and-best-practices.html)
- [docs.rs 1.12.0 `Config`](https://docs.rs/proptest/1.12.0/proptest/test_runner/struct.Config.html), [prelude](https://docs.rs/proptest/1.12.0/proptest/prelude/index.html), [`prop_assert!`](https://docs.rs/proptest/1.12.0/proptest/macro.prop_assert.html), [`prop_assume!`](https://docs.rs/proptest/1.12.0/proptest/macro.prop_assume.html), [crate feature flags](https://docs.rs/crate/proptest/1.12.0/features)

## Rust fuzzing

Accessed 2026-12-23. The Rust Fuzz Book's setup pages contain older platform wording (including Windows), while the current cargo-fuzz README states Unix-like hosts only; trust the README for the installed cargo-fuzz version.

- [Rust Fuzz Book](https://rust-fuzz.github.io/book/) and [Fuzzing with cargo-fuzz](https://rust-fuzz.github.io/book/cargo-fuzz.html)
- [cargo-fuzz repository and README](https://github.com/rust-fuzz/cargo-fuzz) (0.13.2)
- [`fuzz_target!` macro, libfuzzer-sys 0.4.13](https://docs.rs/libfuzzer-sys/0.4.13/libfuzzer_sys/macro.fuzz_target.html)

## Mutation testing

Accessed 2026-12-23 against the cargo-mutants guide for 27.1.0.

- [cargo-mutants guide](https://mutants.rs/) and [full book text](https://mutants.rs/print.html)
- [sourcefrog/cargo-mutants repository](https://github.com/sourcefrog/cargo-mutants)
- [cargo-mutants config JSON schema](https://json.schemastore.org/cargo-mutants-config.json)

## Supplemental practitioner and security pointers

Trail of Bits Testing Handbook; supplemental practitioner/security context, not an API contract. Accessed 2026-12-23.

- [Testing Handbook](https://appsec.guide/)
- [Rust cargo-fuzz chapter](https://appsec.guide/docs/fuzzing/rust/cargo-fuzz/)
- [Rust security overview](https://appsec.guide/docs/languages/rust/security-overview/)

## Verification boundary

Only [examples/rust-testing-demo](../examples/rust-testing-demo/Cargo.toml) is compiled and tested by [scripts/verify.sh](../scripts/verify.sh). Reference snippets for Tokio, advanced property testing, fuzzing, mutation, coverage and CI are illustrative and are not compiled or executed. `cargo-fuzz`, `cargo-mutants`, LLVM coverage tooling and Tokio were not installed or run during this package's verification.
