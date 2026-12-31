<?php

namespace Database\Seeders;

use App\Models\Program;
use Illuminate\Database\Seeder;

class ProgramSeeder extends Seeder
{
    public function run(): void
    {
        $programs = [
            [
                'judul'     => 'Campus Valorant Championship 2026',
                'category'  => 'Valorant',
                'icon'      => 'trophy',
                'deskripsi' => 'Turnamen Valorant terbesar antar fakultas dan perguruan tinggi regional dengan sistem gugur ganda, siaran langsung YouTube, dan total hadiah pembinaan jutaan rupiah.',
                'image'     => 'images/program-tournament.jpg',
                'status'    => 'Sedang Berjalan',
                'tanggal'   => '15 - 30 Desember 2026',
            ],
            [
                'judul'     => 'Liga Mahasiswa MLBB Regional',
                'category'  => 'MLBB',
                'icon'      => 'swords',
                'deskripsi' => 'Kompetisi liga Mobile Legends Bang Bang berformat round-robin selama satu bulan untuk mengasah draft-pick, komunikasi tim, dan mental bertanding roster utama.',
                'image'     => 'images/divisi-mlbb.jpg',
                'status'    => 'Sedang Berjalan',
                'tanggal'   => '04 Januari 2027',
            ],
            [
                'judul'     => 'Esports Coaching Clinic & Bootcamp',
                'category'  => 'Valorant',
                'icon'      => 'graduation-cap',
                'deskripsi' => 'Program pelatihan intensif strategi map control, review VOD pertandingan, serta manajemen stres bertanding bersama analis dan mantan pro-player nasional.',
                'image'     => 'images/program-bootcamp.jpg',
                'status'    => 'Perencanaan',
                'tanggal'   => '18 Januari 2027',
            ],
            [
                'judul'     => 'Workshop Shoutcasting & Live Production OBS',
                'category'  => 'Caster',
                'icon'      => 'mic',
                'deskripsi' => 'Pelatihan praktis teknik play-by-play casting, color commentary, switching scene OBS Studio, audio mixing, dan overlay grafis turnamen langsung di Lab Multimedia.',
                'image'     => 'images/divisi-caster.svg',
                'status'    => 'Perencanaan',
                'tanggal'   => '25 Januari 2027',
            ],
            [
                'judul'     => 'Internal Scrim & Talent Scouting Batch 2',
                'category'  => 'Umum',
                'icon'      => 'target',
                'deskripsi' => 'Seleksi terbuka bagi seluruh mahasiswa aktif untuk menjaring talenta potensial di divisi Valorant, MLBB, serta tim kreatif media dan shoutcasting.',
                'image'     => 'images/program-scrim.jpg',
                'status'    => 'Terlaksana',
                'tanggal'   => '20 September 2026',
            ],
            [
                'judul'     => 'Cyber Esport Gathering & Awards Night',
                'category'  => 'Umum',
                'icon'      => 'award',
                'deskripsi' => 'Malam apresiasi tahunan bagi atlet, pengurus, dan komunitas esports kampus atas capaian trophy regional serta peluncuran jersey edisi terbaru.',
                'image'     => 'images/hero-arena.jpg',
                'status'    => 'Terlaksana',
                'tanggal'   => '12 November 2026',
            ],
        ];

        foreach ($programs as $data) {
            Program::updateOrCreate(
                ['judul' => $data['judul']],
                $data
            );
        }
    }
}
