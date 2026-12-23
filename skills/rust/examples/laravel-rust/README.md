# Laravel Rust examples

## Runnable standalone example

[`result-option.rs`](result-option.rs) maps a database lookup into `Result<Option<T>, E>` without confusing absence with failure. It has no framework dependency and runs with:

```sh
rustc --edition=2024 result-option.rs -o /tmp/result-option
/tmp/result-option
```

The assertions in `main` cover a found row, no matching row and an operational error.

## Pinned Laravel Rust beta excerpts

Everything under [`framework/`](framework/) is a **pinned-framework** excerpt from [Laravel Rust integration](../../references/laravel-rust.md). These files are not standalone-compilable and are not built by `scripts/verify.sh`.

They require a Laravel Rust beta application with its framework version pinned in `Cargo.toml`/`Cargo.lock`, the generated app layout and version-matched bundled docs. Current official requirements described in the guide include Rust 1.99 or later, Node.js and Git; the generated test setup expects its configured test database. Beta releases can change APIs and configuration. Read the pinned crate's docs and bundled `docs/upgrade.md` before adapting an excerpt.

| File | Role in a pinned app |
| --- | --- |
| [`framework/routes.rs`](framework/routes.rs) | Route registration in `src/routes/`. |
| [`framework/input-validation.rs`](framework/input-validation.rs) | Typed request input and validation attributes. |
| [`framework/tasks.rs`](framework/tasks.rs) | Concurrent independent queries with `task::try_join!`. |
| [`framework/workflow.rs`](framework/workflow.rs) | Durable workflow step/sleep shape; referenced application methods belong to the app. |
| [`framework/tests.rs`](framework/tests.rs) | Application HTTP test using the testing prelude. |
| [`framework/query-builder-count.rs`](framework/query-builder-count.rs) | SQL aggregate in an authorized handler context. |
