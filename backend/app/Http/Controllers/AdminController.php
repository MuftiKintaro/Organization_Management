<?php

namespace App\Http\Controllers;

use App\Models\Program;
use App\Models\Schedule;
use App\Models\User;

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
                'total'  => User::count(),
                'admins' => User::where('role', 'admin')->count(),
                'members' => User::where('role', 'user')->count(),
            ],
        ], 200);
    }

    public function users()
    {
        $users = User::query()
            ->select(['id', 'name', 'email', 'role', 'created_at'])
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'data' => $users,
        ], 200);
    }
}
