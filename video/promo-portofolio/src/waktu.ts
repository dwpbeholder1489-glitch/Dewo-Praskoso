// Semua waktu dalam frame (30 fps). Musik 120 BPM: 1 ketukan = 15 frame, 1 birama = 60 frame.
export const TOTAL = 1800;
export const MULAI = { chat: 0, kenalan: 210, prasara: 330, undangan: 780, hunian: 900, revisi: 1020, cari: 1140, tim: 1380, kata: 1560, ajakan: 1650 };
export const CHAT = [
  { f: 6, kiri: true, teks: 'Eh, kamu kenal orang yang bisa bikin website?' },
  { f: 60, kiri: false, teks: 'Kenal.' },
  { f: 90, kiri: true, teks: 'Sekalian aplikasi sama animasi, bisa?' },
  { f: 135, kiri: false, teks: 'Bisa. Orangnya sama.' },
  { f: 165, kiri: true, teks: 'Siapa?' },
];
export const LANGKAH = [360, 480, 555, 630, 705]; // PRASARA: judul, kasir, stok, kas, laba
export const KATA = [1560, 1575, 1590, 1605, 1620];
