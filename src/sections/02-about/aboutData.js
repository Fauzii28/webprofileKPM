// =============================================================
// 📁 src/sections/02-about/aboutData.js
// =============================================================
// DIISI OLEH: Tim About Section
// DESKRIPSI: Data konten untuk bagian "Tentang KPM".
//
// ✅ TUGAS KALIAN:
//   1. Sesuaikan teks dengan profil & kegiatan terbaru KPM
//   2. Tambah/kurangi item di array sesuai kebutuhan
// =============================================================

export const aboutData = {
  // Judul section
  sectionLabel: "Tentang Kami",
  sectionTitle: "Rumah bagi Mahasiswa yang Ingin Bertumbuh di Dunia Teknologi",

  // Paragraf penjelasan utama
  mainDescription:
    "Komunitas Pemrograman Mahasiswa (KPM) adalah wadah kolaboratif bagi mahasiswa Universitas Majalengka untuk mengasah kemampuan rekayasa perangkat lunak, desain produk, hingga kecerdasan buatan. Sejak 2022, kami membangun ruang belajar yang ramah bagi pemula sekaligus menantang bagi mereka yang siap berkarya dan berkontribusi nyata.",

  // Identitas singkat komunitas (tampil sebagai badge di header section)
  identityTags: [
    "Terbuka untuk Semua Jurusan",
    "Belajar Berbasis Proyek",
    "Mentoring Sebaya",
  ],

  // Visi
  vision:
    "Menjadi komunitas teknologi mahasiswa yang adaptif, kolaboratif, dan berdaya saing dalam melahirkan talenta digital yang berdampak bagi kampus maupun masyarakat.",

  // Misi (array, bisa lebih dari 1)
  missions: [
    "Menyelenggarakan sesi belajar pemrograman dan teknologi yang terstruktur, praktis, dan berkelanjutan.",
    "Mendorong anggota membangun portofolio melalui proyek kolaboratif, riset terapan, dan kontribusi open source.",
    "Membekali anggota dengan kesiapan karier dan kompetisi lewat workshop, hackathon, dan code review rutin.",
    "Merawat budaya berbagi pengetahuan yang inklusif agar setiap anggota nyaman bertanya, mencoba, dan berkembang.",
  ],

  // Nilai-nilai organisasi
  // `iconKey` dipakai untuk memilih ikon vektor di About.jsx
  values: [
    {
      iconKey: "curiosity",
      icon: "💡",
      title: "Belajar Berkelanjutan",
      desc: "Peka terhadap perkembangan teknologi dan selalu terbuka mengeksplorasi hal baru dari dasar.",
    },
    {
      iconKey: "collaboration",
      icon: "🤝",
      title: "Kolaborasi Terbuka",
      desc: "Tumbuh lewat kerja tim, diskusi sehat, dan saling dukung antaranggota lintas angkatan.",
    },
    {
      iconKey: "craft",
      icon: "🎯",
      title: "Etos & Kualitas Karya",
      desc: "Mengutamakan kode yang rapi, tanggung jawab bersama, dan komunikasi yang konstruktif.",
    },
    {
      iconKey: "impact",
      icon: "🚀",
      title: "Berdampak Nyata",
      desc: "Mengubah ide di kelas dan diskusi menjadi produk digital yang berguna bagi sekitar.",
    },
  ],

  // Pilar aktivitas komunitas (ringkasan ekosistem belajar di KPM)
  pillars: [
    {
      step: "01",
      title: "Kelas & Study Jam",
      desc: "Pertemuan rutin membahas fundamental hingga framework modern secara praktik langsung.",
    },
    {
      step: "02",
      title: "Proyek Tim Nyata",
      desc: "Mengerjakan aplikasi bersama dengan alur kerja Git, issue tracking, dan code review.",
    },
    {
      step: "03",
      title: "Peer Mentoring",
      desc: "Pendampingan dari pengurus dan kakak tingkat tanpa rasa sungkan untuk pemula.",
    },
    {
      step: "04",
      title: "Kompetisi & Event",
      desc: "Berpartisipasi dalam hackathon, lomba IT nasional, serta berbagi lewat tech talk.",
    },
  ],

  // Pencapaian / Award (isi array jika sudah siap dipublikasikan)
  achievements: [
    // Contoh format:
    // {
    //   id: 1,
    //   icon: "🥇",
    //   title: "Nama Award",
    //   event: "Nama Event",
    //   date: "Bulan Tahun",
    //   description: "Deskripsi singkat pencapaian",
    // },
  ],
};
