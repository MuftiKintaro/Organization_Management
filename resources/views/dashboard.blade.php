<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Admin | Cyber Esport UKM</title>
    <meta name="robots" content="noindex, nofollow">

    <!-- PENJAGA LOGIN: alihkan ke halaman utama jika belum login sebagai Pengurus -->
    <script>
        if (!localStorage.getItem('jwt_token') || localStorage.getItem('user_role') !== 'pengurus') {
            window.location.replace("{{ url('/') }}");
        }
    </script>

    <link rel="stylesheet" href="{{ asset('style.css') }}">
</head>

<body class="dashboard-body">

    <!-- SIDEBAR -->
    <aside class="sidebar">
        <a href="{{ url('/') }}" class="sidebar-brand">CYBER ESPORT</a>

        <div class="user-profile-card">
            <div class="user-info">
                <h4 id="user-display-name">Pengurus UKM</h4>
                <span id="user-display-role" class="role-badge">Akses Penuh</span>
            </div>
        </div>

        <nav class="sidebar-nav" aria-label="Navigasi Dashboard">
            <a href="{{ url('/dashboard') }}" class="nav-item active">Program Kerja</a>
            <a href="{{ url('/pengurus') }}" class="nav-item">Struktur Pengurus</a>
            <a href="{{ url('/') }}" class="nav-item">Halaman Utama</a>
        </nav>

        <div class="sidebar-footer">
            <a href="#" id="btn-logout" class="nav-item">Keluar</a>
        </div>
    </aside>

    <!-- KONTEN UTAMA -->
    <main class="dashboard-main">

        <header class="dashboard-topbar">
            <div>
                <h1>Manajemen Program Kerja</h1>
                <p class="text-muted">Kelola jadwal kegiatan, turnamen, dan dokumentasi UKM Esport.</p>
            </div>
            <div class="topbar-status">
                <span class="status-indicator"></span>Status: <strong>Online</strong>
            </div>
        </header>

        @if (session('success'))
            <div class="alert-success">
                {{ session('success') }}
            </div>
        @endif

        @php
            $totalProker = $programList->count();
            $totalBerjalan = $programList->whereIn('status', ['Sedang Berjalan', 'Berjalan'])->count();
            $totalTerlaksana = $programList->whereIn('status', ['Terlaksana', 'Selesai'])->count();
            $totalPerencanaan = $programList->where('status', 'Perencanaan')->count();
        @endphp

        <!-- RINGKASAN STATISTIK DARI DATABASE -->
        <section class="stats-grid" aria-label="Ringkasan Statistik">
            <div class="stat-card">
                <h3>{{ $totalProker }}</h3>
                <p>Total Program Kerja</p>
            </div>
            <div class="stat-card">
                <h3>{{ $totalBerjalan }}</h3>
                <p>Sedang Berjalan</p>
            </div>
            <div class="stat-card">
                <h3>{{ $totalPerencanaan }}</h3>
                <p>Perencanaan</p>
            </div>
            <div class="stat-card">
                <h3>{{ $totalTerlaksana }}</h3>
                <p>Terlaksana</p>
            </div>
        </section>

        <!-- DAFTAR PROGRAM KERJA (CRUD) -->
        <section class="dashboard-card">
            <div class="card-header-flex">
                <div>
                    <h3>Daftar Program Kerja</h3>
                    <p class="text-muted">Data tersinkronisasi langsung dengan database.</p>
                </div>
                <a href="{{ route('programs.create') }}" class="button btn-sm">+ Tambah Program</a>
            </div>

            <div class="card-grid">
                @forelse ($programList as $item)
                    @php
                        $statusText = $item->status ?? 'Perencanaan';
                        $statusClass = 'status-planned';
                        if ($statusText === 'Sedang Berjalan' || $statusText === 'Berjalan') {
                            $statusClass = 'status-running';
                        } elseif ($statusText === 'Terlaksana' || $statusText === 'Selesai') {
                            $statusClass = 'status-done';
                        }
                    @endphp
                    <article class="card">
                        <div class="card-body">
                            @if ($item->image)
                                <img src="{{ asset('storage/' . $item->image) }}"
                                     alt="{{ $item->judul }}"
                                     class="program-thumb"
                                     loading="lazy">
                            @endif

                            <span class="status {{ $statusClass }}">{{ $statusText }}</span>
                            <h3>{{ $item->judul }}</h3>
                            <p>{{ $item->deskripsi }}</p>
                            @if ($item->tanggal)
                                <p class="date">{{ $item->tanggal }}</p>
                            @endif

                            <div class="card-actions">
                                <a href="{{ route('programs.edit', $item->id) }}" class="btn-action" style="flex: 1; text-align: center;">Edit</a>
                                <form action="{{ route('programs.destroy', $item->id) }}" method="POST" style="flex: 1;" onsubmit="return confirm('Yakin ingin menghapus program kerja ini?');">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit" class="btn-action btn-delete-row" style="width: 100%;">Hapus</button>
                                </form>
                            </div>
                        </div>
                    </article>
                @empty
                    <p class="text-muted" style="grid-column: 1/-1; text-align: center; padding: 24px 0;">
                        Belum ada data program kerja. Klik "Tambah Program" untuk mulai menambahkan.
                    </p>
                @endforelse
            </div>
        </section>

    </main>

    <script>
        // Tampilkan nama user dari JWT jika tersedia
        const userName = localStorage.getItem('user_name');
        const userRole = localStorage.getItem('user_role');
        if (userName) {
            document.getElementById('user-display-name').textContent = userName;
        }
        if (userRole) {
            document.getElementById('user-display-role').textContent = userRole.charAt(0).toUpperCase() + userRole.slice(1);
        }

        // Logout
        document.getElementById('btn-logout').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('jwt_token');
            localStorage.removeItem('user_role');
            localStorage.removeItem('user_name');
            window.location.href = "{{ url('/') }}";
        });
    </script>
</body>

</html>
