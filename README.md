# Cyber Esport UKM — Organization Management (Monorepo)

Platform manajemen organisasi **Unit Kegiatan Mahasiswa (UKM) Cyber Esport** berbasis arsitektur **Monorepo (`backend/` + `frontend/`)**. Dirancang untuk mengelola informasi divisi game kompetitif (Valorant, MLBB, Caster & Production), prestasi, struktur pengurus (BPH), jadwal scrim & turnamen, serta program kerja mahasiswa dengan pembagian hak akses **2 Role (`admin` vs `user`)**.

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

## Pembagian Hak Akses (Role `user` vs `admin`)

| Fitur / Akses | Role `user` (Anggota / Mahasiswa) | Role `admin` (Pengurus UKM) |
| :--- | :--- | :--- |
| Halaman Utama (Divisi, Prestasi, Pengurus, FAQ) | Lihat saja | Lihat saja |
| Program Kerja (`GET /api/programs`) | Lihat daftar & detail | Lihat + Tambah, Edit, Hapus + Upload gambar |
| Jadwal Scrim & Turnamen (`GET /api/schedules`) | Lihat jadwal per divisi | Lihat + Tambah, Edit, Hapus |
| Dashboard Admin (`/dashboard`) | Ditolak (dialihkan ke `/profile`) | Akses penuh + Statistik + Data Anggota |
| Registrasi Akun (`/register`) | Daftar mandiri (role otomatis `user`) | Dibuat manual via seeder / database |

> Seluruh aksi CRUD (**Program Kerja** dan **Jadwal Scrim & Turnamen**) dipusatkan secara rapi di dalam **Dashboard Admin (`/dashboard`)**.

---

## Akun Demo (Wajib Aktif)

| Role | Email | Password | Akses |
| :--- | :--- | :--- | :--- |
| **Admin** (Pengurus) | `admin@ukmesport.ac.id` | `Admin123!` | Akses penuh Dashboard Admin & seluruh CRUD |
| **User** (Anggota) | `user@ukmesport.ac.id` | `User123!` | Lihat konten publik, jadwal, dan kelola profil pribadi |

> Di halaman `/login` tersedia tombol **Isi Otomatis Akun Demo** untuk mempermudah pengujian satu klik.

---

## Fitur Utama

1. **Autentikasi JWT & Registrasi Mandiri** — Self-registration otomatis memberi role `user`, sedangkan akun `admin` dibuat khusus lewat seeder.
2. **Landing Page Profesional** — Tema Crimson Tactical dark mode, statistik organisasi, divisi interaktif, Hall of Fame, profil Ketua Umum & BPH, program kerja dengan filter/pencarian & modal detail, serta FAQ accordion.
3. **Jadwal Scrim & Turnamen per Divisi** — Klik kartu divisi Valorant, MLBB, atau Caster di halaman utama untuk melihat jadwal terkini dari API.
4. **Dashboard Admin (`/dashboard`)** — Terdiri dari 4 menu:
   - *Ringkasan Statistik* (KPI & grafik distribusi status/divisi)
   - *Program Kerja* (CRUD lengkap + upload gambar + preview)
   - *Jadwal Scrim & Turnamen* (CRUD lengkap + filter divisi & tipe)
   - *Data Anggota* (tabel seluruh akun terdaftar & role)
5. **Profil Pengguna (`/profile`)** — Edit nama dan ganti password dengan validasi.
6. **Mode Fallback Otomatis (`frontend/`)** — Jika frontend dijalankan tanpa server backend aktif (mis. preview statis di GitKarya / `gitrun`), aplikasi otomatis menggunakan pre-seeded data lokal agar seluruh halaman langsung terisi penuh dan tetap interaktif.
7. **Aset Gambar Lokal** — Seluruh gambar tersimpan di `public/images/` (tanpa external hotlink yang berisiko mati).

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
