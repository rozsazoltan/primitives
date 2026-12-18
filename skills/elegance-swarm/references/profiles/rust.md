# Rust profile

## Check hints

`cargo test`, `cargo clippy --all-targets`, `cargo fmt --check`; use only the commands the repository actually uses and never install toolchains or crates.

## Inspect

- Unused private functions, dead local helpers and duplicated private logic with identical behavior.
- Redundant comments that restate obvious expressions; keep `// SAFETY:` comments, invariants, ordering comments, `#[allow(...)]` reasons, public rustdoc and examples.
- Unnecessary local complexity that can be deleted without changing types, ownership, error handling, traits or public API.

## Protect

- Public/exported items, trait impls, proc macros, FFI/unsafe blocks and `cfg` attributes: never auto-change.
- Preserve `unsafe` invariants, panic/error behavior, lifetimes and validation even when code looks shorter without them.
- Cargo.toml and Cargo.lock belong to `deps-rust`; lockfiles and dependency upgrades are never edited here.
- Tests with unique regression, edge, concurrency or safety coverage stay; test duplication is confirm/issue.
