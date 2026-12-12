// =============================================================
// 📁 src/sections/03-divisions/Divisions.jsx
// =============================================================
// DIISI OLEH: Tim Divisions Section
// DESKRIPSI: Komponen tampilan untuk section Divisi KPM dengan
//            kartu informatif dan modal detail divisi.
//
// ✅ KONTEN: edit divisionsData.js untuk memperbarui daftar divisi
// ⚠️  Jangan hapus id="divisions" — dipakai untuk smooth scroll navigasi.
// =============================================================

import { useEffect, useState } from "react";
import { divisionsData } from "./divisionsData";

// ── Ikon inline sesuai bidang divisi ──────────────────────────
function DivisionIcon({ iconKey, fallback }) {
  const cls = "h-5 w-5 text-white";

  switch (iconKey) {
    case "web":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
        </svg>
      );
    case "mobile":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
          <path d="M12 18h.01" />
        </svg>
      );
    case "design":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="m12 19 7-7 3 3-7 7-3-3Z" />
          <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
          <path d="m2 2 7.586 7.586" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      );
    case "ai":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
        </svg>
      );
    case "security":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "algorithm":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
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

// ── Modal detail divisi ───────────────────────────────────────
function DivisionModal({ division, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const activities = division.activities ?? [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="division-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-gray-900 p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${division.color}`}
        />

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${division.color} shadow-lg`}
            >
              <DivisionIcon iconKey={division.iconKey} fallback={division.icon} />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400">
                {division.track ?? "Divisi KPM"}
              </span>
              <h3
                id="division-modal-title"
                className="text-xl font-bold text-white"
              >
                {division.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail divisi"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-400 transition-colors hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            ✕
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-gray-300">
          {division.description}
        </p>

        {activities.length > 0 && (
          <div className="mt-6">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-400">
              Aktivitas Utama
            </h4>
            <ul className="mt-3 space-y-2.5">
              {activities.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {division.sampleProject && (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
              Output & Proyek
            </span>
            <p className="mt-1 text-sm text-gray-200">{division.sampleProject}</p>
          </div>
        )}

        <div className="mt-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gray-400">
            Teknologi & Topik
          </span>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {division.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-gray-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
          <span className="font-mono text-[11px] text-gray-400">
            {division.level ?? "Terbuka untuk anggota"}
          </span>
          <a
            href="#contact"
            onClick={onClose}
            className="group inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-gray-950 transition-colors hover:bg-cyan-100"
          >
            Minat Gabung Divisi Ini
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Divisions() {
  const { divisions } = divisionsData;
  const [selectedDivision, setSelectedDivision] = useState(null);

  return (
    <section
      id="divisions"
      aria-labelledby="divisions-title"
      className="relative overflow-hidden bg-gray-950 py-24"
    >
      {/* Background atmosferik */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-32 top-16 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -left-32 bottom-16 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-cyan-400">
            {divisionsData.sectionLabel}
          </span>
          <h2
            id="divisions-title"
            className="mx-auto mt-3 max-w-3xl text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            {divisionsData.sectionTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
            {divisionsData.sectionDescription}
          </p>
        </div>

        {/* Divisions Grid */}
        {divisions.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-white/15 px-6 py-20 text-center">
            <p className="text-sm text-gray-500">
              Divisi-divisi KPM akan muncul di sini — isi{" "}
              <code className="text-cyan-400">divisionsData.divisions</code>.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((div, index) => {
              const hasLead = Boolean(div.leadBy);
              const hasMemberCount =
                typeof div.memberCount === "number" && div.memberCount > 0;

              return (
                <article
                  key={div.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gray-900/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-2xl hover:shadow-black/40"
                >
                  {/* Garis aksen halus di atas kartu */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${div.color} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  {/* Header Kartu: Icon + Track + Kode */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${div.color} shadow-lg transition-transform duration-300 group-hover:scale-105`}
                      >
                        <DivisionIcon iconKey={div.iconKey} fallback={div.icon} />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300/90">
                          {div.track ?? "Jalur Minat"}
                        </span>
                        <h3 className="mt-0.5 text-lg font-bold leading-snug text-white">
                          {div.name}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-[11px] text-gray-500">
                      {div.code ?? String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Deskripsi */}
                  <p className="mt-4 text-sm leading-relaxed text-gray-400">
                    {div.description}
                  </p>

                  {/* Skills / Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {div.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex-1" />

                  {/* Footer Kartu */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="text-xs text-gray-400">
                      {hasLead ? (
                        <span>
                          Lead: <span className="font-medium text-gray-200">{div.leadBy}</span>
                        </span>
                      ) : hasMemberCount ? (
                        <span>{div.memberCount} anggota aktif</span>
                      ) : (
                        <span className="font-mono text-[11px] text-gray-500">
                          {div.level ?? "Terbuka untuk anggota"}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedDivision(div)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-gray-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      Detail
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Banner Ajakan Konsultasi Divisi */}
        {divisions.length > 0 && (
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-violet-500/[0.06] via-white/[0.02] to-cyan-500/[0.06] p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-lg font-semibold text-white">
                  Masih bingung memilih divisi yang paling cocok?
                </p>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-gray-400">
                  Kamu tidak harus langsung mahir. Anggota baru bisa berdiskusi
                  dengan pengurus dan mencoba kelas pengenalan sebelum menentukan fokus.
                </p>
              </div>
              <a
                href="#contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-gray-950 transition-all duration-300 hover:bg-cyan-100 hover:shadow-[0_0_32px_-10px_rgba(34,211,238,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
              >
                Tanya Pengurus
                <ArrowUpRight />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Modal Detail Divisi */}
      {selectedDivision && (
        <DivisionModal
          division={selectedDivision}
          onClose={() => setSelectedDivision(null)}
        />
      )}
    </section>
  );
}
