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
export const REKAMAN: [number, number][][] | null = [
  [[0.13, 1.64], [1.94, 3.72], [3.76, 5.5], [5.74, 8.45], [8.85, 10.3], [10.34, 12.53], [12.84, 14.11], [14.15, 15.69], [15.95, 18.35]],
  [[18.7, 21.14], [21.63, 22.77], [22.81, 24.67], [24.91, 26.11], [26.39, 27.61], [27.65, 29.99], [30.44, 32.19], [32.63, 34.34], [34.38, 36.05], [36.4, 36.93], [37.26, 38.7], [38.74, 39.78]],
  [[40.0, 42.84], [42.88, 44.87], [45.01, 47.45], [47.49, 48.91], [49.29, 51.0], [51.04, 53.06], [53.31, 55.47], [55.51, 57.2], [57.42, 58.91], [58.95, 60.41], [60.86, 63.62]],
  [[64.1, 66.52], [66.9, 68.42], [68.86, 71.15], [71.31, 72.39], [72.68, 75.04], [75.29, 78.08], [78.57, 79.06], [79.39, 80.31], [80.83, 81.59], [81.98, 82.88], [83.06, 85.01]],
  [[85.45, 87.17], [87.46, 89.76], [89.8, 90.91], [91.23, 93.39], [93.43, 95.11], [95.47, 97.3], [97.34, 98.4], [98.79, 102.26], [102.6, 103.99], [104.03, 105.72], [106.07, 107.4], [107.44, 109.96], [110.24, 111.8], [111.84, 112.94]],
  [[113.45, 115.36], [115.77, 117.31], [117.59, 118.95], [119.5, 121.33], [121.71, 124.04]],
];
