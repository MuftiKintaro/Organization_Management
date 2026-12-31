import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  Shield,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  KeyRound,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { DEMO_ACCOUNTS } from '../data/seedData';

export default function AuthPage({ defaultMode = 'login' }) {
  const { isAuthenticated, isAdmin, login, register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [mode, setMode] = useState(defaultMode); // 'login' | 'register'
  const [showPass, setShowPass] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    division: 'Valorant',
    password: '',
    password_confirmation: '',
  });

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? '/dashboard' : '/profile'} replace />;
  }

  function fillDemo(account) {
    setMode('login');
    setError('');
    setForm((prev) => ({
      ...prev,
      email: account.email,
      password: account.password,
    }));
    toast.info(`Kredensial demo ${account.label} terisi.`);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (mode === 'login') {
        const user = await login({
          email: form.email.trim(),
          password: form.password,
        });
        toast.success(`Selamat datang, ${user.name}!`);
        navigate(user.role === 'admin' ? '/dashboard' : '/profile', { replace: true });
      } else {
        const user = await register({
          name: form.name.trim(),
          email: form.email.trim(),
          division: form.division,
          password: form.password,
          password_confirmation: form.password_confirmation,
        });
        toast.success(`Akun berhasil dibuat! Member: ${user.name}.`);
        navigate('/profile', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center bg-obsidian-950 bg-grid-tactical px-4 py-12">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-crimson-600/15 blur-[120px]" />

      <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-obsidian-700/80 bg-obsidian-900 shadow-2xl md:grid md:grid-cols-12">
        {/* Left Info Panel */}
        <div className="relative hidden flex-col justify-between bg-obsidian-950 p-8 md:col-span-5 md:flex">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-crimson-600/10 via-transparent to-transparent" />
          <div className="relative">
            <Link to="/" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" />
              Beranda
            </Link>

            <div className="mt-8 flex h-12 w-12 items-center justify-center rounded-xl border border-crimson-500/40 bg-crimson-600/15 text-crimson-500">
              <Shield className="h-6 w-6" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold text-white">
              Portal Cyber Esport UKM
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Sistem berbasis 2 role: <strong className="text-slate-200">User</strong> (Anggota) dapat mendaftar mandiri untuk akses profil &amp; informasi, sementara <strong className="text-crimson-400">Admin</strong> (Pengurus) memiliki akses penuh ke Dashboard CRUD.
            </p>
          </div>

          {/* Demo Accounts Quick Fill */}
          <div className="relative mt-8 space-y-2.5 border-t border-obsidian-800 pt-6">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-crimson-400" />
              Akun Demo Siap Pakai
            </p>
            {DEMO_ACCOUNTS.map((acc) => (
              <button
                key={acc.role}
                type="button"
                onClick={() => fillDemo(acc)}
                className="w-full rounded-xl border border-obsidian-700/80 bg-obsidian-900 p-3 text-left transition hover:border-crimson-500/50 hover:bg-obsidian-850"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{acc.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                      acc.role === 'admin'
                        ? 'bg-crimson-600/20 text-crimson-400'
                        : 'bg-sky-500/20 text-sky-300'
                    }`}
                  >
                    Isi Otomatis
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-slate-400">{acc.email}</p>
                <p className="text-[11px] text-slate-500">{acc.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-8 md:col-span-7">
          {/* Switch Tabs */}
          <div className="grid grid-cols-2 rounded-xl border border-obsidian-800 bg-obsidian-950 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === 'login'
                  ? 'bg-crimson-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LogIn className="h-4 w-4" />
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === 'register'
                  ? 'bg-crimson-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserPlus className="h-4 w-4" />
              Daftar Akun
            </button>
          </div>

          <div className="mt-6">
            <h2 className="font-display text-2xl font-bold text-white">
              {mode === 'login' ? 'Masuk ke Akun Anda' : 'Registrasi Anggota Baru'}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {mode === 'login'
                ? 'Admin otomatis diarahkan ke Dashboard, anggota ke halaman Profil.'
                : 'Akun yang mendaftar sendiri otomatis memiliki role user (Anggota).'}
            </p>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Contoh: Raka Pratama"
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Divisi Pilihan
                  </label>
                  <select
                    value={form.division}
                    onChange={(e) => setForm({ ...form, division: e.target.value })}
                    className="input-dark"
                  >
                    <option value="Valorant">Valorant</option>
                    <option value="MLBB">MLBB</option>
                    <option value="Caster">Caster &amp; Production</option>
                    <option value="Umum">Umum / Komunitas</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="nama@ukmesport.ac.id"
                className="input-dark"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Minimal 6 karakter"
                  className="input-dark pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  aria-label="Tampilkan atau sembunyikan password"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Konfirmasi Password
                </label>
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={form.password_confirmation}
                  onChange={(e) =>
                    setForm({ ...form, password_confirmation: e.target.value })
                  }
                  placeholder="Ulangi password"
                  className="input-dark"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary mt-2 w-full py-3"
            >
              <KeyRound className="h-4 w-4" />
              {submitting
                ? 'Memproses...'
                : mode === 'login'
                ? 'Masuk Sekarang'
                : 'Daftar sebagai Anggota'}
            </button>
          </form>

          {/* Mobile Demo Accounts */}
          <div className="mt-6 space-y-2 border-t border-obsidian-800 pt-5 md:hidden">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Isi Cepat Akun Demo:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => fillDemo(acc)}
                  className="btn-secondary px-3 py-2 text-xs"
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
