<?php

namespace App\Http\Controllers;

use App\Models\Schedule;
use Illuminate\Http\Request;

class ScheduleController extends Controller
{
    public function index(Request $request)
    {
        $query = Schedule::query()->orderByDesc('created_at')->orderByDesc('id');

        if ($request->filled('division') && strtolower($request->query('division')) !== 'semua') {
            $query->where('division', $request->query('division'));
        }

        if ($request->filled('type') && strtolower($request->query('type')) !== 'semua') {
            $query->where('type', $request->query('type'));
        }

        return response()->json([
            'data' => $query->get(),
        ], 200);
    }

    public function show($id)
    {
        $schedule = Schedule::find($id);

        if (! $schedule) {
            return response()->json([
                'message' => 'Jadwal tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'data' => $schedule,
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'division' => 'required|in:Valorant,MLBB,Caster',
            'type'     => 'required|in:Scrim,Turnamen,Workshop',
            'title'    => 'required|string|max:255',
            'date'     => 'required|string|max:100',
            'time'     => 'nullable|string|max:50',
            'location' => 'nullable|string|max:150',
            'opponent' => 'nullable|string|max:150',
        ], [
            'division.required' => 'Divisi wajib dipilih.',
            'division.in'       => 'Divisi harus Valorant, MLBB, atau Caster.',
            'type.required'     => 'Tipe agenda wajib dipilih.',
            'type.in'           => 'Tipe harus Scrim, Turnamen, atau Workshop.',
            'title.required'    => 'Judul jadwal wajib diisi.',
            'date.required'     => 'Tanggal jadwal wajib diisi.',
        ]);

        $schedule = Schedule::create($validated);

        return response()->json([
            'message' => 'Jadwal berhasil ditambahkan.',
            'data'    => $schedule,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $schedule = Schedule::find($id);

        if (! $schedule) {
            return response()->json([
                'message' => 'Jadwal tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'division' => 'required|in:Valorant,MLBB,Caster',
            'type'     => 'required|in:Scrim,Turnamen,Workshop',
            'title'    => 'required|string|max:255',
            'date'     => 'required|string|max:100',
            'time'     => 'nullable|string|max:50',
            'location' => 'nullable|string|max:150',
            'opponent' => 'nullable|string|max:150',
        ], [
            'division.required' => 'Divisi wajib dipilih.',
            'division.in'       => 'Divisi harus Valorant, MLBB, atau Caster.',
            'type.required'     => 'Tipe agenda wajib dipilih.',
            'type.in'           => 'Tipe harus Scrim, Turnamen, atau Workshop.',
            'title.required'    => 'Judul jadwal wajib diisi.',
            'date.required'     => 'Tanggal jadwal wajib diisi.',
        ]);

        $schedule->update($validated);

        return response()->json([
            'message' => 'Jadwal berhasil diperbarui.',
            'data'    => $schedule,
        ], 200);
    }

    public function destroy($id)
    {
        $schedule = Schedule::find($id);

        if (! $schedule) {
            return response()->json([
                'message' => 'Jadwal tidak ditemukan.',
            ], 404);
        }

        $schedule->delete();

        return response()->json([
            'message' => 'Jadwal berhasil dihapus.',
        ], 200);
    }
}
