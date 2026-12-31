import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Swords,
  Loader2,
  Lock,
  ExternalLink,
  Phone,
  CheckCircle2,
  UserPlus,
  Users,
  LogIn,
} from 'lucide-react';
import { memberApi, schedulesApi } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ScheduleTypeBadge } from './StatusBadge';

export default function ScheduleModal({ division, onClose }) {
  const { user, isAuthenticated } = useAuth();
  const toast = useToast();

  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [noteById, setNoteById] = useState({});

  const loadSchedules = useCallback(async () => {
    if (!division) return;
    setLoading(true);
    try {
      const data = await schedulesApi.list({ division: division.key });
      setSchedules(data);
    } finally {
      setLoading(false);
    }
  }, [division]);

  useEffect(() => {
    if (!division) return;
    loadSchedules();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [division, loadSchedules, onClose]);

  async function handleJoin(item) {
    setBusyId(item.id);
    try {
      const res = await memberApi.registerSchedule(item.id, noteById[item.id] || '');
      toast.success(res.message || 'Berhasil mendaftar kegiatan!');
      setSchedules((prev) =>
        prev.map((s) =>
          s.id === item.id
            ? {
                ...s,
                is_registered: true,
                registrations_count: (s.registrations_count || 0) + (s.is_registered ? 0 : 1),
              }
            : s
        )
      );
      setNoteById((prev) => ({ ...prev, [item.id]: '' }));
    } catch (err) {
      toast.error(err.message || 'Gagal mendaftar kegiatan.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleCancel(item) {
    setBusyId(item.id);
    try {
      const res = await memberApi.cancelSchedule(item.id);
      toast.info(res.message || 'Pendaftaran dibatalkan.');
      setSchedules((prev) =>
        prev.map((s) =>
          s.id === item.id
            ? {
                ...s,
                is_registered: false,
                registrations_count: Math.max(0, (s.registrations_count || 1) - 1),
              }
            : s
        )
      );
    } catch (err) {
      toast.error(err.message || 'Gagal membatalkan pendaftaran.');
    } finally {
      setBusyId(null);
    }
  }

  if (!division) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-obsidian-700 bg-obsidian-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-obsidian-800 px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-crimson-400">
                Jadwal Resmi Divisi
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  isAuthenticated
                    ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    : 'border border-obsidian-700 bg-obsidian-800 text-slate-400'
                }`}
              >
                {isAuthenticated ? `Member: ${user?.name}` : 'Mode Tamu'}
              </span>
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-white">
              {division.title}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {isAuthenticated
                ? 'Akses penuh member aktif: link room Discord, kontak kapten, dan pendaftaran langsung tanpa isi ulang nama/email.'
                : 'Mode Tamu hanya menampilkan info publik (judul, tanggal, tipe). Masuk sebagai Member untuk link room Discord, kontak kapten & daftar ikut.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-obsidian-700 text-slate-400 transition hover:border-crimson-500/50 hover:text-white"
            aria-label="Tutup jadwal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <Loader2 className="h-6 w-6 animate-spin text-crimson-500" />
              <p className="mt-3 text-sm">Memuat jadwal divisi...</p>
            </div>
          ) : schedules.length === 0 ? (
            <div className="rounded-xl border border-dashed border-obsidian-700 py-12 text-center">
              <p className="text-sm text-slate-400">
                Belum ada jadwal scrim atau turnamen untuk divisi ini.
              </p>
            </div>
          ) : (
            schedules.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-obsidian-700/80 bg-obsidian-850 p-4 transition hover:border-crimson-500/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ScheduleTypeBadge type={item.type} />
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Users className="h-3 w-3 text-slate-500" />
                      {item.registrations_count || 0} peserta
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-crimson-400" />
                    {item.date}
                    {item.time && (
                      <>
                        <span>&bull;</span>
                        <Clock className="h-3.5 w-3.5 text-crimson-400" />
                        {item.time}
                      </>
                    )}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-bold text-white">{item.title}</h3>

                <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-400">
                  {item.opponent && (
                    <span className="inline-flex items-center gap-1.5">
                      <Swords className="h-3.5 w-3.5 text-slate-500" />
                      Lawan: <strong className="text-slate-200">{item.opponent}</strong>
                    </span>
                  )}
                  {item.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      {item.location}
                    </span>
                  )}
                </div>

                {/* Member-Only Section vs Guest Locked Section */}
                {isAuthenticated ? (
                  <div className="mt-4 space-y-3 rounded-xl border border-obsidian-700 bg-obsidian-950/70 p-3.5">
                    <div className="grid gap-2 text-xs sm:grid-cols-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Link Room / Discord Scrim
                        </span>
                        {item.room_link ? (
                          <a
                            href={item.room_link}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 flex items-center gap-1.5 font-medium text-sky-400 hover:text-sky-300"
                          >
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{item.room_link}</span>
                          </a>
                        ) : (
                          <p className="mt-1 text-slate-500">Belum dilampirkan admin</p>
                        )}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Kontak Kapten / PIC
                        </span>
                        {item.captain_contact ? (
                          <p className="mt-1 flex items-center gap-1.5 text-slate-200">
                            <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span>{item.captain_contact}</span>
                          </p>
                        ) : (
                          <p className="mt-1 text-slate-500">Hubungi pengurus UKM</p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 border-t border-obsidian-800 pt-3 sm:flex-row sm:items-center">
                      {item.is_registered ? (
                        <div className="flex w-full flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Terdaftar sebagai {user?.name}
                          </span>
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => handleCancel(item)}
                            className="btn-danger px-3 py-1.5 text-xs"
                          >
                            {busyId === item.id ? 'Memproses...' : 'Batalkan'}
                          </button>
                        </div>
                      ) : (
                        <>
                          <input
                            type="text"
                            placeholder="Catatan opsional (mis. role/ign)"
                            value={noteById[item.id] || ''}
                            onChange={(e) =>
                              setNoteById((prev) => ({ ...prev, [item.id]: e.target.value }))
                            }
                            className="input-dark py-1.5 text-xs sm:flex-1"
                          />
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => handleJoin(item)}
                            className="btn-primary shrink-0 px-4 py-1.5 text-xs"
                          >
                            <UserPlus className="h-3.5 w-3.5" />
                            {busyId === item.id ? 'Mendaftar...' : 'Daftar Ikut'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-obsidian-700 bg-obsidian-950/60 px-3.5 py-2.5 text-xs">
                    <span className="inline-flex items-center gap-2 text-slate-400">
                      <Lock className="h-3.5 w-3.5 text-amber-400" />
                      Link room Discord, kontak kapten &amp; tombol daftar khusus <strong className="text-slate-200">Member</strong>.
                    </span>
                    <Link
                      to="/login"
                      onClick={onClose}
                      className="inline-flex items-center gap-1 font-semibold text-crimson-400 hover:text-crimson-300"
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      Masuk
                    </Link>
                  </div>
                )}
              </article>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-obsidian-800 px-6 py-3.5">
          {!isAuthenticated ? (
            <Link to="/register" onClick={onClose} className="text-xs font-semibold text-crimson-400 hover:underline">
              Belum punya akun? Daftar Anggota gratis &rarr;
            </Link>
          ) : (
            <Link to="/profile" onClick={onClose} className="text-xs font-semibold text-sky-400 hover:underline">
              Lihat riwayat kegiatan di Profil &rarr;
            </Link>
          )}
          <button type="button" onClick={onClose} className="btn-secondary px-4 py-2 text-xs">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
