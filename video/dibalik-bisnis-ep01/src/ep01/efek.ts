import { adegan, fr, MULAI_ADEGAN } from "./waktu";

/**
 * Penempatan efek suara (public/sfx/*.wav, dibuat oleh sfx/buat_sfx.py — sintesis kode, tanpa rekaman pihak lain).
 * Waktu = nomor potongan kalimat k (sama dengan animasi t(k)) + geser (frame), jadi ikut rekaman narasi.
 * Volume sengaja di bawah narasi: suara pemilik harus tetap paling jelas.
 */
type Nama =
  | "kaching" | "whoosh" | "hantam" | "cap" | "pop" | "scratch" | "retak" | "detak_jam" | "mundur"
  | "alarm" | "ricuh" | "ding" | "data" | "centang" | "naik" | "kertas" | "tanya";

/** [adegan (0–6), potongan k (-1 = awal adegan), geser frame, bunyi, volume] */
type Baris = [number, number, number, Nama, number];

const P = 0.22; // pop standar
const BARIS: Baris[] = [
  // 01 — Kas kosong
  [0, 1, 0, "pop", 0.3], // pil "Bayar supplier?"
  [0, 2, 0, "pop", P], // gelembung "Ini bisnis atau sulap?"
  [0, 4, 0, "kaching", 0.32], // KA-CHING ×3 "kasir bunyi terus"
  [0, 4, 9, "kaching", 0.24],
  [0, 4, 18, "kaching", 0.3],
  [0, 5, 0, "hantam", 0.5], // smash cut "tagihan datang"
  [0, 5, 10, "cap", 0.4], // KAS: HAMPIR KOSONG
  ...[0, 4, 8, 12, 16].map((g): Baris => [0, 6, g, "pop", 0.16]), // simbol matematika
  [0, 7, -4, "scratch", 0.2], // freeze frame
  [0, 7, 2, "hantam", 0.38], // DUITNYA KE MANA?
  // 02 — Tersangka pertama
  [1, -1, 0, "whoosh", 0.28],
  [1, -1, 2, "cap", 0.4], // PLOT TWIST
  [1, 1, 0, "whoosh", 0.18], // kaca pembesar
  [1, 2, 0, "pop", P],
  [1, 3, 6, "pop", 0.26], // kardus mi
  [1, 4, 6, "pop", 0.26], // minyak goreng
  [1, 5, 6, "pop", 0.26], // janji pelanggan
  [1, 6, 0, "pop", P],
  [1, 7, 6, "kertas", 0.35], // kalender berlari
  [1, 7, 33, "kertas", 0.3],
  [1, 8, 0, "whoosh", 0.22], // tumpukan kardus
  [1, 9, 14, "hantam", 0.32], // tagihan listrik menabrak
  [1, 9, 18, "cap", 0.3], // MODAL TERTAHAN
  // 03 — Angka yang menipu mata
  [2, -1, 0, "whoosh", 0.28],
  [2, 1, 0, "pop", P], // batang penjualan
  [2, 2, 0, "pop", P], // modal
  [2, 3, 0, "pop", 0.26], // laba kotor
  [2, 4, 0, "pop", P], // kasbon
  [2, 5, 0, "pop", P], // kas
  [2, 6, 0, "pop", P],
  [2, 6, 6, "pop", P],
  [2, 8, 0, "cap", 0.45], // KAS −Rp2.000.000
  [2, 9, 0, "pop", 0.18],
  [2, 10, 0, "hantam", 0.35], // OMZET = UANG?
  [2, 10, 6, "retak", 0.42],
  [2, 11, 0, "hantam", 0.42], // OMZET ≠ KAS
  [2, 12, 0, "whoosh", 0.22],
  [2, 13, -6, "pop", P], // "Lacak tiap malam?"
  // 04 — Setiap rupiah punya jejak
  [3, -1, 0, "whoosh", 0.28],
  [3, 1, 0, "pop", P], // kartu lacak paket
  ...[8, 16, 24].map((g): Baris => [3, 1, g, "centang", 0.26]),
  ...[8, 16, 24].map((g): Baris => [3, 2, g, "centang", 0.26]),
  [3, 3, 0, "data", 0.26], // jejak → STOK
  [3, 4, 0, "data", 0.26], // jejak → PIUTANG
  [3, 5, 0, "data", 0.26], // jejak → KAS
  [3, 6, 0, "pop", 0.26], // 1 transaksi → 3 catatan
  [3, 7, 0, "ding", 0.3], // layar sistem
  [3, 8, 0, "pop", P], // istilah
  [3, 9, -3, "scratch", 0.3], // TAPI TUNGGU…
  [3, 9, 2, "hantam", 0.2],
  [3, 10, 0, "naik", 0.14], // sudah terjadi → bakal terjadi?
  // 05 — Masalah dari masa depan
  [4, -1, 0, "whoosh", 0.28],
  [4, 0, 6, "pop", P], // 12 bungkus
  [4, 1, 0, "detak_jam", 0.5], // hitung mundur stok
  [4, 1, 0, "pop", 0.18],
  [4, 2, 0, "pop", 0.18],
  [4, 4, 0, "hantam", 0.32], // RAK KOSONG
  [4, 5, 0, "pop", 0.26], // pelanggan pindah
  [4, 6, -4, "mundur", 0.22], // ◀◀ MUNDUR
  [4, 8, 0, "ding", 0.3], // layar Saran Belanja
  [4, 10, 0, "centang", 0.3], // ditandai sebelum habis
  [4, 11, 0, "pop", P], // istilah reorder point
  [4, 12, 0, "cap", 0.45], // DETEKSI SEBELUM TERLAMBAT
  // 06 — Bukan cuma alarm
  [5, -1, 0, "whoosh", 0.28],
  [5, 1, 0, "alarm", 0.12], // stok kritis
  [5, 2, 0, "alarm", 0.12], // kasbon telat
  [5, 3, 0, "alarm", 0.12], // tagihan besok
  [5, 4, 0, "ricuh", 0.14], // PUSING!
  [5, 5, -2, "whoosh", 0.25], // diurutkan
  [5, 5, 4, "ding", 0.3], // layar Tindak Lanjut
  [5, 6, 0, "centang", 0.28], // 1. beli barang
  [5, 7, 0, "centang", 0.28], // 2. tagih pelanggan
  [5, 8, 0, "centang", 0.28], // 3. periksa transaksi
  [5, 9, 0, "pop", 0.26], // Decision Support
  ...[0, 5, 10].map((g): Baris => [5, 10, g, "pop", 0.18]), // pilihan tindakan
  [5, 10, 24, "centang", 0.3], // tindakan pertama dipilih
  [5, 11, 0, "pop", 0.18],
  // 07 — Misteri berikutnya
  [6, -1, 0, "whoosh", 0.28],
  [6, 1, 0, "data", 0.22], // STOK & KAS
  [6, 1, 4, "ding", 0.22], // kartu skor
  [6, 2, 0, "data", 0.22], // PIUTANG & PELANGGAN
  [6, 3, 0, "data", 0.22], // RISIKO
  [6, 4, 0, "pop", P], // business intelligence
  ...[0, 6, 12].map((g): Baris => [6, 5, g, "pop", 0.18]), // simpul "?"
  [6, 7, 0, "tanya", 0.3], // pertanyaan penutup
];

/** Pengali volume per jenis bunyi — hasil ukur campuran (efek tidak boleh lebih keras dari suara pemilik saat bicara). */
const ATUR: Partial<Record<Nama, number>> = {
  hantam: 0.55, ding: 0.65, kaching: 0.6, scratch: 0.6, mundur: 0.65, tanya: 0.55, retak: 0.7, cap: 0.75, alarm: 0.85,
};

export type Efek = { nama: Nama; dari: number; volume: number };

/** Daftar efek dengan frame global, diurutkan. */
export const EFEK: Efek[] = BARIS.map(([a, k, geser, nama, volume]) => {
  const awal = fr(MULAI_ADEGAN[a]);
  const lokal = k < 0 ? 0 : adegan(a).t(k);
  return { nama, dari: Math.max(0, awal + lokal + geser), volume: +(volume * (ATUR[nama] ?? 1)).toFixed(3) };
}).sort((x, y) => x.dari - y.dari);
