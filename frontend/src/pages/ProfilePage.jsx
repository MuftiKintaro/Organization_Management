import React, { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  User as UserIcon,
  Mail,
  Shield,
  LayoutDashboard,
  LogOut,
  Save,
  Lock,
  Gamepad2,
  Calendar,
  Clock,
  ExternalLink,
  MessageSquarePlus,
  Send,
  Trash2,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { memberApi } from '../lib/api';
import { RoleBadge, ScheduleTypeBadge } from '../components/StatusBadge';

export default function ProfilePage() {
  const { user, loading, isAuthenticated, isAdmin, updateProfile, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [division, setDivision] = useState(user?.division || 'Umum');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

  const [registrations, setRegistrations] = useState([]);
  const [aspirations, setAspirations] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [cancelingId, setCancelingId] = useState(null);

  const [aspForm, setAspForm] = useState({
    category: 'Saran',
    subject: '',
    message: '',
  });
  const [sendingAsp, setSendingAsp] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setDivision(user.division || 'Umum');
    }
  }, [user]);

  const loadMemberData = useCallback(async () => {
    setHistoryLoading(true);
    try {
      const [regs, asps] = await Promise.all([
        memberApi.myRegistrations(),
        memberApi.myAspirations(),
      ]);
      setRegistrations(regs);
      setAspirations(asps);
    } catch {
      // handled gracefully
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadMemberData();
    }
  }, [isAuthenticated, loadMemberData]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-slate-400">
        Memuat profil...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateProfile({
        name: name.trim(),
        division,
        current_password: currentPassword || undefined,
        new_password: newPassword || undefined,
        new_password_confirmation: confirmPassword || undefined,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success(res.message || 'Profil berhasil diperbarui.');
    } catch (err) {
      toast.error(err.message || 'Gagal memperbarui profil.');
    } finally {
      setSaving(false);
    }
  }

  async function handleCancelRegistration(scheduleId) {
    setCancelingId(scheduleId);
    try {
      const res = await memberApi.cancelSchedule(scheduleId);
      setRegistrations((prev) => prev.filter((r) => String(r.schedule_id) !== String(scheduleId)));
      toast.info(res.message || 'Pendaftaran dibatalkan.');
    } catch (err) {
      toast.error(err.message || 'Gagal membatalkan pendaftaran.');
    } finally {
      setCancelingId(null);
    }
  }

  async function handleSubmitAspiration(e) {
    e.preventDefault();
    setSendingAsp(true);
    try {
      const res = await memberApi.submitAspiration(aspForm);
      setAspirations((prev) => [res.data, ...prev]);
      setAspForm({ category: 'Saran', subject: '', message: '' });
      toast.success(res.message || 'Aspirasi/saran berhasil dikirim.');
    } catch (err) {
      toast.error(err.message || 'Gagal mengirim aspirasi.');
    } finally {
      setSendingAsp(false);
    }
  }

  async function handleLogout() {
    await logout();
    toast.info('Kamu telah keluar dari akun.');
    navigate('/');
  }

  const initials = (user?.name || 'U')
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-obsidian-950 py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header Card */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-obsidian-700/80 border-t-2 border-t-crimson-600 bg-obsidian-850 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-crimson-500/40 bg-gradient-to-br from-crimson-950 to-obsidian-900 font-display text-xl font-bold text-crimson-300">
              {initials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-bold text-white">
                  {isAdmin ? `Admin: ${user?.name}` : `Member: ${user?.name}`}
                </h1>
                <RoleBadge role={user?.role} />
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-300">
                  <Gamepad2 className="h-3 w-3" />
                  Divisi {user?.division || 'Umum'}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
                <Mail className="h-3.5 w-3.5" />
                {user?.email}
                <span className="mx-1 text-obsidian-600">&bull;</span>
                <span className="text-xs font-semibold text-sky-400">Sesi JWT Aktif (auth:api)</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {isAdmin && (
              <Link to="/dashboard" className="btn-primary px-4 py-2 text-xs">
                <LayoutDashboard className="h-4 w-4" />
                Buka Dashboard Admin
              </Link>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="btn-danger px-4 py-2 text-xs"
            >
              <LogOut className="h-4 w-4" />
              Keluar
            </button>
          </div>
        </div>

        {/* Role Access Notice */}
        <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-obsidian-700/80 bg-obsidian-900 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">
              Hak Akses Role: {isAdmin ? 'Admin (Pengurus UKM)' : 'User / Member (Anggota Aktif)'}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {isAdmin
                ? 'Kamu memiliki akses penuh ke Dashboard Admin untuk melihat statistik serta menambah, mengedit, dan menghapus Program Kerja, Jadwal Scrim & Turnamen, serta meninjau Aspirasi Anggota.'
                : 'Sebagai Member (role user), kamu dapat melihat detail penuh jadwal scrim (link room Discord & kontak kapten), mendaftar kegiatan tanpa isi ulang nama/email, mengirim aspirasi/saran, dan mengelola profil. Operasi CRUD Program & Jadwal tetap dikunci khusus Admin (403 Forbidden di backend).'}
            </p>
          </div>
        </div>

        {/* Riwayat Kegiatan Member */}
        <section className="mt-6 rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-obsidian-800 pb-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-crimson-400" />
              <h2 className="font-display text-lg font-bold text-white">
                Riwayat Kegiatan &amp; Scrim Terdaftar ({registrations.length})
              </h2>
            </div>
            <Link to="/#divisi" className="text-xs font-semibold text-crimson-400 hover:underline">
              Cari Jadwal Scrim Lainnya &rarr;
            </Link>
          </div>

          {historyLoading ? (
            <div className="flex items-center justify-center py-8 text-sm text-slate-400">
              <Loader2 className="mr-2 h-4 w-4 animate-spin text-crimson-500" />
              Memuat riwayat kegiatan...
            </div>
          ) : registrations.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-obsidian-700 py-8 text-center text-sm text-slate-400">
              Kamu belum mendaftar ke jadwal scrim atau event apa pun. Buka kartu divisi di beranda untuk mendaftar.
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {registrations.map((reg) => {
                const s = reg.schedule;
                return (
                  <div
                    key={reg.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-obsidian-700/80 bg-obsidian-900 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {s?.type && <ScheduleTypeBadge type={s.type} />}
                        <span className="rounded bg-obsidian-800 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-300">
                          {s?.division || 'Divisi'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {reg.status || 'Terdaftar'}
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-white">
                        {s?.title || `Jadwal #${reg.schedule_id}`}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                        {s?.date && (
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-crimson-400" />
                            {s.date}
                          </span>
                        )}
                        {s?.time && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 text-crimson-400" />
                            {s.time}
                          </span>
                        )}
                        {reg.note && <span className="text-slate-300">&bull; Catatan: {reg.note}</span>}
                      </p>
                      {s?.room_link && (
                        <a
                          href={s.room_link}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Buka Link Room / Discord
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={cancelingId === reg.schedule_id}
                      onClick={() => handleCancelRegistration(reg.schedule_id)}
                      className="btn-danger shrink-0 self-start px-3 py-1.5 text-xs sm:self-center"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {cancelingId === reg.schedule_id ? 'Membatalkan...' : 'Batalkan'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Kirim Aspirasi / Saran Langsung */}
        <section className="mt-6 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmitAspiration}
            className="rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-2 border-b border-obsidian-800 pb-3">
              <MessageSquarePlus className="h-4 w-4 text-crimson-400" />
              <h2 className="font-display text-base font-bold text-white">
                Kirim Aspirasi / Saran
              </h2>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Terhubung langsung ke akun <strong className="text-slate-200">{user?.name}</strong> ({user?.email}) tanpa perlu isi ulang nama &amp; email.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Kategori
                </label>
                <select
                  value={aspForm.category}
                  onChange={(e) => setAspForm({ ...aspForm, category: e.target.value })}
                  className="input-dark"
                >
                  <option value="Saran">Saran</option>
                  <option value="Aspirasi">Aspirasi</option>
                  <option value="Event">Usulan Event / Scrim</option>
                  <option value="Kendala">Kendala Teknis</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Judul
                </label>
                <input
                  type="text"
                  required
                  value={aspForm.subject}
                  onChange={(e) => setAspForm({ ...aspForm, subject: e.target.value })}
                  placeholder="Contoh: Usulan Scrim Weekend"
                  className="input-dark"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Pesan / Masukan
                </label>
                <textarea
                  rows={3}
                  required
                  minLength={10}
                  value={aspForm.message}
                  onChange={(e) => setAspForm({ ...aspForm, message: e.target.value })}
                  placeholder="Tuliskan aspirasi atau saran Anda (min. 10 karakter)..."
                  className="input-dark resize-none"
                />
              </div>
              <button type="submit" disabled={sendingAsp} className="btn-primary w-full py-2.5 text-xs">
                <Send className="h-3.5 w-3.5" />
                {sendingAsp ? 'Mengirim...' : 'Kirim Langsung'}
              </button>
            </div>
          </form>

          <div className="rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-6 lg:col-span-7">
            <h2 className="border-b border-obsidian-800 pb-3 font-display text-base font-bold text-white">
              Riwayat Aspirasi Saya ({aspirations.length})
            </h2>
            {historyLoading ? (
              <p className="py-6 text-center text-xs text-slate-400">Memuat riwayat...</p>
            ) : aspirations.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">
                Belum ada aspirasi atau saran yang kamu kirimkan.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {aspirations.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-obsidian-700/80 bg-obsidian-900 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded bg-obsidian-800 px-2 py-0.5 text-[10px] font-bold uppercase text-crimson-300">
                        {item.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                          item.status === 'Selesai'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : item.status === 'Ditinjau'
                            ? 'bg-sky-500/15 text-sky-300'
                            : 'bg-amber-500/15 text-amber-300'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-white">{item.subject}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Edit Profile Form */}
        <form
          onSubmit={handleSave}
          className="mt-6 rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 border-b border-obsidian-800 pb-4">
            <UserIcon className="h-4 w-4 text-crimson-400" />
            <h2 className="font-display text-lg font-bold text-white">
              Pengaturan Data Diri &amp; Divisi
            </h2>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-dark"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Divisi
              </label>
              <select
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="input-dark"
              >
                <option value="Valorant">Valorant</option>
                <option value="MLBB">MLBB</option>
                <option value="Caster">Caster &amp; Production</option>
                <option value="Umum">Umum / Komunitas</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Email (Tidak dapat diubah)
              </label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="input-dark cursor-not-allowed opacity-60"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 border-b border-obsidian-800 pb-3">
            <Lock className="h-4 w-4 text-crimson-400" />
            <h3 className="text-sm font-bold text-white">
              Ganti Password (Opsional)
            </h3>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Password Saat Ini
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Kosongkan jika tidak ganti"
                className="input-dark"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Password Baru
              </label>
              <input
                type="password"
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="input-dark"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Konfirmasi Password Baru
              </label>
              <input
                type="password"
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password baru"
                className="input-dark"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button type="submit" disabled={saving} className="btn-primary">
              <Save className="h-4 w-4" />
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
