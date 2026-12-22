# Worked Laravel example: reserve a room slot

This Laravel 13 JSON API uses session authentication, SQL and a transactional outbox. Every signed-in member may reserve any published slot. Only the owner may list or read a reservation. The framework supplies the authenticated principal; no booking, room or outbox models are required.

The inventory feed supplies immutable, non-overlapping, fixed-hour slots on a UTC hour grid. One slot is one reservation for its lifetime. The slot ID is the public booking ID. Cancellation, reuse and variable intervals require different keys and conflict rules. For multi-tenant rooms, derive the tenant from membership and include its scope in **every** read and write.

## Setup

Use an isolated Laravel 13 application with its default users migration, PHP 8.5, Pest 5 and the Laravel Pest plugin. Use the existing `web` guard and CSRF middleware. Send `Accept: application/json` and a valid CSRF token on writes. Store UTC times and set the application timezone to UTC. The tests use a disposable SQLite database, an in-memory authenticated principal and a fake provider. No login page or live mail service is needed.

### `database/migrations/2026_12_22_000001_create_room_slots.php`

```php
<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('room_slots', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('room_id');
            $table->dateTime('starts_at');
            $table->foreignId('user_id')->nullable()->constrained('users');
            $table->string('title')->nullable();
            $table->unique(['room_id', 'starts_at']);
            $table->index(['user_id', 'id']);
        });

        Schema::create('booking_outbox', function (Blueprint $table): void {
            $table->foreignId('slot_id')->primary()->constrained('room_slots');
            $table->timestamp('created_at');
            $table->timestamp('sent_at')->nullable();
            $table->index(['sent_at', 'slot_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_outbox');
        Schema::dropIfExists('room_slots');
    }
};
```

## Claim capacity once

The `UPDATE` is the arbitration point. A separate availability `SELECT` followed by an unconditional write would let the second caller overwrite the first. Zero affected rows means unavailable, including expired and unknown slots. A database outage or broken foreign key is not a booking conflict.

### `app/Http/Requests/StoreBookingRequest.php`

```php
<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class StoreBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'slot_id' => ['required', 'integer', 'min:1', 'max:'.PHP_INT_MAX],
            'title' => ['required', 'string', 'max:255'],
            'user_id' => ['prohibited'],
        ];
    }
}
```

### `app/Actions/ReserveSlot.php`

```php
<?php

declare(strict_types=1);

namespace App\Actions;

use Illuminate\Support\Facades\DB;

final class ReserveSlot
{
    public function __invoke(int $userId, int $slotId, string $title): bool
    {
        return DB::transaction(function () use ($userId, $slotId, $title): bool {
            $claimed = DB::table('room_slots')
                ->where('id', $slotId)
                ->whereNull('user_id')
                ->where('starts_at', '>', now())
                ->update(['user_id' => $userId, 'title' => $title]);

            if ($claimed !== 1) {
                return false;
            }

            DB::table('booking_outbox')->insert([
                'slot_id' => $slotId,
                'created_at' => now(),
            ]);

            return true;
        }, attempts: 3);
    }
}
```

### `app/Http/Controllers/BookingController.php`

```php
<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\ReserveSlot;
use App\Http\Requests\StoreBookingRequest;
use Illuminate\Database\Query\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

final class BookingController
{
    private function owned(Request $request): Builder
    {
        return DB::table('room_slots')
            ->where('user_id', $request->user()->getAuthIdentifier())
            ->select(['id', 'room_id', 'starts_at', 'title']);
    }

    public function index(Request $request): JsonResponse
    {
        return response()->json($this->owned($request)->orderBy('id')->cursorPaginate(25));
    }

    public function show(Request $request, string $id): JsonResponse
    {
        $booking = $this->owned($request)->where('id', $id)->first();
        abort_if($booking === null, 404);

        return response()->json(['data' => $booking]);
    }

    public function store(StoreBookingRequest $request, ReserveSlot $reserve): JsonResponse
    {
        $slot = (int) $request->validated('slot_id');
        $user = (int) $request->user()->getAuthIdentifier();
        abort_unless($reserve($user, $slot, $request->validated('title')), 409, 'Slot unavailable');

        return response()->json(['data' => ['id' => $slot]], 201);
    }
}
```

