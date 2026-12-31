import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  CalendarDays,
  Users,
  Shield,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Search,
  Upload,
  X,
  Home,
  Menu,
  Trophy,
  Clock,
  CheckCircle2,
  FileText,
  Swords,
  MapPin,
  Database,
  MessageSquareText,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  adminApi,
  getApiMode,
  programsApi,
  schedulesApi,
} from '../lib/api';
import {
  RoleBadge,
  ScheduleTypeBadge,
  StatusBadge,
} from '../components/StatusBadge';
import ConfirmModal from '../components/ConfirmModal';

const TABS = [
  { key: 'overview', label: 'Ringkasan Statistik', icon: LayoutDashboard },
  { key: 'programs', label: 'Program Kerja', icon: FolderKanban },
  { key: 'schedules', label: 'Jadwal Scrim & Turnamen', icon: CalendarDays },
  { key: 'aspirations', label: 'Aspirasi Anggota', icon: MessageSquareText },
  { key: 'users', label: 'Data Anggota', icon: Users },
];

export default function DashboardPage() {
  const { user, loading: authLoading, isAuthenticated, isAdmin, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [stats, setStats] = useState(null);
  const [programs, setPrograms] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [users, setUsers] = useState([]);
  const [aspirations, setAspirations] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [apiMode, setApiMode] = useState(getApiMode());

  // Filters
  const [progSearch, setProgSearch] = useState('');
  const [progStatus, setProgStatus] = useState('Semua');
  const [schedDivision, setSchedDivision] = useState('Semua');
  const [schedType, setSchedType] = useState('Semua');
  const [userSearch, setUserSearch] = useState('');

  // Program Form Modal
  const [progModalOpen, setProgModalOpen] = useState(false);
  const [editingProg, setEditingProg] = useState(null);
  const [progForm, setProgForm] = useState({
    judul: '',
    category: 'Valorant',
    status: 'Perencanaan',
    tanggal: '',
    deskripsi: '',
  });
  const [progImageFile, setProgImageFile] = useState(null);
  const [progImagePreview, setProgImagePreview] = useState('');
  const [progSaving, setProgSaving] = useState(false);
  const fileInputRef = useRef(null);

  // Schedule Form Modal
  const [schedModalOpen, setSchedModalOpen] = useState(false);
  const [editingSched, setEditingSched] = useState(null);
  const [schedForm, setSchedForm] = useState({
    division: 'Valorant',
    type: 'Scrim',
    title: '',
    date: '',
    time: '',
    opponent: '',
    location: '',
    room_link: '',
    captain_contact: '',
  });
  const [schedSaving, setSchedSaving] = useState(false);

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState(null); // { kind: 'program'|'schedule', item }
  const [deleting, setDeleting] = useState(false);

  // Notify redirected non-admin once
  const warnedRef = useRef(false);
  useEffect(() => {
    if (!authLoading && isAuthenticated && !isAdmin && !warnedRef.current) {
      warnedRef.current = true;
      toast.error('Akses ditolak. Halaman Dashboard khusus untuk Admin (Pengurus).');
    }
  }, [authLoading, isAuthenticated, isAdmin, toast]);

  const loadAll = useCallback(async () => {
    setDataLoading(true);
    try {
      const [s, p, sc, u, asp] = await Promise.all([
        adminApi.stats(),
        programsApi.list(),
        schedulesApi.list(),
        adminApi.users(),
        adminApi.aspirations(),
      ]);
      setStats(s);
      setPrograms(p);
      setSchedules(sc);
      setUsers(u);
      setAspirations(asp);
      setApiMode(getApiMode());
    } catch (err) {
      toast.error(err.message || 'Gagal memuat data dashboard.');
    } finally {
      setDataLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (isAuthenticated && isAdmin) {
      loadAll();
    }
  }, [isAuthenticated, isAdmin, loadAll]);

  // Derived filtered lists
  const filteredPrograms = useMemo(() => {
    return programs.filter((item) => {
      const matchStatus = progStatus === 'Semua' || item.status === progStatus;
      const kw = progSearch.trim().toLowerCase();
      const matchKw =
        !kw ||
        item.judul.toLowerCase().includes(kw) ||
        item.deskripsi.toLowerCase().includes(kw) ||
        (item.category || '').toLowerCase().includes(kw);
      return matchStatus && matchKw;
    });
  }, [programs, progSearch, progStatus]);

  const filteredSchedules = useMemo(() => {
    return schedules.filter((item) => {
      const matchDiv = schedDivision === 'Semua' || item.division === schedDivision;
      const matchType = schedType === 'Semua' || item.type === schedType;
      return matchDiv && matchType;
    });
  }, [schedules, schedDivision, schedType]);

  const filteredUsers = useMemo(() => {
    const kw = userSearch.trim().toLowerCase();
    if (!kw) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(kw) ||
        u.email.toLowerCase().includes(kw) ||
        u.role.toLowerCase().includes(kw)
    );
  }, [users, userSearch]);

  // Guards
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian-950 text-sm text-slate-400">
        Memverifikasi hak akses...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/profile" replace />;
  }

  // Program modal handlers
  function openCreateProgram() {
    setEditingProg(null);
    setProgForm({
      judul: '',
      category: 'Valorant',
      status: 'Perencanaan',
      tanggal: '',
      deskripsi: '',
    });
    setProgImageFile(null);
    setProgImagePreview('');
    setProgModalOpen(true);
  }

  function openEditProgram(item) {
    setEditingProg(item);
    setProgForm({
      judul: item.judul || '',
      category: item.category || 'Umum',
      status: item.status || 'Perencanaan',
      tanggal: item.tanggal || '',
      deskripsi: item.deskripsi || '',
    });
    setProgImageFile(null);
    setProgImagePreview(item.image_url || '');
    setProgModalOpen(true);
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Ukuran gambar maksimal 2 MB.');
      e.target.value = '';
      return;
    }
    setProgImageFile(file);
    setProgImagePreview(URL.createObjectURL(file));
  }

  async function submitProgram(e) {
    e.preventDefault();
    setProgSaving(true);
    try {
      if (editingProg) {
        await programsApi.update(editingProg.id, progForm, progImageFile);
        toast.success('Program kerja berhasil diperbarui.');
      } else {
        await programsApi.create(progForm, progImageFile);
        toast.success('Program kerja baru berhasil ditambahkan.');
      }
      setProgModalOpen(false);
      await loadAll();
    } catch (err) {
      toast.error(err.message || 'Gagal menyimpan program kerja.');
    } finally {
      setProgSaving(false);
    }
  }

  // Schedule modal handlers
  function openCreateSchedule() {
    setEditingSched(null);
    setSchedForm({
      division: 'Valorant',
      type: 'Scrim',
      title: '',
      date: '',
      time: '',
      opponent: '',
      location: '',
      room_link: '',
      captain_contact: '',
    });
    setSchedModalOpen(true);
  }

  function openEditSchedule(item) {
    setEditingSched(item);
    setSchedForm({
      division: item.division || 'Valorant',
      type: item.type || 'Scrim',
      title: item.title || '',
      date: item.date || '',
      time: item.time || '',
      opponent: item.opponent || '',
      location: item.location || '',
      room_link: item.room_link || '',
      captain_contact: item.captain_contact || '',
    });
    setSchedModalOpen(true);
  }

  async function handleAspirationStatus(id, status) {
    try {
      const updated = await adminApi.updateAspirationStatus(id, status);
      setAspirations((prev) => prev.map((a) => (a.id === id ? updated : a)));
      toast.success('Status aspirasi berhasil diperbarui.');
    } catch (err) {
      toast.error(err.message || 'Gagal memperbarui status aspirasi.');
    }
  }

  async function submitSchedule(e) {
    e.preventDefault();
    setSchedSaving(true);
    try {
      if (editingSched) {
        await schedulesApi.update(editingSched.id, schedForm);
        toast.success('Jadwal berhasil diperbarui.');
      } else {
        await schedulesApi.create(schedForm);
        toast.success('Jadwal baru berhasil ditambahkan.');
      }
      setSchedModalOpen(false);
      await loadAll();
    } catch (err) {
      toast.error(err.message || 'Gagal menyimpan jadwal.');
    } finally {
      setSchedSaving(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      if (deleteTarget.kind === 'program') {
        await programsApi.remove(deleteTarget.item.id);
        toast.success('Program kerja berhasil dihapus.');
      } else {
        await schedulesApi.remove(deleteTarget.item.id);
        toast.success('Jadwal berhasil dihapus.');
      }
      setDeleteTarget(null);
      await loadAll();
    } catch (err) {
      toast.error(err.message || 'Gagal menghapus data.');
    } finally {
      setDeleting(false);
    }
  }

  async function handleLogout() {
    await logout();
    toast.info('Logout berhasil.');
    navigate('/');
  }

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-obsidian-800 px-5">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-crimson-500/40 bg-crimson-600/15 text-crimson-500">
            <Shield className="h-4 w-4" />
          </div>
          <span className="font-display text-sm font-bold tracking-[0.14em] text-white">
            ADMIN PANEL
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="text-slate-400 hover:text-white lg:hidden"
          aria-label="Tutup sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Admin Profile Card */}
      <div className="mx-4 mt-5 rounded-xl border border-obsidian-700/80 bg-obsidian-850 p-3.5">
        <p className="truncate text-sm font-bold text-white">{user?.name}</p>
        <p className="truncate text-[11px] text-slate-400">{user?.email}</p>
        <div className="mt-2.5 flex items-center justify-between">
          <RoleBadge role={user?.role} />
          <span className="text-[10px] font-medium text-emerald-400">Akses Penuh</span>
        </div>
      </div>

      {/* Menu */}
      <nav className="mt-5 flex-1 space-y-1 px-3" aria-label="Menu Dashboard Admin">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                active
                  ? 'border border-crimson-500/35 bg-crimson-600/15 text-white'
                  : 'border border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? 'text-crimson-400' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}

        <div className="my-4 border-t border-obsidian-800" />

        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <Home className="h-4 w-4 text-slate-500" />
          Halaman Utama
        </Link>
      </nav>

      {/* Bottom Connection Status & Logout */}
      <div className="space-y-3 border-t border-obsidian-800 p-4">
        <div className="flex items-center gap-2 rounded-lg border border-obsidian-700/70 bg-obsidian-950 px-3 py-2 text-[11px] text-slate-400">
          <Database
            className={`h-3.5 w-3.5 ${
              apiMode === 'live' ? 'text-emerald-400' : 'text-amber-400'
            }`}
          />
          <span>
            Mode: <strong className="text-slate-200">{apiMode === 'live' ? 'Live API' : 'Local Seed'}</strong>
          </span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="btn-danger w-full py-2 text-xs"
        >
          <LogOut className="h-4 w-4" />
          Keluar Dashboard
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-obsidian-950">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-obsidian-800 bg-obsidian-900 lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="h-full w-64 border-r border-obsidian-800 bg-obsidian-900"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-obsidian-800 bg-obsidian-950/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-obsidian-700 bg-obsidian-900 text-slate-300 lg:hidden"
              aria-label="Buka menu dashboard"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold text-white">
                {TABS.find((t) => t.key === activeTab)?.label}
              </h1>
              <p className="hidden text-xs text-slate-400 sm:block">
                Pusat CRUD &amp; statistik Cyber Esport UKM (Khusus Admin)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'programs' && (
              <button type="button" onClick={openCreateProgram} className="btn-primary px-3.5 py-2 text-xs">
                <Plus className="h-4 w-4" />
                Tambah Program
              </button>
            )}
            {activeTab === 'schedules' && (
              <button type="button" onClick={openCreateSchedule} className="btn-primary px-3.5 py-2 text-xs">
                <Plus className="h-4 w-4" />
                Tambah Jadwal
              </button>
            )}
            {activeTab === 'overview' && (
              <Link to="/" className="btn-secondary px-3.5 py-2 text-xs">
                Lihat Web Publik
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* =====================================================
              TAB 1: OVERVIEW / STATISTIK
              ===================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* KPI Grid */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Total Program Kerja</span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-crimson-600/15 text-crimson-400">
                      <FolderKanban className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold text-white">
                    {dataLoading ? '...' : stats?.programs?.total ?? programs.length}
                  </p>
                  <p className="mt-1 text-xs text-emerald-400">
                    {stats?.programs?.percentage ?? 0}% sudah terlaksana
                  </p>
                </div>

                <div className="rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Program Berjalan</span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400">
                      <Clock className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold text-white">
                    {dataLoading ? '...' : stats?.programs?.running ?? 0}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {stats?.programs?.planned ?? 0} dalam perencanaan
                  </p>
                </div>

                <div className="rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Total Jadwal Aktif</span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                      <CalendarDays className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold text-white">
                    {dataLoading ? '...' : stats?.schedules?.total ?? schedules.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {stats?.schedules?.scrim ?? 0} Scrim &bull; {stats?.schedules?.turnamen ?? 0} Turnamen
                  </p>
                </div>

                <div className="rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Total Akun Terdaftar</span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                      <Users className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold text-white">
                    {dataLoading ? '...' : stats?.users?.total ?? users.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {stats?.users?.admins ?? 1} Admin &bull; {stats?.users?.members ?? 0} User
                  </p>
                </div>
              </div>

              {/* Breakdowns */}
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Program Progress */}
                <section className="rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-white">
                      Status Program Kerja
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('programs')}
                      className="text-xs font-semibold text-crimson-400 hover:text-crimson-300"
                    >
                      Kelola &rarr;
                    </button>
                  </div>

                  <div className="mt-5 space-y-4">
                    {[
                      {
                        label: 'Terlaksana',
                        value: stats?.programs?.done ?? 0,
                        bar: 'bg-emerald-500',
                        icon: CheckCircle2,
                        iconColor: 'text-emerald-400',
                      },
                      {
                        label: 'Sedang Berjalan',
                        value: stats?.programs?.running ?? 0,
                        bar: 'bg-sky-500',
                        icon: Trophy,
                        iconColor: 'text-sky-400',
                      },
                      {
                        label: 'Perencanaan',
                        value: stats?.programs?.planned ?? 0,
                        bar: 'bg-amber-500',
                        icon: FileText,
                        iconColor: 'text-amber-400',
                      },
                    ].map((row) => {
                      const total = Math.max(stats?.programs?.total ?? 1, 1);
                      const pct = Math.round((row.value / total) * 100);
                      const Icon = row.icon;
                      return (
                        <div key={row.label}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-2 font-medium text-slate-300">
                              <Icon className={`h-3.5 w-3.5 ${row.iconColor}`} />
                              {row.label}
                            </span>
                            <span className="font-semibold text-white">
                              {row.value} ({pct}%)
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-obsidian-950">
                            <div
                              className={`h-full rounded-full ${row.bar} transition-all duration-500`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Schedule per Division */}
                <section className="rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-base font-bold text-white">
                      Distribusi Jadwal per Divisi
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('schedules')}
                      className="text-xs font-semibold text-crimson-400 hover:text-crimson-300"
                    >
                      Kelola &rarr;
                    </button>
                  </div>

                  <div className="mt-5 space-y-4">
                    {['Valorant', 'MLBB', 'Caster'].map((div) => {
                      const count = stats?.schedules?.byDivision?.[div] ?? 0;
                      const total = Math.max(stats?.schedules?.total ?? 1, 1);
                      const pct = Math.round((count / total) * 100);
                      const color =
                        div === 'Valorant'
                          ? 'bg-crimson-600'
                          : div === 'MLBB'
                          ? 'bg-sky-500'
                          : 'bg-violet-500';
                      return (
                        <div key={div}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-300">Divisi {div}</span>
                            <span className="font-semibold text-white">
                              {count} agenda ({pct}%)
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-obsidian-950">
                            <div
                              className={`h-full rounded-full ${color} transition-all duration-500`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3 rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-5">
                <button type="button" onClick={openCreateProgram} className="btn-primary text-xs">
                  <Plus className="h-4 w-4" />
                  Tambah Program Kerja
                </button>
                <button type="button" onClick={openCreateSchedule} className="btn-secondary text-xs">
                  <Plus className="h-4 w-4 text-crimson-400" />
                  Tambah Jadwal Scrim / Turnamen
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('users')}
                  className="btn-secondary text-xs"
                >
                  <Users className="h-4 w-4 text-sky-400" />
                  Lihat Anggota Terdaftar
                </button>
              </div>
            </div>
          )}

          {/* =====================================================
              TAB 2: CRUD PROGRAM KERJA (+ Upload Gambar)
              ===================================================== */}
          {activeTab === 'programs' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={progSearch}
                    onChange={(e) => setProgSearch(e.target.value)}
                    placeholder="Cari program kerja..."
                    className="input-dark pl-10"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Semua', 'Perencanaan', 'Sedang Berjalan', 'Terlaksana'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setProgStatus(st)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        progStatus === st
                          ? 'border-crimson-500 bg-crimson-600 text-white'
                          : 'border-obsidian-700 bg-obsidian-900 text-slate-400 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {filteredPrograms.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-obsidian-700 py-16 text-center text-sm text-slate-400">
                  Belum ada data program kerja sesuai filter.
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredPrograms.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-obsidian-700/80 bg-obsidian-850"
                    >
                      <div className="relative h-44 bg-obsidian-900">
                        <img
                          src={item.image_url || '/images/program-tournament.jpg'}
                          alt={item.judul}
                          onError={(e) => {
                            e.currentTarget.src = '/images/program-tournament.jpg';
                          }}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute left-3 top-3">
                          <StatusBadge status={item.status} />
                        </div>
                        <span className="absolute bottom-2.5 left-3 rounded bg-obsidian-950/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-200">
                          {item.category || 'Umum'}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-display text-base font-bold text-white">
                          {item.judul}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-400">
                          {item.deskripsi}
                        </p>
                        {item.tanggal && (
                          <p className="mt-3 text-[11px] font-medium text-slate-300">
                            Target: {item.tanggal}
                          </p>
                        )}

                        <div className="mt-4 flex gap-2 border-t border-obsidian-700/70 pt-3.5">
                          <button
                            type="button"
                            onClick={() => openEditProgram(item)}
                            className="btn-secondary flex-1 py-2 text-xs"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget({ kind: 'program', item })}
                            className="btn-danger flex-1 py-2 text-xs"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Hapus
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* =====================================================
              TAB 3: CRUD JADWAL SCRIM & TURNAMEN
              ===================================================== */}
          {activeTab === 'schedules' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {['Semua', 'Valorant', 'MLBB', 'Caster'].map((div) => (
                    <button
                      key={div}
                      type="button"
                      onClick={() => setSchedDivision(div)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        schedDivision === div
                          ? 'border-crimson-500 bg-crimson-600 text-white'
                          : 'border-obsidian-700 bg-obsidian-900 text-slate-400 hover:text-white'
                      }`}
                    >
                      {div === 'Semua' ? 'Semua Divisi' : div}
                    </button>
                  ))}
                </div>

                <select
                  value={schedType}
                  onChange={(e) => setSchedType(e.target.value)}
                  className="input-dark w-auto py-1.5 text-xs"
                >
                  <option value="Semua">Semua Tipe</option>
                  <option value="Scrim">Scrim</option>
                  <option value="Turnamen">Turnamen</option>
                  <option value="Workshop">Workshop</option>
                </select>
              </div>

              <div className="overflow-hidden rounded-2xl border border-obsidian-700/80 bg-obsidian-850">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-sm">
                    <thead className="border-b border-obsidian-800 bg-obsidian-900 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="px-5 py-3.5">Agenda</th>
                        <th className="px-4 py-3.5">Divisi</th>
                        <th className="px-4 py-3.5">Tipe</th>
                        <th className="px-4 py-3.5">Tanggal &amp; Jam</th>
                        <th className="px-4 py-3.5">Lawan / Lokasi</th>
                        <th className="px-5 py-3.5 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-obsidian-800/80">
                      {filteredSchedules.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-5 py-12 text-center text-sm text-slate-400">
                            Belum ada jadwal pada filter ini.
                          </td>
                        </tr>
                      ) : (
                        filteredSchedules.map((item) => (
                          <tr key={item.id} className="transition hover:bg-white/[0.02]">
                            <td className="px-5 py-4 font-semibold text-white">
                              {item.title}
                            </td>
                            <td className="px-4 py-4">
                              <span className="rounded-md border border-obsidian-700 bg-obsidian-900 px-2.5 py-1 text-xs font-medium text-slate-300">
                                {item.division}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <ScheduleTypeBadge type={item.type} />
                            </td>
                            <td className="px-4 py-4 text-xs text-slate-300">
                              <p>{item.date}</p>
                              {item.time && <p className="text-slate-500">{item.time}</p>}
                            </td>
                            <td className="px-4 py-4 text-xs text-slate-400">
                              {item.opponent && (
                                <p className="flex items-center gap-1.5 text-slate-300">
                                  <Swords className="h-3 w-3 text-crimson-400" />
                                  {item.opponent}
                                </p>
                              )}
                              {item.location && (
                                <p className="mt-0.5 flex items-center gap-1.5">
                                  <MapPin className="h-3 w-3 text-slate-500" />
                                  {item.location}
                                </p>
                              )}
                            </td>
                            <td className="px-5 py-4">
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => openEditSchedule(item)}
                                  className="btn-secondary px-2.5 py-1.5 text-xs"
                                  title="Edit jadwal"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteTarget({ kind: 'schedule', item })}
                                  className="btn-danger px-2.5 py-1.5 text-xs"
                                  title="Hapus jadwal"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================
              TAB 4: ASPIRASI ANGGOTA
              ===================================================== */}
          {activeTab === 'aspirations' && (
            <div className="space-y-4">
              {aspirations.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-obsidian-700 bg-obsidian-850 py-12 text-center text-sm text-slate-400">
                  Belum ada aspirasi atau saran dari anggota.
                </div>
              ) : (
                aspirations.map((asp) => (
                  <article
                    key={asp.id}
                    className="rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-obsidian-900 px-2 py-0.5 text-[10px] font-bold uppercase text-crimson-300">
                          {asp.category}
                        </span>
                        <span className="text-xs font-semibold text-white">
                          {asp.user?.name || 'Anggota'}
                        </span>
                        <span className="text-xs text-slate-500">
                          ({asp.user?.email || '-'} • Divisi {asp.user?.division || 'Umum'})
                        </span>
                      </div>
                      <select
                        value={asp.status}
                        onChange={(e) => handleAspirationStatus(asp.id, e.target.value)}
                        className="input-dark w-auto py-1 text-xs"
                      >
                        <option value="Menunggu">Menunggu</option>
                        <option value="Ditinjau">Ditinjau</option>
                        <option value="Selesai">Selesai</option>
                      </select>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-white">{asp.subject}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {asp.message}
                    </p>
                  </article>
                ))
              )}
            </div>
          )}

          {/* =====================================================
              TAB 5: DATA ANGGOTA (Read-Only)
              ===================================================== */}
          {activeTab === 'users' && (
            <div className="space-y-5">
              <div className="relative w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Cari nama, email, atau role..."
                  className="input-dark pl-10"
                />
              </div>

              <div className="overflow-hidden rounded-2xl border border-obsidian-700/80 bg-obsidian-850">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="border-b border-obsidian-800 bg-obsidian-900 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      <tr>
                        <th className="px-5 py-3.5">Nama</th>
                        <th className="px-4 py-3.5">Email</th>
                        <th className="px-4 py-3.5">Divisi</th>
                        <th className="px-4 py-3.5">Role</th>
                        <th className="px-5 py-3.5">Terdaftar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-obsidian-800/80">
                      {filteredUsers.map((u) => (
                        <tr key={u.id} className="transition hover:bg-white/[0.02]">
                          <td className="px-5 py-3.5 font-semibold text-white">{u.name}</td>
                          <td className="px-4 py-3.5 text-slate-400">{u.email}</td>
                          <td className="px-4 py-3.5">
                            <span className="rounded-md border border-obsidian-700 bg-obsidian-900 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                              {u.division || 'Umum'}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <RoleBadge role={u.role} />
                          </td>
                          <td className="px-5 py-3.5 text-xs text-slate-500">
                            {u.created_at
                              ? new Date(u.created_at).toLocaleDateString('id-ID', {
                                  day: '2-digit',
                                  month: 'short',
                                  year: 'numeric',
                                })
                              : '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="text-xs text-slate-500">
                * Demi keamanan, akun dengan role <strong className="text-slate-300">admin</strong> hanya dibuat manual lewat seeder/database, sedangkan registrasi publik otomatis ber-role <strong className="text-slate-300">user</strong>.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* =========================================================
          MODAL FORM PROGRAM KERJA (CREATE / EDIT + UPLOAD GAMBAR)
          ========================================================= */}
      {progModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setProgModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-obsidian-700 border-t-2 border-t-crimson-600 bg-obsidian-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setProgModalOpen(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white"
              aria-label="Tutup form"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="font-display text-xl font-bold text-white">
              {editingProg ? 'Edit Program Kerja' : 'Tambah Program Kerja'}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Lengkapi informasi dan unggah poster/banner program kerja (maks 2MB).
            </p>

            <form onSubmit={submitProgram} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Judul Program Kerja *
                </label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={progForm.judul}
                  onChange={(e) => setProgForm({ ...progForm, judul: e.target.value })}
                  placeholder="Contoh: Campus Valorant Championship 2027"
                  className="input-dark"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Kategori Divisi
                  </label>
                  <select
                    value={progForm.category}
                    onChange={(e) => setProgForm({ ...progForm, category: e.target.value })}
                    className="input-dark"
                  >
                    <option value="Valorant">Valorant</option>
                    <option value="MLBB">MLBB</option>
                    <option value="Caster">Caster</option>
                    <option value="Umum">Umum</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Status
                  </label>
                  <select
                    value={progForm.status}
                    onChange={(e) => setProgForm({ ...progForm, status: e.target.value })}
                    className="input-dark"
                  >
                    <option value="Perencanaan">Perencanaan</option>
                    <option value="Sedang Berjalan">Sedang Berjalan</option>
                    <option value="Terlaksana">Terlaksana</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Target Tanggal Pelaksanaan
                </label>
                <input
                  type="text"
                  value={progForm.tanggal}
                  onChange={(e) => setProgForm({ ...progForm, tanggal: e.target.value })}
                  placeholder="Contoh: 20 Januari 2027"
                  className="input-dark"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Gambar / Banner Program (Opsional &bull; Maks 2MB)
                </label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-obsidian-600 bg-obsidian-950 p-3 text-center transition hover:border-crimson-500/60"
                >
                  {progImagePreview ? (
                    <img
                      src={progImagePreview}
                      alt="Preview"
                      className="h-36 w-full rounded-lg object-cover"
                    />
                  ) : (
                    <div className="py-4">
                      <Upload className="mx-auto h-6 w-6 text-slate-500" />
                      <p className="mt-2 text-xs text-slate-400">
                        Klik untuk pilih gambar (JPG, PNG, WEBP)
                      </p>
                    </div>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Deskripsi Program *
                </label>
                <textarea
                  rows={3}
                  required
                  value={progForm.deskripsi}
                  onChange={(e) => setProgForm({ ...progForm, deskripsi: e.target.value })}
                  placeholder="Jelaskan tujuan, format, dan detail kegiatan..."
                  className="input-dark resize-none"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setProgModalOpen(false)}
                  className="btn-secondary text-xs"
                >
                  Batal
                </button>
                <button type="submit" disabled={progSaving} className="btn-primary text-xs">
                  {progSaving ? 'Menyimpan...' : editingProg ? 'Update Program' : 'Simpan Program'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL FORM JADWAL (CREATE / EDIT)
          ========================================================= */}
      {schedModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSchedModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-obsidian-700 border-t-2 border-t-crimson-600 bg-obsidian-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSchedModalOpen(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white"
              aria-label="Tutup form jadwal"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="font-display text-xl font-bold text-white">
              {editingSched ? 'Edit Jadwal' : 'Tambah Jadwal Scrim / Turnamen'}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Jadwal akan langsung tampil saat pengunjung mengklik kartu divisi di halaman utama.
            </p>

            <form onSubmit={submitSchedule} className="mt-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Divisi *
                  </label>
                  <select
                    value={schedForm.division}
                    onChange={(e) => setSchedForm({ ...schedForm, division: e.target.value })}
                    className="input-dark"
                  >
                    <option value="Valorant">Valorant</option>
                    <option value="MLBB">MLBB</option>
                    <option value="Caster">Caster</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Tipe Agenda *
                  </label>
                  <select
                    value={schedForm.type}
                    onChange={(e) => setSchedForm({ ...schedForm, type: e.target.value })}
                    className="input-dark"
                  >
                    <option value="Scrim">Scrim</option>
                    <option value="Turnamen">Turnamen</option>
                    <option value="Workshop">Workshop</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Judul Agenda *
                </label>
                <input
                  type="text"
                  required
                  value={schedForm.title}
                  onChange={(e) => setSchedForm({ ...schedForm, title: e.target.value })}
                  placeholder="Contoh: Weekly Scrim vs Universitas Mitra"
                  className="input-dark"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Tanggal *
                  </label>
                  <input
                    type="text"
                    required
                    value={schedForm.date}
                    onChange={(e) => setSchedForm({ ...schedForm, date: e.target.value })}
                    placeholder="Contoh: 20 Januari 2027"
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Jam (Opsional)
                  </label>
                  <input
                    type="text"
                    value={schedForm.time}
                    onChange={(e) => setSchedForm({ ...schedForm, time: e.target.value })}
                    placeholder="Contoh: 19:30 WIB"
                    className="input-dark"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Lawan Tanding (Opsional)
                </label>
                <input
                  type="text"
                  value={schedForm.opponent}
                  onChange={(e) => setSchedForm({ ...schedForm, opponent: e.target.value })}
                  placeholder="Contoh: Tim Esports Kampus B"
                  className="input-dark"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Lokasi / Platform (Opsional)
                </label>
                <input
                  type="text"
                  value={schedForm.location}
                  onChange={(e) => setSchedForm({ ...schedForm, location: e.target.value })}
                  placeholder="Contoh: Lab Multimedia / Discord"
                  className="input-dark"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Link Room / Discord (Khusus Member Login)
                </label>
                <input
                  type="text"
                  value={schedForm.room_link}
                  onChange={(e) => setSchedForm({ ...schedForm, room_link: e.target.value })}
                  placeholder="https://discord.gg/..."
                  className="input-dark"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Kontak Kapten / PIC (Khusus Member Login)
                </label>
                <input
                  type="text"
                  value={schedForm.captain_contact}
                  onChange={(e) => setSchedForm({ ...schedForm, captain_contact: e.target.value })}
                  placeholder="Contoh: Raka — WA 0812-3456-7801 / Discord @raka"
                  className="input-dark"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSchedModalOpen(false)}
                  className="btn-secondary text-xs"
                >
                  Batal
                </button>
                <button type="submit" disabled={schedSaving} className="btn-primary text-xs">
                  {schedSaving ? 'Menyimpan...' : editingSched ? 'Update Jadwal' : 'Simpan Jadwal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={
          deleteTarget?.kind === 'program'
            ? 'Hapus Program Kerja?'
            : 'Hapus Jadwal?'
        }
        message={
          deleteTarget
            ? `Data "${deleteTarget.item.judul || deleteTarget.item.title}" akan dihapus secara permanen.`
            : ''
        }
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
      />
    </div>
  );
}
