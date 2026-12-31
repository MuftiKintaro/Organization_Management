<?php

namespace Database\Seeders;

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
            ]
        );

        // User (Anggota / Mahasiswa) demo siap pakai
        User::updateOrCreate(
            ['email' => 'user@ukmesport.ac.id'],
            [
                'name'     => 'Raka Pratama',
                'password' => Hash::make('User123!'),
                'role'     => 'user',
            ]
        );

        // Anggota dummy realistis tambahan
        $members = [
            ['name' => 'Reynaldi Saputra', 'email' => 'reynaldi@ukmesport.ac.id'],
            ['name' => 'Siti Rahma Putri', 'email' => 'siti.rahma@ukmesport.ac.id'],
            ['name' => 'Dimas Wijaya', 'email' => 'dimas.w@ukmesport.ac.id'],
            ['name' => 'Nabila Azahra', 'email' => 'nabila.a@ukmesport.ac.id'],
        ];

        foreach ($members as $member) {
            User::updateOrCreate(
                ['email' => $member['email']],
                [
                    'name'     => $member['name'],
                    'password' => Hash::make('User123!'),
                    'role'     => 'user',
                ]
            );
        }

        $this->call([
            ProgramSeeder::class,
            ScheduleSeeder::class,
        ]);
    }
}
