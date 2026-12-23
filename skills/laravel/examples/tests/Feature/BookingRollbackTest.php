<?php

declare(strict_types=1);

use App\Actions\ReserveSlot;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

test('failed outbox insert rolls back the slot claim', function (): void {
    DB::table('users')->insert([
        'id' => 1,
        'name' => 'Ada',
        'email' => 'ada@example.test',
        'password' => 'disabled',
    ]);
    DB::table('room_slots')->insert([
        'id' => 7,
        'room_id' => 3,
        'starts_at' => now()->addDay()->startOfHour(),
    ]);

    // SQLite-only rollback drill; repeat concurrency checks on the production engine.
    DB::statement("CREATE TRIGGER reject_outbox BEFORE INSERT ON booking_outbox
        BEGIN SELECT RAISE(ABORT, 'outbox unavailable'); END");

    expect(fn () => (new ReserveSlot)(1, 7, 'Review'))
        ->toThrow(QueryException::class, 'outbox unavailable');
    $this->assertDatabaseHas('room_slots', ['id' => 7, 'user_id' => null, 'title' => null]);
    $this->assertDatabaseCount('booking_outbox', 0);
});
