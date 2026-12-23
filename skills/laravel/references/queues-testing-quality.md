# Laravel queues, testing and quality

Use this guide when adding asynchronous work, scheduling, tests, static analysis or deployment checks. Match [queue semantics](https://laravel.com/php/docs/queues) to the configured connection and distinguish [Pest architecture checks](https://pestphp.com/docs/arch-testing) from runtime delivery tests.

## Jobs and listeners

- Implement `ShouldQueue` for asynchronous jobs and use the generated `Illuminate\Foundation\Queue\Queueable` trait. A synchronous queue connection still runs work in the caller.
- Pass stable IDs or small serializable payloads. For a historical event, persist the exact event data instead of reconstructing it from mutable records. Keep sensitive data out of queue payloads.
- Set `$tries`, `$backoff`, `$timeout` deliberately. Handle `failed(Throwable $exception)` when operators need a cleanup or alert.
- Use a stable business key at the external provider. Writing a flag before sending can lose an effect; writing it after sending can duplicate one. A local status check alone cannot close either window.
- `ShouldBeUnique` suppresses duplicate dispatch while its cache lock is held. `WithoutOverlapping` middleware serializes execution for a lock key; use `shared()` across job classes when needed. Neither guarantees exactly-once delivery.
- `afterCommit()` prevents workers from seeing rolled-back rows. A crash after commit but before publishing still loses work. For required effects, persist an outbox entry atomically and run a recovery relay.
- Keep jobs restartable across deploys; log a correlation/request ID and avoid relying on in-memory worker state.
- Run queue workers under a supervisor/container platform, monitor failed jobs, and restart workers after deployment (`php artisan queue:restart`).

Trace the [booking relay](examples.md) from `booking_outbox` through `SendBookingConfirmation`. A worker that dies before acknowledgment must leave a pending row. If provider acceptance is ambiguous, retry the same key or reconcile the provider's status. Do not mark the row sent on a timeout.

## Events, listeners and scheduling

- Use events for domain facts (`BookingConfirmed`) and listeners for follow-up effects. Queue slow listeners; use `ShouldDispatchAfterCommit` when listeners must see committed data.
- Keep event classes immutable value objects with minimal IDs/data needed by listeners.
- Schedule recurring work in the console scheduling configuration (`routes/console.php` or `bootstrap/app.php` depending on application version). Use `onOneServer()` with shared cache and `withoutOverlapping()` to prevent duplicate runs.
- Schedule commands/jobs, not long inline logic. Ensure one cron entry (`php artisan schedule:run` every minute) calls the scheduler.
- Use `Bus::fake()`, `Event::fake()`, `Queue::fake()` and `Http::fake()` in tests so unit/feature tests assert dispatch without executing external work.

## Testing with Pest

Prefer Pest 5.x in new projects; existing PHPUnit tests do not need to be rewritten unless the project chooses Pest.

- Feature tests exercise routes, middleware, validation, authorization, database and response shape.
- Unit tests cover pure rules, value objects, actions with injected collaborators and edge branches.
- Use `RefreshDatabase`, explicit SQL fixtures and `$this->actingAs($user)` for authenticated requests.
- Test failure modes: validation 422, unauthenticated 401/302, unauthorized 403, missing record 404, and side-effect dispatch.
- Fake queues/events/HTTP/storage; let tests assert what was dispatched, then add separate integration tests for real adapters when valuable.

For a competing claim, assert the losing response, original owner and exact outbox count. For a retry, assert the outbound key on every attempt. A queue fake proves dispatch, not delivery. The [worked tests](examples.md) exercise these boundaries separately.

## Architecture tests and static quality

Encode rules with Pest architecture tests (`arch()->expect(...)`) so they fail in CI, not in review comments:

```php
arch()->expect('App\Actions')->toUseStrictTypes();
arch()->expect('App\Actions')->not->toUse(['dd', 'dump', 'die']);
```

- Run PHPStan/Larastan at a configured level, start new projects at a meaningful level, and ratchet rather than disabling rules globally.
- Use Pest type coverage and mutation testing as selective quality tools when the project already uses Pest; do not promise 100% blindly.
- Format with Pint (`./vendor/bin/pint --test` in CI) and follow the project's existing style. Use PSR-12/PER style for new code.
- Keep CI deterministic: pinned PHP/database versions, `composer install`, migrate test database, then test/static-analysis/lint jobs.
- Add `declare(strict_types=1);` and return types to new PHP files. Avoid dynamic magic where a typed value object or enum improves clarity.

## Octane and deployment checks

- Octane keeps the application in memory: avoid mutable singleton state, request data in static properties, and per-request container assumptions. Reset/re-bind per-request state in middleware or providers.
- Deploy sequence: maintenance/health handling, `composer install --no-dev --optimize-autoloader`, `php artisan migrate --force`, build assets, cache config/routes/views, restart Octane/queue workers, verify health.
- Do not cache routes with closures if route caching is enabled; use controller actions.
- Keep `.env` secrets outside the repository; run `php artisan about` and health checks after deployment.
- Monitor queue failures, slow queries, error rates and scheduled task success; write logs without secrets/PII.
- For high-risk changes, test rollback/deploy steps in staging and verify old/new compatibility during rolling deploy.
