<?php

declare(strict_types=1);

use App\Actions\ReleaseQuarantinedBooking;
use App\Actions\ReserveSlot;
use App\Jobs\SendBookingConfirmation;
use Illuminate\Auth\GenericUser;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Client\Request as OutboundRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Queue;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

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

test('retry state is persisted and delayed retries keep the event key', function (): void {
    Queue::fake();
    $this->actingAs(new GenericUser(['id' => 1]));
    $this->postJson('/bookings', ['slot_id' => 7, 'title' => 'Review'])->assertCreated();
    $this->artisan('schedule:run')->assertSuccessful();
    Queue::assertPushed(SendBookingConfirmation::class, fn ($job) => $job->slotId === 7);

    config(['services.confirmations.url' => 'https://notify.example.test/bookings']);
    Http::preventStrayRequests();
    Http::fake(['notify.example.test/*' => Http::sequence()->pushStatus(503)->pushStatus(202)]);
    $startedAt = now();
    $job = new SendBookingConfirmation(7);
    $job->handle();
    $this->assertDatabaseHas('booking_outbox', [
        'slot_id' => 7,
        'attempts' => 1,
        'next_attempt_at' => $startedAt->copy()->addSeconds(15)->toDateTimeString(),
        'lease_token' => null,
    ]);
    $job->handle();
    Http::assertSentCount(1);
    $this->travel(15)->seconds();
    $job->handle();
    Http::assertSentCount(2);
    Http::assertSentInOrder(array_fill(0, 2, fn (OutboundRequest $r) => $r->hasHeader('Idempotency-Key', 'booking:7:confirmed')));
    $this->assertDatabaseHas('booking_outbox', [
        'slot_id' => 7,
        'attempts' => 2,
        'next_attempt_at' => null,
    ]);
    expect(DB::table('booking_outbox')->value('sent_at'))->not->toBeNull();
});

test('an active lease blocks a duplicate worker', function (): void {
    $this->actingAs(new GenericUser(['id' => 1]));
    $this->postJson('/bookings', ['slot_id' => 7, 'title' => 'Review'])->assertCreated();
    DB::table('booking_outbox')->where('slot_id', 7)->update([
        'lease_until' => now()->addMinute(),
        'lease_token' => '00000000-0000-4000-8000-000000000001',
    ]);
    config(['services.confirmations.url' => 'https://notify.example.test/bookings']);
    Http::preventStrayRequests();
    Http::fake(['notify.example.test/*' => Http::response([], 202)]);

    (new SendBookingConfirmation(7))->handle();

    Http::assertSentCount(0);
    $this->assertDatabaseHas('booking_outbox', [
        'slot_id' => 7,
        'attempts' => 0,
        'lease_token' => '00000000-0000-4000-8000-000000000001',
    ]);
});

test('permanent failures are quarantined and only an operator replay reuses the event key', function (): void {
    Queue::fake();
    $this->actingAs(new GenericUser(['id' => 1]));
    $this->postJson('/bookings', ['slot_id' => 7, 'title' => 'Review'])->assertCreated();
    config(['services.confirmations.url' => 'https://notify.example.test/bookings']);
    Http::preventStrayRequests();
    Http::fake(['notify.example.test/*' => Http::sequence()->pushStatus(422)->pushStatus(202)]);

    (new SendBookingConfirmation(7))->handle();
    $this->assertDatabaseHas('booking_outbox', [
        'slot_id' => 7,
        'attempts' => 1,
        'permanent_failed_at' => now()->toDateTimeString(),
        'quarantined_at' => now()->toDateTimeString(),
        'next_attempt_at' => null,
    ]);
    $health = DB::selectOne(file_get_contents(database_path('queries/booking_outbox_health.sql')));
    expect((int) $health->active_pending)->toBe(0);
    expect((int) $health->due)->toBe(0);
    expect((int) $health->quarantined)->toBe(1);
    expect((int) $health->permanent_failures)->toBe(1);
    expect($health->oldest_active_at)->toBeNull();
    $this->artisan('schedule:run')->assertSuccessful();
    Queue::assertNothingPushed();

    (new ReleaseQuarantinedBooking)(7);
    (new SendBookingConfirmation(7))->handle();

    Http::assertSentCount(2);
    Http::assertSentInOrder(array_fill(0, 2, fn (OutboundRequest $r) => $r->hasHeader('Idempotency-Key', 'booking:7:confirmed')));
    expect(DB::table('booking_outbox')->value('sent_at'))->not->toBeNull();
    (new SendBookingConfirmation(7))->handle();
    Http::assertSentCount(2);
});

test('retry budget quarantines an exhausted provider delivery', function (): void {
    $this->actingAs(new GenericUser(['id' => 1]));
    $this->postJson('/bookings', ['slot_id' => 7, 'title' => 'Review'])->assertCreated();
    config(['services.confirmations.url' => 'https://notify.example.test/bookings']);
    Http::preventStrayRequests();
    Http::fake(['notify.example.test/*' => Http::sequence()
        ->pushStatus(503)->pushStatus(503)->pushStatus(503)->pushStatus(503)]);

    $job = new SendBookingConfirmation(7);
    foreach ([0, 15, 60, 300] as $delay) {
        if ($delay > 0) {
            $this->travel($delay)->seconds();
        }
        $job->handle();
    }

    Http::assertSentCount(4);
    $this->assertDatabaseHas('booking_outbox', [
        'slot_id' => 7,
        'attempts' => SendBookingConfirmation::MAX_ATTEMPTS,
        'permanent_failed_at' => null,
        'quarantined_at' => now()->toDateTimeString(),
        'next_attempt_at' => null,
    ]);
});

arch('reservation code uses strict types')
    ->expect([ReserveSlot::class, SendBookingConfirmation::class])
    ->toUseStrictTypes();
