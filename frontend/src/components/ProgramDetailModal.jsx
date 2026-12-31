import React, { useEffect } from 'react';
import { X, Calendar, Tag } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export default function ProgramDetailModal({ program, onClose }) {
  useEffect(() => {
    if (!program) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-obsidian-700 bg-obsidian-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian-950/80 text-slate-200 backdrop-blur-sm transition hover:bg-crimson-600 hover:text-white"
          aria-label="Tutup detail program"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative h-60 w-full overflow-hidden bg-obsidian-950 sm:h-72">
          <img
            src={program.image_url || '/images/program-tournament.jpg'}
            alt={program.judul}
            onError={(e) => {
              e.currentTarget.src = '/images/program-tournament.jpg';
            }}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/20 to-transparent" />
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={program.status} />
            <span className="inline-flex items-center gap-1 rounded-full border border-obsidian-700 bg-obsidian-800 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-300">
              <Tag className="h-3 w-3 text-crimson-400" />
              {program.category || 'Umum'}
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-white">
            {program.judul}
          </h2>

          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-base">
            {program.deskripsi}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-obsidian-700/80 bg-obsidian-950/70 px-4 py-3.5">
            <div className="flex items-center gap-2.5 text-sm text-slate-300">
              <Calendar className="h-4 w-4 text-crimson-400" />
              <span>
                Target Pelaksanaan:{' '}
                <strong className="text-white">
                  {program.tanggal || 'Menyusul'}
                </strong>
              </span>
            </div>
            <button type="button" onClick={onClose} className="btn-secondary px-4 py-2 text-xs">
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
