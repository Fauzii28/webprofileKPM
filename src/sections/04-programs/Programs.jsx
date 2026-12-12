// =============================================================
// 📁 src/sections/04-programs/Programs.jsx
// =============================================================
// DIISI OLEH: Tim Programs Section
// DESKRIPSI: Komponen tampilan untuk section Program Kegiatan KPM
//            dengan filter tipe program dan rincian highlight.
//
// ✅ KONTEN: edit programsData.js untuk menambah/mengubah program
// ⚠️  Jangan hapus id="programs" — dipakai untuk smooth scroll navigasi.
// =============================================================

import { useState } from "react";
import { programsData } from "./programsData";

const ALL_TYPES = "Semua";

// ── Ikon inline sesuai jenis program ──────────────────────────
function ProgramIcon({ iconKey, fallback }) {
  const cls = "h-5 w-5 text-white";

  switch (iconKey) {
    case "code":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "wrench":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </svg>
      );
    case "mic":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" x2="12" y1="19" y2="22" />
        </svg>
      );
    case "layers":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case "zap":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case "trophy":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      );
    default:
      return <span aria-hidden="true" className="text-xl leading-none">{fallback}</span>;
  }
}

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export default function Programs() {
  const { programs } = programsData;
  const [activeType, setActiveType] = useState(ALL_TYPES);

  const types = [
    ALL_TYPES,
    ...new Set(
      programs
        .map((prog) => prog.type)
        .filter((type) => type && type !== ALL_TYPES),
    ),
  ];

  const filteredPrograms =
    activeType === ALL_TYPES
      ? programs
      : programs.filter((prog) => prog.type === activeType);

  const countLabel = String(filteredPrograms.length).padStart(2, "0");
  const totalLabel = String(programs.length).padStart(2, "0");

  return (
    <section
      id="programs"
      aria-labelledby="programs-title"
      className="relative overflow-hidden bg-gray-900 py-24"
    >
      {/* Background atmosferik */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-32 top-16 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-16 h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-violet-400">
            {programsData.sectionLabel}
          </span>
          <h2
            id="programs-title"
            className="mx-auto mt-3 max-w-3xl text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            {programsData.sectionTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
            {programsData.sectionDescription}
          </p>
        </div>

        {/* Toolbar Filter + Jumlah Program */}
        {programs.length > 0 && (
          <div className="mt-12 flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter program berdasarkan kategori"
              className="flex flex-wrap gap-2"
            >
              {types.map((type) => {
                const isActive = activeType === type;

                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setActiveType(type)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 ${
                      isActive
                        ? "border-white bg-white text-gray-950"
                        : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>

            <p
              aria-live="polite"
              className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-gray-500"
            >
              <span className="text-violet-300">{countLabel}</span>
              <span className="mx-1 text-gray-600">/</span>
              {totalLabel} program
            </p>
          </div>
        )}

        {/* Programs Grid */}
        {programs.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-white/15 px-6 py-20 text-center">
            <p className="text-sm text-gray-500">
              Program KPM akan muncul di sini — isi{" "}
              <code className="text-violet-400">programsData.programs</code>.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPrograms.map((prog) => {
              const highlights = prog.highlights ?? [];
              const accentGradient = prog.accent ?? "from-violet-500 to-cyan-500";

              return (
                <article
                  key={prog.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gray-950/45 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-black/40"
                >
                  {/* Garis aksen halus di atas kartu */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accentGradient} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  {/* Icon + Badge Tipe & Frekuensi */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accentGradient} shadow-lg transition-transform duration-300 group-hover:scale-105`}
                    >
                      <ProgramIcon iconKey={prog.iconKey} fallback={prog.icon} />
                    </div>

                    <div className="flex flex-wrap justify-end gap-1.5">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gray-300">
                        {prog.type}
                      </span>
                      <span className="rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                        {prog.frequency}
                      </span>
                    </div>
                  </div>

                  {/* Judul & Deskripsi */}
                  <h3 className="mt-5 text-lg font-bold leading-snug text-white">
                    {prog.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    {prog.description}
                  </p>

                  {/* Poin Highlight */}
                  {highlights.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                      {highlights.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-gray-300"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex-1" />

                  {/* Footer Kartu */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="font-mono text-[11px] text-gray-500">
                      {prog.audience ?? "Anggota KPM"}
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-xs font-medium text-violet-300 transition-colors hover:text-white"
                    >
                      Ikut Program
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* CTA Bawah */}
        {programs.length > 0 && (
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-violet-500/[0.06] via-white/[0.02] to-cyan-500/[0.06] p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-lg font-semibold text-white">
                  Ingin ikut agenda terdekat atau mengusulkan topik belajar?
                </p>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-gray-400">
                  Sampaikan minatmu atau ajukan kolaborasi workshop dan tech talk
                  bersama pengurus KPM.
                </p>
              </div>
              <a
                href="#contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-gray-950 transition-all duration-300 hover:bg-violet-100 hover:shadow-[0_0_32px_-10px_rgba(167,139,250,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
              >
                Hubungi Pengurus
                <ArrowUpRight />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
