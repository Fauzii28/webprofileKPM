// =============================================================
// 📁 src/sections/02-about/About.jsx
// =============================================================
// DIISI OLEH: Tim About Section
// DESKRIPSI: Komponen tampilan section "Tentang KPM".
//
// ✅ KONTEN: edit aboutData.js untuk mengubah teks, misi, nilai,
//            pilar aktivitas, atau pencapaian.
// ⚠️  Jangan hapus id="about" — dipakai untuk smooth scroll navigasi.
// =============================================================

import { siteConfig } from "../../data/siteConfig";
import { aboutData } from "./aboutData";

// ── Ikon inline sesuai tema visual website ────────────────────
function ValueIcon({ iconKey, fallback }) {
  const cls = "h-5 w-5 text-violet-300";

  switch (iconKey) {
    case "curiosity":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
      );
    case "collaboration":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "craft":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );
    case "impact":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      );
    default:
      return <span aria-hidden="true" className="text-lg leading-none">{fallback}</span>;
  }
}

export default function About() {
  const pillars = aboutData.pillars ?? [];
  const identityTags = aboutData.identityTags ?? [];
  const achievements = aboutData.achievements ?? [];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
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
            {aboutData.sectionLabel}
          </span>
          <h2
            id="about-title"
            className="mx-auto mt-3 max-w-3xl text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            {aboutData.sectionTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-gray-400 sm:text-lg">
            {aboutData.mainDescription}
          </p>

          {/* Identitas singkat komunitas */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1.5 font-mono text-[11px] text-violet-200">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              {siteConfig.university} • Sejak {siteConfig.founded}
            </span>
            {identityTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Layout Utama: Visi & Misi + Nilai Komunitas */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Visi & Misi */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Visi */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gray-950/45 p-7">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
              />
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-violet-400">
                  Visi Komunitas
                </span>
                <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-gray-400">
                  ARAH KPM
                </span>
              </div>
              <p className="text-base font-medium leading-relaxed text-gray-100 sm:text-lg">
                “{aboutData.vision}”
              </p>
            </div>

            {/* Misi */}
            <div className="flex-1 rounded-3xl border border-white/10 bg-gray-950/45 p-7">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-white">Misi Kami</h3>
                <span className="font-mono text-[11px] text-gray-500">
                  {String(aboutData.missions.length).padStart(2, "0")} FOKUS
                </span>
              </div>
              <ol className="space-y-4">
                {aboutData.missions.map((mission, i) => (
                  <li key={i} className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 font-mono text-[11px] font-semibold text-violet-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-gray-300 sm:text-[15px]">
                      {mission}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Kolom Kanan: Nilai-nilai */}
          <div className="flex flex-col rounded-3xl border border-white/10 bg-gray-950/45 p-7 lg:col-span-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-400">
                  Budaya & Prinsip
                </span>
                <h3 className="mt-1 text-lg font-bold text-white">
                  Nilai yang Kami Pegang
                </h3>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutData.values.map((val, i) => (
                <div
                  key={val.title ?? i}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 transition-colors group-hover:border-violet-400/40">
                    <ValueIcon iconKey={val.iconKey} fallback={val.icon} />
                  </div>
                  <h4 className="text-sm font-bold text-white">{val.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pilar Ekosistem Belajar */}
        {pillars.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.step}
                className="rounded-2xl border border-white/10 bg-gray-950/35 p-5 transition-colors hover:border-white/20"
              >
                <span className="font-mono text-xs font-semibold text-cyan-400">
                  {pillar.step}
                </span>
                <h3 className="mt-2 text-sm font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-400 sm:text-sm">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Achievements — hanya tampil jika ada isi */}
        {achievements.length > 0 && (
          <div className="mt-16">
            <div className="mb-8 text-center">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-violet-400">
                Rekam Jejak
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white">
                Pencapaian Anggota & Komunitas
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {achievements.map((ach, i) => (
                <div
                  key={ach.id ?? ach.title ?? i}
                  className="rounded-2xl border border-white/10 bg-gray-950/45 p-5 transition-all hover:-translate-y-0.5 hover:border-white/20"
                >
                  <div className="mb-3 text-2xl">{ach.icon}</div>
                  <h4 className="mb-1 text-sm font-bold text-white">
                    {ach.title}
                  </h4>
                  <p className="mb-2 text-xs font-medium text-violet-400">
                    {ach.event}
                  </p>
                  <p className="text-xs leading-relaxed text-gray-400">
                    {ach.description}
                  </p>
                  {ach.date && (
                    <span className="mt-3 block font-mono text-[11px] text-gray-500">
                      {ach.date}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
