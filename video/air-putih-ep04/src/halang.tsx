import React from "react";
import { proyeksi, V3 } from "./jalur";

type Pr = ReturnType<typeof proyeksi>;
type T2 = [number, number];
/** selubung cembung (monotone chain) */
const selubung = (t: T2[]): T2[] => {
  const p = [...t].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const sisi = (q: T2[]) => { const h: T2[] = []; for (const c of q) { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (c[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (c[0] - h[h.length - 2][0]) <= 0) h.pop(); h.push(c); } h.pop(); return h; };
  return [...sisi(p), ...sisi(p.reverse())];
};
/** Balok/atap penghalang: titik-titik sudutnya di dunia + pusatnya di tanah. */
export type Penghalang = { pusat: V3; badan: V3[][] };
/** Menyembunyikan bagian `children` (benda di titik `di`) yang berada di belakang gedung. */
export const Halang: React.FC<{ pr: Pr; di: V3; id: string; daftar: Penghalang[]; children: React.ReactNode }> = ({ pr, di, id, daftar, children }) => {
  const p = pr(di); if (!p) return null;
  const bentuk = daftar.filter((h) => { const q = pr(h.pusat); return !q || q[2] > p[2]; }).flatMap((h) => h.badan)
    .map((b) => b.map((v) => pr(v))).filter((b) => b.every(Boolean)).map((b) => selubung(b.map((v) => [v![0], v![1]] as T2)));
  if (!bentuk.length) return <>{children}</>;
  return <><mask id={id} maskUnits="userSpaceOnUse" x={-3000} y={-3000} width={8000} height={8000}><rect x={-3000} y={-3000} width={8000} height={8000} fill="#fff" />{bentuk.map((b, i) => <polygon key={i} points={b.map((t) => t.join(",")).join(" ")} fill="#000" />)}</mask><g mask={`url(#${id})`}>{children}</g></>;
};
/** rumah dari blender/gedung.py: [x, y, skala, putaran, tinggi, beratap] */
export const rumahJadi = ([x, y, s, rz, h, atap]: number[]): Penghalang => {
  const g = (a: number, b: number, z: number): V3 => [x + (a * Math.cos(rz) - b * Math.sin(rz)) * s, y + (a * Math.sin(rz) + b * Math.cos(rz)) * s, z * s];
  const kotak = (a: number, b: number, z0: number, z1: number) => [z0, z1].flatMap((z) => [g(-a, -b, z), g(a, -b, z), g(a, b, z), g(-a, b, z)]);
  return { pusat: [x, y, 0], badan: [kotak(1.5, 1.3, 0, h), atap ? [g(-1.75, -1.6, h), g(1.75, -1.6, h), g(1.75, 1.6, h), g(-1.75, 1.6, h), g(-1.75, 0, h + 1.25), g(1.75, 0, h + 1.25)] : kotak(1.6, 1.4, h, h + 0.18)] };
};
