# Rust verified sources

## CSV and MariaDB

- [Andrew Gallant: CSV parsing and amortizing allocations](https://burntsushi.net/csv/), [csv::Reader::read_record](https://docs.rs/csv/latest/csv/struct.Reader.html#method.read_record).
- [MariaDB bulk loading](https://mariadb.com/docs/server/reference/sql-statements/data-manipulation/inserting-loading-data/load-data-into-tables-or-index/load-data-infile), [implicit commits](https://mariadb.com/docs/server/reference/sql-statements/transactions/sql-statements-that-cause-an-implicit-commit) and [ANALYZE FORMAT=JSON](https://mariadb.com/docs/server/reference/sql-statements/administrative-sql-statements/analyze-and-explain-statements/analyze-format-json).
- [Rick James: index design](https://mariadb.com/docs/server/ha-and-performance/optimization-and-tuning/optimization-and-indexes/building-the-best-index-for-a-given-select) and [Sergei Petrunia: InnoDB buffer pool reads](https://petrunia.net/2023/09/26/analyze-formatjson-now-shows-innodb-buffer-pool-reads/).

## Public APIs

For public response types and conditional reads: [OpenAPI 3.1.1](https://spec.openapis.org/oas/v3.1.1.html) and [HTTP preconditions](https://www.rfc-editor.org/rfc/rfc9110.html#section-13).

Access date: 2026-12-22. Links were fetched while building this skill. Versions came from toolchain/registry metadata on the same date. Always inspect the project's pinned Rust toolchain, edition and Cargo.lock before applying advice.

## User-supplied sources

- TMS Outsource Rust cheat sheet: https://tms-outsource.com/cs/rust-cheat-sheet/#rscs-basics (also attached as a PDF; content extracted and sampled). Secondary quick reference covering basics, ownership, errors, collections, traits, lifetimes, smart pointers, concurrency, async, Cargo and testing. It is not authoritative over the Rust Book/Reference.
- Laravel Rust installation: https://laravel.com/rust/docs/installation

## Official Rust and Cargo

- [`Clone` and shared data](https://doc.rust-lang.org/std/clone/trait.Clone.html); [`cargo test` target selection](https://doc.rust-lang.org/cargo/commands/cargo-test.html).
- [`Iterator::try_fold`](https://doc.rust-lang.org/std/iter/trait.Iterator.html#method.try_fold) and [`u32::checked_add`](https://doc.rust-lang.org/std/primitive.u32.html#method.checked_add).

- The Rust Programming Language (Rust 1.98+, edition 2024): https://doc.rust-lang.org/book/
  - Ownership: https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html
  - Enums and patterns: https://doc.rust-lang.org/book/ch06-00-enums.html
  - Error handling: https://doc.rust-lang.org/book/ch09-00-error-handling.html
  - Generics, traits, lifetimes: https://doc.rust-lang.org/book/ch10-00-generics.html
  - Closures and iterators: https://doc.rust-lang.org/book/ch13-00-functional-features.html
  - Concurrency: https://doc.rust-lang.org/book/ch16-00-concurrency.html
  - Async/await, futures, streams: https://doc.rust-lang.org/book/ch17-00-async-await.html
- Rust Reference: https://doc.rust-lang.org/reference/ ; Error Index: https://doc.rust-lang.org/error_codes/
- Rust API Guidelines: https://rust-lang.github.io/api-guidelines/
- Rust Style Guide: https://doc.rust-lang.org/style-guide/
- Clippy usage: https://doc.rust-lang.org/clippy/usage.html ; lints: https://doc.rust-lang.org/clippy/lints.html
- Cargo Book: https://doc.rust-lang.org/cargo/ ; guide https://doc.rust-lang.org/cargo/guide/ ; manifest https://doc.rust-lang.org/cargo/reference/manifest.html ; features https://doc.rust-lang.org/cargo/reference/features.html ; workspaces https://doc.rust-lang.org/cargo/reference/workspaces.html ; profiles https://doc.rust-lang.org/cargo/reference/profiles.html ; specifying dependencies https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html ; resolver https://doc.rust-lang.org/cargo/reference/resolver.html ; continuous integration https://doc.rust-lang.org/cargo/guide/continuous-integration.html
- Cargo Contributor Guide design principles: https://doc.crates.io/contrib/design.html
- Rustup book: https://rust-lang.github.io/rustup/
- RustSec advisory database: https://rustsec.org/
- Async Book: https://rust-lang.github.io/async-book/ ; Tokio tutorial https://tokio.rs/tokio/tutorial ; Tokio blog https://tokio.rs/blog

## Versions observed

- Installed toolchain: Rust 1.100.1; Cargo docs accordingly. Rust 1.100.1 release post: https://blog.rust-lang.org/2026/11/27/Rust-1.100.1/ ; Rust 1.100.0: https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/
- Laravel Rust requires Rust 1.99+ and is beta pre-1.0.

## Practitioners

Use the [worked decisions](practitioner-cases.md) to choose a reading by symptom. Prefer specific chapters and reproducible experiments over profile pages.

- Nicholas Nethercote and contributors, [The Rust Performance Book: Profiling](https://nnethercote.github.io/perf-book/profiling.html).
- Andrew Gallant (BurntSushi), [ripgrep benchmark methodology and implementation](https://burntsushi.net/ripgrep/).
- Mara Bos, [Rust Atomics and Locks, chapter 2](https://mara.nl/atomics/atomics.html).
- Yosh Wuyts, [Async Cancellation I](https://blog.yoshuawuyts.com/async-cancellation-1/). Check concrete semantics against Tokio's [JoinHandle](https://docs.rs/tokio/latest/tokio/task/struct.JoinHandle.html), [JoinSet](https://docs.rs/tokio/latest/tokio/task/struct.JoinSet.html) and [spawn_blocking](https://docs.rs/tokio/latest/tokio/task/fn.spawn_blocking.html).
- Alex Kladov (matklad), [Simple but Powerful Pratt Parsing](https://matklad.github.io/2020/04/13/simple-but-powerful-pratt-parsing.html).

- Niko Matsakis, baby steps: https://smallcultfollowing.com/babysteps/ ; "The borrow checker within": https://smallcultfollowing.com/babysteps/blog/2024/06/02/the-borrow-checker-within/
- Mara Bos: https://blog.m-ou.se/ ; Rust Atomics and Locks (free online): https://marabos.nl/atomics/
- Jon Gjengset, Rust for Rustaceans: https://rust-for-rustaceans.com/

## Laravel Rust (beta, official)

- Root: https://laravel.com/rust/docs
- Installation: https://laravel.com/rust/docs/installation
- Directory structure: https://laravel.com/rust/docs/structure
- Routing: https://laravel.com/rust/docs/routing
- Handlers: https://laravel.com/rust/docs/handlers
- Query builder: https://laravel.com/rust/docs/queries
- Models: https://laravel.com/rust/docs/models
- Model relationships: https://laravel.com/rust/docs/model-relationships
- Migrations: https://laravel.com/rust/docs/migrations
- Validation: https://laravel.com/rust/docs/validation
- Queues: https://laravel.com/rust/docs/queues
- Workflows: https://laravel.com/rust/docs/workflows
- Tasks: https://laravel.com/rust/docs/tasks
- HTTP client: https://laravel.com/rust/docs/http-client
- Authentication: https://laravel.com/rust/docs/authentication
- Testing: https://laravel.com/rust/docs/testing
- Deployment: https://laravel.com/rust/docs/deployment
- Upgrading: https://laravel.com/rust/docs/upgrading
- Taylor Otwell, "Introducing Laravel Rust" (2026-12-01): https://laravel.com/blog/introducing-laravel-for-rust

## Archive coverage

The repository's archived Stack Overflow snapshot (840 questions, 896 answers, checked 2026-12-22) contains **0 Rust-tagged questions**. Only two answer bodies mention Rust in an unrelated Tailwind/lightningcss context. This skill therefore has no `cases.md`; do not invent Rust archive cases.
