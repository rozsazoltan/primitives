# Worked Rust example: inventory library and CLI

A std-only Cargo package with a small typed domain, explicit errors, iterator-based loading, unit/integration/doc tests, and a separate Tokio package with an optional async extension. It compiles as a library and a binary; replace the sample data path with real application input.

The runnable files live under [examples/](../examples/README.md). This guide explains how they fit together; it links to the canonical source instead of duplicating code.

## Contents

- [Layout](#layout)
- [Cargo.toml](#cargotoml)
- [Library code](#library-code)
- [Integration tests](#integration-tests)
- [Optional async extension](#optional-async-extension)
- [Laravel Rust beta slice](#laravel-rust-beta-slice)
- [Verification](#verification)
- [Upgrade exercise](#upgrade-exercise)

## Layout

- [Cargo.toml](../examples/inventory/Cargo.toml)
- [stock.csv](../examples/inventory/stock.csv)
- [src/error.rs](../examples/inventory/src/error.rs)
- [src/lib.rs](../examples/inventory/src/lib.rs)
- [src/main.rs](../examples/inventory/src/main.rs)
- [src/stock.rs](../examples/inventory/src/stock.rs)
- [tests/inventory.rs](../examples/inventory/tests/inventory.rs)

## `Cargo.toml`

[The manifest](../examples/inventory/Cargo.toml) uses package `inventory`, edition 2024 and no dependencies: it is the std-only example. Add a crate only for a concrete need and verify its current MSRV. The optional Tokio extension is isolated in the separate [bounded-async package](../examples/bounded-async/Cargo.toml) so the inventory crate stays dependency-free.

## Library code

- [src/lib.rs](../examples/inventory/src/lib.rs) exposes the typed module surface and carries the runnable doc example.
- [src/error.rs](../examples/inventory/src/error.rs) defines `InventoryError`, its user-facing messages and its `std::error::Error`/`From` wiring.
- [src/stock.rs](../examples/inventory/src/stock.rs) normalizes SKUs, applies checked movements and streams bounded input; its unit tests cover normalization, failures, duplicate keys, limits and physical line numbers.
- [src/main.rs](../examples/inventory/src/main.rs) is the CLI entry point. It loads a CSV path (default `stock.csv`), ships two units of `WIDGET-1` and exits with status 1 after printing an explicit error. [stock.csv](../examples/inventory/stock.csv) is its sample input.

## Integration tests

[The integration test file](../examples/inventory/tests/inventory.rs) exercises the public API: receive/ship across a typed movement and rejection of an insufficient ship without changing stock.

## Optional async extension

The optional extension is in the [bounded-async package](../examples/bounded-async/) so the inventory package remains std-only. That package adds Tokio and wraps the blocking loader in [src/inventory_deadline.rs](../examples/bounded-async/src/inventory_deadline.rs). [Tokio integration tests](../examples/bounded-async/tests/tokio_examples.rs) cover blocking-work offload and the inventory deadline wrapper; the same package also holds the [bounded `JoinSet` fan-out example](../examples/bounded-async/src/bounded_tasks.rs) from [development patterns](development-patterns.md).

A timeout stops waiting; it does not stop a `spawn_blocking` closure that has started. Keep blocking work bounded or add cooperative cancellation when the work must stop.

This keeps blocking filesystem work off the async reactor and propagates errors instead of panicking. For concurrent independent operations, use `tokio::join!`/`try_join!` or Laravel Rust's `task::try_join!` in a Laravel Rust app; bound fan-out.

## Laravel Rust beta slice

For an operations-only global metric, aggregate in SQL instead of loading model rows. This assumes the existing route enforces operator authorization and counts every row visible to its database connection; it does not apply tenant or soft-delete filters. The scalar result bounds application-side data, but `COUNT` may still scan rows. See the [Laravel Rust query docs](https://laravel.com/rust/docs/queries) and the [pinned framework excerpt](../examples/laravel-rust/framework/query-builder-count.rs) in the examples directory.

That excerpt is **pinned to a Laravel Rust beta application**; it is not standalone-compilable. Read the version-matched generated docs and its bundled upgrade guide before adapting it.

## Verification

From the skill root, run:

```sh
sh scripts/verify.sh
```

The script copies the examples to a temporary directory and checks the inventory package (`cargo fmt --check`, offline Clippy, unit/integration/doc tests, docs build and CLI run), the async package, the MariaDB CSV fixture, the five standalone development patterns and the runnable Laravel Rust standalone example. It uses `--offline --locked`, never installs dependencies, never writes into the installed skill and does not execute SQL or connect to a database. Cached locked dependencies are required for the Tokio and CSV packages.

Expected behavior: the inventory unit, integration and doc tests pass; the CLI ships 2 units from `widget-1` and prints the remaining and total counts; an invalid line produces an explicit error and exit code 1. [examples/README.md](../examples/README.md) records the verified fixture outputs and the framework boundary.

## Upgrade exercise

Change the edition or update a dependency only in a branch; run the commands above using [upgrading.md](upgrading.md). For Laravel Rust, follow the bundled `docs/upgrade.md` and the generated upgrading skill rather than guessing from old examples.
