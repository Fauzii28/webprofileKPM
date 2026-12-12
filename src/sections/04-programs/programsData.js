// =============================================================
// 📁 src/sections/04-programs/programsData.js
// =============================================================
// DIISI OLEH: Tim Programs Section
// DESKRIPSI: Data untuk program-program kegiatan KPM.
//
// ✅ TUGAS KALIAN:
//   1. Tambah atau edit item program sesuai agenda nyata KPM
//   2. Filter kategori di Programs.jsx dibuat otomatis dari field `type`
// =============================================================

export const programsData = {
  sectionLabel: "Program",
  sectionTitle: "Agenda & Ruang Berkarya di KPM",
  sectionDescription:
    "Beragam program belajar, proyek kolaboratif, hingga kompetisi yang dirancang untuk menemani perjalanan belajarmu dari dasar hingga siap berkarya.",

  programs: [
    {
      id: 1,
      title: "Weekly Study Jam",
      iconKey: "code",
      icon: "💻",
      type: "Rutin",
      frequency: "Setiap Pekan",
      audience: "Semua Anggota",
      accent: "from-violet-500 to-cyan-500",
      description:
        "Sesi belajar rutin per divisi untuk memperkuat dasar pemrograman, desain antarmuka, hingga eksplorasi teknologi modern secara praktik langsung.",
      highlights: [
        "Materi terstruktur sesuai jalur divisi",
        "Live coding dan diskusi studi kasus",
        "Didampingi pengurus dan mentor sebaya",
      ],
    },
    {
      id: 2,
      title: "Hands-On Workshop",
      iconKey: "wrench",
      icon: "🛠️",
      type: "Bulanan",
      frequency: "1x per Bulan",
      audience: "Terbuka untuk Umum",
      accent: "from-blue-500 to-cyan-500",
      description:
        "Pelatihan intensif berfokus pada keterampilan praktis seperti Git & GitHub, React, REST API, Figma, maupun pengenalan keamanan aplikasi.",
      highlights: [
        "Praktik langsung step-by-step",
        "Menghasilkan mini project di akhir sesi",
        "Cocok untuk pemula maupun tingkat lanjut",
      ],
    },
    {
      id: 3,
      title: "KPM Tech Talk",
      iconKey: "mic",
      icon: "🎙️",
      type: "Bulanan",
      frequency: "Berkala",
      audience: "Mahasiswa & Umum",
      accent: "from-fuchsia-500 to-pink-500",
      description:
        "Sesi berbagi pengalaman bersama alumni, praktisi industri, maupun anggota aktif seputar dunia kerja IT, riset, dan tren teknologi.",
      highlights: [
        "Sharing pengalaman magang & karier",
        "Bedah arsitektur proyek nyata",
        "Sesi tanya jawab interaktif",
      ],
    },
    {
      id: 4,
      title: "Build Together (Open Project)",
      iconKey: "layers",
      icon: "🧩",
      type: "Proyek",
      frequency: "Per Semester",
      audience: "Tim Lintas Divisi",
      accent: "from-emerald-500 to-teal-500",
      description:
        "Program kolaborasi lintas divisi untuk merancang dan membangun aplikasi nyata maupun kontribusi open source sebagai portofolio bersama.",
      highlights: [
        "Kolaborasi UI/UX, Web, Mobile & AI",
        "Alur kerja tim berbasis Git & issue tracking",
        "Review kode dan demo karya di akhir periode",
      ],
    },
    {
      id: 5,
      title: "Internal Hackathon",
      iconKey: "zap",
      icon: "⚡",
      type: "Tahunan",
      frequency: "1x per Tahun",
      audience: "Tim Mahasiswa",
      accent: "from-amber-500 to-orange-500",
      description:
        "Ajang kolaborasi intensif dalam membangun prototipe solusi digital atas permasalahan di lingkungan kampus maupun masyarakat dalam waktu terbatas.",
      highlights: [
        "Ideasi cepat & validasi masalah",
        "Pendampingan teknis selama acara",
        "Presentasi dan demo produk di hadapan juri",
      ],
    },
    {
      id: 6,
      title: "Klinik & Persiapan Kompetisi",
      iconKey: "trophy",
      icon: "🏆",
      type: "Tahunan",
      frequency: "Menjelang Lomba",
      audience: "Delegasi Lomba",
      accent: "from-indigo-500 to-violet-500",
      description:
        "Pendampingan khusus bagi tim mahasiswa yang bersiap mengikuti kompetisi IT nasional seperti GEMASTIK, lomba UI/UX, CTF, dan competitive programming.",
      highlights: [
        "Latihan problem solving & review ide",
        "Simulasi presentasi dan pitch deck",
        "Pembentukan tim lintas angkatan",
      ],
    },
  ],
};
