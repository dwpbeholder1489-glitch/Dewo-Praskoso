import React from "react";
import { Img, random, staticFile } from "remotion";
import { Pr } from "./gaya3d";
import { V3 } from "./jalur";
import { mantul, naik } from "./waktu";

/** Motor mini (blender/sprite.py) di jalan kota ponsel. Empat putaran yang lajurnya tidak pernah berpotongan, lajur kiri (Indonesia). */
type T2 = [number, number];
const kotak = (x: number, y0: number, y1: number, balik = false): T2[] => { const p: T2[] = [[-x, y0], [x, y0], [x, y1], [-x, y1]]; return balik ? p.reverse() : p; };
const d = 0.5;
const PUTARAN: T2[][] = [kotak(3.4 - d, -10.2 + d, -3.4 - d), kotak(3.4 - d, -3.4 + d, 3.4 - d), kotak(3.4 - d, 3.4 + d, 10.2 - d), kotak(3.4 + d, -10.2 - d, 10.2 + d, true)];
const panjang = (p: T2[]) => p.reduce((n, a, i) => n + Math.hypot(p[(i + 1) % 4][0] - a[0], p[(i + 1) % 4][1] - a[1]), 0);
const mentah = (p: T2[], s: number): T2 => { let q = ((s % panjang(p)) + panjang(p)) % panjang(p); for (let i = 0; i < 4; i++) { const a = p[i], b = p[(i + 1) % 4]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (q <= l) return [a[0] + ((b[0] - a[0]) * q) / l, a[1] + ((b[1] - a[1]) * q) / l]; q -= l; } return p[0]; };
const luwes = (p: T2[], s: number): T2 => { let x = 0, y = 0; for (let i = -3; i <= 3; i++) { const a = mentah(p, s + i * 0.17); x += a[0] / 7; y += a[1] / 7; } return [x, y]; };
type M = { p: T2[]; s0: number; k: number; urut: number };
export const MOTOR: M[] = PUTARAN.flatMap((p, j) => { const L = panjang(p); const n = Math.floor(L / 1.95); return Array.from({ length: n }, (_, i) => ({ p, s0: (i / n) * L + (random(`g${j}${i}`) - 0.5) * 0.4, k: Math.floor(random(`k${j}${i}`) * 4), urut: random(`u${j}${i}`) })); });
export const letak = (q: M, f: number): { di: V3; a: number } => { const s = q.s0 + f * 0.085; const [x, y] = luwes(q.p, s); const [u, v] = luwes(q.p, s + 0.1); return { di: [x, y, 0.03], a: Math.atan2(v - y, u - x) }; };
/** rapat(f) 0..1 = bagian motor yang sudah muncul */
export const Mini: React.FC<{ pr: Pr; f: number; rapat: (f: number) => number; malam?: boolean }> = ({ pr, f, rapat, malam }) => (
  <div style={{ position: "absolute", width: 1080, height: 1920, filter: malam ? "brightness(.62) saturate(.95) hue-rotate(8deg)" : undefined }}>
    {MOTOR.map((q, i) => {
      if (q.urut > rapat(f)) return null;
      let t = 0; while (t < 14 && q.urut <= rapat(f - t - 1)) t++; // umur sejak muncul
      const { di, a } = letak(q, f); const p = pr(di); if (!p || p[0] < -160 || p[0] > 1240 || p[1] < -160 || p[1] > 2080) return null;
      const w = p[2] * 3.2 * 0.8 * (t >= 14 ? 1 : naik(t, 0, 12, mantul)); const n = ((Math.round(a / (Math.PI / 12)) % 24) + 24) % 24;
      return { y: p[1], e: <Img key={i} src={staticFile(`mini/m${q.k}_${String(n).padStart(2, "0")}.webp`)} style={{ position: "absolute", left: p[0] - w / 2, top: p[1] - w * 0.62, width: w, height: w }} /> };
    }).filter((x): x is { y: number; e: React.JSX.Element } => !!x).sort((x, y) => x.y - y.y).map((x) => x.e)}
  </div>
);
