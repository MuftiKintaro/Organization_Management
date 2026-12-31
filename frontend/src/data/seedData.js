// =========================================================================
// Cyber Esport UKM — Local Seed & Organization Data
// Digunakan untuk konten statis organisasi serta fallback otomatis
// apabila frontend dijalankan tanpa server backend aktif (standalone mode).
// =========================================================================

export const ORG_INFO = {
  name: 'CYBER ESPORT',
  fullName: 'Cyber Esport UKM',
  tagline: 'Unit Kegiatan Mahasiswa Esports',
  period: '2026 - 2027',
  email: 'admin@ukmesport.ac.id',
  whatsappNumber: '6281234567890',
  instagram: '@cyberesport.ukm',
  stats: [
    { value: '24+', label: 'Player Aktif' },
    { value: '3', label: 'Divisi Utama' },
    { value: '6', label: 'Trophy Kampus' },
    { value: '18+', label: 'Event / Tahun' },
  ],
};

export const DIVISIONS = [
  {
    key: 'Valorant',
    title: 'Divisi Valorant',
    badge: 'PC FPS',
    image: '/images/divisi-valorant.jpg',
    description:
      'Fokus pada taktik eksekusi site, ketangkasan aiming, map control, dan komunikasi tim untuk kompetisi PC FPS antar perguruan tinggi.',
    highlights: ['Roster A & B', 'VOD Review Rutin', 'Weekly Scrim'],
  },
  {
    key: 'MLBB',
    title: 'Divisi MLBB',
    badge: 'MOBA Mobile',
    image: '/images/divisi-mlbb.jpg',
    description:
      'Wadah kompetitif bagi player Mobile Legends untuk mengasah draft-pick, macro rotation, objective control, dan strategi liga kampus.',
    highlights: ['Draft Analysis', 'Sparring Mingguan', 'Liga Regional'],
  },
  {
    key: 'Caster',
    title: 'Caster & Production',
    badge: 'Broadcast & Media',
    image: '/images/divisi-caster.svg',
    description:
      'Mengembangkan talenta shoutcaster, observer in-game, operator streaming OBS Studio, serta tim konten kreatif esports kampus.',
    highlights: ['Play-by-Play', 'OBS Live Studio', 'Content Editing'],
  },
];

export const ACHIEVEMENTS = [
  {
    division: 'Valorant',
    title: 'Juara 1 Campus Valorant Championship',
    description:
      'Mempertahankan gelar juara tingkat regional antar perguruan tinggi dengan dominasi skor grand final 2-0 tanpa kekalahan di playoff.',
    meta: '2026 • 2 Trophy Regional',
    image: '/images/prestasi-valorant.jpeg',
    objectPosition: 'center 20%',
  },
  {
    division: 'MLBB',
    title: 'Runner-Up Liga Mahasiswa MLBB',
    description:
      'Menembus babak grand final kompetisi nasional antar kampus dan menyabet penghargaan individu Best Jungler turnamen.',
    meta: '2026 • 3 Trophy Nasional & Kampus',
    image: '/images/prestasi-mlbb.jpeg',
    objectPosition: 'center 25%',
  },
  {
    division: 'Caster',
    title: 'Best Production & Shoutcasting',
    description:
      'Penghargaan produksi siaran langsung turnamen mahasiswa terbaik berkat overlay profesional dan kualitas komentar pertandingan.',
    meta: '2025 • 1 Trophy Kreatif',
    image: '/images/divisi-caster.svg',
    objectPosition: 'center center',
  },
];

export const BPH_MEMBERS = [
  {
    jabatan: 'Ketua Umum',
    nama: 'Budi Anantha',
    nim: '230101001',
    badge: 'Pimpinan',
    avatar: '/images/ketua-budi.jpeg',
    initials: 'BA',
    bio: 'Ketua Umum UKM Cyber Esport periode 2026/2027 yang berfokus pada pembinaan talenta mahasiswa, konsistensi scrim, dan prestasi nasional.',
  },
  {
    jabatan: 'Wakil Ketua Umum',
    nama: 'Reynaldi Pratama',
    nim: '230101002',
    badge: 'Operasional',
    avatar: null,
    initials: 'RP',
    bio: 'Mengkoordinasikan seluruh divisi kompetitif, jadwal latihan tanding, dan kesiapan roster menjelang turnamen.',
  },
  {
    jabatan: 'Sekretaris Umum',
    nama: 'Siti Rahma Putri',
    nim: '230101015',
    badge: 'Administrasi',
    avatar: null,
    initials: 'SR',
    bio: 'Mengelola surat-menyurat, proposal kegiatan, arsip prestasi, serta administrasi keanggotaan UKM.',
  },
  {
    jabatan: 'Bendahara Umum',
    nama: 'Nabila Azahra',
    nim: '230101020',
    badge: 'Keuangan',
    avatar: null,
    initials: 'NA',
    bio: 'Mengatur transparansi anggaran program kerja, sponsor turnamen, dan pelaporan keuangan organisasi.',
  },
];

