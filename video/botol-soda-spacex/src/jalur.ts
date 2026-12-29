import { a, m } from "./naskah";

/** Jalur kamera tiap shot, satuan meter Blender (x kanan, y menjauh, z atas). Dipakai Blender (lewat alat/jalur.mjs) DAN Remotion. */
export type V3 = [number, number, number];
type K = { f: number; p: V3; t: V3; lens: number };
export type Shot = { nama: string; set: string; f0: number; f1: number; langkah: number; k: K[]; ayun?: number };
const S = (nama: string, set: string, f0: number, f1: number, langkah: number, k: [number, V3, V3, number][], ayun = 1): Shot => ({ nama, set, f0, f1, langkah, ayun, k: k.map(([q, p, t, lens]) => ({ f: f0 + q * (f1 - f0), p, t, lens })) });
/** Baru tiga shot untuk pratinjau; sisanya menyusul setelah gayanya disetujui. */
export const SHOT: Shot[] = [
  S("soda", "halaman", m("soda"), a("soda"), 12, [[0, [-1.5, -4.6, 0.75], [0, 0, 1.2], 30], [0.45, [-0.7, -5.0, 0.6], [0, 0, 1.5], 28], [1, [0.35, -6.7, 0.62], [0.0, 0, 2.75], 27]]),
  S("nyala", "orbit", m("nyala"), a("nyala") + 30, 13, [[0, [-1.1, -4.4, -0.5], [0.1, 0, 0.35], 38], [1, [0.35, -5.2, 0.75], [0.1, 0, 0.12], 34]], 0.6),
  S("sumpit", "menara", m("sumpit"), a("sumpit"), 14, [[0, [-5.5, -21, 1.4], [0.4, 13, 8], 24], [1, [-2.6, -25.5, 1.35], [2.2, 13, 16.6], 23]]),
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
