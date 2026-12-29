import { a, kata, m, TUTUP } from "./naskah";

/** Jalur kamera tiap shot, satuan meter Blender (x kanan, y menjauh, z atas). Dipakai Blender (latar DAN motor, lewat alat/jalur.mjs) dan Remotion. */
export type V3 = [number, number, number];
type K = { f: number; p: V3; t: V3; lens: number };
type Kam = { p: V3; t: V3; lens: number };
export type Shot = { nama: string; set: string; f0: number; f1: number; langkah: number; k: K[]; ayun: number; fungsi?: (q: number) => Kam };
const S = (nama: string, set: string, f0: number, f1: number, langkah: number, k: [number, V3, V3, number][], ayun = 1): Shot => ({ nama, set, f0, f1, langkah, ayun, k: k.map(([q, p, t, lens]) => ({ f: f0 + q * (f1 - f0), p, t, lens })) });
const F = (nama: string, set: string, f0: number, f1: number, langkah: number, fungsi: (q: number) => Kam, ayun = 0.6): Shot => ({ nama, set, f0, f1, langkah, ayun, k: [], fungsi });
const R = Math.PI / 180;
const GP = kata("geprek", "ayam") - 4;
/** motor geprek melaju ke kanan 4,6 m/dtk mulai x 12; kamera ikut di sampingnya (l = frame sejak awal adegan) */
export const xMotor = (l: number) => 12 + (l / 30) * 4.6;
const ikut = (l: number): Kam => { const x = xMotor(l); return { p: [x + 0.5 - l * 0.004, -5.7 + l * 0.003, 0.95], t: [x + 0.05, -1.6, 1.25], lens: 27 }; };
export const SHOT: Shot[] = [
  // kamera mengitari Tanda Tanya, melambat di akhir
  F("curiga", "raya", 0, m("keluar") - 3, 8, (q) => { const e = 1 - (1 - q) ** 1.9; const s = (-215 + 145 * e) * R; const r = 6.6 - 1.2 * e; return { p: [Math.cos(s) * r, Math.sin(s) * r, 1.0 + 0.5 * e], t: [0, 0, 1.75], lens: 26 + 3 * e }; }),
  S("keluar", "raya", m("keluar") - 3, m("makanan") - 3, 12, [[0, [2.4, -6.4, 0.6], [0.1, 0, 1.55], 29], [1, [1.0, -5.6, 0.7], [0, 0, 1.5], 30]]),
  S("makanan", "raya", m("makanan") - 3, m("barang") - 3, 10, [[0, [-3.6, -6.2, 0.8], [-3.2, 0, 1.35], 32], [1, [3.8, -6.2, 0.9], [2.8, 0, 1.35], 32]]),
  S("barang", "raya", m("barang") - 3, m("orang") - 3, 10, [[0, [4.8, -5.4, 1.8], [2.6, 0.4, 1.3], 33], [1, [-3.2, -5.6, 1.6], [-2.4, 0.4, 1.3], 33]]),
  S("orang", "raya", m("orang") - 3, m("lah") - 3, 12, [[0, [0.9, -5.0, 0.6], [0.75, 6, 1.6], 29], [1, [1.0, -5.8, 0.8], [1.1, 4, 1.45], 29]]),
  S("lah", "raya", m("lah") - 3, m("aneh") - 3, 11, [[0, [0.4, -3.4, 1.9], [0, 0, 1.7], 30], [0.3, [0.6, -4.4, 2.6], [0, 0, 1.6], 28], [1, [1.2, -10.4, 12.5], [0, 0.6, 0.3], 27]]),
  S("aneh", "raya", m("aneh") - 3, m("motor") - 3, 14, [[0, [-4.0, -4.6, 0.8], [-1.5, 2.4, 1.35], 32], [1, [3.7, -4.4, 1.0], [1.3, 2.4, 1.35], 32]]),
  S("motor", "raya", m("motor") - 3, a("motor") + 5, 12, [[0, [0.9, -5.6, 0.6], [0, -2, 1.05], 34], [1, [0.6, -5.1, 0.65], [0, -2, 1.05], 34]]),
  // ---------- motor yang sama, muatan berganti: kamera ikut di samping motor
  F("geprek", "raya", a("motor") + 5, GP, 8, (q) => ikut(q * (GP - a("motor") - 5)), 0.8),
  F("geprek2", "raya", GP, m("paket") - 3, 8, (q) => ikut(GP - a("motor") - 5 + q * (m("paket") - 3 - GP)), 0.8),
  S("paket", "peta", m("paket") - 3, m("cita") - 3, 8, [[0, [-3.0, -2.3, 0.85], [-2.35, -0.7, 0.3], 30], [1, [-5.4, -3.6, 2.9], [-1.9, -0.7, 0.05], 29]]),
  S("cita", "peta", m("cita") - 3, m("dulu") - 4, 13, [[0, [-6.0, -3.8, 3.4], [-1.7, -0.8, -0.1], 28], [1, [-7.0, -4.0, 4.2], [-1.4, -0.8, -0.3], 28]]),
  // ---------- dua masalah
  S("dulu", "gang", m("dulu") - 4, m("butuh") - 3, 13, [[0, [-1.4, -9.6, 3.6], [0, 1, 1.5], 25], [1, [0.4, -8.0, 1.5], [0.1, 1, 1.75], 26]]),
  S("butuh", "gang", m("butuh") - 3, m("punya") - 3, 13, [[0, [-2.2, -6.0, 1.2], [-3.3, 1, 1.6], 28], [1, [-3.9, -5.0, 1.1], [-3.4, 1, 1.55], 29]]),
  S("punya", "gang", m("punya") - 3, m("lihat") - 3, 13, [[0, [1.7, -4.9, 0.9], [3.2, 1.0, 1.45], 28], [1, [5.4, -4.6, 1.2], [3.7, 1.0, 1.4], 29]]),
  S("lihat", "gang", m("lihat") - 3, m("satu") - 2, 13, [[0, [0, -11.6, 2.6], [0, 0, 1.9], 24], [1, [0, -10.4, 2.0], [0, 0, 1.8], 24]]),
  S("satu", "gang", m("satu") - 2, m("jodoh") - 3, 13, [[0, [0.9, -5.6, 1.3], [0, -0.8, 1.55], 28], [1, [0.2, -5.0, 1.4], [0, -0.8, 1.55], 28]]),
  S("jodoh", "gangk", m("jodoh") - 3, m("tahun") - 4, 10, [[0, [0.2, -8.6, 1.5], [0, 0, 2.0], 20], [1, [-2.6, -6.4, 1.2], [-2.4, 0, 1.6], 26]]),
  // ---------- 2010
  S("tahun", "kantor", m("tahun") - 4, m("layanan") - 2, 10, [[0, [-0.05, 0.75, 2.15], [-0.05, 2.5, 2.12], 30], [1, [0.1, -1.3, 1.9], [0, 2.5, 1.9], 28]]),
  S("layanan", "kantor", m("layanan") - 2, m("duapuluh") - 3, 13, [[0, [0.9, -3.4, 1.3], [0.1, 1.5, 1.45], 26], [1, [-0.9, -4.2, 1.45], [0.05, 1.5, 1.42], 26]]),
  S("duapuluh", "duapuluh", m("duapuluh") - 3, m("call") - 2, 11, [[0, [-3.4, -5.4, 1.0], [-0.6, 1.2, 1.25], 26], [0.55, [0.6, -7.2, 2.0], [0, 1.6, 1.35], 26], [1, [1.4, -8.0, 4.4], [0, 2.0, 0.9], 25]]),
  S("call", "kantor", m("call") - 2, m("canggih") - 3, 10, [[0, [0.3, -0.9, 1.6], [-0.12, 0.7, 1.02], 30], [1, [-0.12, -0.35, 1.3], [-0.14, 0.7, 1.0], 31]]),
  S("canggih", "kantor", m("canggih") - 3, m("telepon") - 3, 14, [[0, [-0.7, -4.4, 1.45], [0, 0.6, 1.5], 27], [1, [0.6, -3.9, 1.4], [0, 0.6, 1.5], 27]]),
  S("telepon", "gang", m("telepon") - 3, m("mutakhir") - 3, 13, [[0, [-4.6, -4.4, 1.5], [-3.4, 0, 1.6], 28], [1, [-3.0, -4.0, 1.3], [-3.3, 0, 1.6], 28]]),
  S("mutakhir", "kantor", m("mutakhir") - 3, m("capek") - 3, 11, [[0, [0.55, -1.3, 1.1], [-0.1, 0.8, 1.15], 30], [1, [-0.35, -0.6, 1.0], [-0.14, 0.8, 1.08], 31]]),
  S("capek", "kantor", m("capek") - 3, m("nama") - 10, 13, [[0, [1.5, -2.6, 1.6], [0.1, 1.4, 1.35], 26], [1, [-0.5, -2.2, 1.5], [0.1, 1.4, 1.35], 26]]),
  // ---------- pengungkapan
  S("nama", "panggung0", m("nama") - 10, m("gojek") - 2, 18, [[0, [0, -8.4, 1.7], [0, -1.2, 1.5], 27], [1, [0, -6.0, 1.5], [0, -1.2, 1.5], 27]], 0.4),
  S("gojek", "panggung", m("gojek") - 2, m("app") - 3, 12, [[0, [0, -5.6, 1.0], [0, 0.6, 2.4], 24], [0.25, [0.3, -9.2, 1.2], [0, 0.6, 2.4], 25], [1, [-0.5, -9.8, 1.4], [0, 0.6, 2.4], 25]], 0.5),
  // ---------- ponsel jadi kota (kamera ±48° supaya motor mini pas)
  S("app", "kotahp0", m("app") - 3, m("ubah") - 2, 14, [[0, [1.2, -20, 21], [0, -1.6, 0], 24], [1, [-0.6, -17, 19], [0, -0.8, 0], 24]], 0.6),
  S("ubah", "kotahp", m("ubah") - 2, m("tadinya") - 3, 9, [[0, [-0.6, -17, 19], [0, -0.8, 0], 24], [1, [0.8, -13, 14.2], [0, -0.4, 0.3], 26]], 0.6),
  S("tadinya", "kotahp", m("tadinya") - 3, m("pelan") - 3, 13, [[0, [1.0, -10.0, 10.8], [0, 0.2, 0.7], 27], [1, [-1.0, -9.6, 10.4], [0, 0.2, 0.7], 27]], 0.6),
  S("pelan", "kotahp", m("pelan") - 3, m("bayang") - 4, 13, [[0, [-1.2, -10.8, 11.6], [0, -0.2, 0.5], 27], [1, [1.0, -14.5, 15.6], [0, -0.9, 0.2], 27]], 0.6),
  S("bayang", "kotahp", m("bayang") - 4, m("manusia") - 3, 13, [[0, [2.2, -15.4, 17], [0, -0.6, 0], 27], [1, [0.4, -12.6, 13.8], [0, -0.2, 0.4], 27]], 0.6),
  S("manusia", "kotahp", m("manusia") - 3, m("makan") - 3, 11, [[0, [-4.6, -11.0, 7.6], [-3.4, -3.9, 0.3], 30], [1, [-3.6, -7.6, 7.8], [-3.0, 0.2, 0.3], 30]], 0.6),
  S("makan", "kotahp", m("makan") - 3, m("kirim") - 2, 11, [[0, [-1.6, -15.2, 6.4], [-0.4, -8.6, 1.2], 30], [1, [0.6, -14.4, 6.2], [-0.2, -8.6, 1.2], 31]], 0.6),
  S("kirim", "kotahp", m("kirim") - 2, m("harian") - 2, 8, [[0, [4.2, -14.6, 6.2], [5.0, -8.4, 1.3], 30], [1, [4.9, -14.0, 6.0], [5.2, -8.4, 1.3], 31]], 0.6),
  S("harian", "kotahp", m("harian") - 2, m("layani") - 3, 10, [[0, [4.4, -7.8, 6.0], [4.9, -1.5, 1.2], 30], [1, [5.4, -7.4, 5.8], [5.1, -1.5, 1.2], 31]], 0.6),
  S("layani", "kotahp", m("layani") - 3, m("pengguna") - 3, 13, [[0, [1.4, -10.8, 11.6], [0, -0.2, 0.5], 28], [1, [-1.8, -15.5, 16.8], [0, -0.8, 0.1], 27]], 0.6),
  S("pengguna", "kotahp", m("pengguna") - 3, m("pengemudi") - 3, 14, [[0, [-2.6, -13.2, 14.6], [-0.4, -1.4, 0.2], 28], [1, [1.8, -15.2, 16.6], [0.2, -0.8, 0], 27]], 0.6),
  S("pengemudi", "kotahp", m("pengemudi") - 3, m("efek") - 3, 14, [[0, [2.6, -12.8, 14.2], [0.4, -1.0, 0.2], 28], [1, [-1.6, -16.4, 18], [0, -0.9, 0], 27]], 0.6),
  S("efek", "kotahp", m("efek") - 3, m("bangun") - 6, 13, [[0, [0, -11.0, 12.0], [0, -0.2, 0.4], 27], [1, [0.6, -19.5, 21.5], [0, -1.0, 0], 26]], 0.6),
  // ---------- lingkaran besar di langit malam
  S("bangun", "kotamalam", m("bangun") - 6, m("jaring") - 3, 15, [[0, [0.6, -13.0, 8.4], [0, 0, 2.7], 25], [1, [0, -12.8, 6.4], [0, 0, 4.5], 24]], 0.6),
  S("jaring", "kotamalam", m("jaring") - 3, m("jual") - 3, 16, [[0, [0, -12.8, 6.4], [0, 0, 4.5], 24], [1, [-2.6, -12.2, 5.6], [0, 0, 4.7], 24]], 0.6),
  S("jual", "kotamalam", m("jual") - 3, m("sebentar") - 4, 14, [[0, [1.8, -9.6, 4.8], [0, 0, 3.4], 25], [1, [0, -11.8, 5.0], [0, 0, 4.4], 25]], 0.6),
  // ---------- pinggir jalan + kambing
  S("sebentar", "gangk", m("sebentar") - 4, m("kalau") - 2, 13, [[0, [0.5, -6.6, 1.0], [0.1, -2.6, 1.25], 26], [1, [0.2, -5.7, 0.9], [0.1, -2.6, 1.25], 26]]),
  S("kalau", "gangk", m("kalau") - 2, m("nemenin") - 2, 16, [[0, [-1.5, -6.3, 1.1], [0.1, -2.6, 1.35], 24], [1, [-0.4, -6.0, 1.0], [0.1, -2.6, 1.35], 24]]),
  S("nemenin", "gangk", m("nemenin") - 2, m("kambing") - 3, 16, [[0, [0.3, -5.5, 1.0], [0.1, -2.6, 1.25], 27], [0.55, [0.8, -6.4, 1.0], [0.6, -2.6, 1.25], 25], [1, [0.7, -6.6, 0.95], [0.6, -2.6, 1.25], 25]]),
  S("kambing", "gangk", m("kambing") - 3, TUTUP, 18, [[0, [1.3, -6.6, 0.9], [0.6, -2.6, 1.2], 25], [1, [0.6, -5.7, 0.9], [0.6, -2.6, 1.2], 25]], 0.5),
];
const L = (x: number, y: number, p: number) => x + (y - x) * p;
/** kamera pada frame f: tangan-ke-tangan halus + ayunan kecil */
export const kam = (s: Shot, f: number): Kam => {
  const g = (n: number, d: number) => Math.sin(f * 0.043 * d + n) * 0.028 * s.ayun;
  const goyang = (c: Kam): Kam => ({ p: c.p.map((x, n) => x + g(n * 2.1, 1 + n * 0.3)) as V3, t: c.t.map((x, n) => x + g(n * 1.7 + 4, 1.2)) as V3, lens: c.lens });
  if (s.fungsi) return goyang(s.fungsi(Math.min(1, Math.max(0, (f - s.f0) / (s.f1 - s.f0)))));
  let i = 0;
  while (i < s.k.length - 2 && f >= s.k[i + 1].f) i++;
  const [u, v] = [s.k[i], s.k[Math.min(s.k.length - 1, i + 1)]];
  const q = Math.min(1, Math.max(0, (f - u.f) / Math.max(1, v.f - u.f)));
  const e = q * q * (3 - 2 * q) * 0.75 + q * 0.25;
  return goyang({ p: u.p.map((x, n) => L(x, v.p[n], e)) as V3, t: u.t.map((x, n) => L(x, v.t[n], e)) as V3, lens: L(u.lens, v.lens, e) });
};
const kur = (x: V3, y: V3): V3 => [x[0] - y[0], x[1] - y[1], x[2] - y[2]];
const dot = (x: V3, y: V3) => x[0] * y[0] + x[1] * y[1] + x[2] * y[2];
const sil = (x: V3, y: V3): V3 => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
const nor = (x: V3): V3 => { const n = Math.hypot(...x); return [x[0] / n, x[1] / n, x[2] / n]; };
/** titik dunia → [x, y, piksel per meter]; null bila di belakang kamera */
export const proyeksi = (s: Shot, f: number) => {
  const c = kam(s, f);
  const d = nor(kur(c.t, c.p));
  const r = nor(sil(d, [0, 0, 1]));
  const u = sil(r, d);
  const fok = (c.lens / 36) * 1920;
  return (P: V3): [number, number, number] | null => {
    const q = kur(P, c.p);
    const z = dot(q, d);
    return z < 0.05 ? null : [540 + (dot(q, r) / z) * fok, 960 - (dot(q, u) / z) * fok, fok / z];
  };
};
export const shotPada = (f: number) => SHOT.find((s) => f >= s.f0 && f < s.f1);
export const kunciPada = (s: Shot) => {
  const akhir = s.f1 - 1;
  const n = Math.max(1, Math.round((akhir - s.f0) / s.langkah));
  return Array.from({ length: n + 1 }, (_, i) => Math.round(s.f0 + ((akhir - s.f0) * i) / n));
};
