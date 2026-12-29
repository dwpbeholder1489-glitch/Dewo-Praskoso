import React from "react";
import { proyeksi, Shot, V3 } from "./jalur";

export type Pr = ReturnType<typeof proyeksi>;
export const pakai = (s: Shot, f: number) => proyeksi(s, f);
type Cahaya = { rona: string; rim: string; dari: number; arah: [number, number]; gelap?: number };
/** cahaya tiap set: rona warna, sisi terang, arah datang */
export const CAHAYA: Record<string, Cahaya> = {
  raya: { rona: "1.05 .03 0 0 0  .03 .98 .01 0 0  .02 .03 .94 0 0  0 0 0 1 0", rim: "#FFF0C4", dari: -140, arah: [7, 8] },
  peta: { rona: "1.04 .02 0 0 0  .02 .99 .01 0 0  .02 .03 .98 0 0  0 0 0 1 0", rim: "#FFF4D0", dari: -130, arah: [7, 8] },
  gang: { rona: "1.07 .04 0 0 0  .03 .95 .01 0 0  .02 .03 .84 0 0  0 0 0 1 0", rim: "#FFE0A0", dari: -140, arah: [7, 8] },
  kantor: { rona: "1.03 .04 0 0 0  .03 .93 .01 0 0  .02 .03 .82 0 0  0 0 0 1 0", rim: "#FFE2AE", dari: 180, arah: [8, 5] },
  panggung0: { rona: ".86 .03 0 0 0  .02 .80 .01 0 0  .02 .03 .84 0 0  0 0 0 1 0", rim: "#FFF1D0", dari: -90, arah: [2, 10] },
  panggung: { rona: ".84 .03 0 0 0  .03 .92 .02 0 0  .02 .04 .80 0 0  0 0 0 1 0", rim: "#8CFFA8", dari: -90, arah: [-4, 10] },
  kotahp: { rona: "1.05 .03 0 0 0  .03 .98 .01 0 0  .02 .03 .94 0 0  0 0 0 1 0", rim: "#FFF0C4", dari: -130, arah: [7, 8] },
  kotamalam: { rona: ".80 .03 .03 0 0  .03 .74 .04 0 0  .05 .05 .98 0 .02  0 0 0 1 0", rim: "#FFD98C", dari: -90, arah: [3, 9] },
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