### `routes/web.php` (add these routes)

```php
use App\Http\Controllers\BookingController;

Route::middleware('auth')->group(function (): void {
    Route::get('/bookings', [BookingController::class, 'index']);
    Route::get('/bookings/{id}', [BookingController::class, 'show'])->whereNumber('id');
    Route::post('/bookings', [BookingController::class, 'store']);
});
```

## Recover after a crash

The scheduler can discover the committed row even if the request dies before pushing a job. The downstream notification service must accept a stable `Idempotency-Key` and durably deduplicate it for at least the full replay window. It resolves the recipient from the booking ID. Configure a trusted HTTPS endpoint in `config/services.php` under `confirmations.url` and use the application's authenticated service client in production. Never send a token to a request-supplied URL.

### `app/Jobs/SendBookingConfirmation.php`

```php
<?php

declare(strict_types=1);

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use RuntimeException;

final class SendBookingConfirmation implements ShouldQueue, ShouldBeUnique
{
    use Queueable;

    public int $tries = 3;
    public int $backoff = 15;
    public int $timeout = 15;
    public int $uniqueFor = 300;

    public function __construct(public readonly int $slotId) {}

    public function uniqueId(): string
    {
        return (string) $this->slotId;
    }

    public function handle(): void
    {
        $pending = DB::table('booking_outbox')->where('slot_id', $this->slotId)->whereNull('sent_at');
        if (! $pending->exists()) {
            return;
        }

        $response = Http::timeout(5)->withoutRedirecting()
            ->withHeaders(['Idempotency-Key' => "booking:{$this->slotId}:confirmed"])
            ->post(config('services.confirmations.url'), ['booking_id' => $this->slotId]);

        if (! $response->successful()) {
            throw new RuntimeException('Confirmation not acknowledged');
        }

        $pending->update(['sent_at' => now()]);
    }
}
```

### `routes/console.php` (append)

```php
use App\Jobs\SendBookingConfirmation;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schedule;

Schedule::call(function (): void {
    DB::table('booking_outbox')->whereNull('sent_at')
        ->select('slot_id')->chunkById(100, function ($batch): void {
            foreach ($batch as $row) {
                SendBookingConfirmation::dispatch((int) $row->slot_id);
            }
        }, 'slot_id');
})->name('relay-confirmations')->everyMinute()->withoutOverlapping();
```

Run the scheduler and an asynchronous worker with a shared lock cache. Job uniqueness reduces redundant pushes. It cannot cover a crash between provider acceptance and `sent_at`. That retry must use the **same key**. A plain SMTP send has no such guarantee. `sent_at` means provider acknowledgment, not inbox delivery.

The relay scans all pending rows in bounded pages. The job attempt cap is per dispatch; this demonstration will redispatch permanent failures. Before deploying, classify permanent failures, persist a retry budget and next attempt time, quarantine exhausted rows for review and alert on oldest pending age.

## Exercise the contract

### `tests/Feature/BookingTest.php`

