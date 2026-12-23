# Rust examples

These files are the canonical source for the skill's worked examples. Reference guides link here instead of duplicating code.

| Example | Status | Notes |
| --- | --- | --- |
| [Inventory library and CLI](inventory/) | Runnable, std-only | Edition 2024. Unit, integration and doc tests plus a stock-file CLI. |
| [Bounded async](bounded-async/) | Runnable with cached Tokio | Optional deadline wrapper around the inventory loader and bounded `JoinSet` fan-out. Kept separate so the inventory package stays dependency-free. |
| [Development patterns](patterns/) | Runnable standalone files | Five std-only files; compile each with `rustc --edition=2024 --test`. |
| [MariaDB CSV transform](mariadb-import/) | Runnable with cached `csv 1.4.0` | CSV fixture and expected TSV. SQL files are manual fixtures for a disposable database. |
| [Laravel Rust](laravel-rust/) | Split: runnable standalone + pinned framework excerpts | `result-option.rs` is std-only. `framework/` requires a **pinned Laravel Rust beta app** and is not standalone-compilable. |

## Offline verification

From the skill root, run:

```sh
sh scripts/verify.sh
```

The script copies `examples/` into a temporary directory and runs Cargo, `rustc` and `rustfmt` there. It uses `--offline --locked`, never installs dependencies, never writes into the installed skill and never connects to or writes a database. It requires a Rust toolchain with `rustfmt` and Clippy, plus cached locked crates for the Tokio and CSV examples; a missing cache fails instead of downloading. The SQL fixtures are not executed by the script.

## Runnable vs pinned framework

The inventory, bounded async, development-pattern, CSV and `result-option.rs` examples are checked Rust source. They run with the locked dependency versions in each `Cargo.lock` or with `rustc`.

The files under [laravel-rust/framework](laravel-rust/framework/) are excerpts for a Laravel Rust beta application pinned by that application. They depend on the framework's generated app, prelude, macros and version-matched documentation; do not copy them into a bare Cargo package. Follow the pinned framework version and its bundled upgrade guide. See [Laravel Rust README](laravel-rust/README.md).
