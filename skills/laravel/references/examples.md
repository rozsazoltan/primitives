# Worked Laravel example: reserve a room slot

This Laravel 13 JSON API uses session authentication, SQL and a transactional outbox. Every signed-in member may reserve any published slot. Only the owner may list or read a reservation. The framework supplies the authenticated principal; no booking, room or outbox models are required. The runnable files live in the [project overlay](../examples/README.md).

The inventory feed supplies immutable, non-overlapping, fixed-hour slots on a UTC hour grid. One slot is one reservation for its lifetime. The slot ID is the public booking ID. Cancellation, reuse and variable intervals require different keys and conflict rules. For multi-tenant rooms, derive the tenant from membership and include its scope in **every** read and write.

## Version, setup and safety

Use an isolated Laravel 13 application with its default users migration, PHP 8.5, Pest 5 and the Laravel Pest plugin. Use the existing `web` guard and CSRF middleware. Send `Accept: application/json` and a valid CSRF token on writes. Store UTC times and set the application timezone to UTC. Check the target application's `composer.json`, lockfile and installed documentation before using version-specific APIs.

The [overlay README](../examples/README.md) lists the files, prerequisites and safe copy/merge workflow. The overlay replaces full `config/services.php`, `routes/web.php` and `routes/console.php` files from the Laravel 13 skeleton, so merge them into an existing application rather than overwriting blindly.

The tests use a disposable SQLite database, an in-memory authenticated principal and a fake provider. No login page or live mail service is needed. SQLite proves the fixture behavior only; verify isolation, constraints and concurrent writers on the production engine.

## Booking API and schema

The schema is in [`2026_12_22_000001_create_room_slots.php`](../examples/database/migrations/2026_12_22_000001_create_room_slots.php). `room_slots` has a unique `(room_id, starts_at)` key and an owner lookup index on `(user_id, id)`. `booking_outbox` is keyed by `slot_id`, carries lease and retry state, and has a due-work index.

The request, claim action, controller and routes are extracted to:

- [`StoreBookingRequest.php`](../examples/app/Http/Requests/StoreBookingRequest.php): requires a positive `slot_id`, a bounded `title` and prohibits a request-supplied `user_id`.
- [`ReserveSlot.php`](../examples/app/Actions/ReserveSlot.php): performs the conditional claim and inserts the outbox row in one transaction.
- [`BookingController.php`](../examples/app/Http/Controllers/BookingController.php): scopes list and detail reads to the authenticated owner and returns `201`, `409` or `404` as appropriate.
- [`web.php`](../examples/routes/web.php): registers the session-authenticated booking routes alongside the Laravel 13 skeleton route.

### Claim capacity once

The `UPDATE` is the arbitration point. A separate availability `SELECT` followed by an unconditional write would let the second caller overwrite the first. Zero affected rows means unavailable, including expired and unknown slots. A database outage or broken foreign key is not a booking conflict.

## Recover after a crash

The scheduler can discover the committed row even if the request dies before pushing a job. The downstream notification service must accept a stable `Idempotency-Key` and durably deduplicate it for at least the full replay window. It resolves the recipient from the booking ID. Configure a trusted HTTPS endpoint in [`config/services.php`](../examples/config/services.php) under `confirmations.url` and use the application's authenticated service client in production. Never send a token to a request-supplied URL.

The worker, scheduler and provider configuration are extracted to:

- [`SendBookingConfirmation.php`](../examples/app/Jobs/SendBookingConfirmation.php): claims a due row with a lease, calls the provider with a stable key, and records retry, permanent failure or success.
- [`console.php`](../examples/routes/console.php): quarantines expired work and dispatches due rows in bounded batches.
- [`services.php`](../examples/config/services.php): adds the `confirmations.url` setting.

Run the scheduler and an asynchronous worker with a shared lock cache. The SQL lease prevents two live workers from claiming one row; its one-minute expiry exceeds the five-second HTTP timeout and fifteen-second job timeout. Job uniqueness reduces redundant pushes but is not the correctness boundary. If a worker crashes after provider acceptance and before `sent_at`, the next worker sends the **same key**. The provider must atomically deduplicate concurrent requests and retain keys through the full replay window. A plain SMTP send has no such guarantee. `sent_at` means provider acknowledgment, not inbox delivery.

