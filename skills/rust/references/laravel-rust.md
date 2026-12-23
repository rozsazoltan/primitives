# Laravel Rust (beta) integration

Use this guide when a project uses Laravel for Rust or when integrating Rust with a Laravel PHP application. Baseline checked 2026-12-22. **Laravel Rust is beta**: releases before 1.0 may include breaking API/configuration changes. Read the crate's version-matched docs and upgrade log before changing code; do not treat Laravel PHP idioms as drop-in equivalents.

The [runnable standalone example](../examples/laravel-rust/result-option.rs) uses std Rust only. The framework excerpts in this guide are **pinned to a Laravel Rust beta application** and are not standalone-compilable; the [examples README](../examples/laravel-rust/README.md) lists their app requirements and the boundary checked offline.

## From Laravel PHP to Rust

When the project chooses Laravel Rust, start with its conventions. Use the installed crate and generated application as the API reference. Explain only the language difference that matters to the task. For plain Rust work, use the framework analogy only if it clarifies the decision.

**Example request:** “My PHP action returns an empty result if there is no matching slot. How do I handle that in Rust?”

**Expected decision:** preserve the difference between no authorized match and a failed query. In PHP, a successful `first()` can return `null` while a database error throws. In Rust, a repository can express the two outcomes as `Result<Option<Slot>, E>`. Check the driver's actual return type before adapting it. This standalone example shows the mapping, not a framework signature:

Runnable standalone example: [result-option.rs](../examples/laravel-rust/result-option.rs). It uses no framework types and is checked offline by `scripts/verify.sh`.

`?` propagates a failure. `map` moves the owned string out of a matching row without cloning it. The HTTP handler can now map a missing scoped record to `404` and handle an outage separately without exposing database details. Calling `.ok().flatten()` would hide the outage as a missing record.

## What it is

- Taylor Otwell's announcement describes Laravel Rust as Laravel's full-stack philosophy reimagined in idiomatic Rust, built on Axum and Tokio, with routing, middleware, sessions, authentication, typed validation, models, queues, durable workflows, mail, broadcasting, Inertia and testing helpers.
- It is not a blind port. The framework uses compile-time typed models/input and Rust's ownership model for guardrails.
- Installation requirements per current docs: Rust 1.99 or later, Node.js, and Git. Inspect `Cargo.toml` and the generated app docs for the actual pinned versions and database driver.

## Project structure (from official docs)

Key paths in a generated application:

```text
Cargo.toml            # package name, dependencies, Cargo features (database driver)
build.rs              # triggers rebuilds when migrations are added
.env                  # environment configuration (database URL, keys)
package.json          # frontend assets/scripts
vite.config.ts        # frontend build and lint/format config
database/migrations/  # schema migrations
resources/js/         # Inertia/React/TS frontend (assets)
resources/views/      # root HTML view
src/app.rs            # configure: migrations, providers, auth guard, routes, middleware
src/main.rs           # serve or run a console command
src/routes/           # web.rs (stateful/session/Inertia), api.rs (/api prefix), channels.rs
src/http/handlers/    # async request handlers, one module per resource
src/http/middleware/  # middleware including HandleInertiaRequests
src/models/           # #[model] structs, one per file
src/workflows/        # durable #[workflow] definitions
src/lib.rs            # declares app modules; tests depend on the app crate as `app`
src/testing.rs        # test bootstrap and overrides
tests/                # integration tests; each file is a separate crate
```

- Keep `[lib] name = "app"` (or the generated convention); Laravel and tests refer to your code as `app::...`.
- Integration tests in `tests/` compile as separate crates and need public modules in `src/lib.rs`. The generated setup reads `.env.testing` or `.env`, applies test overrides, enables database refresh and (per current docs) expects the configured test database (the generated docs mention PostgreSQL).

## Routes and handlers

Routes are registered in `src/routes/*.rs` and point to async handlers:

Pinned Laravel Rust beta excerpt: [framework/routes.rs](../examples/laravel-rust/framework/routes.rs).

Handlers use typed input and validation attributes instead of untyped request arrays:

Pinned Laravel Rust beta excerpt: [framework/input-validation.rs](../examples/laravel-rust/framework/input-validation.rs).

- Read the validation docs for arrays, enums, IDs, file uploads, authorization rules and custom messages before extending this pattern.
- Extract `Valid(input): Valid<NewPost>` in `store`. Derive the author ID from the authenticated context, authorize publication, and pass the allowed fields to a bound SQL insert. Return a typed response or Inertia page. Put reusable domain logic outside HTTP handlers.
- Inertia pages are rendered with typed props; see `laravel::inertia` and the generated frontend conventions.

