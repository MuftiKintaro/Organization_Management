<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cyber Esport UKM | Wadah Bakat &amp; Prestasi Gaming Mahasiswa</title>
    <meta name="description" content="Unit Kegiatan Mahasiswa Cyber Esport. Pusat pengelolaan divisi game Valorant, MLBB, shoutcasting, turnamen kampus, dan program kerja mahasiswa.">
    <meta property="og:title" content="Cyber Esport UKM | Wadah Bakat &amp; Prestasi Gaming Mahasiswa">
    <meta property="og:description" content="Unit Kegiatan Mahasiswa Cyber Esport. Pusat pengelolaan divisi game Valorant, MLBB, shoutcasting, turnamen kampus, dan program kerja mahasiswa.">
    <meta property="og:type" content="website">
    <link rel="canonical" href="{{ url('/') }}">
    <link rel="stylesheet" href="{{ asset('style.css') }}">
</head>

<body>

    <!-- HEADER / NAVIGASI UTAMA -->
    <header class="header">
        <div class="container navbar">
            <a href="{{ url('/') }}" class="logo">CYBER ESPORT</a>

            <nav aria-label="Navigasi Utama">
                <ul class="nav-menu">
                    <li><a href="#beranda">Beranda</a></li>
                    <li><a href="#divisi">Divisi</a></li>
                    <li><a href="#prestasi">Prestasi</a></li>
                    <li><a href="#program">Program Kerja</a></li>
                    <li><a href="#kegiatan">Kegiatan</a></li>
                    <li><a href="#faq">FAQ</a></li>
                    <li><a href="{{ url('/pengurus') }}">Pengurus</a></li>
                    <li><button type="button" id="open-login-btn" class="button button-outline btn-sm">Login Pengurus</button></li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- KONTEN UTAMA -->
    <main>

        <!-- HERO SECTION -->
        <section id="beranda" class="hero">
            <div class="container hero-content">
                <div class="hero-text">
                    <span class="tag">Unit Kegiatan Mahasiswa Esports</span>
                    <h1>
                        Wadah Bakat &amp; Prestasi Gaming
                        <span>Mahasiswa</span>
                    </h1>
                    <p>
                        Pusat pengelolaan divisi game kompetitif, turnamen kampus, latihan rutin (scrim), serta pengembangan talent shoutcaster dan media streaming secara terstruktur.
                    </p>
                    <div class="hero-buttons">
                        <a href="#program" class="button">Lihat Program Kerja</a>
                        <a href="{{ url('/pengurus') }}" class="button button-outline">Struktur Pengurus</a>
                        <button type="button" id="open-oprec-btn" class="button button-outline">Gabung Divisi</button>
                    </div>
                </div>

                <div class="hero-visual">
                    <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
                         alt="Arena turnamen esports mahasiswa"
                         class="hero-img"
                         width="800" height="360">
                    <div class="hero-card-floating">
                        <div class="stat-box">
                            <strong>20</strong>
                            <span>Player</span>
                        </div>
                        <div class="stat-box">
                            <strong>3</strong>
                            <span>Divisi Game</span>
                        </div>
                        <div class="stat-box">
                            <strong>6</strong>
                            <span>Trophy Kampus</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- DIVISI GAME (BISA DIKLIK UNTUK LIHAT JADWAL SCRIM & TURNAMEN) -->
        <section id="divisi" class="section">
            <div class="container">
                <div class="section-heading">
                    <span class="tag">Divisi Kompetitif</span>
                    <h2>Divisi Game &amp; Talent</h2>
                    <p>Klik salah satu kartu divisi di bawah untuk melihat jadwal scrim &amp; turnamen.</p>
                </div>

                <div class="card-grid">
                    <article class="card" style="cursor: pointer;" onclick="openDivisionSchedule('Valorant', 'Divisi Valorant (FPS)')">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6fyu6fXoEk02ijU4UbLfJDSQv04yztnI-xqQdzcqNlW6hzvZrAXGd0yI&s=10"
                             alt="Tim Divisi Valorant PC Gaming"
                             class="card-img"
                             loading="lazy" width="600" height="180">
                        <div class="card-body">
                            <h3>Divisi Valorant (FPS)</h3>
                            <p>Fokus pada taktik, ketangkasan aiming, dan komunikasi tim untuk kompetisi PC FPS antar perguruan tinggi.</p>
                            <p class="date" style="color: var(--crimson, #dc143c); font-weight: 600; margin-top: 12px;">Lihat jadwal scrim &amp; turnamen &rarr;</p>
                        </div>
                    </article>

                    <article class="card" style="cursor: pointer;" onclick="openDivisionSchedule('MLBB', 'Divisi MLBB (MOBA Mobile)')">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmzdBKkH2NlvLQjIfkPmXc0WNaW8hrd7yeFeUbwVPJPQ&s=10"
                             alt="Tim Divisi Mobile Legends Bang Bang"
                             class="card-img"
                             loading="lazy" width="600" height="180">
                        <div class="card-body">
                            <h3>Divisi MLBB (MOBA Mobile)</h3>
                            <p>Wadah bagi player Mobile Legends untuk mengasah draft-pick, macro play, dan strategi liga kampus.</p>
                            <p class="date" style="color: var(--crimson, #dc143c); font-weight: 600; margin-top: 12px;">Lihat jadwal scrim &amp; turnamen &rarr;</p>
                        </div>
                    </article>

                    <article class="card" style="cursor: pointer;" onclick="openDivisionSchedule('Caster', 'Divisi Caster & Content Creator')">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKsh_XTeTWf7qgXNcwQ6IBq-GA0hBeUy_hQhjC7riyN4w1bt2GSQusluC9&s=10"
                             alt="Tim Divisi Shoutcaster dan Streaming"
                             class="card-img"
                             loading="lazy" width="600" height="180">
                        <div class="card-body">
                            <h3>Divisi Caster &amp; Content Creator</h3>
                            <p>Melatih bakat shoutcaster, operator streaming OBS, dan pembuat konten kreatif esports kampus.</p>
                            <p class="date" style="color: var(--crimson, #dc143c); font-weight: 600; margin-top: 12px;">Lihat jadwal liputan &amp; streaming &rarr;</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <!-- HALL OF FAME / PRESTASI -->
        <section id="prestasi" class="section section-light">
            <div class="container">
                <div class="section-heading">
                    <span class="tag">Hall of Fame</span>
                    <h2>Prestasi &amp; Trophy Kampus</h2>
                    <p>Rekam jejak 6 trophy kejuaraan yang diraih oleh tim Cyber Esport UKM.</p>
                </div>

                <div class="card-grid">
                    <article class="card">
                        <img src="{{ asset('asset/WhatsApp Image 2026-12-21 at 17.29.47.jpeg') }}"
                            alt="Tim Valorant Cyber Esport UKM Juara 1 Rector Cup E-Sports 2025"
                            class="card-img"
                            loading="lazy" width="600" height="180"
                            style="object-fit: cover; object-position: center 20%;">
                        <div class="card-body">
                            <span class="tag" style="margin-bottom: 10px;">Valorant</span>
                            <h3>Juara 1 Campus Valorant Championship</h3>
                            <p>Mempertahankan gelar juara tingkat regional antar perguruan tinggi dengan skor final 2-0.</p>
                            <p class="date">2026 &bull; 2 Trophy Regional</p>
                        </div>
                    </article>

                    <article class="card">
                        <img src="{{ asset('asset/depan hc.jpeg') }}"
                            alt="Tim MLBB Cyber Esport UKM"
                            class="card-img"
                            loading="lazy" width="600" height="180"
                            style="object-fit: cover; object-position: center 25%;">
                        <div class="card-body">
                            <span class="tag" style="margin-bottom: 10px;">MLBB</span>
                            <h3>Runner-Up Liga Mahasiswa MLBB</h3>
                            <p>Menembus grand final kompetisi nasional antar kampus dan meraih penghargaan Best Jungler.</p>
                            <p class="date">2026 &bull; 3 Trophy Nasional &amp; Kampus</p>
                        </div>
                    </article>

                    <article class="card">
                        <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80"
                            alt="Produksi siaran langsung dan shoutcasting turnamen esports"
                            class="card-img"
                            loading="lazy" width="600" height="180"
                            style="object-fit: cover;">
                        <div class="card-body">
                            <span class="tag" style="margin-bottom: 10px;">Umum</span>
                            <h3>Best Production &amp; Shoutcasting</h3>
                            <p>Penghargaan produksi siaran langsung turnamen terbaik tingkat organisasi kemahasiswaan.</p>
                            <p class="date">2025 &bull; 1 Trophy Kreatif</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <!-- PROFIL PENGURUS -->
        <section id="pengurus" class="section">
            <div class="container">
                <div class="section-heading">
                    <span class="tag">Kepengurusan</span>
                    <h2>Ketua Umum Periode 2026 - 2027</h2>
                    <p>Pengelolaan organisasi dan pembinaan talenta mahasiswa.</p>
                </div>

                <div class="leader-spotlight">
                    <img src="{{ asset('asset/fotobudi.jpeg') }}"
                         alt="Budi Anantha, Ketua Umum UKM Esports"
                         class="leader-avatar"
                         loading="lazy" width="112" height="112">
                    <h3>Budi Anantha</h3>
                    <p class="leader-role">Ketua Umum UKM Esports</p>
                    <p class="text-muted" style="margin-bottom: 20px;">
                        Berfokus pada pembinaan talenta mahasiswa, konsistensi jadwal scrim, serta peningkatan prestasi UKM di tingkat regional dan nasional.
                    </p>
                    <a href="{{ url('/pengurus') }}" class="button btn-sm">Lihat Struktur Lengkap</a>
                </div>
            </div>
        </section>

        <!-- PROGRAM KERJA (DINAMIS DARI API) -->
        <section id="program" class="section section-light">
            <div class="container">
                <div class="section-heading">
                    <span class="tag">Agenda Esports</span>
                    <h2>Program Kerja &amp; Turnamen</h2>
                    <p>Jadwal kejuaraan, coaching clinic, dan event utama UKM Esport.</p>

                    <div style="margin-top: 16px; display: flex; justify-content: center; align-items: center; gap: 10px; flex-wrap: wrap;">
                        <span id="jwt-status-badge" class="tag">Mode Tamu</span>
                        <button type="button" id="btn-open-create" class="button btn-sm" style="display: none;" onclick="openProgramModal()">+ Tambah Program</button>
                    </div>
                </div>

                <div class="card-grid" id="program-api-grid">
                    <p class="text-muted" style="grid-column: 1/-1; text-align: center;">Memuat program kerja...</p>
                </div>
            </div>
        </section>

        <!-- KEGIATAN RUTIN -->
        <section id="kegiatan" class="section">
            <div class="container">
                <div class="section-heading">
                    <span class="tag">Aktivitas Rutin</span>
                    <h2>Kegiatan &amp; Sparring</h2>
                    <p>Jadwal latihan tanding (scrimmage) dan workshop mingguan.</p>
                </div>

                <div class="activity-list">
                    <article class="activity-item">
                        <div class="activity-date">
                            <strong>02</strong>
                            <span>OKT</span>
                        </div>
                        <div>
                            <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 6px;">
                                <span class="tag">Valorant</span>
                                <span class="tag">MLBB</span>
                            </div>
                            <h3>Weekly Scrim: UKM Esport vs Universitas Tetangga</h3>
                            <p>Latihan tanding persahabatan divisi Valorant dan MLBB untuk menguji chemistry tim.</p>
                        </div>
                    </article>

                    <article class="activity-item">
                        <div class="activity-date">
                            <strong>12</strong>
                            <span>OKT</span>
                        </div>
                        <div>
                            <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 6px;">
                                <span class="tag">Umum</span>
                            </div>
                            <h3>Workshop Shoutcasting &amp; Live Production</h3>
                            <p>Pelatihan dasar menjadi shoutcaster esports dan penggunaan software streaming OBS.</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <!-- FAQ SINGKAT -->
        <section id="faq" class="section section-light">
            <div class="container">
                <div class="section-heading">
                    <span class="tag">Pertanyaan Umum</span>
                    <h2>FAQ</h2>
                    <p>Informasi singkat seputar pendaftaran dan kegiatan rutin Cyber Esport UKM.</p>
                </div>

                <div class="activity-list" style="max-width: 820px;">
                    <article class="activity-item" style="display: block;">
                        <h3 style="margin-bottom: 6px;">Bagaimana cara bergabung ke divisi?</h3>
                        <p>Klik tombol <strong>Gabung Divisi</strong> di halaman utama, lalu isi formulir pendaftaran atau hubungi contact person divisi yang kamu minati.</p>
                    </article>

                    <article class="activity-item" style="display: block;">
                        <h3 style="margin-bottom: 6px;">Apakah harus sudah jago / rank tinggi?</h3>
                        <p>Tidak harus. Kami membuka slot untuk player kompetitif maupun anggota yang ingin belajar bareng, termasuk divisi Caster &amp; Content Creator.</p>
                    </article>

                    <article class="activity-item" style="display: block;">
                        <h3 style="margin-bottom: 6px;">Kapan jadwal latihan rutin (scrim) dilaksanakan?</h3>
                        <p>Scrim dan workshop rutin biasanya diadakan setiap akhir pekan atau menyesuaikan jadwal kuliah anggota di Lab Multimedia.</p>
                    </article>
                </div>
            </div>
        </section>

        <!-- LAPORAN (HANYA MUNCUL JIKA SUDAH LOGIN PENGURUS) -->
        <section id="laporan" class="section" style="display: none;">
            <div class="container">
                <div class="report-banner">
                    <div>
                        <h2 style="font-size: 20px; margin-bottom: 4px;">Laporan Kinerja &amp; Prestasi Turnamen</h2>
                        <p class="text-muted">Arsip pencapaian juara tim kampus, evaluasi kegiatan, serta pengelolaan program kerja.</p>
                    </div>
                    <a href="{{ url('/dashboard') }}" class="button btn-sm">Buka Dashboard</a>
                </div>
            </div>
        </section>

        <!-- PARTNER & DUKUNGAN KAMPUS -->
        <section class="section" style="padding: 40px 0; border-top: 1px solid var(--border);">
            <div class="container" style="text-align: center;">
                <p class="text-muted" style="font-size: 0.78rem; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 18px;">Didukung Oleh</p>
                <div style="display: flex; justify-content: center; align-items: center; gap: 36px; flex-wrap: wrap; opacity: 0.75; font-weight: 700; letter-spacing: 0.08em; font-size: 0.95rem;">
                    <span>BEM UNIVERSITAS</span>
                    <span>KEMAHASISWAAN</span>
                    <span>LAB MULTIMEDIA</span>
                    <span>HIMPUNAN INFORMATIKA</span>
                </div>
            </div>
        </section>

    </main>

    <!-- MODAL DAFTAR JADWAL SCRIM & TURNAMEN PER DIVISI -->
    <div id="schedule-list-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="schedule-list-title">
        <div class="modal-content" style="max-width: 620px; max-height: 85vh; overflow-y: auto;">
            <button type="button" onclick="closeDivisionScheduleModal()" class="modal-close" aria-label="Tutup">&times;</button>

            <div class="modal-header" style="margin-bottom: 16px;">
                <h2 id="schedule-list-title">Jadwal Divisi</h2>
                <p>Daftar scrimmage, latihan tanding, dan turnamen divisi ini.</p>
                <div id="schedule-pengurus-bar" style="display: none; margin-top: 12px;">
                    <button type="button" class="button btn-sm" onclick="openScheduleFormModal()">+ Tambah Jadwal</button>
                </div>
            </div>

            <div id="schedule-list-container" style="display: flex; flex-direction: column; gap: 12px;">
                <p class="text-muted" style="text-align: center;">Memuat jadwal...</p>
            </div>
        </div>
    </div>

    <!-- MODAL FORM TAMBAH / EDIT JADWAL -->
    <div id="schedule-form-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="schedule-form-title">
        <div class="modal-content" style="max-width: 480px;">
            <button type="button" onclick="closeScheduleFormModal()" class="modal-close" aria-label="Tutup">&times;</button>

            <div class="modal-header">
                <h2 id="schedule-form-title">Tambah Jadwal</h2>
                <p>Lengkapi detail jadwal scrim atau turnamen</p>
            </div>

            <form id="schedule-crud-form">
                <input type="hidden" id="sched-id">
                <input type="hidden" id="sched-division">

                <div class="form-group">
                    <label for="sched-type">Tipe Agenda</label>
                    <select id="sched-type">
                        <option value="Scrim">Scrim</option>
                        <option value="Turnamen">Turnamen</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="sched-title">Judul Agenda *</label>
                    <input type="text" id="sched-title" placeholder="Contoh: Scrim vs Universitas Tetangga" required>
                </div>

                <div class="form-group">
                    <label for="sched-date">Tanggal *</label>
                    <input type="text" id="sched-date" placeholder="Contoh: 25 Desember 2026" required>
                </div>

                <div class="form-group">
                    <label for="sched-time">Jam Mulai (Opsional)</label>
                    <input type="text" id="sched-time" placeholder="Contoh: 19:00 WIB">
                </div>

                <div class="form-group">
                    <label for="sched-opponent">Lawan Tanding (Opsional)</label>
                    <input type="text" id="sched-opponent" placeholder="Contoh: Tim Esports Kampus B">
                </div>

                <div class="form-group">
                    <label for="sched-location">Lokasi / Platform (Opsional)</label>
                    <input type="text" id="sched-location" placeholder="Contoh: Online Discord / Lab Multimedia">
                </div>

                <button type="submit" class="button button-full">Simpan Jadwal</button>
            </form>

            <div id="schedule-crud-message" class="login-message"></div>
        </div>
    </div>

    <!-- MODAL LOGIN (KHUSUS PENGURUS) -->
    <div id="login-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
        <div class="modal-content">
            <button type="button" id="close-login-btn" class="modal-close" aria-label="Tutup">&times;</button>

            <div class="modal-header">
                <h2 id="login-modal-title">Login Pengurus</h2>
                <p>Masuk untuk mengelola program kerja dan dashboard</p>
            </div>

            <form id="login-form">
                <div class="form-group">
                    <label for="login-id">Email Pengurus</label>
                    <input type="email" id="login-id" placeholder="admin@ukmesport.ac.id" required>
                </div>

                <div class="form-group">
                    <label for="login-password">Password</label>
                    <input type="password" id="login-password" placeholder="Masukkan password" required>
                </div>

                <button type="submit" class="button button-full">Masuk Dashboard</button>
            </form>

            <div id="login-message" class="login-message"></div>
        </div>
    </div>

    <!-- MODAL CREATE / UPDATE PROGRAM -->
    <div id="program-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="program-modal-title">
        <div class="modal-content" style="max-width: 480px;">
            <button type="button" onclick="closeProgramModal()" class="modal-close" aria-label="Tutup">&times;</button>

            <div class="modal-header">
                <h2 id="program-modal-title">Tambah Program Kerja</h2>
                <p>Lengkapi informasi program kerja di bawah ini</p>
            </div>

            <form id="program-crud-form" enctype="multipart/form-data">
                <input type="hidden" id="prog-id">

                <div class="form-group">
                    <label for="prog-judul">Judul Program *</label>
                    <input type="text" id="prog-judul" placeholder="Contoh: Turnamen Valorant Kampus" required>
                </div>

                <div class="form-group">
                    <label for="prog-deskripsi">Deskripsi *</label>
                    <textarea id="prog-deskripsi" rows="3" required></textarea>
                </div>

                <div class="form-group">
                    <label for="prog-status">Status</label>
                    <select id="prog-status">
                        <option value="Perencanaan">Perencanaan</option>
                        <option value="Sedang Berjalan">Sedang Berjalan</option>
                        <option value="Terlaksana">Terlaksana</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="prog-tanggal">Tanggal Pelaksanaan</label>
                    <input type="text" id="prog-tanggal" placeholder="Contoh: 20 Desember 2026">
                </div>

                <div class="form-group">
                    <label for="prog-image">Gambar Program <span id="prog-img-note" class="text-muted">(Wajib, maks 2MB)</span></label>
                    <input type="file" id="prog-image" accept="image/*">
                </div>

                <button type="submit" class="button button-full">Simpan Program</button>
            </form>

            <div id="program-crud-message" class="login-message"></div>
        </div>
    </div>

    <!-- MODAL OPEN RECRUITMENT (GABUNG DIVISI) -->
    <div id="oprec-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="oprec-modal-title">
        <div class="modal-content">
            <button type="button" onclick="closeOprecModal()" class="modal-close" aria-label="Tutup">&times;</button>

            <div class="modal-header">
                <h2 id="oprec-modal-title">Gabung Divisi Esports</h2>
                <p>Tertarik bergabung? Pilih divisi dan lanjutkan ke pendaftaran resmi.</p>
            </div>

            <div style="display: flex; flex-direction: column; gap: 12px;">
                <a href="https://forms.google.com" target="_blank" rel="noopener" class="button button-full">Isi Formulir Open Recruitment</a>
                <a href="https://discord.com" target="_blank" rel="noopener" class="button button-outline button-full">Gabung Server Discord</a>
                <a href="https://wa.me/6281234567890?text=Halo%20Admin%20Cyber%20Esport%20UKM%2C%20saya%20ingin%20tanya%20soal%20pendaftaran%20divisi." target="_blank" rel="noopener" class="button button-outline button-full">Tanya via WhatsApp Admin</a>
            </div>
        </div>
    </div>

    <!-- FOOTER -->
    <footer class="footer">
        <div class="container footer-content">
            <div class="footer-brand">
                <h3>CYBER ESPORT UKM</h3>
                <p>Wadah resmi pengembangan potensi esports dan gaming mahasiswa kampus.</p>
            </div>
            <div class="footer-links">
                <h4>Navigasi</h4>
                <a href="#beranda">Beranda</a>
                <a href="#divisi">Divisi Game</a>
                <a href="#prestasi">Prestasi</a>
                <a href="#program">Program Kerja</a>
                <a href="#faq">FAQ</a>
                <a href="{{ url('/pengurus') }}">Pengurus</a>
            </div>
            <div class="footer-links">
                <h4>Komunitas &amp; Kontak</h4>
                <a href="https://instagram.com" target="_blank" rel="noopener">Instagram: @cyberesport.ukm</a>
                <a href="https://discord.com" target="_blank" rel="noopener">Discord Server UKM</a>
                <a href="https://youtube.com" target="_blank" rel="noopener">YouTube Live Streaming</a>
                <a href="mailto:admin@ukmesport.ac.id">admin@ukmesport.ac.id</a>
            </div>
        </div>
        <div class="container" style="margin-top: 28px; padding-top: 20px; border-top: 1px solid var(--border); text-align: center;">
            <p class="text-muted" style="font-size: 0.84rem;">&copy; 2026 Cyber Esport UKM. All rights reserved.</p>
        </div>
    </footer>

    <!-- TOMBOL SCROLL TO TOP -->
    <button type="button" id="scroll-top-btn" aria-label="Kembali ke atas"
            style="display:none; position:fixed; bottom:24px; right:24px; z-index:900; width:44px; height:44px; border-radius:50%; background:var(--crimson, #dc143c); color:#fff; border:none; font-size:20px; cursor:pointer; box-shadow:0 4px 14px rgba(0,0,0,0.4);">
        &uarr;
    </button>

    <script src="{{ asset('script.js') }}"></script>

    <script>
        const API_BASE = '{{ url("/api") }}';
        const STORAGE_BASE = '{{ asset("storage") }}';
        let activeDivisionKey = '';

        function getJwtToken() {
            return localStorage.getItem('jwt_token');
        }

        function getUserRole() {
            return localStorage.getItem('user_role') || 'guest';
        }

        function escHtml(str) {
            return String(str ?? '').replace(/[&<>"']/g, c => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            }[c]));
        }

        function getGameCategory(item) {
            const text = `${item.judul || ''} ${item.deskripsi || ''}`.toLowerCase();
            if (text.includes('valorant')) return 'Valorant';
            if (text.includes('mlbb') || text.includes('mobile legend')) return 'MLBB';
            return 'Umum';
        }

        function updateJwtUI() {
            const token = getJwtToken();
            const role = getUserRole();
            const name = localStorage.getItem('user_name') || 'Pengurus';
            const loginBtn = document.getElementById('open-login-btn');
            const badge = document.getElementById('jwt-status-badge');
            const btnCreate = document.getElementById('btn-open-create');
            const laporanSection = document.getElementById('laporan');

            if (token && role === 'pengurus') {
                loginBtn.textContent = 'Logout';
                loginBtn.onclick = (e) => { e.preventDefault(); logoutJwtApi(); };
                badge.textContent = `Pengurus: ${name}`;
                badge.className = 'status status-done';
                btnCreate.style.display = 'inline-flex';
                if (laporanSection) laporanSection.style.display = 'block';
            } else {
                loginBtn.textContent = 'Login Pengurus';
                loginBtn.onclick = () => {
                    document.getElementById('login-modal').classList.add('active');
                };
                badge.textContent = 'Mode Tamu';
                badge.className = 'tag';
                btnCreate.style.display = 'none';
                if (laporanSection) laporanSection.style.display = 'none';
            }
        }

        // ====== JADWAL SCRIM & TURNAMEN PER DIVISI ======
        function openDivisionSchedule(divisionKey, divisionLabel) {
            activeDivisionKey = divisionKey;
            document.getElementById('schedule-list-title').textContent = `Jadwal ${divisionLabel}`;
            const isPengurus = getJwtToken() && getUserRole() === 'pengurus';
            document.getElementById('schedule-pengurus-bar').style.display = isPengurus ? 'block' : 'none';
            document.getElementById('schedule-list-modal').classList.add('active');
            loadSchedulesForDivision(divisionKey);
        }

        function closeDivisionScheduleModal() {
            document.getElementById('schedule-list-modal').classList.remove('active');
        }

        async function loadSchedulesForDivision(divisionKey) {
            const container = document.getElementById('schedule-list-container');
            const isPengurus = getJwtToken() && getUserRole() === 'pengurus';
            container.innerHTML = '<p class="text-muted" style="text-align: center;">Memuat jadwal...</p>';

            try {
                const res = await fetch(`${API_BASE}/schedules?division=${encodeURIComponent(divisionKey)}`, {
                    headers: { 'Accept': 'application/json' }
                });

                if (!res.ok) {
                    container.innerHTML = `
                        <div style="text-align: center; padding: 16px 0;">
                            <p class="text-muted" style="margin-bottom: 10px;">Gagal memuat jadwal (${res.status}).</p>
                            <button type="button" class="button button-outline btn-sm" onclick="loadSchedulesForDivision('${escHtml(divisionKey)}')">Coba Lagi</button>
                        </div>`;
                    return;
                }

                const json = await res.json();
                const items = json.data || [];

                if (items.length === 0) {
                    container.innerHTML = '<p class="text-muted" style="text-align: center; padding: 16px 0;">Belum ada jadwal scrim atau turnamen untuk divisi ini.</p>';
                    return;
                }

                container.innerHTML = items.map(item => {
                    const typeClass = item.type === 'Turnamen' ? 'status-done' : 'status-running';
                    const meta = [item.date, item.time, item.location].filter(Boolean).map(escHtml).join(' &bull; ');
                    const opponentLine = item.opponent ? `<p class="text-muted" style="font-size: 0.88rem; margin-top: 4px;">Lawan: <strong>${escHtml(item.opponent)}</strong></p>` : '';
                    const actions = isPengurus
                        ? `<div class="card-actions" style="margin-top: 10px;">
                               <button type="button" class="btn-action" onclick='openScheduleFormModal(${JSON.stringify(item)})'>Edit</button>
                               <button type="button" class="btn-action btn-delete-row" onclick="deleteScheduleApi(${item.id})">Hapus</button>
                           </div>`
                        : '';

                    return `
                        <article class="card" style="padding: 16px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 6px;">
                                <span class="status ${typeClass}" style="margin-bottom: 0;">${escHtml(item.type)}</span>
                                <span class="text-muted" style="font-size: 0.82rem;">${meta}</span>
                            </div>
                            <h3 style="font-size: 1.05rem; margin-bottom: 4px;">${escHtml(item.title)}</h3>
                            ${opponentLine}
                            ${actions}
                        </article>
                    `;
                }).join('');
            } catch (err) {
                container.innerHTML = `
                    <div style="text-align: center; padding: 16px 0;">
                        <p class="text-muted" style="margin-bottom: 10px;">Error jaringan: ${escHtml(err.message)}</p>
                        <button type="button" class="button button-outline btn-sm" onclick="loadSchedulesForDivision('${escHtml(divisionKey)}')">Coba Lagi</button>
                    </div>`;
            }
        }

        function openScheduleFormModal(item = null) {
            const modal = document.getElementById('schedule-form-modal');
            const title = document.getElementById('schedule-form-title');
            const msgEl = document.getElementById('schedule-crud-message');
            msgEl.style.display = 'none';
            document.getElementById('sched-division').value = activeDivisionKey;

            if (item) {
                title.textContent = 'Edit Jadwal';
                document.getElementById('sched-id').value = item.id;
                document.getElementById('sched-type').value = item.type || 'Scrim';
                document.getElementById('sched-title').value = item.title || '';
                document.getElementById('sched-date').value = item.date || '';
                document.getElementById('sched-time').value = item.time || '';
                document.getElementById('sched-opponent').value = item.opponent || '';
                document.getElementById('sched-location').value = item.location || '';
            } else {
                title.textContent = `Tambah Jadwal (${activeDivisionKey})`;
                document.getElementById('schedule-crud-form').reset();
                document.getElementById('sched-id').value = '';
                document.getElementById('sched-division').value = activeDivisionKey;
            }

            modal.classList.add('active');
        }

        function closeScheduleFormModal() {
            document.getElementById('schedule-form-modal').classList.remove('active');
        }

        document.getElementById('schedule-crud-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const token = getJwtToken();
            const msgEl = document.getElementById('schedule-crud-message');
            const submitBtn = e.target.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.textContent : 'Simpan Jadwal';

            if (!token || getUserRole() !== 'pengurus') {
                msgEl.className = 'login-message error';
                msgEl.style.display = 'block';
                msgEl.textContent = 'Hanya Pengurus yang dapat mengelola jadwal.';
                return;
            }

            const id = document.getElementById('sched-id').value;
            const payload = {
                division: document.getElementById('sched-division').value,
                type: document.getElementById('sched-type').value,
                title: document.getElementById('sched-title').value.trim(),
                date: document.getElementById('sched-date').value.trim(),
                time: document.getElementById('sched-time').value.trim() || null,
                opponent: document.getElementById('sched-opponent').value.trim() || null,
                location: document.getElementById('sched-location').value.trim() || null,
            };

            const url = id ? `${API_BASE}/schedules/${id}` : `${API_BASE}/schedules`;
            const method = id ? 'PUT' : 'POST';

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Menyimpan...';
            }
            msgEl.className = 'login-message';
            msgEl.style.display = 'block';
            msgEl.textContent = 'Menyimpan jadwal...';

            try {
                const res = await fetch(url, {
                    method,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                    body: JSON.stringify(payload),
                });

                const result = await res.json();
                if (!res.ok) {
                    const errors = result.errors
                        ? Object.values(result.errors).flat().join(' ')
                        : (result.message || 'Gagal menyimpan jadwal.');
                    msgEl.className = 'login-message error';
                    msgEl.textContent = errors;
                    return;
                }

                closeScheduleFormModal();
                loadSchedulesForDivision(activeDivisionKey);
            } catch (err) {
                msgEl.className = 'login-message error';
                msgEl.textContent = 'Error jaringan: ' + err.message;
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        });

        async function deleteScheduleApi(id) {
            const token = getJwtToken();
            if (!token || getUserRole() !== 'pengurus') return;
            if (!confirm('Hapus jadwal ini?')) return;

            try {
                const res = await fetch(`${API_BASE}/schedules/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
                });
                if (!res.ok) {
                    const err = await res.json();
                    alert('Gagal menghapus: ' + (err.message || res.status));
                    return;
                }
                loadSchedulesForDivision(activeDivisionKey);
            } catch (err) {
                alert('Error jaringan: ' + err.message);
            }
        }

        // ====== LOGIN JWT ======
        async function executeJwtLogin(e) {
            if (e) {
                e.preventDefault();
                e.stopImmediatePropagation();
            }

            const form = e.target;
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.textContent : 'Masuk Dashboard';

            const email = document.getElementById('login-id').value.trim();
            const password = document.getElementById('login-password').value;
            const msgEl = document.getElementById('login-message');

            if (!email || !password) {
                msgEl.className = 'login-message error';
                msgEl.textContent = 'Email dan password wajib diisi.';
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Memverifikasi...';
            }

            msgEl.className = 'login-message';
            msgEl.style.display = 'block';
            msgEl.textContent = 'Memverifikasi akun...';

            try {
                const res = await fetch(`${API_BASE}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await res.json();

                if (!res.ok) {
                    msgEl.className = 'login-message error';
                    msgEl.textContent = data.error || data.message || `Login gagal (${res.status}).`;
                    return;
                }

                const role = (data.user && data.user.role) ? data.user.role : '';

                if (role !== 'pengurus') {
                    msgEl.className = 'login-message error';
                    msgEl.textContent = 'Akses ditolak. Portal ini khusus untuk Pengurus.';
                    return;
                }

                const token = data.access_token || data.token;
                const name = (data.user && data.user.name) ? data.user.name : email;

                localStorage.setItem('jwt_token', token);
                localStorage.setItem('user_role', role);
                localStorage.setItem('user_name', name);

                msgEl.className = 'login-message success';
                msgEl.textContent = 'Login berhasil. Mengalihkan ke dashboard...';

                setTimeout(() => {
                    document.getElementById('login-modal').classList.remove('active');
                    msgEl.style.display = 'none';
                    window.location.href = "{{ url('/dashboard') }}";
                }, 400);
            } catch (err) {
                msgEl.className = 'login-message error';
                msgEl.textContent = 'Gagal terhubung ke server: ' + err.message;
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        }

        const loginFormEl = document.getElementById('login-form');
        loginFormEl.addEventListener('submit', executeJwtLogin, true);

        async function logoutJwtApi() {
            const token = getJwtToken();
            if (token) {
                try {
                    await fetch(`${API_BASE}/logout`, {
                        method: 'POST',
                        headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
                    });
                } catch (_) {}
            }
            localStorage.removeItem('jwt_token');
            localStorage.removeItem('user_role');
            localStorage.removeItem('user_name');
            updateJwtUI();
            loadProgramsFromApi();
        }

        // ====== PROGRAM KERJA API ======
        async function loadProgramsFromApi() {
            const grid = document.getElementById('program-api-grid');
            const token = getJwtToken();
            const isPengurus = token && getUserRole() === 'pengurus';

            try {
                const res = await fetch(`${API_BASE}/programs`, {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                    }
                });

                if (!res.ok) {
                    grid.innerHTML = `
                        <div style="grid-column: 1/-1; text-align: center; padding: 24px 0;">
                            <p class="text-muted" style="margin-bottom: 12px;">Gagal memuat data (${res.status}).</p>
                            <button type="button" class="button button-outline btn-sm" onclick="loadProgramsFromApi()">Coba Lagi</button>
                        </div>`;
                    return;
                }

                const json = await res.json();
                const programs = json.data || [];

                if (programs.length === 0) {
                    grid.innerHTML = '<p class="text-muted" style="grid-column: 1/-1; text-align: center;">Belum ada program kerja.</p>';
                    return;
                }

                grid.innerHTML = programs.map(item => {
                    const statusText = item.status || 'Perencanaan';
                    let statusClass = 'status-planned';
                    if (statusText === 'Sedang Berjalan' || statusText === 'Berjalan') statusClass = 'status-running';
                    else if (statusText === 'Terlaksana' || statusText === 'Selesai') statusClass = 'status-done';

                    const category = getGameCategory(item);

                    const imageBlock = item.image
                        ? `<img src="${STORAGE_BASE}/${escHtml(item.image)}"
                                alt="${escHtml(item.judul)}"
                                class="card-img"
                                loading="lazy">`
                        : '';

                    const crudButtons = isPengurus
                        ? `<div class="card-actions">
                               <button type="button" class="btn-action" onclick='openProgramModal(${JSON.stringify(item)})'>Edit</button>
                               <button type="button" class="btn-action btn-delete-row" onclick="deleteProgramApi(${item.id})">Hapus</button>
                           </div>`
                        : '';

                    return `
                        <article class="card">
                            ${imageBlock}
                            <div class="card-body">
                                <div style="display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin-bottom: 10px;">
                                    <span class="status ${statusClass}" style="margin-bottom: 0;">${escHtml(statusText)}</span>
                                    <span class="tag">${escHtml(category)}</span>
                                </div>
                                <h3>${escHtml(item.judul)}</h3>
                                <p>${escHtml(item.deskripsi)}</p>
                                ${item.tanggal ? `<p class="date">${escHtml(item.tanggal)}</p>` : ''}
                                ${crudButtons}
                            </div>
                        </article>
                    `;
                }).join('');
            } catch (err) {
                grid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 24px 0;">
                        <p class="text-muted" style="margin-bottom: 12px;">Gagal mengambil data: ${escHtml(err.message)}</p>
                        <button type="button" class="button button-outline btn-sm" onclick="loadProgramsFromApi()">Coba Lagi</button>
                    </div>`;
            }
        }

        function openProgramModal(item = null) {
            const modal = document.getElementById('program-modal');
            const title = document.getElementById('program-modal-title');
            const note = document.getElementById('prog-img-note');
            const msgEl = document.getElementById('program-crud-message');
            msgEl.style.display = 'none';
            document.getElementById('prog-image').value = '';

            if (item) {
                title.textContent = 'Edit Program Kerja';
                note.textContent = '(Opsional, maks 2MB)';
                document.getElementById('prog-id').value = item.id;
                document.getElementById('prog-judul').value = item.judul || '';
                document.getElementById('prog-deskripsi').value = item.deskripsi || '';
                document.getElementById('prog-status').value = item.status || 'Perencanaan';
                document.getElementById('prog-tanggal').value = item.tanggal || '';
            } else {
                title.textContent = 'Tambah Program Kerja';
                note.textContent = '(Wajib, maks 2MB)';
                document.getElementById('program-crud-form').reset();
                document.getElementById('prog-id').value = '';
            }

            modal.classList.add('active');
        }

        function closeProgramModal() {
            document.getElementById('program-modal').classList.remove('active');
        }

        document.getElementById('program-crud-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const form = e.target;
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.textContent : 'Simpan Program';

            const token = getJwtToken();
            const msgEl = document.getElementById('program-crud-message');

            if (!token || getUserRole() !== 'pengurus') {
                msgEl.className = 'login-message error';
                msgEl.textContent = 'Hanya Pengurus yang dapat menyimpan program.';
                return;
            }

            const id = document.getElementById('prog-id').value;
            const formData = new FormData();
            formData.append('judul', document.getElementById('prog-judul').value.trim());
            formData.append('deskripsi', document.getElementById('prog-deskripsi').value.trim());
            formData.append('status', document.getElementById('prog-status').value);
            formData.append('tanggal', document.getElementById('prog-tanggal').value.trim());

            const fileInput = document.getElementById('prog-image');
            if (fileInput.files[0]) {
                formData.append('image', fileInput.files[0]);
            }

            let url = `${API_BASE}/programs`;
            if (id) {
                url = `${API_BASE}/programs/${id}`;
                formData.append('_method', 'PUT');
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Menyimpan...';
            }

            msgEl.className = 'login-message';
            msgEl.style.display = 'block';
            msgEl.textContent = 'Menyimpan...';

            try {
                const res = await fetch(url, {
                    method: 'POST',
                    headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' },
                    body: formData
                });

                const result = await res.json();

                if (!res.ok) {
                    const errors = result.errors
                        ? Object.values(result.errors).flat().join(' ')
                        : (result.message || 'Gagal menyimpan data.');
                    msgEl.className = 'login-message error';
                    msgEl.textContent = errors;
                    return;
                }

                closeProgramModal();
                loadProgramsFromApi();
            } catch (err) {
                msgEl.className = 'login-message error';
                msgEl.textContent = 'Error jaringan: ' + err.message;
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        });

        async function deleteProgramApi(id) {
            const token = getJwtToken();
            if (!token || getUserRole() !== 'pengurus') return;
            if (!confirm('Hapus program kerja ini?')) return;

            try {
                const res = await fetch(`${API_BASE}/programs/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
                });

                if (!res.ok) {
                    const err = await res.json();
                    alert('Gagal menghapus: ' + (err.message || res.status));
                    return;
                }

                loadProgramsFromApi();
            } catch (err) {
                alert('Error jaringan: ' + err.message);
            }
        }

        function closeOprecModal() {
            document.getElementById('oprec-modal').classList.remove('active');
        }
        document.getElementById('open-oprec-btn')?.addEventListener('click', () => {
            document.getElementById('oprec-modal').classList.add('active');
        });

        // Tombol Scroll-to-Top
        const scrollTopBtn = document.getElementById('scroll-top-btn');
        window.addEventListener('scroll', () => {
            if (scrollTopBtn) {
                scrollTopBtn.style.display = window.scrollY > 300 ? 'inline-flex' : 'none';
                scrollTopBtn.style.alignItems = 'center';
                scrollTopBtn.style.justifyContent = 'center';
            }
        });
        scrollTopBtn?.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Active State Navbar saat Scroll
        const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
        const sections = Array.from(navLinks)
            .map(link => document.querySelector(link.getAttribute('href')))
            .filter(Boolean);

        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 120;
            let currentId = '';
            sections.forEach(sec => {
                if (sec.offsetTop <= scrollPos) currentId = sec.id;
            });
            navLinks.forEach(link => {
                const isActive = link.getAttribute('href') === `#${currentId}`;
                link.style.color = isActive ? 'var(--crimson, #dc143c)' : '';
            });
        });

        updateJwtUI();
        loadProgramsFromApi();
    </script>
</body>

</html>
