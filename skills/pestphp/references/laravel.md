# Pest in Laravel: HTTP, isolation, tenants and fakes

Use this guide for Laravel feature tests, database isolation, authorization negatives and test doubles. For pure PHP test authoring read [authoring](authoring.md). For coverage, mutation, CI and browser tooling read [quality and tooling](quality-and-tooling.md).

## Baseline and environment

- Verified against Laravel 13.x documentation on 2026-12-23. Confirm the installed `laravel/framework`, `pestphp/pest` and optional `pestphp/pest-plugin-laravel` versions from `composer.lock` before applying APIs.
- Package metadata verified on 2026-12-23: Pest 5.5.0 requires PHP ^8.4 and `phpunit/phpunit` ^13.4.7. `pestphp/pest-plugin-laravel` 5.0.1 requires PHP ^8.4, `laravel/framework` ^13.23.0 and `pestphp/pest` ^5.0.1. Do not add or upgrade packages without approval.
- Laravel sets the test environment to `testing` through `phpunit.xml`. Keep test configuration in `phpunit.xml` and, when used, `.env.testing`; `.env.testing` replaces `.env` for Pest, PHPUnit and `artisan --env=testing`. Clear cached configuration with `php artisan config:clear` after changing test environment values.
- Use a dedicated test database, a temporary SQLite database or an ephemeral CI service. Never point tests at production, staging or a shared developer database. Use synthetic factories and test-only credentials.
- Configure Pest to bind the Laravel base test case for feature tests, following the project's existing `tests/Pest.php`:
  ```php
  pest()->extend(Tests\TestCase::class)->in('Feature');
  ```

## HTTP and feature tests

Laravel request helpers return an `Illuminate\Testing\TestResponse`; they simulate requests without issuing real network calls. Keep one request per test unless the behavior explicitly requires a sequence because Laravel warns that multiple requests in one test can produce unexpected behavior.

```php
test('authenticated member can view their order', function () {
    $order = Order::factory()->create();

    $this->actingAs($order->user)
        ->getJson("/api/orders/{$order->id}")
        ->assertOk()
        ->assertJsonPath('data.id', $order->id);
});
```

- Request helpers: `get`, `post`, `put`, `patch`, `delete`, and JSON variants such as `getJson`, `postJson`, `putJson`, `patchJson` and `deleteJson`.
- Response assertions include `assertOk`, `assertCreated`, `assertNoContent`, `assertStatus`, `assertRedirect`, `assertSee`, `assertViewIs`, `assertJson`, `assertJsonPath`, `assertJsonStructure` and `assertExactJson`.
- Validation assertions include `assertValid`, `assertInvalid`, `assertJsonValidationErrors` and `assertSessionHasErrors`.
- Authentication helpers include `actingAs($user)`, `actingAsGuest()`, `assertAuthenticated()`, `assertGuest()` and `assertAuthenticatedAs($user)`. Pass a guard name as the second `actingAs` argument when the app uses multiple guards.
- Set headers and session data with `withHeaders()` and `withSession()`. CSRF middleware is automatically disabled during tests; do not weaken production middleware to make a test pass.
- Prefer assertions on the response contract and database state over asserting internal call order.

## Database isolation

- `RefreshDatabase` is the default choice for database feature tests. Laravel's docs state that when the schema is current it runs each test inside a database transaction instead of migrating every time. Use `pest()->use(RefreshDatabase::class);` in `tests/Pest.php` or in the specific test file.
- `RefreshDatabase` may migrate when the schema is out of date. Records created by tests that do not use it can remain in the database, so do not mix isolated and non-isolated database tests carelessly.
- If you need a total reset, Laravel provides `DatabaseMigrations` and `DatabaseTruncation`; both are significantly slower than `RefreshDatabase`. Choose them only when transaction isolation is unsuitable, such as explicit commits or DDL paths.
- Build records with model factories and minimal reference seeders. Assert persisted and absent rows with `assertDatabaseHas`, `assertDatabaseMissing` and `assertDatabaseCount`.
- Test setup failures loudly: fail on unexpected query or connection errors instead of silencing them. Do not catch exceptions around assertions in a way that hides failures.

## Authentication, authorization and tenant negatives

For any protected resource, test allowed access and credible denials. Tenant identity must come from authenticated membership or server-side context, not an unverified request field.

```php
test('member cannot read another tenant order', function () {
    $tenantA = Tenant::factory()->create();
    $tenantB = Tenant::factory()->create();
    $userA = User::factory()->create(['tenant_id' => $tenantA->id]);
    $orderB = Order::factory()->create(['tenant_id' => $tenantB->id]);

    $this->actingAs($userA)
        ->getJson("/api/orders/{$orderB->id}")
        ->assertForbidden(); // Use assertNotFound() if the policy hides object existence.
});
```

- Guest access: assert `assertUnauthorized()` for APIs or the agreed login redirect for web routes.
- Wrong role or permission: assert `assertForbidden()` and verify the resource is unchanged.
- Cross-tenant access: create at least two tenants and assert the other tenant's show, update and delete endpoints deny access with the project's chosen 403 or 404 policy.
- Tenant lists and exports: assert only the authenticated tenant's rows are returned and no other tenant identifiers or fields leak.
- Spoofed tenant input: submit another `tenant_id` in payload or query parameters and prove it is ignored or rejected.
- Validation: assert `assertUnprocessable()` and the expected validation errors for invalid input; do not conflate validation failure with authorization failure.
- Check both response and database state: a 403 response with a committed side effect is still a security bug.
- Keep test credentials fake. Never copy production tokens, user emails or customer records into fixtures, datasets, snapshots or failure messages.

