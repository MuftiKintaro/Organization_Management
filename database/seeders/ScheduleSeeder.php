<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Schedule;

class ScheduleSeeder extends Seeder
{
    public function run(): void
    {
        $schedules = [
            [
                'division' => 'Valorant',
                'type'     => 'Scrim',
                'title'    => 'Weekly Scrim: Cyber Esport vs Kampus Tetangga',
                'date'     => '26 Desember 2026',
                'time'     => '19:30 WIB',
                'opponent' => 'Tim Valorant Universitas B',
                'location' => 'Online (Custom Room & Discord)',
            ],
            [
                'division' => 'Valorant',
                'type'     => 'Turnamen',
                'title'    => 'Campus Valorant Championship - Babak 8 Besar',
                'date'     => '30 Desember 2026',
                'time'     => '13:00 WIB',
                'opponent' => 'TBD (Bracket)',
                'location' => 'Auditorium Kampus / Live YouTube',
            ],
            [
                'division' => 'MLBB',
                'type'     => 'Scrim',
                'title'    => 'Latihan Draft-Pick & Sparring MLBB',
                'date'     => '27 Desember 2026',
                'time'     => '20:00 WIB',
                'opponent' => 'Squad Himpunan Informatika',
                'location' => 'Online (Lobby Turnamen)',
            ],
            [
                'division' => 'MLBB',
                'type'     => 'Turnamen',
                'title'    => 'Liga Mahasiswa MLBB Regional',
                'date'     => '04 Januari 2027',
                'time'     => '10:00 WIB',
                'opponent' => 'Pool A Regional',
                'location' => 'Lab Multimedia',
            ],
            [
                'division' => 'Caster',
                'type'     => 'Scrim',
                'title'    => 'Latihan Live Production OBS & Shoutcasting',
                'date'     => '28 Desember 2026',
                'time'     => '15:00 WIB',
                'opponent' => null,
                'location' => 'Lab Multimedia',
            ],
        ];

        foreach ($schedules as $data) {
            Schedule::create($data);
        }
    }
}
