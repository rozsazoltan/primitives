---
name: laravel
description: Use whenever a task builds, reviews, debugs, tests, or upgrades a Laravel/PHP application. Route work through SQL-first data access, HTTP/security boundaries, durable effects, and project checks; use the Rust skill for PHP-to-Laravel-Rust work.
---

# Laravel

Inspect `composer.json`, the lockfile, app structure, and installed docs before using version-specific APIs. Preserve existing conventions unless the task asks for a refactor.

## Route by task

Read only the matching guide. Use official docs and named practitioners as evidence; treat archived cases as leads, not authority.

| Task | Read |
| --- | --- |
| Modules, framework lifecycle, container, boundaries | [architecture](references/architecture.md) |
| SQL, query plans, aggregates, migrations, transactions, model-loop replacement | [SQL and data](references/sql-and-data.md) |
| Routes, validation, authorization, Blade, API contracts | [HTTP and security](references/http-validation-security.md) |
| Jobs, events, Pest, static analysis, deployment | [queues and quality](references/queues-testing-quality.md) |
| End-to-end feature with code and tests | [worked example](references/examples.md) |
| Booking, SQL-first import and offline verification files | [project overlay](examples/README.md), [verification script](scripts/verify-examples.sh) |
| Upgrade framework, PHP, or test tooling | [upgrading](references/upgrading.md) |
| Current sources and version evidence | [sources](references/sources.md) |
| Historical Stack Overflow symptoms | [case index](references/cases.md) |
| Capture a task contract before implementation | [work brief](assets/task-brief.md) |

## Decision workflow

1. Define the behavior, actor, response, data shape, and failure cases. For data work, start with result grain, constraints, and access path; prefer bound set-based SQL over hydrating models to filter, join, aggregate, or update.
2. Derive tenant identity from authenticated membership. Preserve ownership and tenant predicates, soft deletes, and audit writes. Keep controllers thin; validate at ingress, use validated input, authorize each object, and place domain work in an action or service.
3. Keep related writes in one transaction. Use constraints and conditional writes for races; use an outbox with idempotent retries for required effects, and `afterCommit()` only for best-effort work.
4. Bound request, batch, query, and retry work. Bind values, allowlist dynamic identifiers, escape Blade output, and keep secrets out of source, logs, and errors. Add migrations instead of editing deployed ones; keep rollback meaningful.
5. Prefer the existing structure and a modular monolith. Test the changed behavior and credible denials/failures; run focused project tests, formatting, and static analysis. Use disposable data for destructive checks.

For PHP-to-Laravel-Rust work, switch to the `rust` skill's `references/laravel-rust.md`. Load `architecture-designer` for cross-stack boundaries and Tailwind CSS for styling.