```php
<?php

declare(strict_types=1);

use App\Jobs\SendBookingConfirmation;
use Illuminate\Auth\GenericUser;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request as OutboundRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Queue;

uses(Tests\TestCase::class, RefreshDatabase::class);

beforeEach(function (): void {
    DB::table('users')->insert([
        ['id' => 1, 'name' => 'Ada', 'email' => 'ada@example.test', 'password' => 'disabled'],
        ['id' => 2, 'name' => 'Lin', 'email' => 'lin@example.test', 'password' => 'disabled'],
    ]);
    DB::table('room_slots')->insert([
        'id' => 7, 'room_id' => 3, 'starts_at' => now()->addDay()->startOfHour(),
    ]);
});

test('one member wins and another cannot see or replace the booking', function (): void {
    $data = ['slot_id' => 7, 'title' => 'Design review'];
    $this->postJson('/bookings', $data)->assertUnauthorized();
    $this->actingAs(new GenericUser(['id' => 1]));
    $this->postJson('/bookings', $data + ['user_id' => 2])->assertUnprocessable();
    $this->postJson('/bookings', $data)->assertCreated()->assertJsonPath('data.id', 7);
    $this->getJson('/bookings/7')->assertOk()->assertJsonPath('data.title', 'Design review');
    $this->actingAs(new GenericUser(['id' => 2]));
    $this->postJson('/bookings', $data)->assertConflict();
    $this->getJson('/bookings/7')->assertNotFound();
    $this->getJson('/bookings')->assertJsonCount(0, 'data');
    $this->assertDatabaseHas('room_slots', ['id' => 7, 'user_id' => 1]);
    $this->assertDatabaseCount('booking_outbox', 1);
});

test('the relay recovers a pending confirmation and retries with the same key', function (): void {
    Queue::fake();
    $this->actingAs(new GenericUser(['id' => 1]));
    $this->postJson('/bookings', ['slot_id' => 7, 'title' => 'Review'])->assertCreated();
    $this->artisan('schedule:run')->assertSuccessful();
    Queue::assertPushed(SendBookingConfirmation::class, fn ($job) => $job->slotId === 7);

    config(['services.confirmations.url' => 'https://notify.example.test/bookings']);
    Http::preventStrayRequests();
    Http::fake(['notify.example.test/*' => Http::sequence()->pushStatus(503)->pushStatus(202)]);
    $job = new SendBookingConfirmation(7);
    expect(fn () => $job->handle())->toThrow(RuntimeException::class, 'Confirmation not acknowledged');
    $this->assertDatabaseHas('booking_outbox', ['slot_id' => 7, 'sent_at' => null]);
    $job->handle();
    $job->handle();
    Http::assertSentCount(2);
    Http::assertSentInOrder(array_fill(0, 2, fn (OutboundRequest $r) =>
        $r->hasHeader('Idempotency-Key', 'booking:7:confirmed')
    ));
    expect(DB::table('booking_outbox')->value('sent_at'))->not->toBeNull();
});

arch('reservation code uses strict types')
    ->expect([App\Actions\ReserveSlot::class, SendBookingConfirmation::class])
    ->toUseStrictTypes();
```

If `tests/Pest.php` already binds `Tests\TestCase` for feature tests, remove that class from the local `uses()` call. Run `vendor/bin/pest tests/Feature/BookingTest.php` in the disposable app with a test application key. Run `php artisan route:list --path=bookings` and `php artisan schedule:list` to check registration.

**Prove rollback in the SQLite fixture.** With member `1` and free slot `7`, force the second write to fail. A failure before the first write would not test atomicity. Run this in its own disposable test transaction:

```php
DB::statement("CREATE TRIGGER reject_outbox BEFORE INSERT ON booking_outbox
    BEGIN SELECT RAISE(ABORT, 'outbox unavailable'); END");
expect(fn () => (new App\Actions\ReserveSlot())(1, 7, 'Review'))
    ->toThrow(Illuminate\Database\QueryException::class, 'outbox unavailable');
$this->assertDatabaseHas('room_slots', ['id' => 7, 'user_id' => null, 'title' => null]);
$this->assertDatabaseCount('booking_outbox', 0);
```

**What still needs a real integration test:** use two independent connections on the production engine. Synchronize two requests just before the update, release both, and assert one `201`, one `409`, one owner and one outbox row. Kill a worker after provider acceptance, replay, and check the provider recorded one effect. The sequential test and HTTP fake alone cannot establish those guarantees.
