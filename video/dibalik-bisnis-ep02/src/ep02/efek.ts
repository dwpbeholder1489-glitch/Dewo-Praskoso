import { adegan, fr, MULAI_ADEGAN } from "./waktu";

/**
 * Penempatan efek suara Ep02 (public/sfx/*.wav, dibuat sfx/buat_sfx.py — sintesis kode, tanpa rekaman pihak lain).
 * Waktu = nomor potongan kalimat k (sama dengan animasi t(k)) + geser (frame), jadi ikut rekaman narasi.
 * k = -1 → awal adegan; k = -2 → akhir suara potongan terakhir adegan (kartu penutup).
 * Volume di bawah narasi: suara pemilik harus tetap paling jelas.
 */
type Nama =
  | "kaching" | "whoosh" | "hantam" | "cap" | "pop" | "retak" | "alarm" | "ricuh" | "ding" | "data" | "centang"
  | "naik" | "kertas" | "tanya" | "notif" | "geser" | "kerumunan" | "glitch" | "ketik";

/** [adegan (0–6), potongan k, geser frame, bunyi, volume] */
type Baris = [number, number, number, Nama, number];

const P = 0.22;
const BARIS: Baris[] = [
  // 01 — Hook
  [0, 1, 0, "pop", 0.26], // kotak kue
  [0, 2, 0, "pop", P], // MASUK FYP
  ...[0, 7, 14, 21, 28].map((g): Baris => [0, 2, g, "notif", 0.2]), // komentar pembeli
  [0, 3, 0, "whoosh", 0.2], // pedagang ikut jualan
  [0, 4, -4, "whoosh", 0.28], // HP berita
  [0, 4, 8, "ding", 0.25],
  [0, 7, -6, "geser", 0.4], // swipe ke berita Desember
  [0, 8, -8, "whoosh", 0.32], // kamera menembus layar
  [0, 8, 0, "kerumunan", 0.45],
  [0, 8, 10, "cap", 0.35], // SEMUA NGEJAR CUAN
  [0, 10, -2, "glitch", 0.3], // SIAPA UNTUNG DARI SIAPA?
  [0, 10, 0, "hantam", 0.35],
  // 02 — Realitas (simulasi)
  [1, -1, 0, "whoosh", 0.26],
  [1, 1, 0, "pop", P], // borong 500
  [1, 2, 0, "pop", P], // ambil 100
  [1, 3, 0, "kertas", 0.3], // minggu 1
  ...[0, 9, 18, 27, 36, 45, 54, 63].map((g, i): Baris => [1, 3, g, "notif", +(0.2 - i * 0.015).toFixed(3)]), // notifikasi memudar
  [1, 4, 0, "kertas", 0.3], // minggu 3
  [1, 5, 0, "centang", 0.3], // modal udah muter
  [1, 6, 0, "pop", 0.18], // 0 notifikasi
  [1, 8, 0, "cap", 0.4], // KOLEKTOR BARANG VIRAL
  // 03 — Membongkar
  [2, -1, 0, "whoosh", 0.26],
  [2, 1, 0, "pop", P],
  [2, 2, 0, "hantam", 0.3], // ≠
  [2, 3, -10, "whoosh", 0.3], // menembus rak
  [2, 3, 0, "data", 0.24], // batang 50
  [2, 4, 0, "data", 0.22], // 30
  [2, 5, 0, "data", 0.2], // 15
  [2, 7, 0, "pop", P], // ada yang berubah
  [2, 8, 0, "hantam", 0.3], // udah numpuk
  [2, 8, 8, "cap", 0.35],
  [2, 10, 0, "pop", P], // tandanya sudah di sini
  // 04 — Solusi
  [3, -1, 0, "whoosh", 0.26],
  [3, 0, 6, "data", 0.22], // partikel dari kasir
  [3, 1, 0, "data", 0.22],
  [3, 2, 0, "naik", 0.14], // pola terbaca
  [3, 3, 0, "pop", P],
  [3, 4, 0, "pop", P],
  [3, 5, 0, "pop", 0.26], // kurangi belanja
  [3, 6, 0, "ding", 0.3], // Demand Forecasting
  [3, 7, 0, "whoosh", 0.22], // layar sistem
  [3, 7, 14, "pop", P],
  [3, 8, 0, "centang", 0.28],
  [3, 10, 0, "ketik", 0.3], // ribuan produk dihitung
  [3, 11, 0, "ricuh", 0.12],
  // 05 — Plot twist
  [4, -1, 0, "whoosh", 0.26],
  [4, 1, 0, "data", 0.24], // stok
  [4, 2, 0, "data", 0.24], // pola
  [4, 3, 0, "data", 0.24], // pembelian
  [4, 4, 0, "alarm", 0.12], // tidak normal
  [4, 4, 16, "alarm", 0.1],
  [4, 5, 0, "ding", 0.3], // layar peringatan
  [4, 6, 0, "pop", 0.26], // Business Intelligence
  [4, 7, 0, "whoosh", 0.22], // dua toko
  [4, 8, 0, "pop", P], // borong lagi
  [4, 8, 8, "centang", 0.28], // kurangi belanja
  [4, 9, 6, "hantam", 0.28], // ≠
  [4, 10, 0, "pop", P],
  // 06 — Pertanyaan
  [5, -1, 0, "whoosh", 0.26],
  [5, 0, 4, "data", 0.2],
  [5, 1, 4, "kaching", 0.22], // duitnya?
  [5, 2, 4, "data", 0.2],
  [5, 3, 0, "naik", 0.16], // nyambung
  [5, 3, 6, "cap", 0.35], // SATU SISTEM?
  // 07 — Ending
  [6, -1, 0, "whoosh", 0.24],
  [6, 1, 0, "kertas", 0.28], // catatan penjualan
  [6, 2, 0, "pop", P],
  [6, 3, 0, "pop", P],
  [6, 4, 0, "pop", P],
  [6, 5, 0, "hantam", 0.28], // susah dijawab?
  [6, 7, 0, "hantam", 0.26], // ≠ mengendalikan
  [6, 8, 0, "ding", 0.28], // jawaban otomatis
  [6, 8, 20, "geser", 0.3],
  [6, 8, 54, "geser", 0.3],
  [6, 9, 0, "whoosh", 0.2], // "Kalau punya sistem kayak gitu"
  [6, 10, 0, "pop", P], // apa yang PERTAMA…
  [6, 11, 0, "ding", 0.28], // Tulis di komentar
  ...[8, 16, 24, 32].map((g): Baris => [6, 11, g, "ketik", 0.16]),
  // penutup PRASARA (hanya bila rekaman tambahannya ada — k12–k15; baris di luar jumlah potongan diabaikan)
  [6, 12, 0, "whoosh", 0.2],
  [6, 13, 0, "retak", 0.35], // coret perusahaan gede
  [6, 13, 6, "centang", 0.28],
  [6, 15, 0, "ding", 0.3], // Komen satu kata: PRASARA
  [6, -2, 14, "tanya", 0.3], // kartu penutup
];

/** Pengali volume per jenis (sama dengan Ep01, hasil ukur campuran). */
const ATUR: Partial<Record<Nama, number>> = {
  hantam: 0.55, ding: 0.65, kaching: 0.6, tanya: 0.55, retak: 0.7, cap: 0.75, alarm: 0.85,
};

export type Efek = { nama: Nama; dari: number; volume: number };

export const EFEK: Efek[] = BARIS.filter(([a, k]) => k < adegan(a).potongan.length).map(([a, k, geser, nama, volume]) => {
  const awal = fr(MULAI_ADEGAN[a]);
  const ad = adegan(a);
  const lokal = k === -1 ? 0 : k === -2 ? ad.s(ad.potongan.length - 1) : ad.t(k);
  return { nama, dari: Math.max(0, awal + lokal + geser), volume: +(volume * (ATUR[nama] ?? 1)).toFixed(3) };
}).sort((x, y) => x.dari - y.dari);