export const FAQS = [
  {
    question: 'Bagaimana cara bergabung ke divisi Cyber Esport UKM?',
    answer:
      'Klik tombol "Gabung Divisi" di halaman utama atau buat akun anggota terlebih dahulu lewat menu Daftar. Kamu dapat memilih divisi Valorant, MLBB, atau Caster & Production.',
  },
  {
    question: 'Apakah harus sudah memiliki rank tinggi untuk ikut bergabung?',
    answer:
      'Tidak harus. Kami membuka jalur kompetitif (roster turnamen) sekaligus jalur pengembangan untuk anggota yang ingin belajar strategi, coaching, dan produksi siaran bersama.',
  },
  {
    question: 'Apa perbedaan akun Anggota (user) dan Admin (Pengurus)?',
    answer:
      'Mahasiswa yang mendaftar mandiri otomatis mendapat role user untuk melihat seluruh informasi, detail program kerja, jadwal scrim/turnamen, dan mengelola profil. Role admin dikhususkan bagi pengurus untuk mengelola data melalui Dashboard Admin.',
  },
  {
    question: 'Kapan dan di mana jadwal latihan rutin (scrim) dilaksanakan?',
    answer:
      'Scrim online biasanya berlangsung setiap malam akhir pekan melalui Discord resmi UKM. Untuk workshop, VOD review, dan produksi broadcast diadakan di Lab Multimedia kampus.',
  },
];

export const SPONSORS = [
  'BEM UNIVERSITAS',
  'KEMAHASISWAAN',
  'LAB MULTIMEDIA',
  'HIMPUNAN INFORMATIKA',
  'KOMUNITAS KAMPUS',
];

export const DEMO_ACCOUNTS = [
  {
    role: 'admin',
    label: 'Admin (Pengurus)',
    email: 'admin@ukmesport.ac.id',
    password: 'Admin123!',
    description: 'Akses penuh Dashboard Admin & semua CRUD',
  },
  {
    role: 'user',
    label: 'User (Anggota)',
    email: 'user@ukmesport.ac.id',
    password: 'User123!',
    description: 'Akses member: lihat konten & profil pribadi',
  },
];

export const SEED_PROGRAMS = [
  {
    id: 1,
    judul: 'Campus Valorant Championship 2026',
    category: 'Valorant',
    icon: 'trophy',
    deskripsi:
      'Turnamen Valorant terbesar antar fakultas dan perguruan tinggi regional dengan sistem gugur ganda, siaran langsung YouTube, dan total hadiah pembinaan jutaan rupiah.',
    image: 'images/program-tournament.jpg',
    image_url: '/images/program-tournament.jpg',
    status: 'Sedang Berjalan',
    tanggal: '15 - 30 Desember 2026',
    created_at: '2026-12-01T08:00:00Z',
  },
  {
    id: 2,
    judul: 'Liga Mahasiswa MLBB Regional',
    category: 'MLBB',
    icon: 'swords',
    deskripsi:
      'Kompetisi liga Mobile Legends Bang Bang berformat round-robin selama satu bulan untuk mengasah draft-pick, komunikasi tim, dan mental bertanding roster utama.',
    image: 'images/divisi-mlbb.jpg',
    image_url: '/images/divisi-mlbb.jpg',
    status: 'Sedang Berjalan',
    tanggal: '04 Januari 2027',
    created_at: '2026-12-02T08:00:00Z',
  },
  {
    id: 3,
    judul: 'Esports Coaching Clinic & Bootcamp',
    category: 'Valorant',
    icon: 'graduation-cap',
    deskripsi:
      'Program pelatihan intensif strategi map control, review VOD pertandingan, serta manajemen stres bertanding bersama analis dan mantan pro-player nasional.',
    image: 'images/program-bootcamp.jpg',
    image_url: '/images/program-bootcamp.jpg',
    status: 'Perencanaan',
    tanggal: '18 Januari 2027',
    created_at: '2026-12-03T08:00:00Z',
  },
  {
    id: 4,
    judul: 'Workshop Shoutcasting & Live Production OBS',
    category: 'Caster',
    icon: 'mic',
    deskripsi:
      'Pelatihan praktis teknik play-by-play casting, color commentary, switching scene OBS Studio, audio mixing, dan overlay grafis turnamen langsung di Lab Multimedia.',
    image: 'images/divisi-caster.svg',
    image_url: '/images/divisi-caster.svg',
    status: 'Perencanaan',
    tanggal: '25 Januari 2027',
    created_at: '2026-12-04T08:00:00Z',
  },
  {
    id: 5,
    judul: 'Internal Scrim & Talent Scouting Batch 2',
    category: 'Umum',
    icon: 'target',
    deskripsi:
      'Seleksi terbuka bagi seluruh mahasiswa aktif untuk menjaring talenta potensial di divisi Valorant, MLBB, serta tim kreatif media dan shoutcasting.',
    image: 'images/program-scrim.jpg',
    image_url: '/images/program-scrim.jpg',
    status: 'Terlaksana',
    tanggal: '20 September 2026',
    created_at: '2026-09-20T08:00:00Z',
  },
  {
    id: 6,
    judul: 'Cyber Esport Gathering & Awards Night',
    category: 'Umum',
    icon: 'award',
    deskripsi:
      'Malam apresiasi tahunan bagi atlet, pengurus, dan komunitas esports kampus atas capaian trophy regional serta peluncuran jersey edisi terbaru.',
    image: 'images/hero-arena.jpg',
    image_url: '/images/hero-arena.jpg',
    status: 'Terlaksana',
    tanggal: '12 November 2026',
    created_at: '2026-11-12T08:00:00Z',
  },
];

