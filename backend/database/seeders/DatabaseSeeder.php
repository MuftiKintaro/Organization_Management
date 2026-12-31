<?php

namespace Database\Seeders;

use App\Models\Aspiration;
use App\Models\Schedule;
use App\Models\ScheduleRegistration;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin (Pengurus UKM) - dibuat manual lewat seeder agar aman
        User::updateOrCreate(
            ['email' => 'admin@ukmesport.ac.id'],
            [
                'name'     => 'Budi Anantha (Admin)',
                'password' => Hash::make('Admin123!'),
                'role'     => 'admin',
                'division' => 'Umum',
            ]
        );

        // User (Anggota / Mahasiswa) demo siap pakai
        $demoUser = User::updateOrCreate(
            ['email' => 'user@ukmesport.ac.id'],
            [
                'name'     => 'Raka Pratama',
                'password' => Hash::make('User123!'),
                'role'     => 'user',
                'division' => 'Valorant',
            ]
        );

        // Anggota dummy realistis tambahan
        $members = [
            ['name' => 'Reynaldi Saputra', 'email' => 'reynaldi@ukmesport.ac.id', 'division' => 'MLBB'],
            ['name' => 'Siti Rahma Putri', 'email' => 'siti.rahma@ukmesport.ac.id', 'division' => 'Caster'],
            ['name' => 'Dimas Wijaya', 'email' => 'dimas.w@ukmesport.ac.id', 'division' => 'Valorant'],
            ['name' => 'Nabila Azahra', 'email' => 'nabila.a@ukmesport.ac.id', 'division' => 'Caster'],
        ];

        foreach ($members as $member) {
            User::updateOrCreate(
                ['email' => $member['email']],
                [
                    'name'     => $member['name'],
                    'password' => Hash::make('User123!'),
                    'role'     => 'user',
                    'division' => $member['division'],
                ]
            );
        }

        $this->call([
            ProgramSeeder::class,
            ScheduleSeeder::class,
        ]);

        // Seed sample schedule registrations for demo member
        $valorantScrim = Schedule::where('division', 'Valorant')->where('type', 'Scrim')->first();
        $valorantWorkshop = Schedule::where('division', 'Valorant')->where('type', 'Workshop')->first();

        if ($valorantScrim) {
            ScheduleRegistration::updateOrCreate(
                ['user_id' => $demoUser->id, 'schedule_id' => $valorantScrim->id],
                ['note' => 'Role Duelist / Initiator — siap hadir 19:15 WIB', 'status' => 'Terdaftar']
            );
        }

        if ($valorantWorkshop) {
            ScheduleRegistration::updateOrCreate(
                ['user_id' => $demoUser->id, 'schedule_id' => $valorantWorkshop->id],
                ['note' => 'Ingin ikut review map Ascent', 'status' => 'Terdaftar']
            );
        }

        // Seed sample aspirations from members
        Aspiration::updateOrCreate(
            ['user_id' => $demoUser->id, 'subject' => 'Usulan Jadwal Scrim Tambahan Weekend'],
            [
                'category' => 'Saran',
                'message'  => 'Mohon dipertimbangkan sesi scrim tambahan hari Minggu malam agar roster cadangan bisa ikut berlatih.',
                'status'   => 'Ditinjau',
            ]
        );

        Aspiration::updateOrCreate(
            ['user_id' => $demoUser->id, 'subject' => 'Permintaan Materi Setup OBS Dasar'],
            [
                'category' => 'Event',
                'message'  => 'Apakah bisa diadakan rekaman VOD dari workshop OBS kemarin untuk dipelajari ulang anggota baru?',
                'status'   => 'Selesai',
            ]
        );
    }
}
