// =============================================================
// 📁 src/sections/03-divisions/divisionsData.js
// =============================================================
// DIISI OLEH: Tim Divisions Section (atau masing-masing ketua divisi)
// DESKRIPSI: Data untuk setiap divisi yang ada di KPM.
//
// ✅ TUGAS KALIAN:
//   1. Tambah/edit objek divisi sesuai struktur divisi aktif KPM
//   2. Isi `leadBy` atau `memberCount` jika sudah ditetapkan
//   3. Pilih warna gradient dari daftar di bawah
//
// 🎨 PILIHAN WARNA (salin ke field `color`):
//   "from-blue-500 to-cyan-500"       ← Biru-Cyan
//   "from-purple-500 to-pink-500"     ← Ungu-Pink
//   "from-green-500 to-emerald-500"   ← Hijau
//   "from-red-500 to-orange-500"      ← Merah-Oranye
//   "from-yellow-500 to-amber-500"    ← Kuning-Amber
//   "from-indigo-500 to-violet-500"   ← Indigo-Violet
// =============================================================

export const divisionsData = {
  sectionLabel: "Divisi",
  sectionTitle: "Temukan Jalur Belajarmu",
  sectionDescription:
    "Setiap divisi menjadi ruang belajar terfokus agar anggota dapat mendalami bidang teknologi pilihan, berkolaborasi dalam proyek nyata, dan bertumbuh bersama mentor sebaya.",

  divisions: [
    {
      id: 1,
      code: "WEB",
      iconKey: "web",
      icon: "🌐",
      name: "Web Development",
      track: "Engineering",
      level: "Pemula – Lanjut",
      color: "from-blue-500 to-cyan-500",
      description:
        "Mendalami pengembangan aplikasi web modern dari sisi frontend hingga backend, termasuk arsitektur REST API dan deployment.",
      skills: ["HTML & CSS", "JavaScript", "React", "Tailwind CSS", "Node.js"],
      activities: [
        "Workshop fundamental web hingga React modern",
        "Pembuatan sistem informasi dan web profil komunitas",
        "Code review rutin berbasis Git & GitHub",
      ],
      sampleProject: "Portal komunitas, web event, dan dashboard proyek internal",
      leadBy: null,
      memberCount: null,
    },
    {
      id: 2,
      code: "MOB",
      iconKey: "mobile",
      icon: "📱",
      name: "Mobile Development",
      track: "Engineering",
      level: "Pemula – Menengah",
      color: "from-indigo-500 to-violet-500",
      description:
        "Mempelajari perancangan dan pembangunan aplikasi mobile Android maupun lintas platform yang responsif, rapi, dan siap pakai.",
      skills: ["Flutter", "Dart", "Kotlin", "React Native", "Firebase"],
      activities: [
        "Sesi praktik membangun antarmuka mobile adaptif",
        "Integrasi API, autentikasi, dan penyimpanan lokal",
        "Kolaborasi proyek aplikasi utilitas mahasiswa",
      ],
      sampleProject: "Aplikasi pendamping belajar dan manajemen kegiatan kampus",
      leadBy: null,
      memberCount: null,
    },
    {
      id: 3,
      code: "UIX",
      iconKey: "design",
      icon: "🎨",
      name: "UI/UX Design",
      track: "Product Design",
      level: "Terbuka untuk Pemula",
      color: "from-purple-500 to-pink-500",
      description:
        "Berfokus pada riset kebutuhan pengguna, perancangan alur interaksi, design system, serta prototipe produk digital sebelum masuk tahap coding.",
      skills: ["Figma", "Wireframing", "Prototyping", "Design System", "UX Research"],
      activities: [
        "Bedah studi kasus aplikasi dan usability testing sederhana",
        "Penyusunan komponen UI bersama tim developer",
        "Persiapan karya desain untuk lomba inovasi digital",
      ],
      sampleProject: "Design system KPM dan prototipe interaktif aplikasi tim",
      leadBy: null,
      memberCount: null,
    },
    {
      id: 4,
      code: "AID",
      iconKey: "ai",
      icon: "🤖",
      name: "AI & Data Science",
      track: "Data & Intelligence",
      level: "Menengah – Lanjut",
      color: "from-green-500 to-emerald-500",
      description:
        "Mengolah data menjadi insight bermakna, membangun model machine learning, serta mengeksplorasi penerapan kecerdasan buatan yang relevan.",
      skills: ["Python", "Pandas", "Scikit-Learn", "TensorFlow", "Data Viz"],
      activities: [
        "Eksplorasi dataset publik dan visualisasi data",
        "Eksperimen klasifikasi, prediksi, dan pemrosesan teks",
        "Diskusi paper ringkas dan implementasi mini AI tool",
      ],
      sampleProject: "Model klasifikasi data mahasiswa dan asisten tanya-jawab berbasis teks",
      leadBy: null,
      memberCount: null,
    },
    {
      id: 5,
      code: "SEC",
      iconKey: "security",
      icon: "🛡️",
      name: "Cyber Security & Infra",
      track: "Security & Infra",
      level: "Pemula – Lanjut",
      color: "from-red-500 to-orange-500",
      description:
        "Mempelajari dasar sistem operasi Linux, keamanan aplikasi web, jaringan komputer, serta latihan Capture The Flag (CTF) secara etis.",
      skills: ["Linux", "Networking", "OWASP", "Docker", "CTF"],
      activities: [
        "Simulasi keamanan web dan pengenalan kerentanan umum",
        "Latihan bareng tantangan CTF kategori web & forensik",
        "Pengenalan container dan deployment aplikasi tim",
      ],
      sampleProject: "Lab latihan keamanan internal dan tim CTF KPM",
      leadBy: null,
      memberCount: null,
    },
    {
      id: 6,
      code: "CPG",
      iconKey: "algorithm",
      icon: "⚡",
      name: "Competitive Programming",
      track: "Algorithm & Logic",
      level: "Terbuka untuk Semua",
      color: "from-yellow-500 to-amber-500",
      description:
        "Mengasah ketajaman logika, struktur data, dan efisiensi algoritma untuk pemecahan masalah kompleks maupun kompetisi pemrograman.",
      skills: ["C++", "Python", "Struktur Data", "Algoritma", "Problem Solving"],
      activities: [
        "Bedah soal algoritma mingguan dan analisis kompleksitas",
        "Simulasi kontes pemrograman internal",
        "Persiapan delegasi lomba GEMASTIK dan kompetisi nasional",
      ],
      sampleProject: "Bank catatan pembahasan soal dan sparring kontes rutin",
      leadBy: null,
      memberCount: null,
    },
  ],
};
