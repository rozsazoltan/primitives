---
name: pestphp
description: "Use when writing, reviewing, debugging or upgrading Pest PHP tests in PHP or Laravel projects. Route authoring, Laravel feature and tenant isolation, and coverage, mutation, parallel, browser or CI work through the matching reference."
---

# Pest PHP

Inspect `composer.json`, `composer.lock`, `phpunit.xml`, `tests/Pest.php` and installed Pest/Laravel versions before using version-specific APIs. Preserve project conventions. Verified 2026-12-23: Pest 5.5.0 requires PHP ^8.4 and `phpunit/phpunit` ^13.4.7.

## Open only matching reference

Read one guide for the task; load another only when the work crosses areas. Do not load every reference.

| Task | Read |
| --- | --- |
| Writing tests, expectations, exceptions and datasets | [authoring](references/authoring.md) |
| Hooks, lifecycle and `Pest.php` configuration | [authoring](references/authoring.md) |
| Laravel HTTP/feature tests and database isolation | [Laravel integration](references/laravel.md) |
| Authentication, authorization and tenant negative tests | [Laravel integration](references/laravel.md) |
| Queues, jobs, mail, events, notifications, HTTP client and time fakes | [Laravel integration](references/laravel.md) |
| Parallel test databases and browser/Playwright boundary | [Laravel integration](references/laravel.md), [quality and tooling](references/quality-and-tooling.md) |
| Architecture tests and type coverage | [quality and tooling](references/quality-and-tooling.md) |
| Coverage, mutation testing, CI and Pest 4 to 5 upgrade | [quality and tooling](references/quality-and-tooling.md) |
| Sources, versions and access dates | [sources](references/sources.md) |
| Runnable standalone example and verification limits | [example](examples/README.md), [verifier](scripts/verify-examples.sh) |

## Security and privacy gate

- Isolate every test with dedicated test databases, generated factories and fresh state. Never use production data, dumps, real credentials, tokens or secrets in tests, reports, snapshots or logs.
- Include credible negative authorization cases: unauthenticated, wrong role, cross-tenant object and tenant list isolation. Assert the agreed 401/403/404 status and unchanged data.
- Use fakes for external services. For Laravel's HTTP client, call `Http::preventStrayRequests()` or fake every external request pattern so tests cannot reach real endpoints.
- Keep tests proportionate to risk: cover changed behavior and failure paths without building a full pyramid for a trivial change. Run focused tests, then the impacted suite.

## Working rules

1. State behavior, actor, input, expected response/state and denial cases before writing a test.
2. Use strict assertions (`toBe`) for identity and values. Use datasets for real input matrices, not duplicated tests. Inject clocks and IDs; avoid sleeps and order dependence.
3. For Laravel application design, queues, SQL or validation outside tests, use the `laravel` skill. Use `mariadb` for engine-specific SQL behavior and `architecture-designer` for cross-stack boundaries.
4. Run the formatter and static analysis relevant to the change. Report skipped checks, missing services and environment limits.
