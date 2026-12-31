import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Trophy,
  Calendar,
  Search,
  ChevronDown,
  Users,
  Sparkles,
  Loader2,
  ArrowUp,
} from 'lucide-react';
import {
  ORG_INFO,
  DIVISIONS,
  ACHIEVEMENTS,
  BPH_MEMBERS,
  FAQS,
  SPONSORS,
} from '../data/seedData';
import { programsApi } from '../lib/api';
import ProgramCard from '../components/ProgramCard';
import ProgramDetailModal from '../components/ProgramDetailModal';
import ScheduleModal from '../components/ScheduleModal';
import OprecModal from '../components/OprecModal';

export default function HomePage() {
  const [programs, setPrograms] = useState([]);
  const [loadingPrograms, setLoadingPrograms] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedProgram, setSelectedProgram] = useState(null);
  const [selectedDivision, setSelectedDivision] = useState(null);
  const [oprecOpen, setOprecOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadingPrograms(true);
    programsApi
      .list()
      .then((data) => {
        if (active) setPrograms(data);
      })
      .finally(() => {
        if (active) setLoadingPrograms(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredPrograms = useMemo(() => {
    return programs.filter((item) => {
      const matchCat =
        activeCategory === 'Semua' || (item.category || 'Umum') === activeCategory;
      const kw = searchQuery.trim().toLowerCase();
      const matchSearch =
        !kw ||
        item.judul.toLowerCase().includes(kw) ||
        item.deskripsi.toLowerCase().includes(kw);
      return matchCat && matchSearch;
    });
  }, [programs, activeCategory, searchQuery]);

  const ketua = BPH_MEMBERS[0];

  return (
    <div className="bg-obsidian-950">
      {/* =========================================================
          HERO SECTION
          ========================================================= */}
      <section
        id="beranda"
        className="relative overflow-hidden border-b border-obsidian-800/80 bg-grid-tactical"
      >
        {/* Ambient radial spotlights */}
        <div className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-crimson-600/15 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-sky-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-crimson-500/40 bg-crimson-600/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-crimson-300">
              <Sparkles className="h-3.5 w-3.5 text-crimson-400" />
              {ORG_INFO.tagline}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Wadah Bakat &amp; Prestasi{' '}
              <span className="bg-gradient-to-r from-crimson-400 to-crimson-600 bg-clip-text text-transparent">
                Esports Mahasiswa
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Platform resmi pengelolaan divisi kompetitif Valorant, MLBB, dan Shoutcasting. Pantau jadwal scrim, turnamen kampus, prestasi, dan program kerja UKM dalam satu tempat.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#program" className="btn-primary px-6 py-3">
                Lihat Program Kerja
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setOprecOpen(true)}
                className="btn-secondary px-6 py-3"
              >
                <Users className="h-4 w-4 text-crimson-400" />
                Gabung Divisi
              </button>
            </div>

            {/* Stat Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-obsidian-800 pt-7 sm:grid-cols-4">
              {ORG_INFO.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian-900 shadow-2xl">
              <img
                src="/images/hero-arena.jpg"
                alt="Arena turnamen esports Cyber Esport UKM"
                className="h-[340px] w-full object-cover sm:h-[420px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-transparent to-obsidian-950/20" />

              {/* Floating Info Bar */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-obsidian-950/85 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-crimson-600/20 text-crimson-400">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">
                      Musim Kompetitif {ORG_INFO.period}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      3 divisi aktif • Jadwal scrim &amp; turnamen live
                    </p>
                  </div>
                </div>
                <span className="hidden rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300 sm:inline-flex">
                  Aktif
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          DIVISI KOMPETITIF (Klik kartu -> Jadwal Scrim & Turnamen)
          ========================================================= */}
      <section id="divisi" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson-400">
            Divisi Kompetitif
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Divisi Game &amp; Talent
          </h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Pilih salah satu divisi di bawah untuk melihat jadwal scrimmage, workshop, dan turnamen terbaru.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {DIVISIONS.map((div) => (
            <article
              key={div.key}
              onClick={() => setSelectedDivision(div)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-obsidian-700/80 bg-obsidian-850 transition duration-300 hover:-translate-y-1 hover:border-crimson-500/50 hover:shadow-glow"
            >
              <div className="relative h-52 overflow-hidden bg-obsidian-900">
                <img
                  src={div.image}
                  alt={div.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-850 via-obsidian-850/20 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-crimson-500/40 bg-obsidian-950/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-crimson-300 backdrop-blur-sm">
                  {div.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-white transition group-hover:text-crimson-400">
                  {div.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {div.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {div.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-md border border-obsidian-700 bg-obsidian-900 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-obsidian-700/70 pt-4 text-xs font-semibold text-crimson-400">
                  <Calendar className="h-4 w-4" />
                  <span>Lihat Jadwal Scrim &amp; Turnamen</span>
                  <ArrowRight className="ml-auto h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =========================================================
          PRESTASI / HALL OF FAME
          ========================================================= */}
      <section
        id="prestasi"
        className="border-y border-obsidian-800/80 bg-obsidian-900/60"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson-400">
                Hall of Fame
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Prestasi &amp; Trophy Kampus
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
                Rekam jejak kejuaraan regional dan nasional yang diraih oleh tim Cyber Esport UKM.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300">
              <Trophy className="h-4 w-4" />
              Total 6 Trophy Resmi
            </span>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ACHIEVEMENTS.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-2xl border border-obsidian-700/80 bg-obsidian-850 transition hover:border-amber-500/40"
              >
                <div className="relative h-52 overflow-hidden bg-obsidian-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: item.objectPosition }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-850 via-transparent to-transparent" />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-obsidian-950/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-200 backdrop-blur-sm">
                    {item.division}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                  <p className="mt-4 border-t border-obsidian-700/70 pt-3 text-xs font-semibold text-amber-300">
                    {item.meta}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          PROGRAM KERJA (READ-ONLY PUBLIC, CRUD DI DASHBOARD ADMIN)
          ========================================================= */}
      <section id="program" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson-400">
              Agenda Organisasi
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Program Kerja &amp; Turnamen
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
              Klik kartu untuk membaca detail lengkap. Penambahan, pengeditan, dan penghapusan data dikelola secara terpusat di Dashboard Admin.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari program kerja..."
              className="input-dark pl-10"
              aria-label="Cari program kerja"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-7 flex flex-wrap gap-2">
          {['Semua', 'Valorant', 'MLBB', 'Caster', 'Umum'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                activeCategory === cat
                  ? 'border-crimson-500 bg-crimson-600 text-white'
                  : 'border-obsidian-700 bg-obsidian-850 text-slate-300 hover:border-obsidian-600 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loadingPrograms ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Loader2 className="h-7 w-7 animate-spin text-crimson-500" />
            <p className="mt-3 text-sm">Memuat program kerja...</p>
          </div>
        ) : filteredPrograms.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-obsidian-700 bg-obsidian-900/50 px-6 py-16 text-center">
            <p className="text-sm text-slate-400">
              Tidak ada program kerja yang cocok dengan pencarian atau filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Semua');
                setSearchQuery('');
              }}
              className="btn-secondary mt-4 px-4 py-2 text-xs"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPrograms.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                onSelect={setSelectedProgram}
              />
            ))}
          </div>
        )}
      </section>

      {/* =========================================================
          PROFIL PENGURUS SPOTLIGHT
          ========================================================= */}
      <section
        id="pengurus"
        className="border-y border-obsidian-800/80 bg-obsidian-900/60"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-3xl border border-obsidian-700/80 bg-obsidian-850 p-8 sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left">
              <div className="relative">
                <img
                  src={ketua.avatar}
                  alt={ketua.nama}
                  className="h-28 w-28 rounded-2xl border-2 border-crimson-500 object-cover shadow-glow"
                />
                <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-crimson-500/40 bg-obsidian-950 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-crimson-300 lg:left-2 lg:translate-x-0">
                  {ketua.jabatan}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-white">
                {ketua.nama}
              </h3>
              <p className="text-xs font-medium text-slate-400">
                Periode Kepengurusan {ORG_INFO.period}
              </p>
            </div>

            <div className="lg:col-span-8">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson-400">
                Kepemimpinan Organisasi
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Dikelola oleh Badan Pengurus Harian Berdedikasi
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                {ketua.bio}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/pengurus" className="btn-primary">
                  Lihat Struktur Pengurus
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setOprecOpen(true)}
                  className="btn-secondary"
                >
                  Bergabung Bersama Kami
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FAQ ACCORDION
          ========================================================= */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-crimson-400">
            Pertanyaan Umum
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Informasi cepat seputar keanggotaan, role akun, dan aktivitas rutin UKM.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? 'border-crimson-500/45 bg-obsidian-850'
                    : 'border-obsidian-700/80 bg-obsidian-900 hover:border-obsidian-600'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-white">{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-crimson-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-obsidian-800 px-6 py-4 text-sm leading-relaxed text-slate-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          PARTNERS / DUKUNGAN
          ========================================================= */}
      <section className="border-t border-obsidian-800/80 bg-obsidian-950 py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">
            Didukung Oleh
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {SPONSORS.map((name) => (
              <span
                key={name}
                className="font-display text-sm font-bold tracking-[0.14em] text-slate-500 transition hover:text-slate-300"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Modals */}
      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />
      <ScheduleModal
        division={selectedDivision}
        onClose={() => setSelectedDivision(null)}
      />
      <OprecModal open={oprecOpen} onClose={() => setOprecOpen(false)} />

      {/* Scroll-to-Top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-crimson-500/40 bg-crimson-600 text-white shadow-glow transition hover:bg-crimson-500"
          aria-label="Kembali ke atas"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
