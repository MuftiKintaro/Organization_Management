import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  User as UserIcon,
  Mail,
  Shield,
  LayoutDashboard,
  LogOut,
  Save,
  Lock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { RoleBadge } from '../components/StatusBadge';

export default function ProfilePage() {
  const { user, loading, isAuthenticated, isAdmin, updateProfile, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [saving, setSaving] = useState(false);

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
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header Card */}
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-obsidian-700/80 border-t-2 border-t-crimson-600 bg-obsidian-850 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-crimson-500/40 bg-gradient-to-br from-crimson-950 to-obsidian-900 font-display text-xl font-bold text-crimson-300">
              {initials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-bold text-white">
                  {user?.name}
                </h1>
                <RoleBadge role={user?.role} />
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
                <Mail className="h-3.5 w-3.5" />
                {user?.email}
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
              Hak Akses Role: {isAdmin ? 'Admin (Pengurus UKM)' : 'User (Anggota / Mahasiswa)'}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {isAdmin
                ? 'Kamu memiliki akses penuh ke Dashboard Admin untuk melihat statistik serta menambah, mengedit, dan menghapus Program Kerja dan Jadwal Scrim & Turnamen.'
                : 'Sebagai Anggota (user), kamu dapat menjelajahi seluruh informasi Divisi, Prestasi, Pengurus, FAQ, Program Kerja beserta detailnya, serta Jadwal Scrim & Turnamen per divisi. Akses Dashboard Admin dibatasi khusus pengurus.'}
            </p>
          </div>
        </div>

        {/* Edit Profile Form */}
        <form
          onSubmit={handleSave}
          className="mt-6 rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 border-b border-obsidian-800 pb-4">
            <UserIcon className="h-4 w-4 text-crimson-400" />
            <h2 className="font-display text-lg font-bold text-white">
              Pengaturan Profil
            </h2>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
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
