// =============================================================
// 📁 src/sections/03-divisions/Divisions.jsx
// =============================================================
// DIISI OLEH: Tim Divisions Section
// DESKRIPSI: Komponen tampilan divisi KPM dengan desain
//            glassmorphism, blur background, dan animasi stagger.
// =============================================================

import { useEffect, useState } from "react";
import {
  Laptop,
  Smartphone,
  Palette,
  Brain,
  Shield,
  Server,
  ArrowRight,
} from "lucide-react";
import { divisionsData } from "./divisionsData";

const ICON_MAP = {
  laptop: Laptop,
  smartphone: Smartphone,
  palette: Palette,
  brain: Brain,
  shield: Shield,
  server: Server,
};

export default function Divisions() {
  const { divisions } = divisionsData;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    // ─── JANGAN HAPUS id="divisions" ───
    <section id="divisions" className="py-24 lg:py-32 bg-gray-950 relative overflow-hidden">

      {/* ================================================================
          🎨 Background: blur blobs (aurora)
          ================================================================ */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] h-[40rem] w-[40rem] rounded-full bg-cyan-600/10 blur-[128px]" />
        <div className="absolute top-[-20%] right-[-10%] h-[36rem] w-[36rem] rounded-full bg-violet-600/10 blur-[120px] rotate-[30deg]" />
        <div className="absolute bottom-[-15%] left-[20%] h-[32rem] w-[32rem] rounded-full bg-pink-600/10 blur-[112px] rotate-[-30deg]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gray-950 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-20 lg:mb-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-cyan-400">
            {divisionsData.sectionLabel}
          </span>
          <h2 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            {divisionsData.sectionTitle}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400">
              {divisionsData.sectionTitleHighlight}
            </span>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-400 leading-relaxed">
            {divisionsData.sectionDescription}
          </p>
        </div>

        {/* Divisions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {divisions.map((div, i) => {
            const Icon = ICON_MAP[div.iconKey] || Laptop;
            const delay = i * 90;

            return (
              <div
                key={div.id}
                className={`group relative rounded-3xl bg-white/5 border border-white/10 p-7 lg:p-8 transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-950/20 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${delay}ms`, transitionDuration: "700ms" }}
              >
                {/* Accent glow on hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/0 via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl shadow-lg border border-white/10 bg-gradient-to-br ${div.color}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className={`rounded-lg px-3 py-1 text-[10px] font-semibold tracking-wider uppercase ${div.badgeClass}`}>
                      {div.category}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 mb-3">
                    <h3 className="text-xl font-bold text-white">{div.name}</h3>
                    <span className="ml-auto text-xs font-medium text-gray-500 bg-white/5 rounded-full px-2.5 py-0.5 border border-white/10">
                      {div.memberCount} anggota
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3">
                    {div.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {div.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-white/5 text-xs text-gray-300 border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-5 border-t border-white/10 flex items-center gap-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      Ketua: <span className="text-gray-300 font-medium">{div.leadBy}</span>
                    </span>
                  </div>
                </div>

                <div className="absolute top-7 right-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-white" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
