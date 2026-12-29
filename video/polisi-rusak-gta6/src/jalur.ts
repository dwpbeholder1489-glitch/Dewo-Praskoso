import { m } from "./naskah";

/** Jalur kamera tiap shot, satuan meter Blender (x kanan, y menjauh, z atas). Dipakai Blender (lewat alat/jalur.mjs) DAN Remotion. */
export type V3 = [number, number, number];
type K = { f: number; p: V3; t: V3; lens: number };
export type Shot = { nama: string; set: string; f0: number; f1: number; langkah: number; k: K[]; ayun?: number };
const S = (nama: string, set: string, f0: number, f1: number, langkah: number, k: [number, V3, V3, number][], ayun = 1): Shot => ({ nama, set, f0, f1, langkah, ayun, k: k.map(([q, p, t, lens]) => ({ f: f0 + q * (f1 - f0), p, t, lens })) });
export const SHOT: Shot[] = [
  S("lantai", "ruang", 0, m("seru") - 4, 15, [[0, [-1.6, -6.2, 0.7], [0, 0, 1.5], 26], [1, [0.75, -6.3, 0.85], [0.22, 0, 1.4], 27]]),
  S("kampung", "kampung", m("kampung") - 5, m("antre") - 5, 15, [[0, [-1.6, -10.5, 3.2], [0, 0, 1.4], 26], [1, [1.4, -13.2, 7.4], [0, 3, 1.4], 26]]),
  S("tunggu", "pagar", m("tunggu") - 6, m("gta") - 6, 15, [[0, [-1.3, -8.4, 1.0], [0, 0, 2.9], 26], [1, [0.4, -7.2, 1.1], [0, 0, 2.7], 26]]),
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
  const n = Math.max(1, Math.round((akhir - s.f0) / (s.langkah * 1.3)));
  return Array.from({ length: n + 1 }, (_, i) => Math.round(s.f0 + ((akhir - s.f0) * i) / n));
};
