// =============================================================
// 📁 src/sections/05-gallery/galleryData.js
// =============================================================
// DIISI OLEH: Tim Gallery Section
// DESKRIPSI: Data untuk galeri foto/dokumentasi kegiatan KPM.
//
// 📸 CARA PAKAI FOTO LOKAL:
//   - Simpan foto di: public/gallery/nama-foto.jpg
//   - Isi `image` dengan: "/gallery/nama-foto.jpg"
//
// 🔒 KALAU BELUM ADA FOTO:
//   - Set `image: null` — akan muncul placeholder warna
// =============================================================

export const galleryData = {
  sectionLabel: "Galeri",
  sectionTitle: "Momen Bersama",
  sectionDescription:
    "Dokumentasi sesi belajar, diskusi kelompok, dan kebersamaan anggota Komunitas Pemrograman Mahasiswa.",

  // Kategori untuk filter (sesuaikan dengan kegiatan yang sudah ada fotonya)
  categories: ["Semua", "Workshop", "Event"],

  items: [
    {
      id: 1,
      title: "Sesi Belajar Algoritma & Flowchart",
      category: "Workshop",
      description:
        "Diskusi dan pembelajaran dasar alur logika pemrograman bersama anggota KPM.",
      image: "/gallery/1.jpeg",
      placeholderColor: "from-blue-600 to-cyan-500",
      placeholderIcon: "📸",
    },
    {
      id: 2,
      title: "Kebersamaan Anggota KPM",
      category: "Event",
      description:
        "Foto bersama setelah sesi pertemuan dan sharing komunitas di ruang belajar.",
      image: "/gallery/2.jpeg",
      placeholderColor: "from-violet-600 to-cyan-500",
      placeholderIcon: "🎉",
    },
    {
      id: 3,
      title: "Sharingan KPM — Sharing & Praktik",
      category: "Workshop",
      description:
        "Sesi berbagi pengetahuan dan praktik pemrograman bersama anggota KPM di Universitas Majalengka.",
      image: "/gallery/SharinganKPM.png",
      placeholderColor: "from-cyan-600 to-blue-500",
      placeholderIcon: "💻",
    },
  ],
};
