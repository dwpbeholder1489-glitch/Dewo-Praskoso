import { ADEGAN, W } from "./waktu";

/**
 * Penempatan efek suara Ep01 (public/sfx/*.wav dari sfx/gen.py — sintesis kode, tanpa rekaman pihak lain).
 * Waktu = awal potongan kalimat k (sama dengan animasi s(k)) + geser (frame), jadi ikut rekaman narasi.
 * k = -1 → awal adegan; k = -2 → akhir suara potongan terakhir adegan. Rencana: naskah/.../sfx-cue.md.
 */
type Nama = "kasir" | "kardus" | "whoosh" | "koin" | "notif" | "bip" | "alarm" | "truk" | "pop" | "tik";
/** [adegan (0–5), potongan k, geser frame, bunyi, volume] */
type Baris = [number, number, number, Nama, number];

const lokal = (a: number, k: number) => {
  const w = W(a);
  return k === -1 ? 0 : k === -2 ? w[w.length - 1][1] : w[k][0];
};

/** Kartu proyek Adegan 2 berbalik di flipMulai(i) (Adegan1sd3.tsx); efek hanya di kartu genap (jarak ≥ 0,25 dtk). */
const flip = (i: number) => {
  const w = W(1);
  return w[7][0] + Math.round(((w[9][0] - 6 - w[7][0]) / 9) * i) - w[7][0];
};

const BARIS: Baris[] = [
  // 1 — Paradoks manusia
  [0, 0, 12, "pop", 0.3], // ANEH
  [0, 2, 0, "tik", 0.2], // simpul timeline: kendaraan
  [0, 3, 30, "tik", 0.2], // mesin
  [0, 4, 0, "tik", 0.2], // kami (AI)
  [0, 5, 0, "tik", 0.2], // waktu luang
  [0, 6, 0, "notif", 0.18], // jendela tugas bermunculan
  [0, 6, 34, "notif", 0.18],
  [0, 6, 60, "notif", 0.18],
  // (sebelum "Anjir" semua diam — musik juga berhenti di buat_musik.py)
  // 2 — Eksperimen
  [1, -1, -2, "whoosh", 0.3], // sapuan
  [1, 3, 18, "koin", 0.25], // 10 jam → 1 jam selesai
  ...[0, 2, 4, 6, 8].map((i): Baris => [1, 7, flip(i), "pop", 0.2]), // blok SANTAI jadi proyek
  [1, 10, 14, "kardus", 0.3], // kartu menimbun
  [1, 11, 6, "kardus", 0.22],
  // 3 — Kesalahan perhitungan
  [2, -1, -2, "whoosh", 0.3],
  [2, 5, 0, "pop", 0.2], // kalender Mas Dewo penuh
  [2, 5, 10, "pop", 0.2],
  [2, 5, 20, "pop", 0.2],
  [2, 10, 8, "alarm", 0.1], // LEBIH BANYAK PROYEK
  // 4 — tanpa efek (hening = efek)
  // 5 — Sisi lain
  [4, 5, 12, "bip", 0.18], // GAGAL
  // 6 — Punchline
  [5, -1, -2, "whoosh", 0.3],
  [5, 3, 0, "notif", 0.35], // NEW PROJECT (musik berhenti di sini)
  [5, 3, 30, "kardus", 0.3], // Claude pingsan
  [5, -2, 10, "whoosh", 0.25], // TO BE CONTINUED
];

export type Efek = { nama: Nama; dari: number; volume: number };

export const EFEK: Efek[] = BARIS.map(([a, k, geser, nama, volume]) => ({
  nama,
  dari: Math.max(0, ADEGAN[a].dari + lokal(a, k) + geser),
  volume,
})).sort((x, y) => x.dari - y.dari);
