// =============================================================
// 📁 src/sections/03-divisions/divisionsData.js
// =============================================================
// DIISI OLEH: Tim Divisions Section
// DESKRIPSI: Data divisi KPM yang ditampilkan di halaman web.
// =============================================================

export const divisionsData = {
  sectionLabel: "Divisi",
  sectionTitle: "Pilih Jalurmu",
  sectionTitleHighlight: "Jalur Karirmu",
  sectionDescription:
    "Setiap divisi di KPM memiliki fokus spesialisasi yang berbeda, mulai dari pengembangan web, mobile, desain, kecerdasan buatan, keamanan siber, hingga infrastruktur cloud. Pilih divisi yang sesuai dengan minat dan bakatmu, lalu berkembang bersama komunitas kami.",

  divisions: [
    // ── DIVISI WEB DEVELOPMENT ────────────────────────────────
    {
      id: 1,
      name: "Web Development",
      iconKey: "laptop",
      color: "from-blue-500 to-cyan-500",
      category: "Frontend & Backend",
      badgeClass: "bg-blue-500/10 border-blue-500/20 text-blue-400",
      description:
        "Membangun situs web dan aplikasi web modern yang responsif, cepat, dan scalable menggunakan teknologi terbaru seperti React, Next.js, dan TypeScript.",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
      leadBy: "Faris",
      memberCount: 14,
    },

    // ── DIVISI MOBILE DEVELOPMENT ─────────────────────────────
    {
      id: 2,
      name: "Mobile Development",
      iconKey: "smartphone",
      color: "from-purple-500 to-fuchsia-500",
      category: "iOS & Android",
      badgeClass: "bg-purple-500/10 border-purple-500/20 text-purple-400",
      description:
        "Menciptakan aplikasi mobile native dan cross-platform dengan performa tinggi untuk Android dan iOS menggunakan Flutter dan React Native.",
      skills: ["Flutter", "React Native", "Dart", "Kotlin", "Firebase"],
      leadBy: "Aisyah",
      memberCount: 9,
    },

    // ── DIVISI UI/UX DESIGN ───────────────────────────────────
    {
      id: 3,
      name: "UI/UX Design",
      iconKey: "palette",
      color: "from-pink-500 to-rose-500",
      category: "Desain Visual",
      badgeClass: "bg-pink-500/10 border-pink-500/20 text-pink-400",
      description:
        "Merancang antarmuka pengguna yang estetis, intuitive, dan nyaman digunakan dengan pendekatan user-centered design dari riset hingga prototype.",
      skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Design System"],
      leadBy: "Putri",
      memberCount: 8,
    },

    // ── DIVISI ARTIFICIAL INTELLIGENCE ────────────────────────
    {
      id: 4,
      name: "Artificial Intelligence",
      iconKey: "brain",
      color: "from-violet-500 to-emerald-500",
      category: "AI & Data",
      badgeClass: "bg-violet-500/10 border-violet-500/20 text-violet-400",
      description:
        "Membangkitkan kecerdasan mesin melalui machine learning, deep learning, natural language processing, dan computer vision untuk solusi nyata.",
      skills: ["Python", "TensorFlow", "PyTorch", "NLP", "Computer Vision"],
      leadBy: "Reza",
      memberCount: 11,
    },

    // ── DIVISI CYBERSECURITY ──────────────────────────────────
    {
      id: 5,
      name: "Cybersecurity",
      iconKey: "shield",
      color: "from-red-500 to-orange-500",
      category: "Keamanan Siber",
      badgeClass: "bg-red-500/10 border-red-500/20 text-red-400",
      description:
        "Melindungi sistem dan jaringan dari ancaman siber melalui penetration testing, analisis kerentanan, kriptografi, dan monitoring keamanan.",
      skills: ["Penetration Testing", "Network Security", "Cryptography", "SIEM", "Linux"],
      leadBy: "Dika",
      memberCount: 6,
    },

    // ── DIVISI DEVOPS & CLOUD ─────────────────────────────────
    {
      id: 6,
      name: "DevOps & Cloud",
      iconKey: "server",
      color: "from-indigo-500 to-indigo-600",
      category: "Infrastruktur",
      badgeClass: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
      description:
        "Mengelola infrastruktur cloud, CI/CD pipeline, containerisasi, dan orkestrasi agar pengiriman perangkat lunak lebih cepat dan stabil.",
      skills: ["Docker", "Kubernetes", "CI/CD", "AWS", "Linux"],
      leadBy: "Bambang",
      memberCount: 7,
    },
  ],
};