export const SEED_SCHEDULES = [
  {
    id: 1,
    division: 'Valorant',
    type: 'Scrim',
    title: 'Weekly Scrim: Cyber Esport vs Universitas Mitra',
    date: '02 Januari 2027',
    time: '19:30 WIB',
    opponent: 'Tim Valorant Universitas Mitra',
    location: 'Online (Custom Room & Discord)',
    room_link: 'https://discord.gg/cyber-esport-valorant-scrim',
    captain_contact: 'Raka (Kapten Valorant) — WA 0812-3456-7801 / Discord @raka.vlr',
    created_at: '2026-12-20T10:00:00Z',
  },
  {
    id: 2,
    division: 'Valorant',
    type: 'Turnamen',
    title: 'Campus Valorant Championship - Babak 8 Besar',
    date: '09 Januari 2027',
    time: '13:00 WIB',
    opponent: 'TBD (Upper Bracket)',
    location: 'Auditorium Kampus / Live YouTube',
    room_link: 'https://discord.gg/cyber-esport-cvc-playoff',
    captain_contact: 'Budi (Admin UKM) — WA 0812-3456-7890 / Discord @budi.ukm',
    created_at: '2026-12-20T10:05:00Z',
  },
  {
    id: 3,
    division: 'Valorant',
    type: 'Workshop',
    title: 'VOD Review & Map Control Session (Ascent & Haven)',
    date: '14 Januari 2027',
    time: '16:00 WIB',
    opponent: null,
    location: 'Lab Multimedia Ruang 2',
    room_link: 'https://discord.gg/cyber-esport-vod-review',
    captain_contact: 'Coach Dimas — WA 0812-3456-7802 / Discord @dimas.coach',
    created_at: '2026-12-20T10:10:00Z',
  },
  {
    id: 4,
    division: 'MLBB',
    type: 'Scrim',
    title: 'Latihan Draft-Pick & Sparring MLBB',
    date: '03 Januari 2027',
    time: '20:00 WIB',
    opponent: 'Squad Himpunan Informatika',
    location: 'Online (Lobby Turnamen)',
    room_link: 'https://discord.gg/cyber-esport-mlbb-scrim',
    captain_contact: 'Reynaldi (Kapten MLBB) — WA 0812-3456-7803 / Discord @rey.mlbb',
    created_at: '2026-12-20T10:15:00Z',
  },
  {
    id: 5,
    division: 'MLBB',
    type: 'Turnamen',
    title: 'Liga Mahasiswa MLBB Regional - Week 3',
    date: '10 Januari 2027',
    time: '10:00 WIB',
    opponent: 'Pool A Regional',
    location: 'Lab Multimedia',
    room_link: 'https://discord.gg/cyber-esport-mlbb-liga',
    captain_contact: 'Reynaldi (Kapten MLBB) — WA 0812-3456-7803 / Discord @rey.mlbb',
    created_at: '2026-12-20T10:20:00Z',
  },
  {
    id: 6,
    division: 'MLBB',
    type: 'Scrim',
    title: 'Sparring Internal Roster A vs Roster B',
    date: '16 Januari 2027',
    time: '19:00 WIB',
    opponent: 'Cyber Esport Roster B',
    location: 'Online (Discord Voice Channel)',
    room_link: 'https://discord.gg/cyber-esport-mlbb-internal',
    captain_contact: 'Siti Rahma (Manajer Divisi) — WA 0812-3456-7804',
    created_at: '2026-12-20T10:25:00Z',
  },
  {
    id: 7,
    division: 'Caster',
    type: 'Workshop',
    title: 'Latihan Live Production OBS & Overlay Scene',
    date: '05 Januari 2027',
    time: '15:00 WIB',
    opponent: null,
    location: 'Studio Broadcast Lab Multimedia',
    room_link: 'https://discord.gg/cyber-esport-broadcast',
    captain_contact: 'Nabila (Koord. Caster) — WA 0812-3456-7805 / Discord @nabila.cast',
    created_at: '2026-12-20T10:30:00Z',
  },
  {
    id: 8,
    division: 'Caster',
    type: 'Turnamen',
    title: 'Jadwal Liputan & Shoutcasting Babak Playoff',
    date: '09 Januari 2027',
    time: '12:30 WIB',
    opponent: 'Tim Broadcast Kampus',
    location: 'Auditorium Kampus',
    room_link: 'https://discord.gg/cyber-esport-playoff-crew',
    captain_contact: 'Nabila (Koord. Caster) — WA 0812-3456-7805 / Discord @nabila.cast',
    created_at: '2026-12-20T10:35:00Z',
  },
];

