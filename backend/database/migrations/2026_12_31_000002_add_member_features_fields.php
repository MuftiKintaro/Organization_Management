<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (! Schema::hasColumn('users', 'division')) {
                $table->string('division')->default('Umum')->after('role');
            }
        });

        Schema::table('schedules', function (Blueprint $table) {
            if (! Schema::hasColumn('schedules', 'room_link')) {
                $table->string('room_link')->nullable()->after('location');
            }
            if (! Schema::hasColumn('schedules', 'captain_contact')) {
                $table->string('captain_contact')->nullable()->after('room_link');
            }
        });

        if (! Schema::hasTable('schedule_registrations')) {
            Schema::create('schedule_registrations', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained()->cascadeOnDelete();
                $table->foreignId('schedule_id')->constrained()->cascadeOnDelete();
                $table->string('note')->nullable();
                $table->string('status')->default('Terdaftar');
                $table->timestamps();

                $table->unique(['user_id', 'schedule_id']);
            });
        }

        if (! Schema::hasTable('aspirations')) {
            Schema::create('aspirations', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained()->cascadeOnDelete();
                $table->string('category')->default('Saran');
                $table->string('subject');
                $table->text('message');
                $table->string('status')->default('Menunggu');
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('aspirations');
        Schema::dropIfExists('schedule_registrations');

        Schema::table('schedules', function (Blueprint $table) {
            if (Schema::hasColumn('schedules', 'captain_contact')) {
                $table->dropColumn('captain_contact');
            }
            if (Schema::hasColumn('schedules', 'room_link')) {
                $table->dropColumn('room_link');
            }
        });

        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'division')) {
                $table->dropColumn('division');
            }
        });
    }
};
