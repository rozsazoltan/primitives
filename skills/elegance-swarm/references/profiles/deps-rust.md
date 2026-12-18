# Rust dependency manifest profile

## Scope

Inspects `Cargo.toml` only. `Cargo.lock` and `target/` are excluded and never hand-edited.

## Inspect

- Unused direct dependencies with concrete evidence from source/feature/cfg/config search (for example a `cargo machete` result when available).
- Duplicate dependency declarations, stale comments in the manifest, misnamed local workspace entries or unused local feature flags with evidence.

## Protect

- All dependency/workspace/feature/profile/edition/rust-version changes are `confirm` or `issue`; dependency removals and upgrades are never `auto`.
- Confirm optional dependencies, `cfg`-gated code, build scripts, proc macros, workspace inheritance and feature unification before calling a dependency unused.
- Never edit `Cargo.lock`, run `cargo add`/`cargo remove`/`cargo update`, install toolchains or change MSRV automatically.
- Preserve comments explaining feature/target/platform constraints and public crate metadata unless proven stale.
