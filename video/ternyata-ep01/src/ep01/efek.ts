import { NASKAH } from "./naskah";
import { adegan, fr, MULAI_ADEGAN } from "./waktu";

/**
 * Efek suara Ep01 (public/sfx/*.wav, dibuat sfx/buat_sfx.py — sintesis kode, tanpa rekaman pihak lain).
 * Waktu = potongan kalimat k (sama dengan animasi t(k)) + geser (frame); k = -1 → awal adegan.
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
  [0, 0, 60, "pop", P], // Rp30.000
  [0, 1, -3, "whoosh", 0.25], // masuk layar HP
  [0, 1, 76, "kaching", 0.32], // BELI → berhasil
  [0, 2, 6, "centang", 0.22], // perut bisa kompromi
  [0, 3, -3, "pop", P], // dompet kaget
  [0, 4, 2, "retak", 0.3], // nggak bisa
  // 02 — Konflik
  [1, 0, 6, "glitch", 0.25], // hologram muncul
  [1, 0, 39, "pop", P], // uang beneran
  [1, 1, -3, "whoosh", 0.26], // arena
  [1, 2, 2, "pop", P],
  [1, 2, 45, "ding", 0.25], // skin keren berkilau
  [1, 3, 4, "cap", 0.35], // KALAH
  [1, 3, 14, "cap", 0.3],
  [1, 5, 0, "pop", P],
  [1, 5, 42, "pop", P],
  [1, 6, 4, "pop", P],
  // 03 — Fakta
  [2, 0, 6, "tanya", 0.3],
  [2, 1, 4, "glitch", 0.3], // piksel pecah
  [2, 1, 45, "whoosh", 0.22], // piksel terbang
  [2, 2, 51, "ding", 0.3], // Perceived Value
  [2, 4, -3, "whoosh", 0.22], // timbangan
  [2, 4, 36, "pop", P],
  [2, 4, 60, "pop", P],
  [2, 6, 72, "geser", 0.3], // timbangan condong
  [2, 8, 48, "kaching", 0.25], // nilai ekonomi
  [2, 9, 4, "pop", P],
  [2, 9, 48, "centang", 0.25],
  // 04 — Filosofi
  [3, 0, 10, "pop", P],
  [3, 0, 20, "pop", P],
  [3, 0, 30, "pop", P],
  [3, 1, 4, "hantam", 0.22], // Butuh ≠
  [3, 2, -3, "whoosh", 0.22], // POV HP
  [3, 4, 4, "glitch", 0.2], // layar jadi pantulan diri
  [3, 7, 30, "kaching", 0.22], // koin jatuh
  // 05 — Solusi
  [4, 0, 27, "whoosh", 0.3], // sapuan ke dua toko
  [4, 1, 6, "pop", P],
  [4, 2, 4, "centang", 0.2],
  [4, 2, 39, "centang", 0.2],
  [4, 3, 36, "centang", 0.2],
  [4, 4, -3, "data", 0.25], // pola belanja
  [4, 4, 66, "ding", 0.22], // dibeli ulang
  [4, 5, 14, "pop", P], // minggu promo
  [4, 6, 16, "pop", P],
  [4, 7, 6, "centang", 0.22],
  [4, 7, 18, "centang", 0.22],
  [4, 7, 30, "centang", 0.22],
  [4, 8, 39, "ding", 0.3], // Customer Analytics
  [4, 10, 15, "tanya", 0.28],
  [4, 11, 8, "pop", P], // gelembung pemilik
  [4, 11, 39, "pop", P],
  // 06 — Trigger
  [5, 1, 39, "pop", P], // Produk?
  [5, 2, 2, "pop", P], // Harga?
  [5, 2, 30, "pop", P], // Pengalaman?
  [5, 4, -6, "whoosh", 0.2], // layar hitam
  [5, 7, 8, "hantam", 0.3], // PRASARA
];

/** Pengali volume per jenis (sama dengan seri sebelumnya, hasil ukur campuran). */
const ATUR: Partial<Record<Nama, number>> = {
  hantam: 0.55, ding: 0.65, kaching: 0.6, tanya: 0.55, retak: 0.7, cap: 0.75, alarm: 0.85,
};

export type Efek = { nama: Nama; dari: number; volume: number };

export const EFEK: Efek[] = BARIS.filter(([a, k, , , v]) => v > 0 && k < NASKAH[a].length).map(([a, k, geser, nama, volume]) => {
  const ad = adegan(a);
  const lokal = k === -1 ? 0 : ad.t(k);
  return { nama, dari: Math.max(0, fr(MULAI_ADEGAN[a]) + lokal + geser), volume: +(volume * (ATUR[nama] ?? 1)).toFixed(3) };
}).sort((x, y) => x.dari - y.dari);
