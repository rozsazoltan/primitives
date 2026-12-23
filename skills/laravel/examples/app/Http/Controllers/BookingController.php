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