export const SEED_USERS = [
  {
    id: 1,
    name: 'Budi Anantha (Admin)',
    email: 'admin@ukmesport.ac.id',
    role: 'admin',
    division: 'Umum',
    created_at: '2026-09-01T08:00:00Z',
  },
  {
    id: 2,
    name: 'Raka Pratama',
    email: 'user@ukmesport.ac.id',
    role: 'user',
    division: 'Valorant',
    created_at: '2026-10-10T09:00:00Z',
  },
  {
    id: 3,
    name: 'Reynaldi Saputra',
    email: 'reynaldi@ukmesport.ac.id',
    role: 'user',
    division: 'MLBB',
    created_at: '2026-10-14T11:20:00Z',
  },
  {
    id: 4,
    name: 'Siti Rahma Putri',
    email: 'siti.rahma@ukmesport.ac.id',
    role: 'user',
    division: 'Caster',
    created_at: '2026-11-02T13:15:00Z',
  },
  {
    id: 5,
    name: 'Dimas Wijaya',
    email: 'dimas.w@ukmesport.ac.id',
    role: 'user',
    division: 'Valorant',
    created_at: '2026-11-19T14:40:00Z',
  },
  {
    id: 6,
    name: 'Nabila Azahra',
    email: 'nabila.a@ukmesport.ac.id',
    role: 'user',
    division: 'Caster',
    created_at: '2026-12-05T16:10:00Z',
  },
];

export const SEED_REGISTRATIONS = [
  {
    id: 1,
    user_id: 2,
    schedule_id: 1,
    note: 'Role Duelist / Initiator — siap hadir 19:15 WIB',
    status: 'Terdaftar',
    created_at: '2026-12-22T09:00:00Z',
  },
  {
    id: 2,
    user_id: 2,
    schedule_id: 3,
    note: 'Ingin ikut review map Ascent',
    status: 'Terdaftar',
    created_at: '2026-12-24T10:30:00Z',
  },
];

export const SEED_ASPIRATIONS = [
  {
    id: 1,
    user_id: 2,
    category: 'Saran',
    subject: 'Usulan Jadwal Scrim Tambahan Weekend',
    message:
      'Mohon dipertimbangkan sesi scrim tambahan hari Minggu malam agar roster cadangan bisa ikut berlatih.',
    status: 'Ditinjau',
    created_at: '2026-12-23T14:00:00Z',
  },
  {
    id: 2,
    user_id: 2,
    category: 'Event',
    subject: 'Permintaan Materi Setup OBS Dasar',
    message:
      'Apakah bisa diadakan rekaman VOD dari workshop OBS kemarin untuk dipelajari ulang anggota baru?',
    status: 'Selesai',
    created_at: '2026-12-25T16:15:00Z',
  },
];
