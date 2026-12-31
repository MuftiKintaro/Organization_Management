import React from 'react';

export function StatusBadge({ status }) {
  const styles =
    status === 'Terlaksana' || status === 'Selesai'
      ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300'
      : status === 'Sedang Berjalan' || status === 'Berjalan'
      ? 'border-sky-500/35 bg-sky-500/12 text-sky-300'
      : 'border-amber-500/35 bg-amber-500/12 text-amber-300';

  const dot =
    status === 'Terlaksana' || status === 'Selesai'
      ? 'bg-emerald-400'
      : status === 'Sedang Berjalan' || status === 'Berjalan'
      ? 'bg-sky-400'
      : 'bg-amber-400';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${styles}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {status || 'Perencanaan'}
    </span>
  );
}

export function ScheduleTypeBadge({ type }) {
  const styles =
    type === 'Turnamen'
      ? 'border-crimson-500/40 bg-crimson-600/15 text-crimson-300'
      : type === 'Workshop'
      ? 'border-violet-500/35 bg-violet-500/15 text-violet-300'
      : 'border-sky-500/35 bg-sky-500/15 text-sky-300';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${styles}`}
    >
      {type}
    </span>
  );
}

export function RoleBadge({ role }) {
  const isAdmin = role === 'admin';
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
        isAdmin
          ? 'border-crimson-500/40 bg-crimson-600/15 text-crimson-300'
          : 'border-sky-500/35 bg-sky-500/12 text-sky-300'
      }`}
    >
      {isAdmin ? 'Admin' : 'User'}
    </span>
  );
}
