<?php

namespace App\Http\Controllers;

use App\Models\Schedule;
use Illuminate\Http\Request;

class ScheduleController extends Controller

{
    public function index(Request $request)
    {
        $query = Schedule::query()->orderBy('created_at', 'desc');

        if ($request->filled('division')) {
            $query->where('division', $request->query('division'));
        }

        return response()->json([
            'data' => $query->get(),
        ]);
    }

    public function store(Request $request)
    {
        $user = auth('api')->user();
        if (!$user || $user->role !== 'pengurus') {
            return response()->json(['message' => 'Akses ditolak. Khusus Pengurus.'], 403);
        }

        $validated = $request->validate([
            'division' => 'required|string|max:50',
            'type'     => 'required|string|max:50',
            'title'    => 'required|string|max:255',
            'date'     => 'required|string|max:100',
            'time'     => 'nullable|string|max:50',
            'location' => 'nullable|string|max:150',
            'opponent' => 'nullable|string|max:150',
        ]);

        $schedule = Schedule::create($validated);

        return response()->json([
            'message' => 'Jadwal berhasil ditambahkan.',
            'data'    => $schedule,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $user = auth('api')->user();
        if (!$user || $user->role !== 'pengurus') {
            return response()->json(['message' => 'Akses ditolak. Khusus Pengurus.'], 403);
        }

        $schedule = Schedule::find($id);
        if (!$schedule) {
            return response()->json(['message' => 'Jadwal tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'division' => 'required|string|max:50',
            'type'     => 'required|string|max:50',
            'title'    => 'required|string|max:255',
            'date'     => 'required|string|max:100',
            'time'     => 'nullable|string|max:50',
            'location' => 'nullable|string|max:150',
            'opponent' => 'nullable|string|max:150',
        ]);

        $schedule->update($validated);

        return response()->json([
            'message' => 'Jadwal berhasil diperbarui.',
            'data'    => $schedule,
        ]);
    }

    public function destroy($id)
    {
        $user = auth('api')->user();
        if (!$user || $user->role !== 'pengurus') {
            return response()->json(['message' => 'Akses ditolak. Khusus Pengurus.'], 403);
        }

        $schedule = Schedule::find($id);
        if (!$schedule) {
            return response()->json(['message' => 'Jadwal tidak ditemukan.'], 404);
        }

        $schedule->delete();

        return response()->json([
            'message' => 'Jadwal berhasil dihapus.',
        ]);
    }
}
