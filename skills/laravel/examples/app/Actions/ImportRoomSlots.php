<?php

declare(strict_types=1);

namespace App\Actions;

use DateTimeImmutable;
use DateTimeZone;
use Illuminate\Support\Facades\DB;
use RuntimeException;

final class ImportRoomSlots
{
    public const MAX_ROWS = 10000;

    public const CHUNK_SIZE = 500;

    /**
     * @return array{inserted: int, skipped: int}
     */
    public function __invoke(string $path): array
    {
        if (! is_file($path) || ! is_readable($path)) {
            throw new RuntimeException('Import file is not readable.');
        }

        $handle = fopen($path, 'rb');
        if ($handle === false) {
            throw new RuntimeException('Import file could not be opened.');
        }

        try {
            $header = fgetcsv($handle, null, ',', '"', '');
            if ($header !== ['room_id', 'starts_at']) {
                throw new RuntimeException('Unexpected import header.');
            }

            return DB::transaction(function () use ($handle): array {
                $rows = [];
                $seen = 0;
                $inserted = 0;

                while (($row = fgetcsv($handle, null, ',', '"', '')) !== false) {
                    if ($row === [null]) {
                        continue;
                    }
                    if (++$seen > self::MAX_ROWS) {
                        throw new RuntimeException('Import exceeds the 10000-row bound.');
                    }

                    $rows[] = $this->normalizeRow($row);

                    if (count($rows) === self::CHUNK_SIZE) {
                        $inserted += DB::table('room_slots')->insertOrIgnore($rows);
                        $rows = [];
                    }
                }

                if ($rows !== []) {
                    $inserted += DB::table('room_slots')->insertOrIgnore($rows);
                }

                return [
                    'inserted' => $inserted,
                    'skipped' => $seen - $inserted,
                ];
            });
        } finally {
            fclose($handle);
        }
    }

    /**
     * @param  array<int, string|null>  $row
     * @return array{room_id: int, starts_at: string}
     */
    private function normalizeRow(array $row): array
    {
        if (count($row) !== 2) {
            throw new RuntimeException('Each import row must contain room_id and starts_at.');
        }

        [$roomId, $startsAt] = $row;
        if (! is_string($roomId) || ! ctype_digit($roomId) || (string) (int) $roomId !== $roomId || (int) $roomId < 1) {
            throw new RuntimeException('Invalid room_id.');
        }
        if (! is_string($startsAt) || ! preg_match('/^\d{4}-\d{2}-\d{2} \d{2}:00:00$/', $startsAt)) {
            throw new RuntimeException('Invalid starts_at.');
        }

        $parsed = DateTimeImmutable::createFromFormat('!Y-m-d H:i:s', $startsAt, new DateTimeZone('UTC'));
        if ($parsed === false || $parsed->format('Y-m-d H:i:s') !== $startsAt) {
            throw new RuntimeException('Invalid starts_at.');
        }

        return ['room_id' => (int) $roomId, 'starts_at' => $startsAt];
    }
}
