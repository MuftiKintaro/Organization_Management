<?php

namespace App\Http\Controllers;

use App\Models\Schedule;
use App\Models\ScheduleRegistration;
use Illuminate\Http\Request;

class ScheduleController extends Controller
{
    /**
     * Safely resolve JWT user on public endpoints without failing on missing/expired token.
     */
    protected function getOptionalUser()
    {
        try {
            /** @var mixed $guard */
            $guard = auth('api');
            return $guard->user();
        } catch (\Throwable $e) {
            return null;
        }
    }

    /**
     * Shape schedule payload based on Guest vs Authenticated Member/Admin access.
     */
    protected function formatSchedule(Schedule $schedule, $user, array $registeredIds = []): array
    {
        $isAuth = $user !== null;

        return [
            'id'                  => $schedule->id,
            'division'            => $schedule->division,
            'type'                => $schedule->type,
            'title'               => $schedule->title,
            'date'                => $schedule->date,
            'time'                => $schedule->time,
            'location'            => $schedule->location,
            'opponent'            => $schedule->opponent,
            // Protected member-only fields: hidden for unauthenticated guests
            'room_link'           => $isAuth ? $schedule->room_link : null,
            'captain_contact'     => $isAuth ? $schedule->captain_contact : null,
            'is_private_locked'   => ! $isAuth,
            'is_registered'       => $isAuth ? in_array($schedule->id, $registeredIds, true) : false,
            'registrations_count' => (int) ($schedule->registrations_count ?? $schedule->registrations()->count()),
            'created_at'          => $schedule->created_at,
            'updated_at'          => $schedule->updated_at,
        ];
    }

    public function index(Request $request)
    {
        $query = Schedule::query()
            ->withCount('registrations')
            ->orderByDesc('created_at')
            ->orderByDesc('id');

        if ($request->filled('division') && strtolower($request->query('division')) !== 'semua') {
            $query->where('division', $request->query('division'));
        }

        if ($request->filled('type') && strtolower($request->query('type')) !== 'semua') {
            $query->where('type', $request->query('type'));
        }

        $user = $this->getOptionalUser();
        $registeredIds = $user
            ? ScheduleRegistration::where('user_id', $user->id)->pluck('schedule_id')->all()
            : [];

        $schedules = $query->get()->map(fn (Schedule $s) => $this->formatSchedule($s, $user, $registeredIds));

        return response()->json([
            'data'           => $schedules,
            'access_level'   => $user ? ($user->role === 'admin' ? 'admin' : 'member') : 'guest',
        ], 200);
    }

    public function show($id)
    {
        $schedule = Schedule::withCount('registrations')->find($id);

        if (! $schedule) {
            return response()->json([
                'message' => 'Jadwal tidak ditemukan.',
            ], 404);
        }

        $user = $this->getOptionalUser();
        $registeredIds = $user
            ? ScheduleRegistration::where('user_id', $user->id)->where('schedule_id', $schedule->id)->pluck('schedule_id')->all()
            : [];

        return response()->json([
            'data'         => $this->formatSchedule($schedule, $user, $registeredIds),
            'access_level' => $user ? ($user->role === 'admin' ? 'admin' : 'member') : 'guest',
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'division'        => 'required|in:Valorant,MLBB,Caster',
            'type'            => 'required|in:Scrim,Turnamen,Workshop',
            'title'           => 'required|string|max:255',
            'date'            => 'required|string|max:100',
            'time'            => 'nullable|string|max:50',
            'location'        => 'nullable|string|max:150',
            'room_link'       => 'nullable|string|max:255',
            'captain_contact' => 'nullable|string|max:150',
            'opponent'        => 'nullable|string|max:150',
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
            'data'    => $this->formatSchedule($schedule, $this->getOptionalUser()),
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
            'division'        => 'required|in:Valorant,MLBB,Caster',
            'type'            => 'required|in:Scrim,Turnamen,Workshop',
            'title'           => 'required|string|max:255',
            'date'            => 'required|string|max:100',
            'time'            => 'nullable|string|max:50',
            'location'        => 'nullable|string|max:150',
            'room_link'       => 'nullable|string|max:255',
            'captain_contact' => 'nullable|string|max:150',
            'opponent'        => 'nullable|string|max:150',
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
            'data'    => $this->formatSchedule($schedule, $this->getOptionalUser()),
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
