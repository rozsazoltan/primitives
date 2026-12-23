# Laravel architecture

Use this guide when choosing boundaries, organising a feature, or reviewing whether an application follows Laravel's grain.

## Start from the framework's philosophy

[Taylor Otwell's Laravel Rust announcement](https://laravel.com/blog/introducing-laravel-for-rust) carries Laravel conventions across languages without requiring identical internals. [Nuno Maduro's software-factory guidance](https://nunomaduro.com/posts/what-is-a-software-factory) adds an operational requirement: make conventions and tests available to the people and agents producing changes. For example, document who owns the slot claim, enforce strict types in the action and test the losing request. Strict types alone cannot prevent a double booking.

Practical consequences:

- Pick the framework-default place for a concern before inventing a new layer.
- Make the intended architecture discoverable in code, tests and short docs.
- Prefer one clear way to do a recurring task.
- Keep the codebase friendly to both humans and coding agents: explicit names, small files, deterministic commands and fast feedback.

## Request lifecycle and the right extension point

1. `public/index.php` boots the application and sends the request through the HTTP kernel.
2. Global middleware and the router match a route.
3. Route middleware handles sessions, authentication, authorization, throttling, CSRF and binding.
4. A controller or handler resolves dependencies through the service container.
5. Validation, authorization and domain work run inside the request.
6. The controller returns a response, view or resource; terminate middleware and queued work finish afterwards.

Choose the extension point that owns the concern:

| Concern | Default home | Add a custom abstraction when |
| --- | --- | --- |
| HTTP shape, status codes, redirects | Controller or single-action controller | The action has shared input/output policy |
| Input validation and normalization | Form Request | Complex reusable rules become a custom rule object |
| Record-level permission | Policy or gate | A domain rule needs shared decision objects |
| Multi-step business write | Action or service class | The operation has multiple collaborators, transactions or external effects |
| Cross-entity read query | Bound SQL or `DB::table()` in the owning module | Extract a named query when several callers need the same projection or access rules |
| Async side effect | Queued job or event listener | The work needs retryable, idempotent orchestration |
| Cross-cutting setup | Service provider or middleware | The behavior truly applies to every relevant request |

## Directory conventions

Keep default Laravel directories unless the application already has a deliberate module layout. A common small-to-medium feature layout is:

- `app/Http/Controllers/` — transport only; delegate decisions to requests, policies and actions.
- `app/Http/Requests/` — validation and authorization for write/input operations.
- `app/Http/Resources/` — stable API output shapes.
- `app/Queries/` — reusable projections and explicit tenant predicates when a query needs a home outside its caller.
- `app/Actions/` or `app/Services/` — cohesive use cases; do not create a pair of empty layers.
- `app/Jobs/`, `app/Events/`, `app/Listeners/` — asynchronous and cross-boundary effects.
- `app/Policies/` — access rules for resources.
- `app/Providers/` — container bindings and bootstrapping only; keep business logic out.
- `tests/Feature/`, `tests/Unit/`, `tests/Architecture/` — HTTP behavior, isolated logic and structural rules.

For a larger application, a module-first layout (`app/Modules/Billing/...`) is valid when boundaries and dependencies are explicit. Enforce it with architecture tests instead of relying on folder names alone. Avoid both extremes: a single 2,000-line controller and a generic repository/interface explosion around every model.

## Container, facades and configuration

- Constructor-inject interfaces or concrete services whose implementation varies or that cross an external boundary. Do not inject the container itself as a service locator.
- Bind interfaces in service providers only when tests or multiple implementations need the substitution. A concrete class that does not vary needs no interface.
- Use facades in application entry points and tests where they improve clarity. Prefer direct dependency injection inside domain code so dependencies stay visible.
- Read configuration through `config('section.key')` or typed config access; keep environment lookups in `config/` files. Cache config in production.
- Boot only what the provider owns. Register bindings in `register()` and perform event/route/view side effects in `boot()`.
- Avoid hidden global state in singletons, especially under Octane where worker memory persists between requests.

## Actions, services and domain boundaries

An action is justified when an operation:

- writes multiple tables or needs a transaction,
- combines database work with queues, storage or an external API,
- is called from HTTP, console and jobs,
- or represents a named business rule worth testing directly.

Accept validated values, return a typed result and distinguish a business conflict from infrastructure failure. Keep HTTP requests and network calls outside the transaction. Record required effects in an outbox alongside the business change; an after-commit wake-up may reduce latency but cannot replace recovery.

Start with the SQL result contract. Express joins, grouping, conditional writes and constraints at the database. Return only the columns the caller needs. Compare execution plans and transferred rows before deciding a new service or cache will help. See [SQL and data](sql-and-data.md).

## Boundaries with frontend and other services

- A server-rendered Laravel + Inertia/Vue application can share one deployable and one validation/auth path. Keep page props explicit and typed where practical.
- Separate SPA/API clients need versioned, stable response contracts through API Resources, policy-backed authorization and explicit error shapes.
- Integrate other services through an adapter or typed client interface with timeout, retry, circuit-breaking and error translation owned in one place.
- Do not let another service read or write your tables directly. Own data in one bounded context and expose contracts through HTTP, queues or events.
- When adding a Rust service, use it for a concrete performance, concurrency, safety or ecosystem reason. Keep Laravel as the system owner unless ownership is deliberately transferred.

## Architecture tests and review checklist

Encode the rules you care about with Pest architecture tests:

```php
<?php

arch('reservation actions use strict types')
    ->expect('App\Actions')
    ->toUseStrictTypes()
    ->not->toUse(['dd', 'dump', 'die']);

arch('reservation actions accept values, not HTTP requests')
    ->expect('App\Actions')
    ->not->toUse('Illuminate\Http\Request');
```

Review an architecture change with these questions:

- Does each new dependency point in the intended direction, and would an architecture test catch a violation?
- Is the framework feature used before a custom abstraction was introduced?
- Are transaction boundaries, queued side effects and failure paths explicit?
- Can the feature be tested as a user-visible HTTP flow and at its domain boundary?
- Does the design keep the current deployment simple and leave a credible upgrade path?
- Is the decision reversible? If not, write an ADR and define the rollback trigger.

See [sources.md](sources.md) for the exact references behind these principles.
