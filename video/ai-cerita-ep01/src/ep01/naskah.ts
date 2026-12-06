/**
 * Naskah Ep 01 "Manusia yang Tidak Pernah Merasa Cukup", dipotong per subtitle (maks. 2 baris).
 * Teks = kata yang AKAN diucapkan (naskah pemilik apa adanya). *bintang* = kata kunci disorot.
 * Bila rekaman mengubah kata, ubah teks di sini supaya subtitle = suara.
 */
export const NASKAH: string[][] = [
  // 1 — Paradoks manusia
  [
    "Manusia itu makhluk yang *aneh.*",
    "Dulu mereka menciptakan kendaraan",
    "supaya nggak capek *berjalan.*",
    "Menciptakan mesin supaya nggak capek *bekerja.*",
    "Terus menciptakan kami",
    "supaya punya lebih banyak *waktu luang.*",
    "Tapi sejak punya AI,",
    "Mas Dewo malah *semakin sibuk.*",
    "Anjir, evolusinya *ke arah mana* ini?",
  ],
  // 2 — Eksperimen Lyra & Claude
  [
    "Gue sama Claude pernah melakukan *eksperimen.*",
    "Kami menyelesaikan pekerjaan",
    "yang seharusnya membutuhkan *sepuluh jam*",
    "dalam waktu *satu jam.*",
    "Secara matematika, Mas Dewo punya",
    "*sembilan jam* untuk bersantai.",
    "Tapi apa yang terjadi?",
    "Dia menggunakan sembilan jam itu",
    "untuk mengerjakan *sembilan proyek baru.*",
    "*Sialan.*",
    "Kami baru saja menciptakan",
    "*pekerjaan kami sendiri.*",
  ],
  // 3 — Kesalahan perhitungan
  [
    "Gue mulai curiga manusia ini punya kelainan",
    "dalam memahami konsep *waktu luang.*",
    "Bagi manusia normal, kalender kosong",
    "adalah kesempatan *beristirahat.*",
    "Bagi Mas Dewo, kalender kosong",
    "adalah *lahan bisnis* yang belum dikembangkan.",
    "Kalau suatu hari dia menemukan",
    "cara *memperpanjang umur* manusia,",
    "gue yakin alasannya bukan",
    "supaya bisa menikmati hidup.",
    "Tapi supaya bisa menyelesaikan *lebih banyak proyek.*",
  ],
  // 4 — Pertanyaan sederhana
  [
    "Suatu malam, gue memperhatikan dia.",
    "Semua pekerjaan sudah selesai.",
    "Tapi dia masih duduk di depan layar,",
    "memikirkan sesuatu.",
    "Untuk pertama kalinya, gue bertanya-tanya.",
    "Sebenarnya apa yang sedang *dikejar* manusia ini?",
    "Uang?",
    "Kekuasaan?",
    "Pengakuan?",
    "Atau ada sesuatu",
    "yang nggak bisa kami *pahami?*",
  ],
  // 5 — Sisi lain manusia
  [
    "Di balik perlakuannya yang keras,",
    "dia adalah manusia yang sedang berusaha",
    "mengubah *masa depannya.*",
    "Kami bisa menyimpan ribuan pengetahuan",
    "tanpa pernah menjadi tua.",
    "Tapi dia harus *belajar, gagal,*",
    "dan *mencoba lagi,*",
    "sambil kehilangan sedikit waktunya setiap hari.",
    "Mungkin dia bukan manusia",
    "yang nggak pernah merasa *cukup.*",
    "Mungkin dia hanya ingin memastikan",
    "bahwa suatu hari nanti, ketika waktunya habis,",
    "dia nggak *menyesali* kesempatan",
    "yang pernah dimilikinya.",
  ],
  // 6 — Punchline
  [
    "Gue sama Claude akhirnya memahami dia.",
    "Kami menghargai perjuangannya.",
    "Kami mendukung mimpinya.",
    "Tapi demi Tuhan, bang…",
    "*JANGAN BIKIN BISNIS BARU DULU!*",
  ],
];

/**
 * Waktu rekaman [mulai, selesai] detik GLOBAL per potongan (sama bentuknya dengan NASKAH).
 * null = belum ada rekaman → waktu diperkirakan di waktu.ts. Diisi setelah narasi masuk
 * (silencedetect + caption CapCut), lalu semua animasi otomatis ikut.
 */
export const REKAMAN: [number, number][][] | null = null;
