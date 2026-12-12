// =============================================================
// 📁 src/sections/07-contact/Contact.jsx
// =============================================================
// DIISI OLEH: Tim Contact Section
// DESKRIPSI: Form kontak dengan dukungan endpoint (Formspree/Web3Forms)
//            atau fallback draft email, info kontak langsung + salin email,
//            tautan media sosial aktif, dan FAQ accordion.
//
// ✅ KONTEN: edit contactData.js untuk FAQ, topik, dan formEndpoint
// ⚠️  Jangan hapus id="contact" — dipakai untuk smooth scroll navigasi.
// =============================================================

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../../data/siteConfig";
import { contactData } from "./contactData";

// ── Ikon inline ───────────────────────────────────────────────
function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-violet-300">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-cyan-300">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-emerald-400">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ChevronDown({ open }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 shrink-0 text-gray-400 transition-transform duration-300 ${open ? "rotate-180 text-violet-300" : ""}`}
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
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

const initialForm = {
  name: "",
  email: "",
  topic: contactData.topicOptions?.[0] ?? "Pertanyaan Umum",
  division: "",
  message: "",
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-gray-500 transition-colors focus:border-violet-400/60 focus:bg-white/[0.05] focus:outline-none focus:ring-1 focus:ring-violet-400/30";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(contactData.faqs?.[0]?.id ?? null);

  const copyTimerRef = useRef(null);
  const statusTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const activeSocials = Object.entries(siteConfig.socials ?? {}).filter(
    ([, url]) => Boolean(url),
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    if (contactData.formEndpoint) {
      setIsSending(true);
      setStatus({ type: "idle", text: "" });

      try {
        const res = await fetch(contactData.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(form),
        });

        if (!res.ok) throw new Error("Gagal mengirim pesan");

        setStatus({
          type: "success",
          text: "Pesan terkirim. Tim KPM akan meninjau dan membalas melalui email kamu.",
        });
        setForm(initialForm);
      } catch {
        setStatus({
          type: "error",
          text: `Pengiriman otomatis gagal. Silakan kirim langsung ke ${siteConfig.email}.`,
        });
      } finally {
        setIsSending(false);
      }
      return;
    }

    // Fallback tanpa backend: buka draft email dengan data terisi rapi.
    const subject = `[KPM Web] ${form.topic} — ${form.name}`;
    const bodyLines = [
      `Nama: ${form.name}`,
      `Email: ${form.email}`,
      `Topik: ${form.topic}`,
      form.division ? `Divisi Minat: ${form.division}` : null,
      "",
      form.message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailtoUrl;

    setStatus({ type: "success", text: contactData.successMessage });
    setForm(initialForm);

    if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    statusTimerRef.current = setTimeout(
      () => setStatus({ type: "idle", text: "" }),
      8000,
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-gray-950 py-24"
    >
      {/* Background atmosferik */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-16 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-violet-400">
            {contactData.sectionLabel}
          </span>
          <h2
            id="contact-title"
            className="mx-auto mt-3 max-w-3xl text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
          >
            {contactData.sectionTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
            {contactData.sectionDescription}
          </p>
        </div>

        {/* Layout Utama */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Form Kontak */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gray-900/55 p-6 sm:p-8 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
            />

            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">Kirim Pesan</h3>
                <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                  Isi detail di bawah untuk terhubung dengan pengurus KPM.
                </p>
              </div>
              <span className="hidden rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400 sm:inline-block">
                {contactData.formEndpoint ? "Direct Form" : "Email Draft"}
              </span>
            </div>

            {status.type !== "idle" && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-6 rounded-2xl border px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-red-500/30 bg-red-500/10 text-red-300"
                }`}
              >
                {status.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium text-gray-300"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nama kamu"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium text-gray-300"
                  >
                    Email Aktif
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="nama@contoh.ac.id"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-2 block text-xs font-medium text-gray-300"
                  >
                    Keperluan
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className={inputClass}
                  >
                    {contactData.topicOptions.map((topic) => (
                      <option key={topic} value={topic} className="bg-gray-900 text-white">
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-division"
                    className="mb-2 block text-xs font-medium text-gray-300"
                  >
                    Divisi Minat <span className="text-gray-500">(opsional)</span>
                  </label>
                  <select
                    id="contact-division"
                    value={form.division}
                    onChange={(e) => setForm({ ...form, division: e.target.value })}
                    className={inputClass}
                  >
                    <option value="" className="bg-gray-900 text-gray-400">
                      Belum menentukan / Umum
                    </option>
                    {contactData.divisionOptions.map((division) => (
                      <option key={division} value={division} className="bg-gray-900 text-white">
                        {division}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium text-gray-300"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tuliskan pertanyaan, minat belajarmu, atau rencana kolaborasi..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSending}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-gray-950 transition-all duration-300 hover:bg-violet-100 hover:shadow-[0_0_32px_-10px_rgba(167,139,250,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSending
                    ? "Mengirim..."
                    : contactData.formEndpoint
                      ? "Kirim Pesan"
                      : "Lanjutkan ke Email"}
                  {!isSending && <ArrowUpRight />}
                </button>
              </div>
            </form>
          </div>

          {/* Kolom Kanan: Info Kontak + Media Sosial (jika ada) + FAQ */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Info Kontak Langsung */}
            <div className="rounded-3xl border border-white/10 bg-gray-900/55 p-6">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-400">
                Saluran Resmi
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">
                Kontak & Lokasi
              </h3>

              <div className="mt-5 space-y-3">
                {/* Email + Copy button */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10">
                      <MailIcon />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-gray-400">Email Resmi</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="block truncate text-sm font-medium text-white transition-colors hover:text-violet-300"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Salin alamat email KPM"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-gray-300 transition-colors hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    <span>{copied ? "Tersalin" : "Salin"}</span>
                  </button>
                </div>

                {/* Lokasi */}
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-500/10">
                    <MapPinIcon />
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-400">Basis Kampus</p>
                    <p className="text-sm font-medium text-white">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
              </div>

              {contactData.availabilityNote && (
                <p className="mt-4 text-xs leading-relaxed text-gray-400">
                  {contactData.availabilityNote}
                </p>
              )}
            </div>

            {/* Media Sosial — hanya tampil jika minimal ada 1 akun aktif */}
            {activeSocials.length > 0 && (
              <div className="rounded-3xl border border-white/10 bg-gray-900/55 p-6">
                <h3 className="text-base font-bold text-white">Media Sosial</h3>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {activeSocials.map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm font-medium capitalize text-gray-200 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                    >
                      <span>{platform}</span>
                      <ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ Accordion */}
            <div className="flex-1 rounded-3xl border border-white/10 bg-gray-900/55 p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-white">
                  Pertanyaan Umum
                </h3>
                <span className="font-mono text-[11px] text-gray-500">FAQ</span>
              </div>

              {contactData.faqs.length === 0 ? (
                <p className="py-4 text-center text-sm text-gray-500">
                  Belum ada daftar pertanyaan.
                </p>
              ) : (
                <div className="space-y-2">
                  {contactData.faqs.map((faq) => {
                    const isOpen = openFaq === faq.id;
                    const panelId = `faq-panel-${faq.id}`;

                    return (
                      <div
                        key={faq.id}
                        className={`overflow-hidden rounded-2xl border transition-colors ${
                          isOpen
                            ? "border-violet-400/30 bg-white/[0.04]"
                            : "border-white/10 bg-white/[0.02]"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                          className="flex w-full items-center justify-between gap-3 p-4 text-left text-sm font-medium text-white transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown open={isOpen} />
                        </button>
                        <div
                          id={panelId}
                          className={`grid transition-all duration-300 ${
                            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="px-4 pb-4 text-xs leading-relaxed text-gray-400 sm:text-sm">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
