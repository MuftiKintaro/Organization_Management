<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
        {
            Schema::create('schedules', function (Blueprint $table) {
            $table->id();
            $table->string('division'); // Valorant, MLBB, Caster
            $table->string('type');     // Scrim, Turnamen
            $table->string('title');
            $table->string('date');
            $table->string('time')->nullable();
            $table->string('location')->nullable();
            $table->string('opponent')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('schedules');
    }
};
