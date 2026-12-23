# Rust testing example

[rust-testing-demo](rust-testing-demo/) is a small, runnable Cargo package that demonstrates the core patterns from the guides:

| Layer | File | What it shows |
| --- | --- | --- |
| Unit tests | [src/lib.rs](rust-testing-demo/src/lib.rs) | `#[cfg(test)]` module testing a private helper and error cases |
| Integration tests | [tests/public_api.rs](rust-testing-demo/tests/public_api.rs) | Public API test with a fixture and shared helper |
| Shared test helper | [tests/common/mod.rs](rust-testing-demo/tests/common/mod.rs) | `tests/common/mod.rs` is not compiled as a test crate |
| Doc tests | [src/lib.rs](rust-testing-demo/src/lib.rs) | Runnable crate and item documentation examples |
| Property tests | [tests/properties.rs](rust-testing-demo/tests/properties.rs) | Bounded `proptest` strategies, invariants and shrinking |
| Fixture | [tests/fixtures/sample.txt](rust-testing-demo/tests/fixtures/sample.txt) | Embedded, deterministic test input |

The package is edition 2024 and pins `proptest = "=1.12.0"` in [Cargo.toml](rust-testing-demo/Cargo.toml). [Cargo.lock](rust-testing-demo/Cargo.lock) is committed. No `target/`, `vendor/` or generated regression directory is kept in the package.

## Verify offline

From the skill root, run:

```sh
sh scripts/verify.sh
```

Requirements and behavior:

- A Rust toolchain with `cargo`; `cargo fmt --check` and `cargo clippy` also run when those tools are available, otherwise the script prints a clear skip.
- An existing Cargo registry cache in `CARGO_HOME` (default `$HOME/.cargo`) containing `proptest 1.12.0` and its locked dependencies. Set `CARGO_HOME=/path/to/cache` to use a specific cache. The script never downloads, installs or populates missing crates; it fails with a clear message and nonzero exit.
- The script copies `examples/` into a scratch directory under `${TMPDIR:-/tmp}`, sets `CARGO_TARGET_DIR` inside that scratch directory, and removes it on exit. It never writes into this skill package or a database.
- All Cargo commands use `--offline --locked` for tests and Clippy, so `Cargo.lock` must be exact and the cache must already contain every crate.
- The script runs `cargo test --offline --locked`, which executes the unit, integration, doc and property tests. It does not compile fuzz targets or run mutation testing.

## Verification boundary

Only this package is compiled and executed by the verifier. Code snippets in the reference guides for Tokio async tests, advanced property tests, cargo-fuzz targets, cargo-mutants, LLVM coverage and CI are illustrative and are not compiled or executed. `cargo-fuzz`, `cargo-mutants`, Tokio and LLVM coverage tools are not installed by this package.
