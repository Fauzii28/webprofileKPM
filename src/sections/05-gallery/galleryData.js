// =============================================================
// 📁 src/sections/05-gallery/galleryData.js
// =============================================================
// DIISI OLEH: Tim Gallery Section
// DESKRIPSI: Data untuk galeri foto/dokumentasi kegiatan KPM.
//
// ✅ TUGAS KALIAN:
//   1. Tambahkan foto-foto ke folder `public/gallery/`
//   2. Isi array `items` dengan path ke foto dan keterangannya
//   3. Atau gunakan URL eksternal (dari Google Drive, dsb)
//
// 📸 CARA PAKAI FOTO LOKAL:
//   - Simpan foto di: public/gallery/nama-foto.jpg
//   - Isi `image` dengan: "/gallery/nama-foto.jpg"
//
// 🌐 CARA PAKAI FOTO DARI URL:
//   - Isi `image` dengan URL lengkap foto
//
// 🔒 KALAU BELUM ADA FOTO:
//   - Set `image: null` — akan muncul placeholder warna
//
// 🗂️  FOLDER FOTO (sudah disiapkan, tinggal isi):
//   - public/gallery/workshop/
//   - public/gallery/hackathon/
//   - public/gallery/event/
//   - public/gallery/kompetisi/
// =============================================================

