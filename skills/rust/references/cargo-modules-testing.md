# Rust Cargo, modules, testing and quality

Use this guide for project layout, dependencies, features, workspaces, docs and verification. Cargo is the canonical Rust workflow; its contributor guide prioritizes a canonical workflow and backward-compatible behavior, and notes Cargo is not a general-purpose build tool.

## Project and module layout

- A package has `Cargo.toml`; `src/lib.rs` defines a library crate, `src/main.rs` a binary crate. A package can have both. Use `src/bin/name.rs` for extra binaries.
- Keep modules cohesive and small: `mod foo;` looks for `src/foo.rs` or `src/foo/mod.rs`. Re-export the stable public surface from `lib.rs` (`pub use ...`).
- Public items need docs and a deliberate API surface. In Laravel Rust, integration tests import your app through the `app` library crate, so modules must be `pub` in `src/lib.rs`.
- Use `cargo new --lib`/`cargo new --bin` and `cargo init` rather than hand-building manifests. Commit `Cargo.lock` for applications/services; follow the repository policy for libraries and workspaces (commit locks in CI-reproducible projects unless the team decides otherwise).
- Workspaces share a target directory and lockfile; specify shared `[workspace.dependencies]` and package metadata, and avoid duplicate dependency versions. `cargo tree --duplicates` reveals them.

```toml
[package]
name = "inventory"
version = "0.1.0"
edition = "2024"

[dependencies]
# prefer the standard library; add crates only for a concrete need

[dev-dependencies]
# test-only helpers
```

## Features and dependencies

- Declare features in `[features]`; keep them additive. Avoid features that change public API semantics in incompatible ways or require unrelated optional dependencies.
- Use `default = [...]` sparingly; library users should not be forced into heavy runtime features. Check `cargo tree -e features` when debugging.
- Pin/ranges in `Cargo.toml`: use compatible semver ranges (for example `serde = "1"`), commit the resolved lockfile and review lockfile changes in PRs. Do not copy version numbers from old blog posts; check current releases/security advisories.
- Use `default-features = false` to request a smaller dependency. Another dependency may still enable defaults through [feature unification](https://doc.rust-lang.org/cargo/reference/features.html#feature-unification). Inspect `cargo tree -e features -i <dependency>` before claiming a feature is absent.
- Profiles (`[profile.release]`, dev/test overrides) belong to workspace/application control; do not hide correctness or security changes in profile tweaks.

## Modules, visibility and macros

- Default to private; expose `pub(crate)` for internal sharing and `pub` only for the intended contract.
- Use `pub mod prelude` in a library to offer convenient imports without glob-exporting internal modules.
- Avoid re-exporting huge dependency surfaces from your crate; it couples your API and docs to theirs.
- Declarative macros (`macro_rules!`) are preferred for small syntax sugar; derive/procedural macros require extra tooling and should be isolated.
- `cargo expand path::to::module` (when installed) helps inspect macro output; do not add it as a build dependency.

## Testing and documentation

- Unit tests live next to code under `#[cfg(test)] mod tests { ... }` and can access private items.
- Integration tests live in `tests/*.rs`, compile against the public crate API and each file is a separate crate. Test the public contract here.
- Use `assert!`, `assert_eq!`, `assert_ne!` with meaningful messages. Add `#[should_panic(expected = "...")]` when testing panics; add `#[ignore = "reason"]` for expensive/environmental tests, not to hide failures.
- Use doc tests in public API docs (`///` examples run by `cargo test`); `cargo doc --open` builds docs, `cargo doc --no-deps --document-private-items` can help internal review.
- Exercise error paths and boundary values, not just the happy path. For async code, use `#[tokio::test]` only when the project already depends on Tokio.

```rust
pub fn checked_add(left: u32, right: u32) -> Result<u32, &'static str> {
    left.checked_add(right).ok_or("quantity overflow")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn adds_small_numbers() {
        assert_eq!(checked_add(2, 3), Ok(5));
    }

    #[test]
    fn reports_overflow() {
        assert!(checked_add(u32::MAX, 1).is_err());
    }
}
```

## Quality and CI checks

```bash
cargo fmt --check
cargo clippy --all-targets --all-features -- -D warnings
cargo test --all-targets --all-features
cargo test --doc --all-features
cargo doc --no-deps
cargo tree --duplicates
```

- For libraries, run doctests separately when using [`--all-targets`](https://doc.rust-lang.org/cargo/commands/cargo-test.html). Omit `--doc` for binary-only packages. Check default and minimum supported features separately; an all-features build can hide missing feature gates.
- Run fmt/clippy/test on the pinned toolchain; include an MSRV (minimum supported Rust version) job if the project promises one. `cargo fmt` fixes formatting; `cargo clippy` lints; fix warnings rather than allow-listing by default.
- Treat compiler warnings as failures in CI where practical. `RUSTFLAGS="-D warnings"` is useful but may affect build caching; Clippy `-D warnings` is a common baseline.
- Review `Cargo.lock` diff; check advisory databases (RustSec) as part of the dependency policy. Add `cargo audit`/similar only if the project approves and installs it.
- Keep build scripts (`build.rs`) deterministic, offline-safe and narrowly scoped; a build script runs on the build machine and should not perform network access or write outside `OUT_DIR`.

## Library API and release hygiene

- Follow the Rust API Guidelines (naming, error traits, `From`/`Default`, `Send`/`Sync`, debug output, feature additive semantics). Public API changes need semver discipline; breaking changes require a major version (or a documented pre-1.0 policy).
- Document `# Errors`, `# Panics` and `# Safety` where applicable. Avoid leaking internal types in public signatures; use `impl Trait` or exported wrapper types.
- Publish from a clean tree after `cargo package --list` and `cargo publish --dry-run` (when publishing) and verify the packaged crate includes README/license files.
- Record notable changes in the project changelog and upgrade notes.