## Queues, jobs, mail, events and notifications

Fake the side-effect boundary when testing the code that dispatches work, and test the job, mailable, listener or notification separately.

```php
test('placing an order queues shipment without sending mail', function () {
    Queue::fake();
    Mail::fake();

    $this->actingAs($user)
        ->post('/orders', ['sku' => 'BOOK-1', 'quantity' => 1])
        ->assertRedirect();

    Queue::assertPushed(ShipOrder::class, function (ShipOrder $job) use ($user) {
        return $job->order->user_id === $user->id;
    });
    Mail::assertNothingSent();
});
```

- Queue jobs: call `Queue::fake()` before the action, then use `Queue::assertPushed`, `assertPushedOn`, `assertPushedOnce`, `assertPushedTimes`, `assertNotPushed`, `assertNothingPushed` and `assertCount`. Test the job's `handle()` method directly with its real logic and faked collaborators.
- Job chains and batches use `Bus::fake()` and `Bus::assertChained()` / `Bus::assertBatched()`. Keep dispatch assertions focused on the contract.
- Mail: `Mail::fake()`, then `Mail::assertSent`, `assertSentTimes`, `assertSentOnce`, `assertNotSent` or `assertNothingSent`. Laravel recommends testing mailable content separately from sending tests. Never send real mail from tests.
- Notifications: `Notification::fake()`, then `Notification::assertSentTo`, `assertSentToOnce`, `assertNothingSent` and related assertions.
- Events: `Event::fake()` prevents listeners from executing and lets you use `Event::assertDispatched`, `assertDispatchedOnce`, `assertNotDispatched` and `assertNothingDispatched`. If the test scope is the listener itself, run the listener instead of faking the event.
- External HTTP: `Http::fake([...])` with explicit URL patterns and `Http::assertSent` / `assertNotSent`. Unmatched URLs execute for real unless guarded, so call `Http::preventStrayRequests()` or define complete fakes. Never allow tests to reach third-party APIs by accident.
- Processes: `Process::fake()` and `Process::assertRan` / `assertDidntRun` when testing artisan commands or integrations that run shell commands. Avoid real destructive commands in tests.

## Time manipulation

Laravel feature tests can alter `now()` and Carbon time:

```php
test('trial locks after seven days', function () {
    $trial = Trial::factory()->create(['started_at' => now()]);

    $this->travel(7)->days();

    expect($trial->fresh()->isLocked())->toBeTrue();
});
```

- Use `$this->travel(5)->hours()`, `$this->travelTo($moment)`, `$this->freezeTime(...)`, `$this->freezeSecond(...)` and `$this->travelBack()` to restore the clock when needed.
- Keep time travel scoped to the test and restore it with a closure, `travelBack()` or test teardown so later tests see the real clock.
- Test boundary moments explicitly: just before, exactly at and just after an expiry or schedule threshold.

## Parallel test database safety

- Pest `--parallel` runs tests across processes. Tests must not depend on execution order, write shared files or race on shared database resources. Use `--processes=N` only when needed and verified.
- In Laravel, `php artisan test --parallel` uses Laravel's parallel testing support. With a configured primary database connection, Laravel creates and migrates a test database per process, suffixed with a unique process token. Test databases persist between runs unless you pass `--recreate-databases`.
- Configure a dedicated test connection and credentials in `phpunit.xml` or `.env.testing` for every process. Do not let parallel workers share one writable database.
- Use `ParallelTesting::setUpProcess`, `setUpTestCase`, `setUpTestDatabase`, `tearDownTestCase` and `tearDownProcess` hooks for per-process resources and seeding. Seed only minimal deterministic data.
- Some Pest/PHPUnit options are unavailable through `php artisan test --parallel` (for example `--do-not-cache-result`). Verify the runner and options used by the project.
- For SQLite, custom drivers or external services, explicitly prove per-process isolation before enabling database parallel runs; do not assume transaction behavior carries across processes.
- Run parallel verification separately from focused tests and report whether database-backed parallel tests actually ran.

## Browser and Playwright boundary

- Pest browser tests require `pestphp/pest-plugin-browser` and Playwright installation. The official setup commands are `composer require pestphp/pest-plugin-browser --dev`, `npm install playwright@latest` and `npx playwright install`; obtain approval before installing or changing tooling.
- Browser tests use `visit('/')` and page assertions such as `assertSee()`, plus interactions like `click()`, `fill()` and `assertUrlIs()`. Default browsers can be overridden with `--browser firefox` or `--browser safari` and configured in `Pest.php`.
- Add `tests/Browser/Screenshots` and `tests/Browser/Traces` to `.gitignore`. Keep traces and screenshots out of version control and out of public artifacts unless intentionally reviewed.
- Use browser tests for a small set of critical user journeys across UI and server integration. Keep authorization negatives, validation rules and database invariants primarily in HTTP/feature tests where they are faster, deterministic and easier to assert.
- Point browser tests only at an isolated test application and database seeded with synthetic data. Never run browser tests against production or staging accounts.
- Run browser tests headless in CI and install Playwright with dependencies in the CI step. Keep browser runs bounded; do not multiply every feature test across every browser without a stated requirement.

See [sources](sources.md) for verified Laravel and Pest documentation URLs, package versions and access dates.
