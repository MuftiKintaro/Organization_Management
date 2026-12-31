import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, UserPlus, MessageCircle, Radio, CheckCircle2 } from 'lucide-react';
import { ORG_INFO } from '../data/seedData';
import { useAuth } from '../context/AuthContext';

export default function OprecModal({ open, onClose }) {
  const { user, isAuthenticated } = useAuth();
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-obsidian-700 border-t-2 border-t-crimson-600 bg-obsidian-900 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 transition hover:text-white"
          aria-label="Tutup modal pendaftaran"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-crimson-400">
          Open Recruitment
        </span>
        <h2 className="mt-1 font-display text-2xl font-bold text-white">
          Gabung Divisi Esports
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Buat akun anggota (role user) di portal ini atau hubungi panitia rekrutmen resmi divisi.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Kamu sudah terdaftar sebagai <strong>Member: {user?.name}</strong> (Divisi {user?.division || 'Umum'}).
                </span>
              </div>
              <Link to="/profile" onClick={onClose} className="btn-primary w-full">
                Buka Profil &amp; Riwayat Kegiatan
              </Link>
            </>
          ) : (
            <Link to="/register" onClick={onClose} className="btn-primary w-full">
              <UserPlus className="h-4 w-4" />
              Daftar Akun Anggota (Otomatis User)
            </Link>
          )}
          <a
            href={`https://wa.me/${ORG_INFO.whatsappNumber}?text=Halo%20Admin%20Cyber%20Esport%20UKM%2C%20saya%20ingin%20tanya%20soal%20pendaftaran%20divisi.`}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary w-full"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" />
            Tanya via WhatsApp Admin
          </a>
          <div className="flex items-center justify-center gap-2 rounded-lg border border-obsidian-800 bg-obsidian-950 px-3 py-2.5 text-xs text-slate-400">
            <Radio className="h-3.5 w-3.5 text-crimson-400" />
            Scrim &amp; seleksi diadakan via Discord resmi UKM
          </div>
        </div>
      </div>
    </div>
  );
}