The SQL attempt counter is the delivery budget, not the queue's retry count. Network errors, `408`, `429` and `5xx` responses set `next_attempt_at` 15, 60 or 300 seconds after failure; the once-per-minute relay may dispatch later. The fourth failed attempt is quarantined. Other non-success statuses are permanent failures and are quarantined immediately. The scheduler also quarantines a row whose last claimed attempt expired with no result, such as a killed worker. Store only fixed error categories or HTTP status codes, never provider bodies or exception messages.

## Monitor and replay quarantined rows

Run [`booking_outbox_health.sql`](../examples/database/queries/booking_outbox_health.sql). It is read-only and reports due work, quarantine, permanent failures and oldest active work. Alert on due backlog, any quarantine or permanent failure, and oldest active age beyond the delivery SLO. Do not include recipient data or provider response bodies in telemetry.

Only an authorized, audited operator workflow may release a quarantined row. Record actor, reason and slot ID. Fix a permanent cause first; never expose replay as a public route. [`ReleaseQuarantinedBooking.php`](../examples/app/Actions/ReleaseQuarantinedBooking.php) resets the four-attempt budget while keeping the existing event ID and idempotency key, and throws when the row is not in a releasable quarantined state. Do not replay after the provider's deduplication retention expires without first reconciling provider state.

## Compact SQL-first import

[`ImportRoomSlots.php`](../examples/app/Actions/ImportRoomSlots.php) imports the inventory feed from CSV with header `room_id,starts_at`. It validates positive integer room IDs and strict UTC hour-grid timestamps, rejects rows beyond 10,000, and sends at most 500 rows per parameterized `INSERT OR IGNORE` statement inside one transaction. The unique `(room_id, starts_at)` index arbitrates duplicates, so re-importing the same file inserts nothing and skipped counts remain accurate. Malformed rows roll back earlier chunks. No row-by-row SQL or model hydration is used. For larger feeds, partition into idempotent bounded batches or stage rows first; do not hold an unbounded transaction.

[`ImportRoomSlotsTest.php`](../examples/tests/Feature/ImportRoomSlotsTest.php) covers idempotent re-import and rollback of a flushed chunk when a later row is invalid.

## Tests and query plans

The runnable tests are:

- [`BookingTest.php`](../examples/tests/Feature/BookingTest.php): exercises authentication, validation, ownership isolation, competing claims, retry state, duplicate-worker lease blocking, permanent-failure quarantine, operator replay with the same idempotency key, retry-budget exhaustion and the strict-types architecture assertion.
- [`BookingRollbackTest.php`](../examples/tests/Feature/BookingRollbackTest.php): installs a SQLite trigger that rejects the outbox insert after the slot claim, then asserts that the claim rolled back and no outbox row exists.
- [`QueryPlanTest.php`](../examples/tests/Feature/QueryPlanTest.php): checks that SQLite uses the owner lookup index for the owner list query and the due-work index for the outbox relay query.
- [`ImportRoomSlotsTest.php`](../examples/tests/Feature/ImportRoomSlotsTest.php): verifies the compact CSV import.

If `tests/Pest.php` already binds `Tests\TestCase` for feature tests, remove that class from the local `uses()` call in the overlay tests. Run [`verify-examples.sh`](../scripts/verify-examples.sh) for static checks, or pass `--app` to run isolated route, scheduler, Pint and Pest checks against a disposable Laravel application. The script copies the supplied app to a fresh temporary directory first and forces SQLite in-memory settings; it performs no installs and does not write to the supplied app or the installed skill.

SQLite query-plan checks only detect accidental index removal in the fixture. Before release, inspect `EXPLAIN`, and `EXPLAIN ANALYZE` only on a safe replica or fixture, on the production engine. Compare estimated versus actual rows, join fan-out, scans, sorts, spills and lock waits.

## What still needs a real integration test

Use two independent connections on the production engine. Synchronize two requests just before the update, release both, and assert one `201`, one `409`, one owner and one outbox row. Also claim one outbox row from concurrent workers and kill a worker after provider acceptance. Replay the event and verify the provider recorded one effect. The sequential tests, HTTP fake and SQLite fixtures cannot establish those guarantees.
