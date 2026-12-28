import { a, m } from "./naskah";

/** Jalur kamera tiap shot, satuan meter Blender (x kanan, y menjauh, z atas). Dipakai Blender (latar DAN motor, lewat alat/jalur.mjs) dan Remotion. */
export type V3 = [number, number, number];
type K = { f: number; p: V3; t: V3; lens: number };
type Kam = { p: V3; t: V3; lens: number };
export type Shot = { nama: string; set: string; f0: number; f1: number; langkah: number; k: K[]; ayun: number; fungsi?: (q: number) => Kam };
const S = (nama: string, set: string, f0: number, f1: number, langkah: number, k: [number, V3, V3, number][], ayun = 1): Shot => ({ nama, set, f0, f1, langkah, ayun, k: k.map(([q, p, t, lens]) => ({ f: f0 + q * (f1 - f0), p, t, lens })) });
const F = (nama: string, set: string, f0: number, f1: number, langkah: number, fungsi: (q: number) => Kam, ayun = 0.6): Shot => ({ nama, set, f0, f1, langkah, ayun, k: [], fungsi });
const R = Math.PI / 180;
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
