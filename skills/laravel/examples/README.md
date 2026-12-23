# Laravel SQL-first example overlay

This directory is a reusable overlay for a disposable Laravel 13 application. It contains the booking API and transactional outbox from [the worked example](../references/examples.md), a compact SQL-first CSV import, and the tests that exercise them. Paths mirror a Laravel project root except this README.

Target Laravel 13, PHP 8.5, Pest 5 and `pestphp/pest-plugin-laravel`. Check `composer.json`, the lockfile, and the installed framework docs in the target application before using version-specific APIs. The SQLite fixtures are verification tools, not a substitute for the production database engine.

## Overlay contents

- Booking API: [StoreBookingRequest.php](app/Http/Requests/StoreBookingRequest.php), [ReserveSlot.php](app/Actions/ReserveSlot.php), [BookingController.php](app/Http/Controllers/BookingController.php), [web.php](routes/web.php).
- Schema: [2026_12_22_000001_create_room_slots.php](database/migrations/2026_12_22_000001_create_room_slots.php).
- Outbox delivery: [SendBookingConfirmation.php](app/Jobs/SendBookingConfirmation.php), [console.php](routes/console.php), [services.php](config/services.php), [booking_outbox_health.sql](database/queries/booking_outbox_health.sql), [ReleaseQuarantinedBooking.php](app/Actions/ReleaseQuarantinedBooking.php).
- SQL-first import: [ImportRoomSlots.php](app/Actions/ImportRoomSlots.php), [ImportRoomSlotsTest.php](tests/Feature/ImportRoomSlotsTest.php).
- Tests: [BookingTest.php](tests/Feature/BookingTest.php), [BookingRollbackTest.php](tests/Feature/BookingRollbackTest.php), [QueryPlanTest.php](tests/Feature/QueryPlanTest.php).

## Version and safety guidance

- Use this only in a disposable local or test application. The overlay includes full `config/services.php`, `routes/web.php` and `routes/console.php` files based on the Laravel 13 skeleton. Review and merge changes into an existing application instead of overwriting files blindly.
- Copy the overlay directories `app/`, `config/`, `database/`, `routes/` and `tests/` into the disposable application root. Start with the default `users` migration, the existing `web` guard and CSRF middleware, UTC timestamps, and Pest configured as the project chooses. If `tests/Pest.php` already binds `Tests\TestCase` for feature tests, remove the local `uses(Tests\TestCase::class, ...)` from the overlay tests.
- Tests use in-memory SQLite, an in-memory `GenericUser` and a fake HTTP provider. They do not send live mail or call an external service. Set a trusted HTTPS endpoint through `config/services.php` (`confirmations.url`, backed by `CONFIRMATIONS_URL` in the overlay) only in a real application. Never use a request-supplied URL.
- Do not expose [ReleaseQuarantinedBooking.php](app/Actions/ReleaseQuarantinedBooking.php) through a public route. Call it only from an authorized, audited operator workflow that records actor, reason and slot ID.
- The SQLite tests cannot prove production concurrency, isolation or provider deduplication. Run the integration checks described in [the worked example](../references/examples.md) on the production engine with independent connections before relying on these guarantees.

## Import example

[ImportRoomSlots.php](app/Actions/ImportRoomSlots.php) reads a local CSV with header `room_id,starts_at`. It validates positive integer room IDs and UTC hour-grid timestamps, limits input to 10,000 rows, and sends each 500-row batch with one parameterized `INSERT OR IGNORE` statement inside one transaction. The unique index on `room_slots(room_id, starts_at)` resolves conflicts, so retrying the same file is idempotent. Malformed rows roll back earlier chunks. For larger feeds, partition into bounded idempotent batches or use a staging table instead of holding one transaction.

## Verify offline

Run the static checks from the skill root:

```bash
./scripts/verify-examples.sh
```

To verify the overlay against a disposable Laravel 13 application that already has its dependencies installed:

```bash
./scripts/verify-examples.sh --app /path/to/disposable-laravel-13-app
```

The script never runs Composer or another installer. With `--app`, it copies the application into a fresh temporary directory, overlays the example files there, forces SQLite `:memory:` and array/sync test settings, and runs `route:list`, `schedule:list`, Pint `--test` when Pint is present, and the overlay's Pest tests. It writes nothing to the supplied application or the installed skill. Set `TMPDIR` to choose the scratch parent; cleanup removes only the script's own `laravel-examples-verify.*` directory.

The [worked example](../references/examples.md) explains the booking contract, outbox relays, quarantine/replay rules and the limits that still need real integration tests.
