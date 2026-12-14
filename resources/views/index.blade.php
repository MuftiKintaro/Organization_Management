<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UKM Esport - Campus Gaming Hub</title>

    <!-- Sambungkan ke CSS di folder public/ -->
    <link rel="stylesheet" href="{{ asset('style.css') }}">
</head>

<body>

    <!-- HEADER / NAVIGASI UTAMA -->
    <header class="header">
        <div class="container navbar">

            <div class="logo">
                <span class="logo-icon">🎮</span> CYBER ESPORT
            </div>

            <nav>
                <ul class="nav-menu">
                    <li><a href="#beranda">Beranda</a></li>
                    <li><a href="#anggota">Divisi &amp; Roster</a></li>
                    <li><a href="#program">Program Kerja</a></li>
                    <li><a href="#kegiatan">Kegiatan</a></li>
                    <li><a href="#laporan">Laporan</a></li>
                    <li><a href="{{ url('/pengurus') }}" style="color: #06b6d4; font-weight: bold;">👤 Pengurus (MVC)</a></li>
                    <li><button id="open-login-btn" class="button button-outline btn-sm">Login Member</button></li>
                </ul>
            </nav>

        </div>
    </header>


    <!-- KANDUNGAN UTAMA -->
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
                        Pusat pengelolaan divisi game, turnamen kampus, latihan rutin (scrim), serta pengembangan talent shoutcaster &amp; media streaming secara profesional.
                    </p>
                    <div class="hero-buttons">
                        <a href="#program" class="button">Lihat Turnamen</a>
                        <a href="{{ url('/pengurus') }}" class="button button-outline">Struktur Pengurus (MVC)</a>
                    </div>
                </div>

                <div class="hero-visual">
                    <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80" alt="Esports Gaming Arena" class="hero-img">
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


        <!-- ANGGOTA DAN DIVISI GAME -->
        <section id="anggota" class="section">
            <div class="container">

                <div class="section-heading">
                    <span class="tag">Game Division</span>
                    <h2>Divisi Game &amp; Talent</h2>
                    <p>
                        Daftar divisi game kompetitif dan tim official UKM Esport kampus.
                    </p>
                </div>

                <div class="card-grid">

                    <article class="card">
                        <img src="https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80" alt="Divisi PC Gaming" class="card-img">
                        <div class="card-body">
                            <div class="icon">🎯</div>
                            <h3>Divisi Valorant (FPS)</h3>
                            <p>
                                Fokus pada taktik, ketangkasan aiming, dan komunikasi tim untuk kompetisi PC FPS antar perguruan tinggi.
                            </p>
                        </div>
                    </article>

                    <article class="card">
                        <img src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80" alt="Divisi Mobile Gaming" class="card-img">
                        <div class="card-body">
                            <div class="icon">📱</div>
                            <h3>Divisi MLBB (MOBA Mobile)</h3>
                            <p>
                                Wadah bagi player Mobile Legends untuk mengasah draft-pick, macro play, dan strategi liga kampus.
                            </p>
                        </div>
                    </article>

                    <article class="card">
                        <img src="https://images.unsplash.com/photo-1561736778-92e52a7769ef?auto=format&fit=crop&w=600&q=80" alt="Divisi Caster & Streamer" class="card-img">
                        <div class="card-body">
                            <div class="icon">🎙️</div>
                            <h3>Divisi Caster &amp; Content Creator</h3>
                            <p>
                                Melatih bakat shoutcaster, OBS streaming operator, dan pembuat konten kreatif esports kampus.
                            </p>
                        </div>
                    </article>

                </div>

            </div>
        </section>


        <!-- PROFIL PENGURUS (DATA MVC) -->
        <section id="pengurus" class="section section-light">
            <div class="container">
                <div class="section-heading">
                    <span class="tag">Struktur Kepengurusan</span>
                    <h2>Profil Ketua &amp; Pengurus (MVC)</h2>
                    <p>
                        Data pengurus dan program kerja yang dikelola dengan arsitektur Model-View-Controller.
                    </p>
                </div>

                <div style="background: #131b2e; border: 1px solid #1e293b; border-radius: 16px; padding: 30px; max-width: 650px; margin: 0 auto; text-align: center; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
                    <img src="{{ asset('asset/fotobudi.jpeg') }}" alt="Foto Budi Anantha" style="width: 120px; height: 120px; border-radius: 50%; border: 3px solid #06b6d4; object-fit: cover; margin: 0 auto 15px auto; box-shadow: 0 0 15px rgba(6,182,212,0.3);">
                    <h3 style="margin: 0 0 5px 0; color: #f8fafc; font-size: 1.6rem;">Budi Anantha</h3>
                    <p style="color: #38bdf8; font-weight: 600; font-size: 0.95rem; margin: 0 0 12px 0;">Ketua Umum UKM Esports (Periode 2026 - 2027)</p>
                    <p style="color: #94a3b8; font-size: 0.92rem; line-height: 1.6; margin: 0 0 20px 0;">
                        Ketua Umum UKM Esports periode 2026/2027 yang berfokus pada pembinaan talenta mahasiswa di bidang esports nasional.
                    </p>
                    <a href="{{ url('/pengurus') }}" class="button">Buka Halaman Pengurus &amp; Proker (MVC Lengkap) →</a>
                </div>
            </div>
        </section>


        <!-- PROGRAM KERJA (DARI REST API /api/programs VIA FETCH + JWT ROLE CRUD) -->
        <section id="program" class="section">
            <div class="container">
                <div class="section-heading">
                    <span class="tag">Agenda Esports</span>
                    <h2>Program Kerja &amp; Turnamen</h2>
                    <p>
                        Jadwal kejuaraan, coaching clinic, dan event utama UKM Esport.
                        <a href="{{ url('/pengurus') }}" style="color: #06b6d4; text-decoration: none; font-weight: bold; margin-left: 8px;">→ Kelola &amp; Lihat Detail Pengurus</a>
                    </p>
                    <div style="margin-top: 12px; display: flex; justify-content: center; align-items: center; gap: 10px; flex-wrap: wrap;">
                        <span id="jwt-status-badge" style="padding: 5px 12px; border-radius: 99px; font-size: 12px; background: #1e293b; color: #94a3b8;">🔒 Mode Tamu (Silakan Login)</span>
                        <button type="button" id="btn-open-create" class="button btn-sm" style="display: none;" onclick="openProgramModal()">+ Tambah Program (API)</button>
                    </div>
                </div>

                <!-- Container ini diisi dinamis oleh JavaScript Fetch API dari GET /api/programs -->
                <div class="card-grid" id="program-api-grid">
                    <p style="grid-column: 1/-1; text-align: center; color: #94a3b8;">Memuat data program kerja dari API...</p>
                </div>

            </div>
        </section>


        <!-- KEGIATAN -->
        <section id="kegiatan" class="section">
            <div class="container">

                <div class="section-heading">
                    <span class="tag">Aktivitas Rutin</span>
                    <h2>Kegiatan &amp; Sparring</h2>
                    <p>
                        Jadwal latihan tanding (scrimmage) dan workshop mingguan.
                    </p>
                </div>

                <div style="display: flex; flex-direction: column; gap: 16px; max-width: 850px; margin: 0 auto;">

                    <article style="display: flex; align-items: center; gap: 20px; background: #1e293b; border: 1px solid #334155; padding: 20px; border-radius: 14px;">
                        <div style="background: #0f172a; border: 1px solid #06b6d4; border-radius: 10px; padding: 12px 18px; text-align: center; min-width: 75px;">
                            <strong style="display: block; font-size: 22px; color: #06b6d4; line-height: 1.1;">02</strong>
                            <span style="font-size: 12px; font-weight: bold; color: #94a3b8;">OKT</span>
                        </div>
                        <div>
                            <h3 style="margin: 0 0 6px 0; font-size: 18px; color: #f8fafc;">Weekly Scrim: UKM Esport vs Universitas Tetangga</h3>
                            <p style="margin: 0; font-size: 14px; color: #94a3b8;">
                                Latihan tanding persahabatan divisi Valorant dan MLBB untuk menguji chemistry tim.
                            </p>
                        </div>
                    </article>

                    <article style="display: flex; align-items: center; gap: 20px; background: #1e293b; border: 1px solid #334155; padding: 20px; border-radius: 14px;">
                        <div style="background: #0f172a; border: 1px solid #06b6d4; border-radius: 10px; padding: 12px 18px; text-align: center; min-width: 75px;">
                            <strong style="display: block; font-size: 22px; color: #06b6d4; line-height: 1.1;">12</strong>
                            <span style="font-size: 12px; font-weight: bold; color: #94a3b8;">OKT</span>
                        </div>
                        <div>
                            <h3 style="margin: 0 0 6px 0; font-size: 18px; color: #f8fafc;">Workshop Shoutcasting &amp; Live Production</h3>
                            <p style="margin: 0; font-size: 14px; color: #94a3b8;">
                                Pelatihan dasar menjadi shoutcaster esports profesional dan penggunaan software streaming OBS.
                            </p>
                        </div>
                    </article>

                </div>

            </div>
        </section>


        <!-- LAPORAN -->
        <section id="laporan" class="section section-light">
            <div class="container">

                <div class="section-heading">
                    <span class="tag">Transparansi UKM</span>
                    <h2>Laporan &amp; Rekap Prestasi</h2>
                    <p>
                        Dokumentasi pencapaian trophy, laporan kas, dan evaluasi pengurus.
                    </p>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; background: #1e293b; border: 1px solid #334155; padding: 28px 32px; border-radius: 16px;">
                    <div>
                        <h3 style="margin: 0 0 6px 0; font-size: 20px; color: #f8fafc;">Laporan Kinerja &amp; Prestasi Turnamen</h3>
                        <p style="margin: 0; font-size: 14px; color: #94a3b8;">
                            Arsip resmi pencapaian juara tim kampus, laporan keuangan operasional, serta statistik per divisi.
                        </p>
                    </div>
                    <a href="{{ url('/dashboard') }}" class="button">
                        Lihat Laporan
                    </a>
                </div>

            </div>
        </section>

    </main>


    <!-- MODAL POP-UP LOGIN (JWT API) -->
    <div id="login-modal" class="modal-overlay">
        <div class="modal-content">
            <button type="button" id="close-login-btn" class="modal-close">&times;</button>

            <div class="modal-header">
                <span style="font-size: 32px; display: block; margin-bottom: 8px;">🎮</span>
                <h2>Portal Login Member</h2>
                <p>Khusus Pengurus &amp; Player Terdaftar (JWT Auth)</p>
            </div>

            <!-- Role Switcher (Isi Otomatis Email Uji Coba) -->
            <div class="role-selector">
                <button type="button" class="role-btn active" data-role="ketua" onclick="fillDemoRole('pengurus')">👑 Ketua / Pengurus</button>
                <button type="button" class="role-btn" data-role="player" onclick="fillDemoRole('player')">🎮 Player</button>
            </div>

            <!-- Form Input -->
            <form id="login-form">
                <div class="form-group">
                    <label for="login-id" id="label-id">Email Akun</label>
                    <input type="email" id="login-id" placeholder="Contoh: admin@ukmesport.ac.id" required>
                </div>

                <div class="form-group">
                    <label for="login-password">Password / PIN Portal</label>
                    <input type="password" id="login-password" placeholder="••••••••" required>
                </div>

                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: #94a3b8; margin-bottom: 14px;">
                    <label style="display: flex; align-items: center; gap: 6px; cursor: pointer;">
                        <input type="checkbox"> Ingat Saya
                    </label>
                    <a href="#" style="color: #06b6d4;" onclick="alert('Pengurus: admin@ukmesport.ac.id | Player: player@ukmesport.ac.id (Password: password123)'); return false;">Info Akun Tes?</a>
                </div>

                <button type="submit" class="button button-full">Masuk Portal</button>
            </form>

            <div id="login-message" class="login-message"></div>
        </div>
    </div>


    <!-- MODAL CREATE / UPDATE PROGRAM (POST & PUT + FORMDATA) -->
    <div id="program-modal" class="modal-overlay">
        <div class="modal-content" style="max-width: 500px;">
            <button type="button" onclick="closeProgramModal()" class="modal-close">&times;</button>

            <div class="modal-header">
                <h2 id="program-modal-title">Tambah Program Kerja</h2>
                <p>Kirim data ke REST API menggunakan Bearer Token</p>
            </div>

            <form id="program-crud-form" enctype="multipart/form-data">
                <input type="hidden" id="prog-id">

                <div class="form-group">
                    <label for="prog-judul">Judul Program *</label>
                    <input type="text" id="prog-judul" placeholder="Contoh: Turnamen Valorant Kampus" required>
                </div>

                <div class="form-group">
                    <label for="prog-icon">Icon Emoji</label>
                    <input type="text" id="prog-icon" value="🎮" maxlength="20">
                </div>

                <div class="form-group">
                    <label for="prog-deskripsi">Deskripsi *</label>
                    <textarea id="prog-deskripsi" rows="3" style="width:100%; border-radius:8px; padding:10px; background:#0f172a; color:#fff; border:1px solid #334155;" required></textarea>
                </div>

                <div class="form-group">
                    <label for="prog-status">Status</label>
                    <select id="prog-status" style="width:100%; border-radius:8px; padding:10px; background:#0f172a; color:#fff; border:1px solid #334155;">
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
                    <label for="prog-image">Gambar Program <span id="prog-img-note">(Wajib saat tambah baru, maks 2MB)</span></label>
                    <input type="file" id="prog-image" accept="image/*">
                </div>

                <button type="submit" class="button button-full">Simpan Program</button>
            </form>

            <div id="program-crud-message" class="login-message" style="margin-top: 10px;"></div>
        </div>
    </div>


    <!-- FOOTER LENGKAP -->
    <footer class="footer">
        <div class="container footer-content">
            <div class="footer-brand">
                <h3>🎮 CYBER ESPORT UKM</h3>
                <p>Wadah Resmi Pengembangan Potensi Esports &amp; Gaming Mahasiswa Kampus.</p>
            </div>
            <div class="footer-links">
                <h4>Navigasi Cepat</h4>
                <a href="#beranda">Beranda</a>
                <a href="#anggota">Divisi Game</a>
                <a href="#program">Turnamen</a>
                <a href="{{ url('/pengurus') }}">Pengurus &amp; Proker (MVC)</a>
                <a href="{{ url('/dashboard') }}">Portal Dashboard</a>
            </div>
            <div class="footer-copy">
                <p>&copy; 2026 Cyber Esports UKM. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script src="{{ asset('script.js') }}"></script>

    <!-- SCRIPT INTEGRASI REST API (GET, POST, PUT, DELETE) & JWT ROLE (WEEK 13) -->
    <script>
        const API_BASE = 'http://127.0.0.1:8000/api';
        const STORAGE_BASE = 'http://127.0.0.1:8000/storage';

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

        function fillDemoRole(roleType) {
            const emailInput = document.getElementById('login-id');
            if (roleType === 'pengurus') {
                emailInput.placeholder = 'Contoh: admin@ukmesport.ac.id';
            } else {
                emailInput.placeholder = 'Contoh: player@ukmesport.ac.id';
            }
        }

        function updateJwtUI() {
            const token = getJwtToken();
            const role = getUserRole();
            const name = localStorage.getItem('user_name') || 'Member';
            const loginBtn = document.getElementById('open-login-btn');
            const badge = document.getElementById('jwt-status-badge');
            const btnCreate = document.getElementById('btn-open-create');

            if (token && role === 'pengurus') {
                loginBtn.textContent = 'Logout (Pengurus)';
                loginBtn.onclick = (e) => {
                    e.preventDefault();
                    logoutJwtApi();
                };
                badge.textContent = `👑 Login Pengurus: ${name} (CRUD Aktif)`;
                badge.style.background = 'rgba(16, 185, 129, 0.2)';
                badge.style.color = '#34d399';
                btnCreate.style.display = 'inline-block';
            } else if (token) {
                loginBtn.textContent = 'Logout (Player)';
                loginBtn.onclick = (e) => {
                    e.preventDefault();
                    logoutJwtApi();
                };
                badge.textContent = `🎮 Login Player: ${name} (Mode Lihat Saja)`;
                badge.style.background = 'rgba(56, 189, 248, 0.2)';
                badge.style.color = '#38bdf8';
                btnCreate.style.display = 'none';
            } else {
                loginBtn.textContent = 'Login Member';
                loginBtn.onclick = () => {
                    document.getElementById('login-modal').classList.add('active');
                };
                badge.textContent = '🔒 Mode Tamu (Silakan Login)';
                badge.style.background = '#1e293b';
                badge.style.color = '#94a3b8';
                btnCreate.style.display = 'none';
            }
        }

        // 1. LOGIN JWT (POST /api/login)
        async function executeJwtLogin(e) {
            if (e) {
                e.preventDefault();
                e.stopImmediatePropagation();
            }

            const email = document.getElementById('login-id').value.trim();
            const password = document.getElementById('login-password').value;
            const msgEl = document.getElementById('login-message');

            if (!email || !password) {
                msgEl.style.display = 'block';
                msgEl.style.color = '#f87171';
                msgEl.textContent = 'Email dan password wajib diisi.';
                return;
            }

            msgEl.style.display = 'block';
            msgEl.style.color = '#38bdf8';
            msgEl.textContent = 'Menghubungkan ke POST /api/login...';

            try {
                const res = await fetch(`${API_BASE}/login`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });

                const data = await res.json();

                if (!res.ok) {
                    msgEl.style.color = '#f87171';
                    msgEl.textContent = data.error || data.message || `Login gagal (Status ${res.status}).`;
                    return;
                }

                const token = data.access_token || data.token;
                const role = (data.user && data.user.role) ? data.user.role : 'player';
                const name = (data.user && data.user.name) ? data.user.name : email;

                localStorage.setItem('jwt_token', token);
                localStorage.setItem('user_role', role);
                localStorage.setItem('user_name', name);

                msgEl.style.color = '#34d399';
                msgEl.textContent = `Login berhasil sebagai ${role.toUpperCase()}!`;

                setTimeout(() => {
                    document.getElementById('login-modal').classList.remove('active');
                    msgEl.textContent = '';

                    if (role === 'pengurus') {
                        window.location.href = "{{ url('/dashboard') }}";
                    } else {
                        updateJwtUI();
                        loadProgramsFromApi();
                    }
                }, 500);
            } catch (err) {
                msgEl.style.color = '#f87171';
                msgEl.textContent = 'Error CORS / Jaringan: ' + err.message;
            }
        }

        const loginFormEl = document.getElementById('login-form');
        loginFormEl.addEventListener('submit', executeJwtLogin, true);
        loginFormEl.querySelector('button[type="submit"]').addEventListener('click', executeJwtLogin, true);

        // LOGOUT JWT (POST /api/logout)
        async function logoutJwtApi() {
            const token = getJwtToken();
            if (token) {
                try {
                    await fetch(`${API_BASE}/logout`, {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Accept': 'application/json'
                        }
                    });
                } catch (_) {}
            }
            localStorage.removeItem('jwt_token');
            localStorage.removeItem('user_role');
            localStorage.removeItem('user_name');
            updateJwtUI();
            loadProgramsFromApi();
        }

        // 2. CONSUME PROGRAM API (GET /api/programs)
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
                    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #f87171;">Gagal memuat API (Status ${res.status}).</p>`;
                    return;
                }

                const json = await res.json();
                const programs = json.data || [];

                if (programs.length === 0) {
                    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #94a3b8;">Belum ada data program kerja di database.</p>';
                    return;
                }

                grid.innerHTML = programs.map(item => {
                    const statusText = item.status || 'Perencanaan';
                    let statusClass = 'status-planned';
                    if (statusText === 'Sedang Berjalan' || statusText === 'Berjalan') {
                        statusClass = 'status-running';
                    } else if (statusText === 'Terlaksana' || statusText === 'Selesai') {
                        statusClass = 'status-done';
                    }

                    const imageBlock = item.image
                        ? `<div style="margin-bottom: 14px; border-radius: 10px; overflow: hidden; border: 1px solid #1e293b;">
                               <img src="${STORAGE_BASE}/${escHtml(item.image)}"
                                    alt="${escHtml(item.judul)}"
                                    style="width: 100%; height: 170px; object-fit: cover; display: block;">
                           </div>`
                        : '';

                    const crudButtons = isPengurus
                        ? `<div style="display: flex; gap: 8px; margin-top: 14px; padding-top: 12px; border-top: 1px solid #1e293b;">
                               <button type="button" class="button button-outline btn-sm" onclick='openProgramModal(${JSON.stringify(item)})'>✏️ Edit</button>
                               <button type="button" class="button btn-sm" style="background: #dc2626; border-color: #dc2626;" onclick="deleteProgramApi(${item.id})">🗑️ Hapus</button>
                           </div>`
                        : '';

                    return `
                        <article class="card">
                            <div class="card-body">
                                ${imageBlock}
                                <span class="status ${statusClass}">${escHtml(statusText)}</span>
                                <h3>${escHtml(item.icon || '🎮')} ${escHtml(item.judul)}</h3>
                                <p>${escHtml(item.deskripsi)}</p>
                                ${item.tanggal ? `<p class="date">📅 ${escHtml(item.tanggal)}</p>` : ''}
                                ${crudButtons}
                            </div>
                        </article>
                    `;
                }).join('');
            } catch (err) {
                grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #f87171;">Error mengambil data API: ${escHtml(err.message)}</p>`;
            }
        }

        function openProgramModal(item = null) {
            const modal = document.getElementById('program-modal');
            const title = document.getElementById('program-modal-title');
            const note = document.getElementById('prog-img-note');
            document.getElementById('program-crud-message').textContent = '';
            document.getElementById('prog-image').value = '';

            if (item) {
                title.textContent = `Edit Program #${item.id}`;
                note.textContent = '(Opsional saat edit, maks 2MB)';
                document.getElementById('prog-id').value = item.id;
                document.getElementById('prog-judul').value = item.judul || '';
                document.getElementById('prog-icon').value = item.icon || '🎮';
                document.getElementById('prog-deskripsi').value = item.deskripsi || '';
                document.getElementById('prog-status').value = item.status || 'Perencanaan';
                document.getElementById('prog-tanggal').value = item.tanggal || '';
            } else {
                title.textContent = 'Tambah Program Kerja';
                note.textContent = '(Wajib saat tambah baru, maks 2MB)';
                document.getElementById('program-crud-form').reset();
                document.getElementById('prog-id').value = '';
                document.getElementById('prog-icon').value = '🎮';
            }

            modal.classList.add('active');
        }

        function closeProgramModal() {
            document.getElementById('program-modal').classList.remove('active');
        }

        // 3. CREATE (POST) & UPDATE (PUT via _method) dengan FormData + Bearer Token
        document.getElementById('program-crud-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const token = getJwtToken();
            const msgEl = document.getElementById('program-crud-message');

            if (!token || getUserRole() !== 'pengurus') {
                msgEl.style.color = '#f87171';
                msgEl.textContent = 'Hanya Pengurus yang dapat menyimpan program.';
                return;
            }

            const id = document.getElementById('prog-id').value;
            const formData = new FormData();
            formData.append('judul', document.getElementById('prog-judul').value.trim());
            formData.append('icon', document.getElementById('prog-icon').value.trim() || '🎮');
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

            msgEl.style.color = '#38bdf8';
            msgEl.textContent = 'Mengirim FormData ke API...';

            try {
                const res = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json'
                    },
                    body: formData
                });

                const result = await res.json();

                if (!res.ok) {
                    const errors = result.errors
                        ? Object.values(result.errors).flat().join(' ')
                        : (result.message || 'Gagal menyimpan data.');
                    msgEl.style.color = '#f87171';
                    msgEl.textContent = errors;
                    return;
                }

                closeProgramModal();
                loadProgramsFromApi();
            } catch (err) {
                msgEl.style.color = '#f87171';
                msgEl.textContent = 'Error jaringan: ' + err.message;
            }
        });

        // 4. DELETE /api/programs/{id}
        async function deleteProgramApi(id) {
            const token = getJwtToken();
            if (!token || getUserRole() !== 'pengurus') {
                alert('Hanya Pengurus yang dapat menghapus program.');
                return;
            }
            if (!confirm('Hapus program kerja ini melalui REST API?')) return;

            try {
                const res = await fetch(`${API_BASE}/programs/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json'
                    }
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

        updateJwtUI();
        loadProgramsFromApi();
    </script>
</body>

</html>
