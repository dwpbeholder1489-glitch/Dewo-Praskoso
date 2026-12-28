import { a, m } from "./naskah";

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
];
void a;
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
