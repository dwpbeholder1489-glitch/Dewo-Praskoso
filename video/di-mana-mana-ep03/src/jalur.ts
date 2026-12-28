import { m, TUTUP } from "./naskah";

/** Jalur kamera tiap shot, satuan meter Blender (x kanan, y menjauh, z atas). Dipakai Blender (lewat alat/jalur.mjs) DAN Remotion. */
export type V3 = [number, number, number];
type K = { f: number; p: V3; t: V3; lens: number };
export type Shot = { nama: string; set: string; f0: number; f1: number; langkah: number; k: K[]; ayun?: number };
const S = (nama: string, set: string, f0: number, f1: number, langkah: number, k: [number, V3, V3, number][], ayun = 1): Shot => ({ nama, set, f0, f1, langkah, ayun, k: k.map(([q, p, t, lens]) => ({ f: f0 + q * (f1 - f0), p, t, lens })) });
export const SHOT: Shot[] = [
  S("jalan", "jalan", 0, m("kenapa") + 2, 15, [[0, [-4.6, -8.6, 1.25], [-2.4, 0, 2.05], 27], [1, [-0.6, -8.2, 1.35], [0.1, 0, 2.15], 27]]),
  S("naik", "jalan", m("kenapa") + 2, m("bumi") - 4, 10, [[0, [-0.4, -9.2, 1.4], [0.1, 0, 2.3], 30], [0.35, [-0.6, -10.5, 2.2], [0.2, 0, 2.7], 30], [1, [-1.2, -16.5, 7.4], [1.6, 12, 5.2], 32]]),
  S("angkasa", "angkasa", m("bumi") - 4, m("mars") - 3, 13, [[0, [-3.2, -15, -2.6], [0.4, 0, 1.6], 34], [1, [2.4, -12.5, -0.6], [0, 0, 1.0], 34]]),
  S("mars", "mars", m("mars") - 3, m("kasir") - 2, 13, [[0, [6.5, -15, 1.1], [0.6, 0, 3.0], 28], [1, [2.2, -11.5, 1.5], [0, 0, 2.5], 29]]),
  S("kasir", "mars", m("kasir") - 2, m("dekat") - 4, 13, [[0, [0.9, -7.6, 1.55], [0, 0, 1.75], 32], [0.45, [0.3, -5.2, 1.6], [0, 0, 1.7], 33], [1, [0.2, -4.8, 1.62], [0, 0, 1.68], 34]]),
  S("dekat", "duel", m("dekat") - 4, m("rebut") - 2, 18, [[0, [0.2, -19, 4.6], [0, 4, 3.4], 30], [1, [0, -14.2, 1.5], [0, 2, 2.7], 28]]),
  S("rebut", "duel", m("rebut") - 2, m("depan") - 2, 15, [[0, [0.8, -13.2, 1.0], [-0.3, 2, 2.9], 25], [1, [-0.7, -12.4, 1.0], [0.25, 2, 2.9], 25]]),
  S("koboi", "duel", m("depan") - 2, m("mantan") - 4, 16, [[0, [0, -10.4, 0.5], [0, 3, 2.5], 23], [1, [0, -13.0, 0.55], [0, 3, 2.9], 24]]),
  S("mantan", "duel", m("mantan") - 4, m("sisi") - 6, 18, [[0, [-0.4, -14.2, 2.1], [0, 2.5, 2.7], 26], [1, [0.3, -13.2, 2.0], [0, 2.5, 2.6], 27]]),
  S("sisi", "kota2", m("sisi") - 6, m("gampang") - 2, 11, [[0, [1.5, -15.5, 12.5], [0.2, 0, 0], 32], [1, [-0.3, -12.2, 4.6], [0.4, -4.4, 0.3], 34]]),
  S("gampang", "kota2", m("gampang") - 2, m("ekspedisi") - 2, 15, [[0, [-0.5, -11.6, 4.2], [0.4, -4.6, 0.3], 34], [1, [1.6, -10.2, 3.0], [0.55, -4.0, 0.35], 34]]),
  S("ekspedisi", "kota", m("ekspedisi") - 2, m("lokasi") - 4, 15, [[0, [-5.4, -9.2, 4.0], [-2.4, -2.2, 0.2], 32], [0.5, [-4.6, -4.4, 5.2], [-1.0, 3.6, 0.2], 32], [1, [0.8, -0.6, 4.4], [3.2, 7.4, 0.5], 33]]),
  S("lokasi", "kota2", m("lokasi") - 4, m("ternyata") - 6, 18, [[0, [0.4, -4.6, 13.8], [0.4, -3.4, 0], 32], [0.3, [0.6, -8.4, 12.2], [0.4, -3.6, 0], 32], [1, [4.6, -13.2, 7.0], [0.2, -3.2, 0.2], 34]]),
  S("papan", "jalan", m("ternyata") - 6, m("sistem") - 2, 18, [[0, [1.6, -7.4, 2.9], [0.2, 0, 3.55], 34], [0.6, [-0.4, -8.6, 2.1], [0, 0, 2.75], 32], [1, [-0.1, -7.2, 1.9], [0, 0, 2.3], 32]]),
  S("gudang", "gudang", m("sistem") - 2, m("kirim") - 2, 12, [[0, [1.6, -12.6, 3.6], [0.2, 8, 3.4], 23], [1, [0.7, -9.6, 1.9], [0, 8, 2.9], 24]]),
  S("ban", "gudang", m("kirim") - 2, m("kirim") + 50, 11, [[0, [0.5, -7.0, 1.7], [-1.2, 1.5, 1.05], 27], [1, [0.35, -4.2, 1.6], [-1.25, 4, 1.1], 27]]),
  S("truk", "kota2", m("kirim") + 50, m("data") - 2, 11, [[0, [-5.0, -11.8, 3.6], [-3.4, -4.8, 0.3], 34], [1, [-1.6, -12.4, 5.4], [-0.9, -3.8, 0.2], 34]]),
  S("data", "gudang", m("data") - 2, m("tambah") - 6, 20, [[0, [0.6, 7.4, 2.2], [0, 20, 4.9], 30], [0.35, [0.3, 10.6, 3.0], [0, 20, 5.1], 33], [1, [-0.3, 11.6, 3.2], [0, 20, 5.1], 34]]),
  S("peta", "peta", m("tambah") - 6, m("total") - 2, 20, [[0, [-19, -8.5, 4.2], [-11, -1.5, 0.3], 28], [1, [-29, -15, 14.5], [-5, 0, -1], 25]]),
  S("total", "peta", m("total") - 2, m("pikiran") - 5, 22, [[0, [-29.6, -15.4, 15], [-4.8, 0, -1], 25], [0.7, [-31, -19, 18], [-3.6, 0.2, -1.4], 25], [1, [-26, -16, 14.6], [-4.4, 0, -1], 25]]),
  S("pikir", "pikir", m("pikiran") - 5, m("jadi") - 6, 20, [[0, [0.8, -9.6, 1.7], [0, 0, 2.6], 27], [1, [-0.8, -10.6, 1.9], [0, 0, 2.7], 27]]),
  S("lorong", "dalam", m("jadi") - 6, m("mudah") - 2, 13, [[0, [0.55, 0.75, 1.5], [0.5, 5, 1.3], 21], [1, [0.5, 1.75, 1.42], [0.5, 5, 1.3], 22]], 0.6),
  S("mudah", "jalan", m("mudah") - 2, m("praktis") - 2, 14, [[0, [-3.4, -8.4, 1.2], [-0.2, 0, 2.5], 28], [1, [-1.5, -9.4, 1.5], [0, 0, 2.6], 28]]),
  S("praktis", "dalam", m("praktis") - 2, m("efisien") - 2, 14, [[0, [0.5, 2.0, 1.75], [0.5, 5.2, 1.25], 21], [1, [0.5, 0.95, 1.55], [0.5, 5.2, 1.35], 21]], 0.6),
  S("efisien", "kota2", m("efisien") - 2, m("warung") - 6, 22, [[0, [-2.6, -13.6, 7.6], [-1.2, -3.6, 0], 31], [1, [1.3, -15.2, 9.8], [0.4, -3.0, 0], 27]]),
  S("warung", "warung", m("warung") - 6, m("galon") - 12, 20, [[0, [-1.6, -12.4, 2.4], [-3.4, 0, 2.6], 27], [1, [-5.6, -9.4, 1.75], [-5.9, 0, 2.2], 28]]),
  S("galon", "warung", m("galon") - 12, m("fair") - 6, 20, [[0, [-6.7, -6.0, 1.75], [-7.0, 0, 1.75], 31], [1, [-6.9, -5.2, 1.7], [-7.05, 0, 1.7], 31]]),
  S("fair", "warung", m("fair") - 6, TUTUP, 24, [[0, [-4.0, -7.4, 1.5], [-3.3, 0, 1.85], 30], [1, [-3.9, -6.6, 1.45], [-3.3, 0, 1.75], 31]], 0.5),
];
const L = (x: number, y: number, p: number) => x + (y - x) * p;
/** kamera pada frame f: tangan-ke-tangan halus + ayunan kecil */
export const kam = (s: Shot, f: number) => {
  let i = 0;
  while (i < s.k.length - 2 && f >= s.k[i + 1].f) i++;
  const [u, v] = [s.k[i], s.k[Math.min(s.k.length - 1, i + 1)]];
  const q = Math.min(1, Math.max(0, (f - u.f) / Math.max(1, v.f - u.f)));
  const e = q * q * (3 - 2 * q) * 0.75 + q * 0.25;
  const g = (n: number, d: number) => Math.sin(f * 0.043 * d + n) * 0.028 * (s.ayun ?? 1);
  const p = u.p.map((x, n) => L(x, v.p[n], e) + g(n * 2.1, 1 + n * 0.3)) as V3;
  const t = u.t.map((x, n) => L(x, v.t[n], e) + g(n * 1.7 + 4, 1.2)) as V3;
  return { p, t, lens: L(u.lens, v.lens, e) };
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
