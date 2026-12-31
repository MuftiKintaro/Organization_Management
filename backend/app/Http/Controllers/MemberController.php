<?php

namespace App\Http\Controllers;

use App\Models\Aspiration;
use App\Models\Schedule;
use App\Models\ScheduleRegistration;
use Illuminate\Http\Request;

class MemberController extends Controller
{
    /**
     * List current authenticated member's registered scrim/tournament/workshop history.
     */
    public function myRegistrations()
    {
        /** @var \App\Models\User $user */
        $user = auth('api')->user();

        $registrations = ScheduleRegistration::query()
            ->with('schedule')
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'data' => $registrations,
        ], 200);
    }

    /**
     * Register current authenticated member to a scrim/event/workshop without re-entering name/email.
     */
    public function registerSchedule(Request $request, $scheduleId)
    {
        /** @var \App\Models\User $user */
        $user = auth('api')->user();

        $schedule = Schedule::find($scheduleId);
        if (! $schedule) {
            return response()->json([
                'message' => 'Jadwal tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'note' => 'nullable|string|max:255',
        ]);

        $registration = ScheduleRegistration::firstOrCreate(
            [
                'user_id'     => $user->id,
                'schedule_id' => $schedule->id,
            ],
            [
                'note'   => $validated['note'] ?? null,
                'status' => 'Terdaftar',
            ]
        );

        $wasRecentlyCreated = $registration->wasRecentlyCreated;
        $registration->load('schedule');

        return response()->json([
            'message' => $wasRecentlyCreated
                ? 'Berhasil mendaftar ke jadwal kegiatan ini!'
                : 'Kamu sudah terdaftar pada jadwal kegiatan ini.',
            'data'    => $registration,
        ], $wasRecentlyCreated ? 201 : 200);
    }

    /**
     * Cancel current authenticated member's registration from a schedule.
     */
    public function cancelSchedule($scheduleId)
    {
        /** @var \App\Models\User $user */
        $user = auth('api')->user();

        $deleted = ScheduleRegistration::query()
            ->where('user_id', $user->id)
            ->where('schedule_id', $scheduleId)
            ->delete();

        if (! $deleted) {
            return response()->json([
                'message' => 'Pendaftaran pada jadwal ini tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'message' => 'Pendaftaran kegiatan berhasil dibatalkan.',
        ], 200);
    }

    /**
     * List current authenticated member's submitted aspirations/suggestions.
     */
    public function myAspirations()
    {
        /** @var \App\Models\User $user */
        $user = auth('api')->user();

        $aspirations = Aspiration::query()
            ->where('user_id', $user->id)
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'data' => $aspirations,
        ], 200);
    }

    /**
     * Submit aspiration/suggestion directly using authenticated JWT account.
     */
    public function storeAspiration(Request $request)
    {
        /** @var \App\Models\User $user */
        $user = auth('api')->user();

        $validated = $request->validate([
            'category' => 'required|in:Saran,Aspirasi,Kendala,Event',
            'subject'  => 'required|string|max:150',
            'message'  => 'required|string|min:10|max:2000',
        ], [
            'category.required' => 'Kategori aspirasi wajib dipilih.',
            'category.in'       => 'Kategori tidak valid.',
            'subject.required'  => 'Judul aspirasi/saran wajib diisi.',
            'message.required'  => 'Isi pesan wajib diisi.',
            'message.min'       => 'Pesan minimal 10 karakter.',
        ]);

        $aspiration = Aspiration::create([
            'user_id'  => $user->id,
            'category' => $validated['category'],
            'subject'  => $validated['subject'],
            'message'  => $validated['message'],
            'status'   => 'Menunggu',
        ]);

        return response()->json([
            'message' => 'Aspirasi/saran berhasil dikirim ke pengurus UKM.',
            'data'    => $aspiration,
        ], 201);
    }
}
