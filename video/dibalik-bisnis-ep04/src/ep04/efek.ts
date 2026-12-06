import { adegan, fr, MULAI_ADEGAN } from "./waktu";

/**
 * Penempatan efek suara Ep04 (public/sfx/*.wav, dibuat sfx/buat_sfx.py — sintesis kode, tanpa rekaman pihak lain).
 * Waktu = nomor potongan kalimat k (sama dengan animasi t(k)) + geser (frame), jadi ikut rekaman narasi.
 * k = -1 → awal adegan; k = -2 → akhir suara potongan terakhir adegan.
 * Volume di bawah narasi: suara pemilik harus tetap paling jelas.
 */
type Nama =
  | "kaching" | "whoosh" | "hantam" | "cap" | "pop" | "retak" | "alarm" | "ricuh" | "ding" | "data" | "centang"
  | "naik" | "kertas" | "tanya" | "notif" | "geser" | "kerumunan" | "glitch" | "ketik";

/** [adegan (0–5), potongan k, geser frame, bunyi, volume] */
type Baris = [number, number, number, Nama, number];

const P = 0.22;
const BARIS: Baris[] = [
  // 01 — Hook
  [0, 0, 10, "hantam", 0.3], // VS
  [0, 1, 18, "pop", P], // LUPA?
  [0, 2, -3, "whoosh", 0.3], // masuk layar game
  [0, 3, 6, "alarm", 0.18], // area menara
  [0, 4, 0, "ding", 0.28], // +1 KILL
  [0, 4, 22, "retak", 0.35], // KALAH
  [0, 5, -3, "whoosh", 0.3], // kembali ke toko
  [0, 5, 0, "hantam", 0.25],
  [0, 6, 0, "pop", P], // gelembung
  [0, 7, 0, "pop", P],
  [0, 8, 0, "cap", 0.4], // DAGANG APA DENDAM?
  // 02 — Perang harga
  [1, -1, 0, "whoosh", 0.26],
  [1, 1, 0, "kertas", 0.25], // papan harga
  [1, 2, 0, "pop", P], // modal
  [1, 3, 0, "kaching", 0.3], // 9.500 + PROMO
  [1, 3, 4, "cap", 0.25],
  [1, 4, 0, "kaching", 0.3], // 9.000
  [1, 4, 4, "cap", 0.25],
  [1, 5, 0, "kaching", 0.3], // 8.500
  [1, 6, 0, "kerumunan", 0.35], // rame
  [1, 7, 0, "centang", 0.25],
  [1, 7, 8, "centang", 0.22],
  [1, 8, -2, "whoosh", 0.22], // Pemilik toko?
  [1, 9, 0, "cap", 0.4], // KERJA BAKTI
  // 03 — Ilmu
  [2, -1, 0, "whoosh", 0.24],
  [2, 1, 0, "centang", 0.22],
  [2, 1, 8, "centang", 0.22],
  [2, 3, 0, "data", 0.28], // tabel
  [2, 4, 4, "cap", 0.3], // MERUGIKAN BERDUA
  [2, 5, -2, "whoosh", 0.22],
  [2, 7, 0, "ding", 0.28], // Game Theory
  [2, 8, 0, "ding", 0.28], // Prisoner's Dilemma
  [2, 9, 0, "pop", P],
  [2, 10, 0, "pop", P],
  // 04 — Filosofi (sedikit efek, suasana tenang)
  [3, 1, 0, "kertas", 0.22],
  [3, 6, 30, "retak", 0.25], // coret "bikin toko sebelah bangkrut"
  [3, 7, 0, "hantam", 0.22], // TUJUAN LO: CARI UANG
  // 05 — Solusi
  [4, -1, 0, "whoosh", 0.22],
  [4, 2, 0, "pop", P],
  [4, 3, 0, "pop", P],
  [4, 4, 0, "pop", P],
  [4, 5, 0, "data", 0.25],
  [4, 7, 0, "naik", 0.25], // grid barang
  [4, 7, 40, "cap", 0.3], // 4×
  [4, 8, 0, "ding", 0.25],
  [4, 9, 10, "centang", 0.22],
  [4, 9, 22, "centang", 0.22],
  [4, 9, 34, "centang", 0.22],
  [4, 10, 0, "cap", 0.3],
  [4, 11, 0, "data", 0.25], // panel simulasi
  [4, 12, 0, "ding", 0.28], // Decision Support System
  // 06 — Tantangan + penutup
  [5, -1, 0, "kertas", 0.25],
  [5, 2, 4, "alarm", 0.16],
  [5, 3, -2, "whoosh", 0.22],
  [5, 5, -6, "retak", 0.3],
  [5, 5, 0, "cap", 0.35], // KOMPETISI YANG SALAH
  [5, 6, -4, "whoosh", 0.22],
  [5, 8, 14, "hantam", 0.3], // tipografi PRASARA di layar hitam
];

/** Pengali volume per jenis (sama dengan Ep01/Ep02, hasil ukur campuran). */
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
