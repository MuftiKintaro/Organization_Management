import React, { useEffect, useState } from 'react';
import { X, Calendar, Clock, MapPin, Swords, Loader2 } from 'lucide-react';
import { schedulesApi } from '../lib/api';
import { ScheduleTypeBadge } from './StatusBadge';

export default function ScheduleModal({ division, onClose }) {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!division) return;
    let active = true;
    setLoading(true);
    schedulesApi
      .list({ division: division.key })
      .then((data) => {
        if (active) setSchedules(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      active = false;
      window.removeEventListener('keydown', onKey);
    };
  }, [division, onClose]);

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
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-crimson-400">
              Jadwal Resmi Divisi
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-white">
              {division.title}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Daftar scrimmage, workshop, dan turnamen aktif. Pengelolaan jadwal tersedia di Dashboard Admin.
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
                  <ScheduleTypeBadge type={item.type} />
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
              </article>
            ))
          )}
        </div>

        <div className="flex justify-end border-t border-obsidian-800 px-6 py-3.5">
          <button type="button" onClick={onClose} className="btn-secondary px-4 py-2 text-xs">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
