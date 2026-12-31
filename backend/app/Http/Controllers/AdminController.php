<?php

namespace App\Http\Controllers;

use App\Models\Aspiration;
use App\Models\Program;
use App\Models\Schedule;
use App\Models\ScheduleRegistration;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function stats()
    {
        $programs = Program::all();
        $schedules = Schedule::all();

        $totalPrograms = $programs->count();
        $runningPrograms = $programs->where('status', 'Sedang Berjalan')->count();
        $plannedPrograms = $programs->where('status', 'Perencanaan')->count();
        $donePrograms = $programs->where('status', 'Terlaksana')->count();

        $totalSchedules = $schedules->count();
        $scrimCount = $schedules->where('type', 'Scrim')->count();
        $tournamentCount = $schedules->where('type', 'Turnamen')->count();
        $workshopCount = $schedules->where('type', 'Workshop')->count();

        return response()->json([
            'programs' => [
                'total'      => $totalPrograms,
                'running'    => $runningPrograms,
                'planned'    => $plannedPrograms,
                'done'       => $donePrograms,
                'percentage' => $totalPrograms > 0 ? (int) round(($donePrograms / $totalPrograms) * 100) : 0,
            ],
            'schedules' => [
                'total'      => $totalSchedules,
                'scrim'      => $scrimCount,
                'turnamen'   => $tournamentCount,
                'workshop'   => $workshopCount,
                'byDivision' => [
                    'Valorant' => $schedules->where('division', 'Valorant')->count(),
                    'MLBB'     => $schedules->where('division', 'MLBB')->count(),
                    'Caster'   => $schedules->where('division', 'Caster')->count(),
                ],
            ],
            'users' => [
                'total'         => User::count(),
                'admins'        => User::where('role', 'admin')->count(),
                'members'       => User::where('role', 'user')->count(),
                'registrations' => ScheduleRegistration::count(),
                'aspirations'   => Aspiration::count(),
            ],
        ], 200);
    }

    public function users()
    {
        $users = User::query()
            ->select(['id', 'name', 'email', 'role', 'division', 'created_at'])
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'data' => $users,
        ], 200);
    }

    public function aspirations()
    {
        $aspirations = Aspiration::query()
            ->with('user:id,name,email,division,role')
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'data' => $aspirations,
        ], 200);
    }

    public function updateAspirationStatus(Request $request, $id)
    {
        $aspiration = Aspiration::find($id);
        if (! $aspiration) {
            return response()->json([
                'message' => 'Aspirasi tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'status' => 'required|in:Menunggu,Ditinjau,Selesai',
        ]);

        $aspiration->update(['status' => $validated['status']]);
        $aspiration->load('user:id,name,email,division,role');

        return response()->json([
            'message' => 'Status aspirasi diperbarui.',
            'data'    => $aspiration,
        ], 200);
    }
}
