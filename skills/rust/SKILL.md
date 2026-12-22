---
name: rust
description: Use when building, reviewing, debugging, profiling or upgrading Rust and Cargo projects. Covers ownership, errors, traits, Tokio cancellation, concurrency, benchmarks, modules and features, compiled development patterns, Clippy, RustSec, a library/CLI example and beta Laravel Rust.
---

# Rust

Baseline checked 2026-12-22: Rust 1.100.1 toolchain; Rust Book current docs target Rust 1.98+ with edition 2024; Laravel Rust is beta and requires Rust 1.99+ plus Node.js and Git. Inspect `Cargo.toml`, `rust-toolchain.toml`, toolchain version and lockfile before applying edition-specific changes.

## Core stance

Rust's compiler enforces ownership, initialization and concurrency rules at compile time. Design around moves, borrows and explicit error types instead of fighting the compiler with clones, `unwrap` or unnecessary `unsafe`.

- Make illegal states unrepresentable with enums, newtypes and exhaustive `match`.
- Return `Result` for recoverable errors; reserve `panic!`/`unwrap` for truly impossible invariants and tests.
- Keep `unsafe` out of application code unless an invariant is documented and reviewed with focused tests.
- Use Cargo as the canonical build/test/doc workflow; keep dependencies scoped and audited.
- In async code, use runtime helpers carefully and never block executor threads.
- For Laravel Rust, treat the beta warning literally: APIs and configuration can break before 1.0. Read the installed project's generated docs and [references/laravel-rust.md](references/laravel-rust.md).

## Choose the load path

Read only the reference that matches the task; do not preload the whole package. Open [sources.md](references/sources.md) when checking a version-sensitive claim and [practitioner-cases.md](references/practitioner-cases.md) when trading off speed, concurrency or API design.

| Task | Read first |
| --- | --- |
| Ownership, borrows, lifetimes, enums, traits, errors | [references/ownership-errors.md](references/ownership-errors.md) |
| Idiomatic shapes: state transitions, borrow splits, fallible aggregation, injected clocks, coherent snapshots, bounded Tokio fan-out | [references/development-patterns.md](references/development-patterns.md) |
| Collections, smart pointers, threads, channels, Tokio/async | [references/data-concurrency-async.md](references/data-concurrency-async.md) |
| Cargo layout, features, workspaces, modules, tests, docs, Clippy | [references/cargo-modules-testing.md](references/cargo-modules-testing.md) |
| Beta Laravel Rust routes, handlers, models, workflows, tasks, tests | [references/laravel-rust.md](references/laravel-rust.md) |
| Complete library + CLI project and Laravel Rust slice | [references/examples.md](references/examples.md) |
| Slow pipelines, benchmark validity, shared state, cancellation, borrow or parser design trade-offs | [references/practitioner-cases.md](references/practitioner-cases.md) |
| Upgrading Rust toolchain, edition, crates or Laravel Rust | [references/upgrading.md](references/upgrading.md) |
| Verified references and evidence | [references/sources.md](references/sources.md) |

## Working loop

1. Read `Cargo.toml`, workspace manifests, `rust-toolchain*`, lockfile and module tree. Check whether the target is a binary, library, workspace or Laravel Rust application.
2. Model data and errors first. Decide ownership and borrowing at API boundaries; prefer borrowed inputs (`&str`, slices) and owned outputs where data must outlive the call.
3. Implement the smallest complete unit, including error paths and tests. Run `cargo check` while iterating, then `cargo test`.
4. For async code, bound concurrency, choose `spawn_blocking` for blocking work and handle cancellation/timeouts.
5. Run formatting, Clippy (with warnings denied in CI), tests and docs; inspect dependency and feature changes.

## Non-negotiables

- Do not add `.clone()` or `Arc<Mutex<_>>` mechanically to silence the borrow checker; fix ownership design first.
- Do not use `unwrap()`/`expect()` on user, file, network or parsing results. Missing values are `Option`, recoverable failures are `Result`.
- Do not hold a `std::sync::MutexGuard`/`RwLock` across `.await` in async code. Use an async-aware lock or split critical sections.
- Do not call blocking I/O or CPU-heavy loops directly on an async runtime thread; use `tokio::task::spawn_blocking` or a dedicated runtime.
- Do not add runtime type assertions as validation; use newtypes, parsing and explicit errors.
- Prefer standard library facilities before adding a crate. Review new dependencies for maintenance, license, security and feature scope.
- Document `unsafe` blocks with a `// SAFETY:` comment and test the invariant. Never use `unsafe` to bypass normal validation.
- Feature flags are additive for libraries; avoid mutually exclusive implicit features that break dependents.

## Verification commands

Run from the crate/workspace root; adapt for the project's pinned toolchain:

```bash
cargo check --all-targets
cargo test
cargo clippy --all-targets --all-features -- -D warnings
cargo fmt --check
cargo doc --no-deps
cargo tree --duplicates
```

For dependency security, check the project's policy and tooling (for example `cargo audit` when installed) and review `Cargo.lock` changes. Do not claim a tool ran if it is unavailable.

## Sources, archive gap and upgrades

- All guidance is grounded in official Rust/Cargo docs and linked practitioner material in [references/sources.md](references/sources.md). The repository's `stackoverflow/rozsazoltan/` archive contains **zero Rust-tagged questions** (verified), so this package intentionally has no `cases.md`; do not fabricate archived cases.
- Use the TMS Outsource Rust cheat sheet linked in [sources](references/sources.md) only as a quick reference. Resolve disagreements with the Rust Book, Reference or compiler.
- Before upgrading toolchains, editions, crates or Laravel Rust, follow [references/upgrading.md](references/upgrading.md).
- For system design with Rust services, combine this with the `architecture-designer` skill.
