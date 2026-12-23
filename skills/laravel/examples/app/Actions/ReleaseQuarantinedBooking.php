<?php

declare(strict_types=1);

namespace App\Actions;

use Illuminate\Support\Facades\DB;
use RuntimeException;

final class ReleaseQuarantinedBooking
{
    public function __invoke(int $slotId): void
    {
        $released = DB::table('booking_outbox')
            ->where('slot_id', $slotId)
            ->whereNull('sent_at')
            ->whereNotNull('quarantined_at')
            ->whereNull('lease_token')
            ->update([
                'attempts' => 0,
                'next_attempt_at' => now(),
                'lease_until' => null,
                'lease_token' => null,
                'permanent_failed_at' => null,
                'quarantined_at' => null,
                'last_error_code' => null,
            ]);

        if ($released !== 1) {
            throw new RuntimeException('Outbox row is not quarantined');
        }
    }
}
