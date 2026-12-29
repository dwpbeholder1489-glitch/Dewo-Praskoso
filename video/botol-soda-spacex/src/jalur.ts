import { m, p, TUTUP } from "./naskah";

/** Jalur kamera tiap shot, satuan meter Blender (x kanan, y menjauh, z atas). Dipakai Blender (lewat alat/jalur.mjs) DAN Remotion. */
export type V3 = [number, number, number];
type K = { f: number; p: V3; t: V3; lens: number };
export type Shot = { nama: string; set: string; f0: number; f1: number; langkah: number; k: K[]; ayun?: number };
const S = (nama: string, set: string, f0: number, f1: number, langkah: number, k: [number, V3, V3, number][], ayun = 1): Shot => ({ nama, set, f0, f1, langkah, ayun, k: k.map(([q, p, t, lens]) => ({ f: f0 + q * (f1 - f0), p, t, lens })) });
export const SHOT: Shot[] = [
  S("kocok", "halaman", 0, p("soda", 2) - 3, 16, [[0, [-1.3, -5.4, 0.9], [-0.1, 0, 1.25], 27], [0.55, [-0.4, -4.9, 0.95], [-0.05, 0, 1.3], 28], [1, [0.15, -4.4, 0.8], [0.0, 0, 1.3], 28]]),
  S("soda", "halaman", p("soda", 2) - 3, m("habis") - 4, 12, [[0, [0.15, -5.6, 0.55], [0.1, 0, 1.5], 27], [1, [0.35, -6.7, 0.62], [0.0, 0, 2.75], 27]]),
  S("habis", "halaman", m("habis") - 4, m("tabung") - 5, 13, [[0, [-0.5, -7.2, 1.2], [0.1, 0, 4.3], 27], [0.42, [-0.3, -7.0, 1.2], [0.1, 0, 4.2], 27], [0.78, [0.2, -6.2, 1.0], [0, 0, 1.7], 27], [1, [0.3, -5.6, 1.0], [0, 0, 1.45], 27]]),
  S("tabung", "bengkel", m("tabung") - 5, m("bocor") - 5, 14, [[0, [2.6, -6.4, 1.1], [0.1, 1, 1.9], 23], [1, [-1.2, -7.4, 1.4], [0, 1, 2.75], 23]]),
  S("bocor", "langit", m("bocor") - 5, m("uang") - 5, 15, [[0, [-3.2, -10, -2.2], [0, 0, 3.4], 26], [1, [2.8, -9.2, 3.2], [0, 0, 3.1], 26]]),
  S("uang", "bengkel", m("uang") - 5, m("nyala") - 6, 15, [[0, [-1.6, -7.4, 1.8], [0.0, 1, 2.3], 23], [0.45, [-0.6, -6.8, 1.5], [0.2, 0, 2.0], 24], [1, [0.75, -5.6, 1.35], [0.55, -1, 1.35], 27]]),
  S("api", "landas", m("nyala") - 6, p("nyala", 1) - 6, 13, [[0, [-1.9, -6.4, 0.55], [0.1, 4, 2.3], 25], [1, [-1.2, -7.4, 0.5], [0.1, 4, 3.6], 24]], 2.2),
  S("nyala", "orbit", p("nyala", 1) - 6, m("laut") - 6, 14, [[0, [-1.1, -4.4, -0.5], [0.1, 0, 0.35], 38], [1, [0.35, -5.2, 0.75], [0.1, 0, 0.12], 34]], 0.6),
  S("laut", "laut", m("laut") - 6, m("kaki") - 5, 15, [[0, [-3.2, -13, 1.5], [0, 0, 5.0], 25], [0.36, [-2.6, -13, 1.5], [0, 0, 2.6], 25], [1, [-1.0, -11.6, 1.7], [-0.4, 0, 1.9], 26]]),
  S("kaki", "landas", m("kaki") - 5, m("gedung") - 5, 15, [[0, [4.6, -10.5, 1.3], [0, 4, 6.2], 24], [1, [1.0, -11.4, 1.35], [0, 4, 3.6], 24]]),
  S("gedung", "kota", m("gedung") - 5, m("berat") - 5, 16, [[0, [-1.6, -9.5, 1.4], [0, 6, 2.4], 26], [0.45, [-1.2, -11, 1.3], [0, 8, 4.0], 24], [1, [-0.8, -14.5, 1.2], [0, 10, 9.6], 22]]),
  S("berat", "landas", m("berat") - 5, m("sumpit") - 6, 12, [[0, [-3.6, -9.6, 0.9], [-0.3, 4, 3.6], 24], [1, [-2.6, -9.0, 0.85], [-0.5, 4, 2.7], 25]]),
  S("sumpit", "menara", m("sumpit") - 6, m("spacex") - 14, 15, [[0, [-5.5, -23, 1.4], [1.4, 13, 17.5], 23], [1, [-2.6, -25.5, 1.35], [2.2, 13, 16.6], 23]]),
  S("spacex", "menara", m("spacex") - 14, m("bohong") - 10, 13, [[0, [-2.4, -21.6, 1.3], [-1.6, -14, 1.3], 30], [0.32, [-2.5, -22.6, 1.8], [-0.6, 0, 6.5], 25], [1, [-4.6, -31, 5.2], [2.4, 13, 17.2], 24]], 0.6),
  S("bohong", "halaman", m("bohong") - 10, m("mars") - 6, 15, [[0, [0.9, -5.4, 0.9], [0, 0, 1.45], 27], [1, [-0.6, -4.9, 1.0], [0, 0, 1.4], 28]]),
  S("mars", "mars", m("mars") - 6, m("rusia") - 5, 15, [[0, [4.2, -11, 1.0], [0.3, 0, 2.6], 26], [0.5, [1.6, -8.4, 1.2], [0, 0, 1.9], 28], [1, [-0.4, -6.4, 1.3], [0, 0, 1.55], 30]]),
  S("rusia", "salju", m("rusia") - 5, p("sendiri", 0) - 5, 15, [[0, [-3.4, -8.6, 1.4], [0, 12, 6.4], 23], [0.42, [-2.4, -8.8, 1.3], [0, 8, 4.4], 23], [1, [1.4, -7.6, 1.4], [0.3, 4, 2.9], 24]]),
  S("mahal", "salju", p("sendiri", 0) - 5, p("sendiri", 1) - 4, 12, [[0, [0.6, -7.0, 1.3], [0.3, 4, 2.9], 24], [1, [0.2, -6.2, 1.3], [0.2, 4, 2.9], 25]]),
  S("sendiri", "bengkel", p("sendiri", 1) - 4, m("mur") - 6, 14, [[0, [-2.2, -6.2, 0.9], [0, 1, 1.7], 23], [1, [1.0, -7.4, 1.4], [0, 1, 2.4], 23]]),
  S("mur", "makro", m("mur") - 6, m("gagal") - 5, 17, [[0, [2.6, -9.0, 1.6], [0, 0, 0.3], 30], [0.35, [1.3, -6.0, 0.9], [0, 0, 0.0], 34], [1, [-0.9, -4.9, 0.4], [0, 0, 0.0], 32]]),
  S("gagal", "laut", m("gagal") - 5, m("sisa") - 5, 15, [[0, [1.4, -13, 1.5], [0, 0, 3.6], 24], [1, [-1.8, -12.6, 1.6], [0, 0, 2.9], 24]]),
  S("sisa", "bengkel", m("sisa") - 5, m("tutup") - 5, 17, [[0, [2.8, -6.6, 1.0], [0, 1, 1.8], 23], [0.5, [0.2, -7.8, 1.6], [0, 1, 2.4], 23], [1, [-1.8, -7.8, 1.3], [0, 1, 2.7], 23]]),
  S("tutup", "bengkel", m("tutup") - 5, m("nasa") - 9, 14, [[0, [-1.0, -6.6, 1.4], [-0.1, 0, 2.1], 24], [1, [-0.5, -5.2, 1.3], [-0.1, 0, 1.8], 25]]),
  S("berhasil", "orbit", m("nasa") - 9, p("nasa", 1) - 4, 13, [[0, [-1.6, -7.2, 0.6], [0.2, 0, 0.9], 30], [1, [0.8, -7.8, 1.0], [0.2, 0, 0.9], 30]], 0.8),
  S("nasa", "landas", p("nasa", 1) - 4, m("julukan") - 7, 17, [[0, [2.2, -9.0, 1.3], [0, 4, 3.2], 24], [1, [-1.2, -7.8, 1.2], [0, 4, 3.0], 25]]),
  S("julukan", "menara", m("julukan") - 7, m("tangkap") - 5, 14, [[0, [-13, -3, 22], [0.6, 14, 27.0], 24], [1, [-9.5, -7, 21], [0.6, 14, 27.2], 25]]),
  S("tangkap", "menara", m("tangkap") - 5, m("akhir") - 9, 17, [[0, [-20, -12, 3], [1.8, 13, 23], 22], [1, [-15, -20, 9], [2.0, 13, 21], 23]]),
  S("akhir", "jendela", m("akhir") - 9, TUTUP, 20, [[0, [-0.9, -5.6, 1.7], [0, 0, 1.5], 27], [0.55, [-0.1, -4.4, 1.15], [0, 0, 1.15], 29], [1, [0.35, -4.6, 0.95], [0.2, 0, 1.45], 28]], 0.5),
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
