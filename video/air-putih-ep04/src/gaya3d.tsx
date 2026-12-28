import React from "react";
import { proyeksi, Shot, V3 } from "./jalur";

export type Pr = ReturnType<typeof proyeksi>;
export const pakai = (s: Shot, f: number) => proyeksi(s, f);
type Cahaya = { rona: string; rim: string; dari: number; arah: [number, number]; gelap?: number };
/** cahaya tiap set: rona warna, sisi terang, arah datang */
export const CAHAYA: Record<string, Cahaya> = {
  ruang: { rona: "1.04 .03 0 0 0  .02 .95 .02 0 0  .02 .04 .94 0 0  0 0 0 1 0", rim: "#FFEBC2", dari: -50, arah: [-7, 8] },
  kios: { rona: "1.02 .02 0 0 0  .02 .99 .02 0 0  .02 .03 .97 0 0  0 0 0 1 0", rim: "#FFF3CF", dari: -60, arah: [-7, 8] },
  hujan: { rona: ".86 .03 .03 0 0  .02 .9 .05 0 0  .03 .06 1 0 .02  0 0 0 1 0", rim: "#D6E6FF", dari: -90, arah: [0, 9] },
  terik: { rona: "1.08 .04 0 0 .01  .03 .97 0 0 0  .02 .02 .88 0 0  0 0 0 1 0", rim: "#FFF0B8", dari: -60, arah: [-7, 8] },
  studio: { rona: ".96 .02 .03 0 0  .02 .98 .04 0 0  .03 .05 1.05 0 .02  0 0 0 1 0", rim: "#FFF6E0", dari: -60, arah: [-6, 9] },
  studio2: { rona: ".96 .02 .03 0 0  .02 .98 .04 0 0  .03 .05 1.05 0 .02  0 0 0 1 0", rim: "#FFF6E0", dari: -60, arah: [-6, 9] },
  kota5: { rona: "1 .02 0 0 0  .02 .99 .02 0 0  .02 .03 .98 0 0  0 0 0 1 0", rim: "#FFF6DC", dari: -140, arah: [7, 8] },
  museum: { rona: ".98 .02 .02 0 0  .02 .92 .03 0 0  .03 .04 .98 0 .01  0 0 0 1 0", rim: "#FFE3A8", dari: -90, arah: [0, 9] },
  museum0: { rona: ".98 .02 .02 0 0  .02 .92 .03 0 0  .03 .04 .98 0 .01  0 0 0 1 0", rim: "#FFE3A8", dari: -90, arah: [0, 9] },
  lama: { rona: "1.05 .06 0 0 .01  .05 .84 0 0 0  .04 .04 .7 0 0  0 0 0 1 0", rim: "#FFCF86", dari: -110, arah: [5, 9] },
  sumber: { rona: ".96 .03 0 0 0  .02 1 .03 0 0  .02 .05 .97 0 0  0 0 0 1 0", rim: "#F2FFE0", dari: -60, arah: [-7, 8] },
  pabrik: { rona: ".94 .02 .03 0 0  .02 .98 .04 0 0  .03 .05 1.05 0 .01  0 0 0 1 0", rim: "#F0FAFF", dari: -90, arah: [0, 9] },
  gudang4: { rona: "1.02 .03 0 0 0  .03 .95 .02 0 0  .03 .04 .92 0 0  0 0 0 1 0", rim: "#FFEFD0", dari: -90, arah: [0, 9] },
};
/** Bahan tanah liat + badan membulat + sapuan cahaya set. */
export const Bahan: React.FC = () => (
  <defs>
    {Object.entries(CAHAYA).map(([n, c]) => (
      <filter key={n} id={`b-${n}`} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.32" numOctaves={3} seed={4} result="serat" />
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={9} result="bopeng" />
        <feDiffuseLighting in="serat" surfaceScale={0.85} diffuseConstant={1.18} lightingColor="#fff" result="s1"><feDistantLight azimuth={c.dari} elevation={58} /></feDiffuseLighting>
        <feDiffuseLighting in="bopeng" surfaceScale={4.5} diffuseConstant={1.16} lightingColor="#fff" result="s2"><feDistantLight azimuth={c.dari} elevation={60} /></feDiffuseLighting>
        <feGaussianBlur in="SourceAlpha" stdDeviation="20" result="bulat" />
        <feDiffuseLighting in="bulat" surfaceScale={30} diffuseConstant={1.24} lightingColor="#FFF1DC" result="s3"><feDistantLight azimuth={c.dari} elevation={54} /></feDiffuseLighting>
        <feBlend in="SourceGraphic" in2="s1" mode="multiply" result="m1" /><feBlend in="m1" in2="s2" mode="multiply" result="m2" /><feBlend in="m2" in2="s3" mode="multiply" result="m3" />
        <feColorMatrix in="m3" values={c.rona} result="m4" /><feComposite in="m4" in2="SourceAlpha" operator="in" result="badan" />
        <feOffset in="SourceAlpha" dx={c.arah[0]} dy={c.arah[1]} result="g" /><feGaussianBlur in="g" stdDeviation="4" result="gb" /><feComposite in="SourceAlpha" in2="gb" operator="out" result="tepi" />
        <feFlood floodColor={c.rim} floodOpacity={0.8} /><feComposite in2="tepi" operator="in" result="rim" />
        <feMerge><feMergeNode in="badan" /><feMergeNode in="rim" /></feMerge>
      </filter>
    ))}
    <radialGradient id="pendar"><stop offset="0" stopColor="#FFE2A0" stopOpacity=".95" /><stop offset=".25" stopColor="#FFC76A" stopOpacity=".42" /><stop offset="1" stopColor="#FFB04A" stopOpacity="0" /></radialGradient>
    <filter id="kabur"><feGaussianBlur stdDeviation="14 6" /></filter>
  </defs>
);
/** Tokoh kertas (tinggi ±525 satuan, kaki di 0,0) berdiri di titik dunia; `tinggi` meter. */
export const Di: React.FC<{ pr: Pr; di: V3; tinggi?: number; set: string; putar?: number; balik?: boolean; bayang?: number; naik?: number; children: React.ReactNode }> = ({ pr, di, tinggi = 1.35, set, putar = 0, balik, bayang = 1, naik = 0, children }) => {
  const p = pr([di[0], di[1], di[2] + naik]);
  const t = pr(di);
  if (!p || !t) return null;
  const s = (p[2] * tinggi) / 525;
  return (
    <>
      {bayang ? <ellipse cx={t[0] + 20 * s} cy={t[1] + 3} rx={175 * s * (1 / (1 + naik))} ry={30 * s} fill="#150A1C" opacity={(0.62 * bayang) / (1 + naik * 1.5)} filter="url(#kabur)" /> : null}
      <g transform={`translate(${p[0]} ${p[1]}) rotate(${putar}) scale(${balik ? -s : s} ${s})`} filter={`url(#b-${set})`}>{children}</g>
    </>
  );
};
