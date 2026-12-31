import React from 'react';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export default function ProgramCard({ program, onSelect }) {
  return (
    <article
      onClick={() => onSelect(program)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-obsidian-700/80 bg-obsidian-850 transition duration-300 hover:-translate-y-1 hover:border-crimson-500/50 hover:shadow-glow"
    >
      <div className="relative h-48 overflow-hidden bg-obsidian-900">
        <img
          src={program.image_url || '/images/program-tournament.jpg'}
          alt={program.judul}
          onError={(e) => {
            e.currentTarget.src = '/images/program-tournament.jpg';
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/20 to-transparent" />
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          <StatusBadge status={program.status} />
        </div>
        <span className="absolute bottom-3 left-3.5 rounded-md border border-white/15 bg-obsidian-950/80 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-200 backdrop-blur-sm">
          {program.category || 'Umum'}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-white transition group-hover:text-crimson-400">
          {program.judul}
        </h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
          {program.deskripsi}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-obsidian-700/70 pt-3.5 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <Calendar className="h-3.5 w-3.5 text-crimson-400" />
            {program.tanggal || 'Jadwal Menyusul'}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-crimson-400 transition group-hover:translate-x-0.5">
            Detail
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
