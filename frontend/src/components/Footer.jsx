import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Instagram, Radio, Youtube } from 'lucide-react';
import { ORG_INFO } from '../data/seedData';

export default function Footer() {
  return (
    <footer className="border-t border-obsidian-800 bg-obsidian-900">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-crimson-500/40 bg-crimson-600/15 text-crimson-500">
                <Shield className="h-5 w-5" />
              </div>
              <span className="font-display text-base font-bold tracking-[0.14em] text-white">
                {ORG_INFO.name} UKM
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Wadah resmi pembinaan bakat esports, manajemen divisi kompetitif, jadwal scrim, turnamen kampus, dan talent broadcasting mahasiswa.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Periode Kepengurusan {ORG_INFO.period}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-200">
              Navigasi
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="/#beranda" className="transition hover:text-crimson-400">
                  Beranda
                </a>
              </li>
              <li>
                <a href="/#divisi" className="transition hover:text-crimson-400">
                  Divisi Game
                </a>
              </li>
              <li>
                <a href="/#prestasi" className="transition hover:text-crimson-400">
                  Prestasi &amp; Trophy
                </a>
              </li>
              <li>
                <a href="/#program" className="transition hover:text-crimson-400">
                  Program Kerja
                </a>
              </li>
              <li>
                <Link to="/pengurus" className="transition hover:text-crimson-400">
                  Struktur Pengurus
                </Link>
              </li>
              <li>
                <a href="/#faq" className="transition hover:text-crimson-400">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-200">
              Komunitas &amp; Kontak
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 text-crimson-400" />
                <span>{ORG_INFO.instagram}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Radio className="h-4 w-4 text-crimson-400" />
                <span>Discord Server Resmi UKM</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Youtube className="h-4 w-4 text-crimson-400" />
                <span>YouTube Live Streaming Kampus</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-crimson-400" />
                <a
                  href={`mailto:${ORG_INFO.email}`}
                  className="transition hover:text-white"
                >
                  {ORG_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-obsidian-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; 2026 {ORG_INFO.fullName}. All rights reserved.</p>
          <p>Sistem Manajemen Organisasi — Role Admin &amp; User</p>
        </div>
      </div>
    </footer>
  );
}
