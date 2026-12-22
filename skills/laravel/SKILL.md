---
name: laravel
description: Use when building, reviewing, debugging, testing or upgrading Laravel PHP applications. Covers SQL-first data access, slow queries, batch processing, migrations, validation, security, queues, Pest and deployment, grounded in official docs and named practitioners with a worked booking API.
---

# Laravel

Baseline checked 2026-12-22: Laravel PHP 13.x docs, PHP 8.5, Pest 5.5, PHPStan 2.4 and Larastan 3.16. Read the project's `composer.json`, lockfile and installed docs before applying version-specific APIs. Preserve an existing application's structure unless the task includes a deliberate refactor.

## Core stance

Use Laravel for HTTP, validation, authorization, dependency injection, jobs and tests. Design application data access as set-based SQL with bindings, expressed through `DB::table()` or parameterized statements. Define the result grain, constraints and access path before writing PHP. Avoid hydrating models to filter, join, aggregate or update rows. Preserve existing behavior when replacing a legacy query, including tenant scopes, soft deletes and audit writes.

- Prefer a modular monolith with clear module ownership until independent deployment, scaling, compliance or team ownership genuinely requires a service boundary.
- Keep controllers thin: validate at the HTTP edge, authorize at the policy boundary, run domain work in an action or service, and return a resource or view.
- Distinguish visibility from durability. When a committed change must produce an effect, write the outbox entry in the same transaction and make retries idempotent.
- Treat security as a design constraint: validate input, authorize every record access, escape output, and bind SQL parameters.
- Encode architectural rules as Pest architecture tests so people and agents cannot quietly drift.

## Choose the load path

Read only the row that matches the current task; do not preload every reference. Official Laravel/PHP docs and named practitioners are the first authority; the archived cases are an optional lookup for recurring symptoms.

| Task | Read first |
| --- | --- |
| New module, folder layout, container, providers, boundaries | [references/architecture.md](references/architecture.md) |
| SQL, query plans, aggregates, high-volume replays, migrations, transactions, replacing model loops | [references/sql-and-data.md](references/sql-and-data.md) |
| Routes, controllers, Form Requests, validation, auth, Blade, API responses | [references/http-validation-security.md](references/http-validation-security.md) |
| Jobs, events, scheduling, Pest tests, static analysis, deployment | [references/queues-testing-quality.md](references/queues-testing-quality.md) |
| Complete working feature with code and tests | [references/examples.md](references/examples.md) |
| Upgrading Laravel, PHP, Pest or supporting packages | [references/upgrading.md](references/upgrading.md) |
| Verified links and evidence behind this skill | [references/sources.md](references/sources.md) |
| Optional archive lookup: historical Stack Overflow cases | [references/cases.md](references/cases.md) |

## Working loop

1. Inspect `composer.json`, `.env.example`, `bootstrap/app.php`, `routes/`, `app/`, migrations and the test setup. Check installed versions before matching code to a version.
2. Define the observable behavior and the boundary: HTTP validation, authorization, persistence, queued work, response shape and failure behavior.
3. Put each concern in its conventional home. Use existing application conventions; if none exist, follow Laravel's defaults.
4. Implement the smallest complete slice and its tests. Feature tests cover the HTTP pipeline and database; unit tests cover branching domain logic; architecture tests cover structural rules.
5. Run focused tests first, then the relevant static analysis and formatting checks. Inspect the diff and report anything not run.

## Non-negotiables

- Never trust request data: validate with Form Requests or explicit validators, then use `validated()`.
- Never rely on authentication alone; enforce authorization and include ownership or tenant predicates in the query.
- Do not edit migrations already applied in shared environments; add a migration and keep `down()` meaningful.
- Group related writes in one transaction. Use `afterCommit()` for best-effort work that needs committed data, and an outbox for required delivery.
- Escape Blade output with `{{ }}`. Reserve `{!! !!}` for sanitized, trusted HTML.
- Bind values and allowlist dynamic identifiers. Never concatenate request input into SQL or raw Blade templates.
- Keep secrets in the environment and configuration, never in source or committed `.env` files.
- Do not leave `dd`, `dump`, `ray` or debug output in production paths.

## Default verification commands

Run from the project root; adapt to the repository's scripts:

```bash
php artisan route:list --except-vendor
php artisan test --filter=Booking
php artisan test
./vendor/bin/pint --test
./vendor/bin/phpstan analyse
```

Add `composer validate --no-check-publish`, `php artisan migrate:fresh --seed` in disposable environments, and `php artisan config:clear` after changing cached configuration. Never run destructive database commands against shared data.

## Upgrade and citation rules

- Match the installed major version first. Read [references/upgrading.md](references/upgrading.md) before changing framework, PHP or test tooling versions.
- Verify claims against [references/sources.md](references/sources.md) first: current official docs, release notes and named practitioners outrank historical answers. Use [references/cases.md](references/cases.md) only as a supplemental lead and check the installed version before applying it.
- For architecture trade-offs across Laravel, Vue, Rust and TypeScript, also load the `architecture-designer` skill.
- For styling concerns, use the Tailwind CSS skill when installed; this skill stays focused on Laravel PHP.
