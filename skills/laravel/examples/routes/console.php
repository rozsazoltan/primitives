<?php

use App\Jobs\SendBookingConfirmation;
use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::call(function (): void {
    $now = now();
    DB::table('booking_outbox')
        ->whereNull('sent_at')
        ->whereNull('quarantined_at')
        ->where('attempts', '>=', SendBookingConfirmation::MAX_ATTEMPTS)
        ->where(function ($query) use ($now): void {
            $query->whereNull('lease_until')->orWhere('lease_until', '<=', $now);
        })
        ->update([
            'quarantined_at' => $now,
            'next_attempt_at' => null,
            'lease_until' => null,
            'lease_token' => null,
        ]);

    DB::table('booking_outbox')
        ->whereNull('sent_at')
        ->whereNull('quarantined_at')
        ->where('attempts', '<', SendBookingConfirmation::MAX_ATTEMPTS)
        ->where('next_attempt_at', '<=', $now)
        ->where(function ($query) use ($now): void {
            $query->whereNull('lease_until')->orWhere('lease_until', '<=', $now);
        })
        ->select('slot_id')->chunkById(100, function ($batch): void {
            foreach ($batch as $row) {
                SendBookingConfirmation::dispatch((int) $row->slot_id);
            }
        }, 'slot_id');
})->name('relay-confirmations')->everyMinute()->withoutOverlapping();
