<?php

namespace Database\Seeders;

use App\Models\Schedule;
use Illuminate\Database\Seeder;

class ScheduleSeeder extends Seeder
{
    public function run(): void
    {
        $schedules = [
            [
                'division'        => 'Valorant',
                'type'            => 'Scrim',
                'title'           => 'Weekly Scrim: Cyber Esport vs Universitas Mitra',
                'date'            => '02 Januari 2027',
                'time'            => '19:30 WIB',
                'opponent'        => 'Tim Valorant Universitas Mitra',
                'location'        => 'Online (Custom Room & Discord)',
                'room_link'       => 'https://discord.gg/cyber-esport-valorant-scrim',
                'captain_contact' => 'Raka (Kapten Valorant) — WA 0812-3456-7801 / Discord @raka.vlr',
            ],
            [
                'division'        => 'Valorant',
                'type'            => 'Turnamen',
                'title'           => 'Campus Valorant Championship - Babak 8 Besar',
                'date'            => '09 Januari 2027',
                'time'            => '13:00 WIB',
                'opponent'        => 'TBD (Upper Bracket)',
                'location'        => 'Auditorium Kampus / Live YouTube',
                'room_link'       => 'https://discord.gg/cyber-esport-cvc-playoff',
                'captain_contact' => 'Budi (Admin UKM) — WA 0812-3456-7890 / Discord @budi.ukm',
            ],
            [
                'division'        => 'Valorant',
                'type'            => 'Workshop',
                'title'           => 'VOD Review & Map Control Session (Ascent & Haven)',
                'date'            => '14 Januari 2027',
                'time'            => '16:00 WIB',
                'opponent'        => null,
                'location'        => 'Lab Multimedia Ruang 2',
                'room_link'       => 'https://discord.gg/cyber-esport-vod-review',
                'captain_contact' => 'Coach Dimas — WA 0812-3456-7802 / Discord @dimas.coach',
            ],
            [
                'division'        => 'MLBB',
                'type'            => 'Scrim',
                'title'           => 'Latihan Draft-Pick & Sparring MLBB',
                'date'            => '03 Januari 2027',
                'time'            => '20:00 WIB',
                'opponent'        => 'Squad Himpunan Informatika',
                'location'        => 'Online (Lobby Turnamen)',
                'room_link'       => 'https://discord.gg/cyber-esport-mlbb-scrim',
                'captain_contact' => 'Reynaldi (Kapten MLBB) — WA 0812-3456-7803 / Discord @rey.mlbb',
            ],
            [
                'division'        => 'MLBB',
                'type'            => 'Turnamen',
                'title'           => 'Liga Mahasiswa MLBB Regional - Week 3',
                'date'            => '10 Januari 2027',
                'time'            => '10:00 WIB',
                'opponent'        => 'Pool A Regional',
                'location'        => 'Lab Multimedia',
                'room_link'       => 'https://discord.gg/cyber-esport-mlbb-liga',
                'captain_contact' => 'Reynaldi (Kapten MLBB) — WA 0812-3456-7803 / Discord @rey.mlbb',
            ],
            [
                'division'        => 'MLBB',
                'type'            => 'Scrim',
                'title'           => 'Sparring Internal Roster A vs Roster B',
                'date'            => '16 Januari 2027',
                'time'            => '19:00 WIB',
                'opponent'        => 'Cyber Esport Roster B',
                'location'        => 'Online (Discord Voice Channel)',
                'room_link'       => 'https://discord.gg/cyber-esport-mlbb-internal',
                'captain_contact' => 'Siti Rahma (Manajer Divisi) — WA 0812-3456-7804',
            ],
            [
                'division'        => 'Caster',
                'type'            => 'Workshop',
                'title'           => 'Latihan Live Production OBS & Overlay Scene',
                'date'            => '05 Januari 2027',
                'time'            => '15:00 WIB',
                'opponent'        => null,
                'location'        => 'Studio Broadcast Lab Multimedia',
                'room_link'       => 'https://discord.gg/cyber-esport-broadcast',
                'captain_contact' => 'Nabila (Koord. Caster) — WA 0812-3456-7805 / Discord @nabila.cast',
            ],
            [
                'division'        => 'Caster',
                'type'            => 'Turnamen',
                'title'           => 'Jadwal Liputan & Shoutcasting Babak Playoff',
                'date'            => '09 Januari 2027',
                'time'            => '12:30 WIB',
                'opponent'        => 'Tim Broadcast Kampus',
                'location'        => 'Auditorium Kampus',
                'room_link'       => 'https://discord.gg/cyber-esport-playoff-crew',
                'captain_contact' => 'Nabila (Koord. Caster) — WA 0812-3456-7805 / Discord @nabila.cast',
            ],
        ];

        foreach ($schedules as $data) {
            Schedule::updateOrCreate(
                ['title' => $data['title'], 'division' => $data['division']],
                $data
            );
        }
    }
}
