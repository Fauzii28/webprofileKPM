// =============================================================
// 📁 src/components/shared/Navbar.jsx
// =============================================================
// DIISI OLEH: Gatekeeper (faris) — komponen bersama
// DESKRIPSI: Navigasi yang dipakai di semua halaman.
//
// 🎨 TAMPILAN: mengikuti bahasa visual Hero — gelap, hairline
//              tipis, grid blueprint samar, dan aksen violet yang
//              tenang. Tanpa gradient ramai atau efek berlebihan.
//
// ⚠️  PERHATIAN:
//   - Ini komponen SHARED — jangan diedit tanpa izin gatekeeper
//   - Untuk menambah menu baru, edit `src/data/navLinks.js`
//   - Kalau mau ganti logo/branding, edit bagian Logo di bawah
// =============================================================

import { useState, useEffect } from "react";
import { siteConfig } from "../../data/siteConfig";
import { navLinks } from "../../data/navLinks";
import "./navbar.css";

const sectionIds = navLinks.map((link) => link.href.slice(1));

// ── Ikon panah (senada dengan CTA Hero) ────────────────────────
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
      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState(sectionIds[0]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      // Tentukan section yang sedang terlihat (indikator menu aktif)
      const marker = window.innerHeight * 0.35;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= marker) current = id;
      }

      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup menu mobile dengan tombol Escape
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Menu mobile ditutup; anchor dibiarkan native agar hash URL ikut berubah.
  const closeMenu = () => setIsOpen(false);

  const isFloating = scrolled || isOpen;

  return (
    <nav
      aria-label="Navigasi utama"
      className={`fixed inset-x-0 top-0 z-50 isolate transition-colors duration-300 ${
        isFloating
          ? "border-b border-white/10 bg-gray-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Grid blueprint samar — hanya muncul saat navbar menempel */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden transition-opacity duration-300 ${
          isFloating ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="navbar-grid absolute inset-0" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-6">

          {/* ── Logo ──────────────────────────────────────────── */}
          {/* TODO (gatekeeper): Ganti logo KPM di sini */}
          <a
            href="#hero"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
            aria-label={`${siteConfig.fullName} — kembali ke beranda`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-white/20 via-white/5 to-cyan-400/25 p-px transition-transform duration-300 group-hover:-translate-y-0.5">
              <span className="grid h-full w-full place-items-center rounded-[11px] bg-[#0a0a11] font-mono text-[11px] font-bold tracking-[0.08em] text-white">
                {siteConfig.name}
              </span>
            </span>
            <span className="hidden text-[13px] font-semibold tracking-tight text-white lg:block">
              {siteConfig.fullName}
            </span>
          </a>

          {/* ── Desktop Menu ──────────────────────────────────── */}
          <div className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-lg px-3 py-2 text-[13px] font-medium tracking-tight transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-gray-400 hover:text-gray-100"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-3 bottom-0.5 h-px bg-violet-400/70 transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* ── CTA Button ────────────────────────────────────── */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={closeMenu}
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-[13px] font-semibold text-gray-950 transition-colors duration-300 hover:bg-violet-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
            >
              Bergabung
              <ArrowUpRight />
            </a>
          </div>

          {/* ── Mobile Hamburger ──────────────────────────────── */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-gray-300 transition-colors duration-200 hover:border-white/20 hover:text-white md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <div className="flex w-5 flex-col gap-1">
              <span className={`block h-0.5 bg-current transition-all duration-300 ${isOpen ? "translate-y-1.5 rotate-45" : ""}`}></span>
              <span className={`block h-0.5 bg-current transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
              <span className={`block h-0.5 bg-current transition-all duration-300 ${isOpen ? "-translate-y-1.5 -rotate-45" : ""}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ─────────────────────────────────────── */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? "max-h-[calc(100svh-4rem)] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-white/10 bg-gray-950/95 px-4 py-4 backdrop-blur-xl sm:px-6">
          <div className="flex flex-col gap-0.5">
            {navLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-xl px-3 py-3 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-white/[0.04] text-white"
                      : "text-gray-400 hover:bg-white/[0.03] hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <a
            href="#contact"
            onClick={closeMenu}
            className="group mt-3 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-gray-950 transition-colors duration-300 hover:bg-violet-100"
          >
            Bergabung Sekarang
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </nav>
  );
}
