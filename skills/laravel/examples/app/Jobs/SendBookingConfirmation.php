<?php

declare(strict_types=1);

namespace App\Jobs;

use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

final class SendBookingConfirmation implements ShouldBeUnique, ShouldQueue
{
    use Queueable;

    public const MAX_ATTEMPTS = 4;

    public int $tries = 1;

    public int $timeout = 15;

    public int $uniqueFor = 300;

    public function __construct(public readonly int $slotId) {}

    public function uniqueId(): string
    {
        return (string) $this->slotId;
    }

    public function handle(): void
    {
        $now = now();
        $leaseToken = (string) Str::uuid();
        $claimed = DB::table('booking_outbox')
            ->where('slot_id', $this->slotId)
            ->whereNull('sent_at')
            ->whereNull('quarantined_at')
            ->where('attempts', '<', self::MAX_ATTEMPTS)
            ->where('next_attempt_at', '<=', $now)
            ->where(function ($query) use ($now): void {
                $query->whereNull('lease_until')->orWhere('lease_until', '<=', $now);
            })
            ->update([
                'attempts' => DB::raw('attempts + 1'),
                'lease_until' => $now->copy()->addMinute(),
                'lease_token' => $leaseToken,
            ]);

        if ($claimed !== 1) {
            return;
        }

        $attempt = DB::table('booking_outbox')
            ->where('slot_id', $this->slotId)
            ->where('lease_token', $leaseToken)
            ->value('attempts');
        if ($attempt === null) {
            return;
        }

        try {
            $response = Http::timeout(5)->withoutRedirecting()
                ->withHeaders(['Idempotency-Key' => "booking:{$this->slotId}:confirmed"])
                ->post(config('services.confirmations.url'), ['booking_id' => $this->slotId]);
        } catch (ConnectionException) {
            $this->retryOrQuarantine((int) $attempt, 'network_error', $leaseToken);

            return;
        }

        if ($response->successful()) {
            $this->finish($leaseToken, [
                'sent_at' => now(),
                'next_attempt_at' => null,
                'lease_until' => null,
                'lease_token' => null,
                'last_error_code' => null,
            ]);

            return;
        }

        $status = $response->status();
        $errorCode = "provider_http_{$status}";
        if ($response->serverError() || in_array($status, [408, 429], true)) {
            $this->retryOrQuarantine((int) $attempt, $errorCode, $leaseToken);

            return;
        }

        $this->finish($leaseToken, [
            'permanent_failed_at' => now(),
            'quarantined_at' => now(),
            'next_attempt_at' => null,
            'lease_until' => null,
            'lease_token' => null,
            'last_error_code' => $errorCode,
        ]);
    }

    private function retryOrQuarantine(int $attempt, string $errorCode, string $leaseToken): void
    {
        $changes = [
            'last_error_code' => $errorCode,
            'lease_until' => null,
            'lease_token' => null,
        ];

        if ($attempt >= self::MAX_ATTEMPTS) {
            $changes['next_attempt_at'] = null;
            $changes['quarantined_at'] = now();
        } else {
            $changes['next_attempt_at'] = now()->addSeconds(match ($attempt) {
                1 => 15,
                2 => 60,
                default => 300,
            });
        }

        $this->finish($leaseToken, $changes);
    }

    private function finish(string $leaseToken, array $changes): void
    {
        DB::table('booking_outbox')
            ->where('slot_id', $this->slotId)
            ->where('lease_token', $leaseToken)
            ->whereNull('sent_at')
            ->update($changes);
    }
}
