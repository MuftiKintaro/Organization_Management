# Cyber Esport UKM — Organization Management (Monorepo)

Platform manajemen organisasi **Unit Kegiatan Mahasiswa (UKM) Cyber Esport** berbasis arsitektur **Monorepo (`backend/` + `frontend/`)**. Dirancang untuk mengelola informasi divisi game kompetitif (Valorant, MLBB, Caster & Production), prestasi, struktur pengurus (BPH), jadwal scrim & turnamen, pendaftaran kegiatan, aspirasi anggota, serta program kerja mahasiswa dengan pembagian hak akses **Tamu vs Member (`user`) vs Admin (`admin`)**.

---

## Struktur Monorepo

```text
Organization_Management/
├── backend/          # Laravel 10 REST API (JWT Auth, RBAC admin/user, CRUD, Seeder, SQLite/MySQL)
├── frontend/         # React 18 + Vite + Tailwind CSS (SPA, Admin Dashboard, Local Seed Fallback)
├── .gitignore
└── README.md
```

---

## Tech Stack

- **Backend (`backend/`)**: Laravel 10, PHP 8.2+, JWT Auth (`php-open-source-saver/jwt-auth`), Eloquent ORM
- **Frontend (`frontend/`)**: React 18, Vite 6, Tailwind CSS 3, React Router 6, Lucide Icons
- **Database**: MySQL (lokal/Laragon) & kompatibel penuh dengan **SQLite Auto-DB** (`gitrun`)

---

## Perbandingan Hak Akses: Belum Login (Tamu) vs Role `user` (Member) vs `admin`

| Aspek | Belum Login (Tamu) | Sudah Login (`user` / Member) | `admin` (Pengurus UKM) |
| :--- | :--- | :--- | :--- |
| **Identitas & Status** | Anonim (`Mode Tamu`) | Punya akun, token JWT (`auth:api`), dan status `Member: [Nama]` | Akun Pengurus, token JWT (`auth:api`), status `Admin: [Nama]` |
| **Jadwal Scrim & Turnamen** | Lihat info publik (judul, tanggal, tipe, lawan, lokasi umum) | Lihat detail lengkap (**link room / Discord scrim**, **kontak kapten**) | Lihat detail lengkap + CRUD jadwal |
| **Pendaftaran / Aksi** | Diarahkan ke info umum / form Open Recruitment | Bisa **daftar ikut scrim / event** & **kirim aspirasi/saran langsung** tanpa isi ulang nama & email | Akses penuh manajemen & tinjau aspirasi |
| **Profil & Keanggotaan** | Tidak ada (dialihkan ke `/login`) | Halaman profil `/profile` (data diri, **divisi**, **riwayat kegiatan**, & riwayat aspirasi) | Akses profil & Dashboard Admin `/dashboard` |
| **Hak CRUD Program & Jadwal** | Tidak bisa (`401 Unauthorized`) | Tidak bisa (**`403 Forbidden`** di backend) | Penuh (Tambah, Edit, Hapus + Upload gambar) |

> Seluruh aksi CRUD (**Program Kerja**, **Jadwal Scrim & Turnamen**, dan moderasi **Aspirasi Anggota**) dipusatkan di dalam **Dashboard Admin (`/dashboard`)**.

---

## Akun Demo (Wajib Aktif)

| Role | Email | Password | Divisi | Akses |
| :--- | :--- | :--- | :--- | :--- |
| **Admin** (Pengurus) | `admin@ukmesport.ac.id` | `Admin123!` | Umum | Akses penuh Dashboard Admin, CRUD, & moderasi aspirasi |
| **User** (Member) | `user@ukmesport.ac.id` | `User123!` | Valorant | Detail jadwal penuh (Discord & kontak kapten), daftar scrim, kirim aspirasi, profil & riwayat |

> Di halaman `/login` tersedia tombol **Isi Otomatis Akun Demo** untuk mempermudah pengujian satu klik.

---

## Fitur Utama

1. **Autentikasi JWT & Registrasi Mandiri** — Self-registration dengan pilihan divisi (`Valorant`, `MLBB`, `Caster`, `Umum`) otomatis memberi role `user` (aman dari eskalasi privilege).
2. **Proteksi Data Jadwal (Tamu vs Member)** — Backend (`GET /api/schedules`) menyembunyikan `room_link` dan `captain_contact` untuk Tamu (`is_private_locked: true`), dan membukanya otomatis bagi Member/Admin terautentikasi.
3. **Pendaftaran Scrim/Event & Aspirasi Instan** — Member yang sudah login cukup satu klik untuk daftar/batal ikut scrim atau mengirim aspirasi/saran tanpa mengisi ulang nama & email (`POST /api/schedules/{id}/register`, `POST /api/aspirations`).
4. **Profil & Riwayat Kegiatan Member (`/profile`)** — Edit nama, divisi, ganti password, pantau daftar scrim/event yang diikuti (lengkap dengan tautan Discord), serta riwayat status aspirasi (`Menunggu`, `Ditinjau`, `Selesai`).
5. **Landing Page Profesional** — Tema Crimson Tactical dark mode, statistik organisasi, divisi interaktif, Hall of Fame, profil Ketua Umum & BPH, program kerja dengan filter/pencarian & modal detail, serta FAQ accordion.
6. **Dashboard Admin (`/dashboard`)** — Terdiri dari 5 menu:
   - *Ringkasan Statistik* (KPI & grafik distribusi status/divisi)
   - *Program Kerja* (CRUD lengkap + upload gambar + preview)
   - *Jadwal Scrim & Turnamen* (CRUD lengkap termasuk link room Discord & kontak kapten)
   - *Aspirasi Anggota* (lihat masukan anggota & perbarui status penanganan)
   - *Data Anggota* (tabel seluruh akun terdaftar, divisi, & role)
7. **Mode Fallback Otomatis (`frontend/`)** — Jika frontend dijalankan tanpa server backend aktif (mis. preview statis di GitKarya / `gitrun`), aplikasi otomatis menggunakan pre-seeded data lokal agar seluruh fitur (termasuk Guest vs Member) tetap tampil penuh dan interaktif.
8. **Aset Gambar Lokal** — Seluruh gambar tersimpan di `public/images/` (tanpa external hotlink yang berisiko mati).

---

## Cara Menjalankan Lokal

### 1. Backend (Laravel API)

```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan jwt:secret
php artisan migrate:fresh --seed
php artisan storage:link
php artisan serve
```

> Untuk menggunakan SQLite lokal, ubah `DB_CONNECTION=sqlite` pada file `.env` dan pastikan file `database/database.sqlite` tersedia.

### 2. Frontend (React + Vite + Tailwind CSS)

Buka terminal baru:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Untuk menghubungkan Vite dev server ke server backend lokal Anda, isi `VITE_DEV_PROXY_TARGET` pada `frontend/.env` sesuai URL server backend Anda (tanpa melakukan hardcode URL di dalam source code).

### 3. Build Produksi Frontend

```bash
cd frontend
npm ci && npm run build
npm run preview
```

---

## Video Marketing & Pameran

- Instagram (Publik): https://www.instagram.com/reel/... *(mention/tag `gitkarya.rajatransform.com` — silakan perbarui dengan tautan Reels proyek setelah diunggah)*
