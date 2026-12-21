<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Struktur Pengurus &amp; Program Kerja | Cyber Esport UKM</title>
    <meta name="description" content="Daftar struktur Badan Pengurus Harian (BPH), statistik ketercapaian, dan agenda program kerja UKM Cyber Esport periode terbaru.">
    <link rel="canonical" href="{{ url('/pengurus') }}">
    <link rel="stylesheet" href="{{ asset('style.css') }}">
    <style>
        @media print {
            .no-print { display: none !important; }
            body { background: #ffffff !important; color: #000000 !important; }
        }
    </style>
</head>

<body>
    <div class="page-shell">

        <!-- HEADER NAVIGASI -->
        <header class="page-topbar no-print">
            <a href="{{ url('/') }}" class="logo">CYBER ESPORT</a>
            <nav aria-label="Navigasi Halaman Pengurus">
                <a href="{{ url('/') }}">Beranda</a>
                <a href="{{ url('/dashboard') }}">Dashboard</a>
                <button type="button" onclick="window.print()" class="btn-action">Cetak</button>
            </nav>
        </header>

        <main>

            <!-- 1. PROFIL UTAMA KETUA UMUM -->
            <section class="leader-spotlight" style="margin-bottom: 48px;">
                <img src="{{ $profileData['avatar'] }}"
                     alt="Foto {{ $profileData['nama'] }}, Ketua Umum UKM Esports"
                     class="leader-avatar"
                     width="112" height="112">
                <h1 style="font-size: 24px; margin-bottom: 4px;">{{ $profileData['nama'] }}</h1>
                <p class="leader-role">Ketua Umum UKM Esports (Periode {{ $profileData['periode'] }})</p>
                <p class="text-muted">{{ $profileData['profil'] }}</p>
            </section>

            <!-- 2. STRUKTUR BADAN PENGURUS HARIAN (BPH) -->
            <section style="margin-bottom: 48px;">
                <div class="card-header-flex">
                    <div>
                        <h2 style="font-size: 20px;">Badan Pengurus Harian (BPH)</h2>
                        <p class="text-muted">Susunan inti kepengurusan UKM Cyber Esport.</p>
                    </div>
                </div>

                <div class="bph-grid">
                    @foreach ($bphList as $bph)
                        <article class="bph-card">
                            <img src="{{ $bph['avatar'] }}"
                                 alt="Foto {{ $bph['nama'] }}, {{ $bph['jabatan'] }}"
                                 class="bph-avatar"
                                 loading="lazy" width="68" height="68">
                            <span class="tag">{{ $bph['badge'] }}</span>
                            <h4>{{ $bph['nama'] }}</h4>
                            <p class="bph-role">{{ $bph['jabatan'] }}</p>
                            <p class="bph-nim">NIM: {{ $bph['nim'] }}</p>
                        </article>
                    @endforeach
                </div>
            </section>

            <!-- 3. STATISTIK KETERCAPAIAN PROKER -->
            <section style="margin-bottom: 48px; padding-top: 32px; border-top: 1px solid var(--border);">
                <div class="card-header-flex" style="margin-bottom: 8px;">
                    <h2 style="font-size: 20px;">Statistik Program Kerja</h2>
                    <span class="text-muted">Progres selesai: <strong style="color: var(--text-primary);">{{ $stats['percentage'] }}%</strong></span>
                </div>

                <div class="progress-track" aria-label="Progres penyelesaian program kerja">
                    <div class="progress-fill" style="width: {{ $stats['percentage'] }}%;"></div>
                </div>

                <div class="stats-row">
                    <div class="stat-pill">
                        <strong>{{ $stats['total'] }}</strong>
                        <span>Total Proker</span>
                    </div>
                    <div class="stat-pill">
                        <strong>{{ $stats['running'] }}</strong>
                        <span>Sedang Berjalan</span>
                    </div>
                    <div class="stat-pill">
                        <strong>{{ $stats['planned'] }}</strong>
                        <span>Perencanaan</span>
                    </div>
                    <div class="stat-pill">
                        <strong>{{ $stats['done'] }}</strong>
                        <span>Terlaksana</span>
                    </div>
                </div>
            </section>

            <!-- 4. AGENDA & PROGRAM KERJA -->
            <section style="padding-top: 32px; border-top: 1px solid var(--border);">
                <div class="card-header-flex no-print">
                    <div>
                        <h2 style="font-size: 20px;">Agenda &amp; Program Kerja</h2>
                        <p class="text-muted">Daftar kegiatan dan turnamen yang dikelola UKM.</p>
                    </div>

                    <form action="{{ url('/pengurus') }}" method="GET" style="display: flex; gap: 8px;">
                        <input type="text"
                               name="search"
                               placeholder="Cari program..."
                               value="{{ request('search') }}"
                               aria-label="Cari program kerja"
                               style="background: var(--bg-card); border: 1px solid var(--border); color: var(--text-primary); padding: 8px 12px; border-radius: var(--radius-sm); font-size: 13px; outline: none;">
                        <button type="submit" class="button btn-sm">Cari</button>
                    </form>
                </div>

                <!-- FILTER STATUS -->
                <div class="filter-pills no-print">
                    <a href="{{ url('/pengurus') }}" class="filter-pill {{ $activeFilter === 'Semua' ? 'active' : '' }}">
                        Semua ({{ $stats['total'] }})
                    </a>
                    <a href="{{ url('/pengurus?status=Sedang+Berjalan') }}" class="filter-pill {{ $activeFilter === 'Sedang Berjalan' ? 'active' : '' }}">
                        Sedang Berjalan ({{ $stats['running'] }})
                    </a>
                    <a href="{{ url('/pengurus?status=Perencanaan') }}" class="filter-pill {{ $activeFilter === 'Perencanaan' ? 'active' : '' }}">
                        Perencanaan ({{ $stats['planned'] }})
                    </a>
                    <a href="{{ url('/pengurus?status=Terlaksana') }}" class="filter-pill {{ $activeFilter === 'Terlaksana' ? 'active' : '' }}">
                        Terlaksana ({{ $stats['done'] }})
                    </a>
                </div>

                <!-- DETAIL 1 PROGRAM KERJA -->
                @if ($selectedProgram)
                    @php
                        $detailStatus = $selectedProgram->status ?? 'Perencanaan';
                        $detailClass = 'status-planned';
                        if ($detailStatus === 'Sedang Berjalan' || $detailStatus === 'Berjalan') $detailClass = 'status-running';
                        elseif ($detailStatus === 'Terlaksana' || $detailStatus === 'Selesai') $detailClass = 'status-done';
                    @endphp
                    <article id="detail-proker" class="detail-box">
                        <div class="card-header-flex" style="margin-bottom: 14px;">
                            <span class="status {{ $detailClass }}" style="margin-bottom: 0;">{{ $detailStatus }}</span>
                            <a href="{{ url('/pengurus') }}" class="text-muted" style="font-size: 13px;">&larr; Kembali ke daftar</a>
                        </div>

                        @if ($selectedProgram->image)
                            <img src="{{ asset('storage/' . $selectedProgram->image) }}"
                                 alt="{{ $selectedProgram->judul }}"
                                 class="program-thumb"
                                 style="height: auto; max-height: 300px;"
                                 loading="lazy">
                        @endif

                        <h3 style="font-size: 20px; margin-bottom: 8px;">{{ $selectedProgram->judul }}</h3>
                        <p class="text-muted" style="margin-bottom: 12px;">{{ $selectedProgram->deskripsi }}</p>
                        @if ($selectedProgram->tanggal)
                            <p class="date" style="padding-top: 0;">Target pelaksanaan: {{ $selectedProgram->tanggal }}</p>
                        @endif
                    </article>
                @endif

                <!-- GRID PROGRAM KERJA -->
                @if ($programList->isEmpty())
                    <div class="dashboard-card" style="text-align: center; padding: 36px 20px;">
                        <p class="text-muted" style="margin-bottom: 12px;">Tidak ada program kerja yang sesuai dengan filter atau pencarian.</p>
                        <a href="{{ url('/pengurus') }}" class="button button-outline btn-sm">Reset Filter</a>
                    </div>
                @else
                    <div class="card-grid">
                        @foreach ($programList as $prog)
                            @php
                                $statusText = $prog->status ?? 'Perencanaan';
                                $statusClass = 'status-planned';
                                if ($statusText === 'Sedang Berjalan' || $statusText === 'Berjalan') $statusClass = 'status-running';
                                elseif ($statusText === 'Terlaksana' || $statusText === 'Selesai') $statusClass = 'status-done';
                            @endphp
                            <article class="card">
                                <div class="card-body">
                                    @if ($prog->image)
                                        <img src="{{ asset('storage/' . $prog->image) }}"
                                             alt="{{ $prog->judul }}"
                                             class="program-thumb"
                                             loading="lazy">
                                    @endif

                                    <span class="status {{ $statusClass }}">{{ $statusText }}</span>
                                    <h3>{{ $prog->judul }}</h3>
                                    <p>{{ $prog->deskripsi }}</p>
                                    @if ($prog->tanggal)
                                        <p class="date">{{ $prog->tanggal }}</p>
                                    @endif

                                    <div class="card-actions no-print">
                                        <a href="{{ url('/pengurus?id=' . $prog->id) }}#detail-proker" class="btn-action" style="width: 100%; text-align: center;">Lihat Detail</a>
                                    </div>
                                </div>
                            </article>
                        @endforeach
                    </div>
                @endif
            </section>

        </main>
    </div>
</body>

</html>
