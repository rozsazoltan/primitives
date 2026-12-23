<?php

declare(strict_types=1);

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

test('booking reads use the intended SQLite indexes', function (): void {
    // SQLite fixture only; inspect EXPLAIN on the production engine separately.
    $plan = static fn (string $sql, array $bindings = []): string => collect(DB::select('EXPLAIN QUERY PLAN '.$sql, $bindings))
        ->pluck('detail')
        ->implode("\n");

    expect($plan(
        'SELECT id, room_id, starts_at, title FROM room_slots WHERE user_id = ? ORDER BY id',
        [1],
    ))->toContain('room_slots_user_id_id_index');

    expect($plan(
        'SELECT slot_id FROM booking_outbox WHERE sent_at IS NULL AND quarantined_at IS NULL AND attempts < ? AND next_attempt_at <= ? AND (lease_until IS NULL OR lease_until <= ?) ORDER BY slot_id',
        [4, '2026-12-22 00:00:00', '2026-12-22 00:00:00'],
    ))->toContain('booking_outbox_due');
});
