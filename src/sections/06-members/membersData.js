// =============================================================
// 📁 src/sections/06-members/membersData.js
// =============================================================
// DIISI OLEH: Setiap anggota tim (isi data masing-masing!)
// DESKRIPSI: Data profil anggota/pengurus inti KPM.
//
// ✅ DATA ANGGOTA DIAMBIL DARI KONSTANTA `MEMBERS` (statis,
//    tanpa fetch/backend). Tambah atau edit objek di array itu.
//
// 📸 FOTO:
//   - Simpan di public/members/nama-file.jpg
//   - Isi `photo: "/members/nama-file.jpg"`
//   - Atau `photo: null` untuk memakai inisial otomatis
//
// 🔗 SOSMED:
//   - Isi username saja (tanpa https://github.com/)
//   - `null` = tombol sosmed tidak ditampilkan
//
// ⚠️  ATURAN:
//   - Jangan edit data orang lain!
//   - Setiap orang punya ID unik (nomor urut)
//   - Data di bawah masih CONTOH — ganti dengan data asli
// =============================================================

export const MEMBERS = [
  {
    id: 1,
    name: "Fauzi",
    role: "Anggota",
    division: "Inti",
    angkatan: null,
    photo: null,
    initials: "FZ",
    avatarColor: "from-violet-500 to-cyan-600",
    skills: [],
    github: null,
    linkedin: null,
  },
  {
    id: 2,
    name: "Dan Jago Anugrah",
    role: "Anggota",
    division: "Inti",
    angkatan: null,
    photo: null,
    initials: "DJ",
    avatarColor: "from-cyan-500 to-blue-600",
    skills: [],
    github: null,
    linkedin: null,
  },
  {
    id: 3,
    name: "Rangga Surya",
    role: "Anggota",
    division: "Inti",
    angkatan: null,
    photo: null,
    initials: "RS",
    avatarColor: "from-emerald-500 to-teal-600",
    skills: [],
    github: null,
    linkedin: null,
  },
  {
    id: 4,
    name: "Billal",
    role: "Anggota",
    division: "Inti",
    angkatan: null,
    photo: null,
    initials: "BL",
    avatarColor: "from-amber-500 to-orange-600",
    skills: [],
    github: null,
    linkedin: null,
  },
  {
    id: 5,
    name: "Firma Nuryaman",
    role: "Anggota",
    division: "Inti",
    angkatan: null,
    photo: null,
    initials: "FN",
    avatarColor: "from-fuchsia-500 to-pink-600",
    skills: [],
    github: null,
    linkedin: null,
  },
  {
    id: 6,
    name: "Pandu Pangestu Mahran Fauzii",
    role: "Ketua",
    division: "Inti",
    angkatan: null,
    photo: null,
    initials: "PP",
    avatarColor: "from-violet-500 via-fuchsia-500 to-cyan-500",
    skills: [],
    github: null,
    linkedin: null,
  },
];

export const membersData = {
  sectionLabel: "Tim Inti",
  sectionTitle: "Orang-orang di Balik KPM",
  sectionDescription:
    "Orang-orang yang merawat komunitas, membuka kelas, dan memastikan setiap anggota punya ruang untuk bertumbuh.",
};
