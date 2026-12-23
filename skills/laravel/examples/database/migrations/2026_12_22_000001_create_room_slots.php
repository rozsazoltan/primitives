<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('room_slots', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('room_id');
            $table->dateTime('starts_at');
            $table->foreignId('user_id')->nullable()->constrained('users');
            $table->string('title')->nullable();
            $table->unique(['room_id', 'starts_at']);
            $table->index(['user_id', 'id']);
        });

        Schema::create('booking_outbox', function (Blueprint $table): void {
            $table->foreignId('slot_id')->primary()->constrained('room_slots');
            $table->timestamp('created_at');
            $table->timestamp('sent_at')->nullable();
            $table->unsignedTinyInteger('attempts')->default(0);
            $table->timestamp('next_attempt_at')->nullable();
            $table->timestamp('lease_until')->nullable();
            $table->uuid('lease_token')->nullable();
            $table->timestamp('permanent_failed_at')->nullable();
            $table->timestamp('quarantined_at')->nullable();
            $table->string('last_error_code', 64)->nullable();
            $table->index(['sent_at', 'quarantined_at', 'next_attempt_at', 'slot_id'], 'booking_outbox_due');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_outbox');
        Schema::dropIfExists('room_slots');
    }
};
