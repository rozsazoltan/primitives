# Rust upgrade guide

Use when changing the Rust toolchain, edition, Cargo dependencies, Clippy/rustfmt settings or Laravel Rust version.

## 1. Record the baseline

Check `rust-toolchain.toml`/`rust-toolchain`, `Cargo.toml` (edition, rust-version/MSRV), `Cargo.lock`, CI matrix and crate dependencies.

```bash
rustc --version
cargo --version
cargo metadata --no-deps --format-version 1
cargo test
cargo clippy --all-targets --all-features -- -D warnings
cargo fmt --check
```

Fix or record existing failures before upgrading so regressions stay attributable.

## 2. Toolchain and edition

- Update the pinned toolchain with rustup (`rustup update` or the project's `rust-toolchain.toml`); verify the compiler version matches CI and the minimum supported Rust version policy.
- Rust editions are opt-in per package. For an edition migration, use `cargo fix --edition` from a clean, committed branch, then update `edition = "..."` in `Cargo.toml`, run `cargo fmt`, and carefully review changes (reserved keywords, temporary lifetimes, match ergonomics and prelude changes).
- Do not bump an edition solely because the compiler is new; coordinate with MSRV and downstream users.
- Read the official Rust release notes for the versions crossed. Run tests on both the old and new toolchain when compatibility matters.

## 3. Dependencies and Cargo

- Run `cargo update` in a dedicated branch and review `Cargo.lock`; use `cargo update -p <crate>` for targeted updates. Check changelogs and MSRV requirements of updated crates.
- Run `cargo tree --duplicates` and `cargo tree -e features` when dependency/feature resolution changes. Remove unused dependencies and redundant features.
- Re-check `unsafe`/FFI dependencies and native build requirements after upgrades; verify build scripts and offline builds in CI.
- Verify Clippy and rustfmt changes: new lints may surface real issues; fix them rather than blanket `allow` unless justified and commented.
- For library crates, run `cargo package --list` and `cargo publish --dry-run` when packaging behavior may have changed; check docs warnings and semver implications.

## 4. Laravel Rust upgrades

- Laravel Rust is beta and may make breaking changes before 1.0. Read the version-matched documentation bundled inside the `laravel-rust` crate, especially `docs/upgrade.md`, and the official upgrade page: https://laravel.com/rust/docs/upgrading .
- The docs state that each release bundles `docs/upgrade.md` and generated applications include `.agents/skills/upgrading-laravel-rust/SKILL.md`; use those as the authority for your installed version, not generic internet snippets.
- Upgrade `Cargo.toml`/`Cargo.lock` deliberately, apply every breaking change from each skipped release, update routes/handlers/models/workflows/middleware/frontend generated files as instructed, then run Clippy and the test suite.
- Rebuild frontend assets and run frontend type checks if the release updates the starter frontend or Vite setup.
- Test migrations and workflow changes against a disposable database; verify queue/scheduler/deployment configuration changes before production.

## 5. Upgrade checklist

- [ ] Baseline test/check results recorded.
- [ ] Toolchain/MSRV/CI matrix updated.
- [ ] Rust edition migration reviewed and formatted.
- [ ] Lockfile changes reviewed; duplicate/unused dependencies checked.
- [ ] Clippy, rustfmt, tests and docs pass with warnings denied.
- [ ] Laravel Rust bundled upgrade log and generated upgrade skill followed when applicable.
- [ ] Rollback/redeploy plan documented for services and databases.
