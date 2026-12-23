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
                'next_attempt_at' => now(),
            ]);

            return true;
        }, attempts: 3);
    }
}
