import { k, m, TUTUP } from "./naskah";

/** Jalur kamera tiap shot, satuan meter Blender (x kanan, y menjauh, z atas). Dipakai Blender (lewat alat/jalur.mjs) DAN Remotion. */
export type V3 = [number, number, number];
type K = { f: number; p: V3; t: V3; lens: number };
export type Shot = { nama: string; set: string; f0: number; f1: number; langkah: number; k: K[]; ayun?: number };
const S = (nama: string, set: string, f0: number, f1: number, langkah: number, k: [number, V3, V3, number][], ayun = 1): Shot => ({ nama, set, f0, f1, langkah, ayun, k: k.map(([q, p, t, lens]) => ({ f: f0 + q * (f1 - f0), p, t, lens })) });
const mul = (f: number, a: number, b: number) => { const q = Math.min(1, Math.max(0, (f - a) / (b - a))); return [q, q * q * (3 - 2 * q)]; };
/** letak mobil di jalan 13 tahun (sama dengan jarak_x di blender/aksi.py) */
export const jarakX = (f: number) => { const [q, h] = mul(f, k("jarak", 3) - 4, k("jarak", 9) + 4); return 26 * (0.88 * h + 0.12 * q); };
export const SHOT: Shot[] = [
  S("lantai", "ruang", 0, m("seru") - 4, 15, [[0, [-1.6, -6.2, 0.7], [0, 0, 1.5], 26], [1, [0.75, -6.3, 0.85], [0.22, 0, 1.4], 27]]),
  S("seru", "ruang", m("seru") - 4, m("tembok") - 5, 15, [[0, [1.8, -7.2, 1.7], [0.35, 0, 1.75], 26], [1, [-0.9, -7.6, 1.9], [0, 0, 1.7], 26]]),
  S("tembok", "tembok", m("tembok") - 5, m("bobol") - 5, 15, [[0, [1.6, -8.4, 1.2], [0.3, 0, 2.0], 26], [1, [-0.6, -6.6, 1.1], [0.1, 1, 1.9], 27]]),
  S("bobol", "tembok2", m("bobol") - 5, k("bobol", 7) - 2, 14, [[0, [-1.2, -6.4, 1.3], [0, 2, 1.85], 27], [0.5, [-0.7, -6.0, 1.3], [0, 2, 1.8], 27], [1, [0, -2.6, 1.35], [0, 4, 1.5], 25]]),
  S("bikin", "halaman", k("bobol", 7) - 2, m("kardus") - 5, 15, [[0, [1.6, -10.5, 2.0], [0, 4, 2.7], 26], [1, [-0.8, -11.5, 2.6], [0, 3, 2.6], 26]]),
  S("kardus", "halaman2", m("kardus") - 5, m("orang") - 5, 15, [[0, [-1.4, -11.5, 1.6], [0, 0, 2.7], 26], [1, [0.8, -12.4, 2.3], [0, 0, 2.9], 26]]),
  S("orang", "halaman3", m("orang") - 5, m("utang") - 5, 15, [[0, [1.4, -12.2, 2.4], [0, 0, 2.7], 26], [1, [-0.6, -11.2, 2.8], [0, 0, 2.4], 26]]),
  S("utang", "halaman3", m("utang") - 5, m("kampung") - 5, 15, [[0, [-0.7, -10.9, 1.2], [0.1, -4.6, 1.5], 28], [1, [0.8, -10.6, 1.1], [0.2, -4.6, 1.5], 28]]),
  S("kampung", "kampung", m("kampung") - 5, m("antre") - 5, 15, [[0, [-1.6, -10.5, 3.2], [0, 0, 1.4], 26], [1, [1.4, -13.2, 7.4], [0, 3, 1.4], 26]]),
  S("antre", "pagarb", m("antre") - 5, m("tunggu") - 6, 15, [[0, [1.6, -8.8, 1.3], [0, 0, 2.8], 26], [1, [-1.3, -8.4, 1.0], [0, 0, 2.9], 26]]),
  S("tunggu", "pagar", m("tunggu") - 6, m("gta") - 6, 15, [[0, [-1.3, -8.4, 1.0], [0, 0, 2.9], 26], [1, [0.4, -7.2, 1.1], [0, 0, 2.7], 26]]),
  S("buka", "buka", m("gta") - 6, m("masih") - 10, 12, [[0, [0, -20.0, 1.2], [0, -9, 3.0], 25], [0.36, [0, -18.4, 1.5], [0, -6, 3.0], 25], [0.72, [0.2, -12.4, 5.4], [0, 4, 3.2], 25], [1, [0.6, -10.6, 6.2], [0, 5, 3.2], 25]]),
  S("masih", "buka", m("masih") - 10, m("nyata") - 9, 15, [[0, [1.0, -8.6, 0.9], [0, 0, 1.5], 26], [1, [-0.5, -8.0, 0.8], [0, 0, 1.6], 26]]),
  S("nyata", "ruang", m("nyata") - 9, m("bosan") - 5, 15, [[0, [-0.9, -6.6, 1.1], [0, 0, 1.4], 27], [1, [0.7, -6.0, 0.9], [0.1, 0, 1.4], 27]]),
  S("bosan", "atas", m("bosan") - 5, k("bosan", 4) - 3, 18, [[0, [-0.4, -7.2, 17], [0, -1.6, 0], 30], [1, [0.3, -6.4, 15.5], [0.1, -1.6, 0], 30]]),
  S("batal", "ruang", k("bosan", 4) - 3, m("salah") - 5, 15, [[0, [-1.2, -6.8, 1.6], [0, 0, 1.8], 26], [1, [0.6, -6.4, 1.3], [0.1, 0, 1.8], 27]]),
  S("salah", "atas", m("salah") - 5, m("biar") - 5, 18, [[0, [0.3, -6.8, 16.5], [0, -1.6, 0], 30], [0.5, [-0.8, -6.6, 13], [-0.4, -1.4, 0], 30], [1, [0.7, -8.4, 12.5], [0.4, -2.9, 0], 30]]),
  S("biar", "studio", m("biar") - 5, m("mau") - 5, 15, [[0, [1.5, -8.6, 2.6], [0, 1, 2.5], 26], [1, [-0.7, -7.6, 2.3], [0, 1, 2.4], 26]]),
  S("mau", "pagarb", m("mau") - 5, m("jarak") - 5, 15, [[0, [-2.6, -8.4, 1.4], [-1.0, 0, 2.0], 26], [0.5, [-1.6, -8.8, 1.4], [-0.5, 0, 2.0], 26], [1, [0.4, -9.8, 1.7], [0, 0, 2.1], 26]]),
  S("jarak", "jalan", m("jarak") - 5, m("jual") - 5, 3, Array.from({ length: 13 }, (_, i): [number, V3, V3, number] => { const x = jarakX(m("jarak") - 5 + (i / 12) * (m("jual") - m("jarak"))); return [i / 12, [x - 0.3, -8.6, 1.5], [x, 0, 1.95], 26]; }), 0.6),
  S("jual", "buka", m("jual") - 5, m("akhir") - 8, 15, [[0, [0.9, -8.4, 1.0], [0, -2, 1.5], 26], [0.6, [-0.4, -8.8, 1.3], [0, -2, 1.7], 26], [1, [-0.2, -8.6, 1.4], [0, -2, 1.8], 26]]),
  S("akhir", "ruang", m("akhir") - 8, TUTUP, 20, [[0, [1.2, -5.0, 0.7], [0.5, 0, 1.0], 27], [1, [-1.4, -6.2, 0.7], [0, 0, 1.5], 26]], 0.7),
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
