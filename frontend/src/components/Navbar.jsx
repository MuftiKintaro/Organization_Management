import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Shield,
  Menu,
  X,
  LayoutDashboard,
  User as UserIcon,
  LogOut,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  const navItems = [
    { label: 'Beranda', href: isHome ? '#beranda' : '/#beranda' },
    { label: 'Divisi', href: isHome ? '#divisi' : '/#divisi' },
    { label: 'Prestasi', href: isHome ? '#prestasi' : '/#prestasi' },
    { label: 'Program Kerja', href: isHome ? '#program' : '/#program' },
    { label: 'Pengurus', to: '/pengurus' },
    { label: 'FAQ', href: isHome ? '#faq' : '/#faq' },
  ];

  async function handleLogout() {
    await logout();
    toast.info('Kamu telah keluar dari akun.');
    setMobileOpen(false);
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-obsidian-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-crimson-500/40 bg-crimson-600/15 text-crimson-500 transition group-hover:bg-crimson-600 group-hover:text-white">
            <Shield className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-white">
              CYBER ESPORT
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              UKM Kampus
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi Utama">
          {navItems.map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  location.pathname === item.to
                    ? 'text-crimson-400'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link to="/dashboard" className="btn-primary px-4 py-2 text-xs">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard Admin
                </Link>
              )}
              <Link to="/profile" className="btn-secondary px-3.5 py-2 text-xs">
                <UserIcon className="h-3.5 w-3.5 text-crimson-400" />
                <span className="max-w-[170px] truncate">
                  {isAdmin ? `Admin: ${user?.name}` : `Member: ${user?.name}`}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                    isAdmin
                      ? 'bg-crimson-600/20 text-crimson-400'
                      : 'bg-sky-500/20 text-sky-300'
                  }`}
                >
                  JWT
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="btn-ghost px-2.5 py-2 text-xs text-slate-400 hover:text-red-400"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <span className="rounded-full border border-obsidian-700 bg-obsidian-900 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Mode Tamu
              </span>
              <Link to="/login" className="btn-ghost text-sm">
                <LogIn className="h-4 w-4" />
                Masuk
              </Link>
              <Link to="/register" className="btn-primary px-4 py-2 text-sm">
                Daftar Anggota
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-obsidian-700 bg-obsidian-900 text-slate-200 transition hover:border-crimson-500/50 lg:hidden"
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-obsidian-800 bg-obsidian-950/95 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                  {item.label}
                </a>
              )
            )}
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-obsidian-800 pt-4">
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary w-full"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard Admin
                  </Link>
                )}
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary w-full"
                >
                  <UserIcon className="h-4 w-4 text-crimson-400" />
                  {isAdmin ? `Admin: ${user?.name}` : `Member: ${user?.name}`}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn-danger w-full"
                >
                  <LogOut className="h-4 w-4" />
                  Keluar
                </button>
              </>
            ) : (
              <>
                <div className="mb-1 text-center">
                  <span className="inline-flex rounded-full border border-obsidian-700 bg-obsidian-900 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Mode Tamu (Anonim)
                  </span>
                </div>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary w-full"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full"
                >
                  Daftar Anggota
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
