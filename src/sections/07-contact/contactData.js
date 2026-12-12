// =============================================================
// 📁 src/sections/07-contact/contactData.js
// =============================================================
// DIISI OLEH: Tim Contact Section
// DESKRIPSI: Data untuk section kontak — form, opsi topik, dan FAQ.
//
// ✅ TUGAS KALIAN:
//   1. Isi `formEndpoint` jika sudah memakai Formspree / Web3Forms
//      (biarkan `null` untuk memakai fallback kirim via aplikasi email)
//   2. Perbarui daftar FAQ sesuai informasi terbaru KPM
// =============================================================

import { divisionsData } from "../03-divisions/divisionsData";

export const contactData = {
  sectionLabel: "Kontak",
  sectionTitle: "Terhubung dengan KPM",
  sectionDescription:
    "Punya pertanyaan seputar pendaftaran anggota baru, kegiatan belajar, atau rencana kolaborasi kampus? Kirimkan pesan atau hubungi kami langsung.",

  // Endpoint Formspree / Web3Forms (opsional).
  // Jika `null`, form akan membuka draft email ke alamat resmi KPM.
  formEndpoint: null,

  // Pilihan topik pesan di form
  topicOptions: [
    "Pendaftaran Anggota Baru",
    "Tanya Divisi & Kelas Belajar",
    "Kolaborasi & Event Kampus",
    "Pertanyaan Umum",
  ],

  // Opsi divisi disinkronkan otomatis dari divisionsData
  divisionOptions: divisionsData.divisions.map((division) => division.name),

  // Info tambahan di kartu kontak langsung
  availabilityNote: "Terbuka untuk mahasiswa lintas angkatan dan jurusan di Universitas Majalengka.",

  // Pesan sukses setelah form terkirim
  successMessage:
    "Pesan kamu siap dikirim. Jika jendela email tidak terbuka otomatis, kamu bisa menyalin alamat email di samping.",

  // FAQ — Pertanyaan yang Sering Ditanyakan
  faqs: [
    {
      id: 1,
      question: "Apakah harus sudah mahir coding untuk bergabung?",
      answer:
        "Tidak. KPM terbuka untuk pemula yang baru mulai belajar dari nol maupun mahasiswa yang sudah punya pengalaman dan ingin berkolaborasi dalam proyek.",
    },
    {
      id: 2,
      question: "Apakah mahasiswa di luar prodi Informatika boleh ikut?",
      answer:
        "Boleh. Selama kamu mahasiswa Universitas Majalengka dan punya minat belajar pemrograman, desain UI/UX, atau teknologi digital, kamu bisa bergabung.",
    },
    {
      id: 3,
      question: "Apakah ada biaya pendaftaran untuk menjadi anggota?",
      answer:
        "Tidak ada biaya pendaftaran. Kegiatan belajar rutin dan sharing session internal KPM gratis untuk seluruh anggota.",
    },
    {
      id: 4,
      question: "Bagaimana jika organisasi atau komunitas lain ingin berkolaborasi?",
      answer:
        "Silakan kirim pesan melalui form dengan memilih topik Kolaborasi & Event Kampus, atau hubungi langsung via email resmi KPM.",
    },
  ],
};