## Document a public API for JS/Vue

Define a response type separate from database rows. Select only permitted fields; omit internal IDs, tenant keys and schema metadata. Document a bounded page in [OpenAPI](https://spec.openapis.org/oas/v3.1.1.html), including permissions, ordering, cursor expiry, error codes, cache rules and examples. Avoid serializing a database integer into a JS number when it can exceed the safe range.

For `GET /v1/availability?limit=20`, an example shared with PHP is `{"items":[{"id":"s_8","startsAt":"2026-12-23T09:00:00Z"}],"next":null}`. Validate `1..=50` before querying, use a stable tie-breaker and cap serialized bytes too. Check the actual JSON with the JS parser: a missing `next` differs from `null`. Authorize before returning `304`; an offline snapshot is never evidence that a slot is still available.

Keep the wire contract stable across crate changes. This example returns `422` for an out-of-range limit. Compare one common success and the highest-risk failure against the PHP implementation. Use a parity fixture instead of duplicating every framework test.

## Start with the SQL result

Port the contract, not the PHP object graph. For a dashboard count use the [Rust query builder](https://laravel.com/rust/docs/queries), not a vector of rows followed by `.len()`. The beta documentation uses `db::table("users").count().await?` for an unfiltered count. In an application add the same authorized tenant and visibility filters as on the PHP side **before** aggregating. Use typed projections for lists and preserve unique constraints and transaction boundaries for writes.

Compare both implementations on an empty tenant, multiple child rows, a concurrent claim and a retried job. Normalize missing values, integer widths and UTC timestamps before comparing outputs. Measure pool wait separately from SQL execution and decoding. Async waits do not remove a table scan. See [the replay experiment](practitioner-cases.md).

## Schema and existing applications

Add a migration rather than editing one that already ran. Derive join keys and cardinality from the actual schema. When replacing existing `#[model]` code, inventory filtering, authorization, hooks and timestamps before switching to SQL. Compare empty, missing and duplicate-child cases. A typed projection cannot detect the wrong join multiplicity.

## Queues, tasks and durable workflows

- Use `laravel::queue` for queued work. Use `laravel::task` for concurrent/background work instead of raw `tokio::spawn`: the docs state Laravel's task helpers propagate application context and tracing spans, so `resolve`, config, HTTP client and logging keep working.
- `task::try_join!` runs independent operations concurrently, returns outputs in order and short-circuits on the first error. Limit concurrency for large fan-out and keep blocking work off runtime threads.

Pinned Laravel Rust beta excerpt: [framework/tasks.rs](../examples/laravel-rust/framework/tasks.rs).

- For multi-day/multi-step processes (onboarding, reminders, waits for webhooks), use durable workflows instead of chaining sleeps/jobs manually:

Pinned Laravel Rust beta excerpt: [framework/workflow.rs](../examples/laravel-rust/framework/workflow.rs).

The methods referenced inside `run.step(...)` are application step methods; check the workflow docs for their accepted signatures and rules for changing a workflow with runs in flight. Each step is persisted and resumed across sleeps, webhooks, deploys and worker restarts.

## Testing and deployment

- Integration tests use `laravel::testing::prelude::*` and `#[laravel::test]`; requests run through the full middleware/routing/handler stack without binding a network port.

Pinned Laravel Rust beta excerpt: [framework/tests.rs](../examples/laravel-rust/framework/tests.rs).

- Use response assertions (`assert_see`, `assert_cookie`, JSON macros, status helpers) and database refresh as documented. The testing module also supports faking workflow starts and running workflows in tests.
- Deployment docs cover building a production binary, environment configuration, graceful shutdown, load balancers, health checks and running migrations/queues; read the version-matched docs before changing server settings.
- Every release bundles version-matched docs and an upgrade log (`docs/upgrade.md` inside laravel-rust) and generated apps include an upgrading skill. For upgrades, read those first; do not rely on training-memory APIs.

## Beta guardrails

- Pin the laravel-rust version and commit `Cargo.lock`. Review changelog/upgrade guide for every bump; beta releases may break APIs/configuration.
- Run `cargo fmt --check`, `cargo clippy --all-targets --all-features -- -D warnings`, `cargo test`, and your frontend build/type-check.
- Keep custom Rust domain crates independent of framework types where practical so changes to beta APIs do not ripple through core logic.
- Do not copy Laravel PHP code into Rust; use idiomatic Rust types, explicit errors and typed validation.
