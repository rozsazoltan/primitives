---
name: rust
description: Use whenever a task builds, reviews, debugs, profiles, or upgrades Rust/Cargo code, including CSV-to-MariaDB work and PHP-to-Laravel-Rust transitions. Route decisions through ownership, data, async, Cargo, and beta-framework guides.
---

# Rust

Inspect `Cargo.toml`, workspace manifests, `rust-toolchain.toml`, lockfile, and target before using edition- or version-specific APIs. Keep the project's toolchain and conventions.

## Route by task

Load only the matching guide. Use [sources](references/sources.md) for version-sensitive claims and [practitioner cases](references/practitioner-cases.md) for design trade-offs.

| Task | Read |
| --- | --- |
| Ownership, lifetimes, types, traits, errors | [ownership and errors](references/ownership-errors.md) |
| State transitions, borrow splits, fallible aggregation, snapshots, bounded fan-out | [development patterns](references/development-patterns.md) |
| Collections, threads, channels, Tokio/async | [data and concurrency](references/data-concurrency-async.md) |
| CSV transform, legacy schema, MariaDB sync, InnoDB or batch tuning | [MariaDB import](references/mariadb-import.md) |
| Cargo layout, features, modules, tests, docs, Clippy | [Cargo and quality](references/cargo-modules-testing.md) |
| PHP-to-Rust transition, Laravel Rust APIs, tasks, workflows, tests | [Laravel Rust](references/laravel-rust.md) |
| Complete library/CLI and Laravel Rust example | [worked example](references/examples.md) |
| Runnable examples, fixtures and offline checks | [examples](examples/README.md), [verify script](scripts/verify.sh) |
| Performance, shared state, cancellation, API or parser trade-offs | [practitioner cases](references/practitioner-cases.md) |
| Toolchain, edition, crate, or Laravel Rust upgrade | [upgrading](references/upgrading.md) |
| Reusable change brief | [task brief](assets/task-brief.md) |

## Decision workflow

1. Identify library, binary, workspace, or Laravel Rust app. Model types, ownership, and errors before implementation; prefer standard-library tools and explicit `Result`/`Option`.
2. For imports, profile first; define schema, key, batch/resource caps, and retry behavior. Stage, reconcile, then publish idempotently; scope every read and write to the authorized owner or tenant.
3. For Laravel Rust, stay in the beta framework when requested or already used. Check its current Rust requirement, Node/Git prerequisites, and generated docs. Explain the familiar Laravel operation first, then the Rust ownership, error, and async differences.
4. Avoid mechanical clones and `Arc<Mutex<_>>`; never `unwrap()` external input. Keep blocking I/O off executor threads and standard lock guards out of `.await`; bound fan-out and account for cancellation/timeouts. Document and test every `unsafe` invariant.
5. Cap bytes, records, allocation, and time; protect secrets and caller-controlled IDs. Review dependency and feature changes. Test malformed, oversized, unauthorized, and failure paths that apply.
6. Run focused checks, then project-required format, Clippy, tests, and docs. Report checks not run; do not treat missing tooling as a pass. For this skill's examples, `sh scripts/verify.sh` copies them to a temporary directory, uses `--offline --locked`, does not write the installed skill or a database, and leaves pinned Laravel Rust framework excerpts uncompiled; run those in a pinned framework app.

The archive has no Rust-tagged Stack Overflow cases; do not invent them. For system-design trade-offs, also load `architecture-designer`.
