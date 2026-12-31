import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Loader2, ShieldCheck } from 'lucide-react';
import { BPH_MEMBERS, ORG_INFO } from '../data/seedData';
import { programsApi } from '../lib/api';
import ProgramCard from '../components/ProgramCard';
import ProgramDetailModal from '../components/ProgramDetailModal';

export default function PengurusPage() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [search, setSearch] = useState('');
  const [selectedProgram, setSelectedProgram] = useState(null);

  useEffect(() => {
    let active = true;
    programsApi
      .list()
      .then((data) => {
        if (active) setPrograms(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const total = programs.length;
    const running = programs.filter((p) => p.status === 'Sedang Berjalan').length;
    const done = programs.filter((p) => p.status === 'Terlaksana').length;
    const planned = programs.filter((p) => p.status === 'Perencanaan').length;
    const percentage = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, running, planned, done, percentage };
  }, [programs]);

  const filtered = useMemo(() => {
    return programs.filter((p) => {
      const matchStatus = statusFilter === 'Semua' || p.status === statusFilter;
      const kw = search.trim().toLowerCase();
      const matchSearch =
        !kw ||
        p.judul.toLowerCase().includes(kw) ||
        p.deskripsi.toLowerCase().includes(kw);
      return matchStatus && matchSearch;
    });
  }, [programs, statusFilter, search]);

  const ketua = BPH_MEMBERS[0];

  return (
    <div className="min-h-screen bg-obsidian-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Link>

        {/* Leader Spotlight */}
        <section className="mt-6 rounded-3xl border border-obsidian-700/80 border-t-2 border-t-crimson-600 bg-obsidian-850 p-8 text-center sm:p-10">
          <img
            src={ketua.avatar}
            alt={ketua.nama}
            className="mx-auto h-28 w-28 rounded-full border-4 border-crimson-600 object-cover shadow-glow"
          />
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-crimson-500/35 bg-crimson-600/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-crimson-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            Ketua Umum &bull; {ORG_INFO.period}
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-white">
            {ketua.nama}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            {ketua.bio}
          </p>
        </section>

        {/* BPH Grid */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold text-white">
            Badan Pengurus Harian (BPH)
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Susunan inti kepengurusan {ORG_INFO.fullName} periode {ORG_INFO.period}.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BPH_MEMBERS.map((member) => (
              <article
                key={member.nim}
                className="flex flex-col items-center rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-6 text-center transition hover:border-crimson-500/40"
              >
                {member.avatar ? (
                  <img
                    src={member.avatar}
                    alt={member.nama}
                    className="h-20 w-20 rounded-full border-2 border-crimson-500 object-cover"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-crimson-500/50 bg-gradient-to-br from-crimson-950 to-obsidian-800 font-display text-xl font-bold text-crimson-300">
                    {member.initials}
                  </div>
                )}

                <span className="mt-4 rounded-full border border-obsidian-700 bg-obsidian-900 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-crimson-300">
                  {member.badge}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-white">
                  {member.nama}
                </h3>
                <p className="text-xs font-medium text-slate-300">{member.jabatan}</p>
                <p className="mt-1 text-[11px] text-slate-500">NIM: {member.nim}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Stats Progress */}
        <section className="mt-14 rounded-2xl border border-obsidian-700/80 bg-obsidian-850 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Statistik Ketercapaian Program Kerja
              </h2>
              <p className="text-xs text-slate-400">
                Ringkasan real-time seluruh agenda organisasi.
              </p>
            </div>
            <span className="font-display text-2xl font-bold text-emerald-400">
              {stats.percentage}% Selesai
            </span>
          </div>

          <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-obsidian-950">
            <div
              className="h-full rounded-full bg-gradient-to-r from-crimson-600 to-emerald-500 transition-all duration-500"
              style={{ width: `${stats.percentage}%` }}
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-obsidian-700/70 bg-obsidian-900 p-4 text-center">
              <p className="font-display text-2xl font-bold text-white">{stats.total}</p>
              <p className="text-xs text-slate-400">Total Proker</p>
            </div>
            <div className="rounded-xl border border-sky-500/25 bg-sky-500/5 p-4 text-center">
              <p className="font-display text-2xl font-bold text-sky-400">{stats.running}</p>
              <p className="text-xs text-slate-400">Sedang Berjalan</p>
            </div>
            <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 text-center">
              <p className="font-display text-2xl font-bold text-amber-400">{stats.planned}</p>
              <p className="text-xs text-slate-400">Perencanaan</p>
            </div>
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 text-center">
              <p className="font-display text-2xl font-bold text-emerald-400">{stats.done}</p>
              <p className="text-xs text-slate-400">Terlaksana</p>
            </div>
          </div>
        </section>

        {/* Full Program List */}
        <section className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Seluruh Agenda Program Kerja
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Filter berdasarkan status atau kata kunci untuk melihat detail kegiatan.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari agenda..."
                className="input-dark pl-10"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {['Semua', 'Sedang Berjalan', 'Perencanaan', 'Terlaksana'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  statusFilter === st
                    ? 'border-crimson-500 bg-crimson-600 text-white'
                    : 'border-obsidian-700 bg-obsidian-850 text-slate-300 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-7 w-7 animate-spin text-crimson-500" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-obsidian-700 py-14 text-center text-sm text-slate-400">
              Tidak ada program kerja pada filter ini.
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProgramCard
                  key={p.id}
                  program={p}
                  onSelect={setSelectedProgram}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />
    </div>
  );
}
