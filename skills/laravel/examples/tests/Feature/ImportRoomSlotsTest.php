<?php

declare(strict_types=1);

use App\Actions\ImportRoomSlots;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

test('import inserts room slots once with bounded SQL batches', function (): void {
    DB::table('room_slots')->insert([
        'room_id' => 3,
        'starts_at' => '2026-12-23 09:00:00',
    ]);

    $path = tempnam(sys_get_temp_dir(), 'room-slots-');
    if ($path === false) {
        throw new RuntimeException('Cannot create temporary import file.');
    }

    try {
        file_put_contents($path, "room_id,starts_at\n3,2026-12-23 09:00:00\n3,2026-12-23 10:00:00\n4,2026-12-23 10:00:00\n");

        expect((new ImportRoomSlots)($path))->toBe(['inserted' => 2, 'skipped' => 1]);
        expect(DB::table('room_slots')->count())->toBe(3);

        expect((new ImportRoomSlots)($path))->toBe(['inserted' => 0, 'skipped' => 3]);
        expect(DB::table('room_slots')->count())->toBe(3);
    } finally {
        unlink($path);
    }
});

test('malformed import rows roll back earlier chunks', function (): void {
    $start = new DateTimeImmutable('2026-01-01 00:00:00', new DateTimeZone('UTC'));
    $lines = ['room_id,starts_at'];
    for ($i = 0; $i < ImportRoomSlots::CHUNK_SIZE; $i++) {
        $lines[] = '3,'.$start->modify("+{$i} hours")->format('Y-m-d H:i:s');
    }
    $lines[] = '3,not-a-date';

    $path = tempnam(sys_get_temp_dir(), 'room-slots-');
    if ($path === false) {
        throw new RuntimeException('Cannot create temporary import file.');
    }

    try {
        file_put_contents($path, implode("\n", $lines)."\n");

        expect(fn () => (new ImportRoomSlots)($path))
            ->toThrow(RuntimeException::class, 'Invalid starts_at.');
        expect(DB::table('room_slots')->count())->toBe(0);
    } finally {
        unlink($path);
    }
});