export const galleryData = {
  sectionLabel: "Galeri",
  sectionTitle: "Momen Bersama",
  sectionDescription: "Mengabadikan setiap proses, tantangan, dan kebahagiaan selama menjadi sebagian dari komunitas programing mahasiswa",

  // Kategori untuk filter (sesuaikan dengan kegiatan KPM)
  categories: ["Semua", "Workshop", "Hackathon", "Event", "Kompetisi"],

  items: [
    // ── WORKSHOP — janawi, sangiang, pamoroan, sador, cikuda, cipadung ──
    {
      id: 1,
      title: "Workshop — Janawi",
      category: "Workshop",         // Harus cocok dengan salah satu di `categories`
      description: "Dokumentasi kegiatan workshop KPM.",
      image: "/gallery/workshop/janawi.jpg",
      placeholderColor: "from-blue-600 to-cyan-500",
      placeholderIcon: "📸",
    },
    {
      id: 2,
      title: "Workshop — Sangiang",
      category: "Workshop",
      description: "Dokumentasi kegiatan workshop KPM.",
      image: "/gallery/workshop/sangiang.jpg",
      placeholderColor: "from-blue-600 to-cyan-500",
      placeholderIcon: "📸",
    },
    {
      id: 3,
      title: "Workshop — Pamoroan",
      category: "Workshop",
      description: "Dokumentasi kegiatan workshop KPM.",
      image: "/gallery/workshop/pamoroan.webp",
      placeholderColor: "from-blue-600 to-cyan-500",
      placeholderIcon: "📸",
    },
    {
      id: 4,
      title: "Workshop — Sador",
      category: "Workshop",
      description: "Dokumentasi kegiatan workshop KPM.",
      image: "/gallery/workshop/sador.jpg",
      placeholderColor: "from-blue-600 to-cyan-500",
      placeholderIcon: "📸",
    },
    {
      id: 5,
      title: "Workshop — Cikuda",
      category: "Workshop",
      description: "Dokumentasi kegiatan workshop KPM.",
      image: "/gallery/workshop/cikuda.jpg",
      placeholderColor: "from-blue-600 to-cyan-500",
      placeholderIcon: "📸",
    },
    {
      id: 6,
      title: "Workshop — Cipadung",
      category: "Workshop",
      description: "Dokumentasi kegiatan workshop KPM.",
      image: "/gallery/workshop/cipadung.jpg",
      placeholderColor: "from-blue-600 to-cyan-500",
      placeholderIcon: "📸",
    },

    // ── HACKATHON — foto: heka1.jpeg s.d. heka6.jpeg ──────────
    {
      id: 7,
      title: "Hackathon KPM #1",
      category: "Hackathon",
      description: "Dokumentasi kegiatan hackathon KPM.",
      image: "/gallery/hackathon/heka-1.jpg",
      placeholderColor: "from-purple-600 to-violet-500",
      placeholderIcon: "⚡",
    },
    {
      id: 8,
      title: "Hackathon KPM #2",
      category: "Hackathon",
      description: "Dokumentasi kegiatan hackathon KPM.",
      image: "/gallery/hackathon/heka-2.jpg",
      placeholderColor: "from-purple-600 to-violet-500",
      placeholderIcon: "⚡",
    },
    {
      id: 9,
      title: "Hackathon KPM #3",
      category: "Hackathon",
      description: "Dokumentasi kegiatan hackathon KPM.",
      image: "/gallery/hackathon/heka-3.jpg",
      placeholderColor: "from-purple-600 to-violet-500",
      placeholderIcon: "⚡",
    },
    {
      id: 10,
      title: "Hackathon KPM #4",
      category: "Hackathon",
      description: "Dokumentasi kegiatan hackathon KPM.",
      image: "/gallery/hackathon/heka-4.jpg",
      placeholderColor: "from-purple-600 to-violet-500",
      placeholderIcon: "⚡",
    },
    {
      id: 11,
      title: "Hackathon KPM #5",
      category: "Hackathon",
      description: "Dokumentasi kegiatan hackathon KPM.",
      image: "/gallery/hackathon/heka-5.jpg",
      placeholderColor: "from-purple-600 to-violet-500",
      placeholderIcon: "⚡",
    },
    {
      id: 12,
      title: "Hackathon KPM #6",
      category: "Hackathon",
      description: "Dokumentasi kegiatan hackathon KPM.",
      image: "/gallery/hackathon/heka-6.jpg",
      placeholderColor: "from-purple-600 to-violet-500",
      placeholderIcon: "⚡",
    },

    // ── EVENT ─────────────────────────────────────────────────
    {
      id: 13,
      title: "Gathering Komunitas",
      category: "Event",
      description: "Momen kebersamaan anggota KPM dalam acara gathering.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-green-600 to-emerald-500",
      placeholderIcon: "🎉",
    },
    {
      id: 14,
      title: "Sesi Berbagi & Diskusi",
      category: "Event",
      description: "Diskusi santai seputar teknologi dan pengalaman belajar.",
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-green-600 to-emerald-500",
      placeholderIcon: "🎉",
    },
    {
      id: 15,
      title: "Meetup KPM",
      category: "Event",
      description: "Pertemuan anggota untuk saling mengenal dan bertukar ide.",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-green-600 to-emerald-500",
      placeholderIcon: "🎉",
    },
    {
      id: 16,
      title: "Tech Talk",
      category: "Event",
      description: "Sesi sharing insight seputar dunia programming dan industri.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-green-600 to-emerald-500",
      placeholderIcon: "🎉",
    },
    {
      id: 17,
      title: "Kolaborasi Tim",
      category: "Event",
      description: "Kerja sama tim dalam menyelesaikan tantangan bersama.",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-green-600 to-emerald-500",
      placeholderIcon: "🎉",
    },
    {
      id: 18,
      title: "Seminar Komunitas",
      category: "Event",
      description: "Seminar untuk menambah wawasan dan motivasi anggota.",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-green-600 to-emerald-500",
      placeholderIcon: "🎉",
    },
    {
      id: 19,
      title: "Ngoding Bareng",
      category: "Event",
      description: "Sesi coding bersama untuk belajar sambil praktik langsung.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-green-600 to-emerald-500",
      placeholderIcon: "🎉",
    },
    {
      id: 20,
      title: "Sharing Session",
      category: "Event",
      description: "Berbagi pengalaman, tips, dan perjalanan belajar anggota.",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-green-600 to-emerald-500",
      placeholderIcon: "🎉",
    },
    {
      id: 21,
      title: "Malam Keakraban",
      category: "Event",
      description: "Menutup kegiatan dengan momen hangat penuh kebersamaan.",
      image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-green-600 to-emerald-500",
      placeholderIcon: "🎉",
    },

    // ── KOMPETISI ─────────────────────────────────────────────
    {
      id: 22,
      title: "Persiapan Lomba",
      category: "Kompetisi",
      description: "Tim KPM mematangkan strategi sebelum kompetisi dimulai.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-yellow-500 to-orange-500",
      placeholderIcon: "🏆",
    },
    {
      id: 23,
      title: "Coding Competition",
      category: "Kompetisi",
      description: "Fokus menyelesaikan tantangan kode dalam waktu terbatas.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-yellow-500 to-orange-500",
      placeholderIcon: "🏆",
    },
    {
      id: 24,
      title: "Tim Solid",
      category: "Kompetisi",
      description: "Kolaborasi dan pembagian peran saat menghadapi soal lomba.",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-yellow-500 to-orange-500",
      placeholderIcon: "🏆",
    },
    {
      id: 25,
      title: "Sprint Problem Solving",
      category: "Kompetisi",
      description: "Mencari solusi terbaik di bawah tekanan waktu kompetisi.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-yellow-500 to-orange-500",
      placeholderIcon: "🏆",
    },
    {
      id: 26,
      title: "Presentasi Karya",
      category: "Kompetisi",
      description: "Mempresentasikan hasil karya dan solusi di hadapan juri.",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-yellow-500 to-orange-500",
      placeholderIcon: "🏆",
    },
    {
      id: 27,
      title: "Debugging Session",
      category: "Kompetisi",
      description: "Mencari dan memperbaiki bug krusial saat pertandingan.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-yellow-500 to-orange-500",
      placeholderIcon: "🏆",
    },
    {
      id: 28,
      title: "Fokus Hingga Akhir",
      category: "Kompetisi",
      description: "Konsistensi dan semangat tim sampai garis akhir lomba.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-yellow-500 to-orange-500",
      placeholderIcon: "🏆",
    },
    {
      id: 29,
      title: "Strategi & Eksekusi",
      category: "Kompetisi",
      description: "Menyusun rencana teknis dan mengeksekusinya dengan tepat.",
      image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-yellow-500 to-orange-500",
      placeholderIcon: "🏆",
    },
    {
      id: 30,
      title: "Momen Berprestasi",
      category: "Kompetisi",
      description: "Perayaan hasil kerja keras dan pencapaian tim KPM.",
      image: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=1200&h=675&q=80",
      placeholderColor: "from-yellow-500 to-orange-500",
      placeholderIcon: "🏆",
    },

    // ── Tambah foto lebih banyak di sini ──────────────────────
  ],
};
