import React from "react";
import { proyeksi, Shot, V3 } from "./jalur";

export type Pr = ReturnType<typeof proyeksi>;
export const pakai = (s: Shot, f: number) => proyeksi(s, f);
type Cahaya = { rona: string; rim: string; dari: number; arah: [number, number]; gelap?: number };
/** cahaya tiap set: rona warna, sisi terang, arah datang */
export const CAHAYA: Record<string, Cahaya> = {
  jalan: { rona: "1.05 .02 0 0 0  .02 .92 .03 0 0  .03 .05 .98 0 .02  0 0 0 1 0", rim: "#FFE6B4", dari: -58, arah: [-7, 8] },
  angkasa: { rona: ".86 .02 .04 0 0  .02 .98 .06 0 0  .04 .1 1.02 0 .03  0 0 0 1 0", rim: "#A9FFE0", dari: -100, arah: [0, 9] },
  duel: { rona: "1.08 .06 0 0 .02  .04 .84 0 0 0  .03 .04 .72 0 0  0 0 0 1 0", rim: "#FFD08A", dari: -90, arah: [0, 10] },
  kota: { rona: "1 .02 0 0 0  .02 .99 .02 0 0  .02 .03 .98 0 0  0 0 0 1 0", rim: "#FFF6DC", dari: -140, arah: [7, 8] },
  gudang: { rona: ".95 .02 .02 0 0  .02 .97 .03 0 0  .02 .04 1.02 0 .01  0 0 0 1 0", rim: "#E6F0FF", dari: -90, arah: [0, 9] },
  dalam: { rona: "1 .02 0 0 0  .02 .98 .01 0 0  .02 .02 .95 0 0  0 0 0 1 0", rim: "#FFFBEA", dari: -90, arah: [0, 9] },
  peta: { rona: ".9 .02 .04 0 0  .02 .92 .06 0 0  .04 .08 1.04 0 .04  0 0 0 1 0", rim: "#FFE08A", dari: -110, arah: [6, 8] },
  pikir: { rona: "1 .02 .03 0 .01  .02 .92 .03 0 0  .05 .05 1.02 0 .03  0 0 0 1 0", rim: "#FFD9F0", dari: -60, arah: [-6, 9] },
  warung: { rona: "1.06 .03 0 0 .01  .03 .9 .02 0 0  .03 .05 .92 0 .01  0 0 0 1 0", rim: "#FFD48A", dari: -120, arah: [7, 8] },
  mars: { rona: "1.05 .04 0 0 .01  .04 .84 0 0 0  .03 .03 .78 0 0  0 0 0 1 0", rim: "#FFD9A8", dari: -150, arah: [8, 7] },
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
/** Lampu gantung di depan toko (set jalan & warung): kabel melengkung + bohlam yang berkedip pelan. */
export const Untaian: React.FC<{ pr: Pr; f: number }> = ({ pr, f }) => {
  const A: V3 = [-3.05, -2.6, 5.0], B: V3 = [4.55, -3.9, 5.6];
  const di = (q: number): V3 => [A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q, A[2] + (B[2] - A[2]) * q - 3 * q * (1 - q)];
  const k = Array.from({ length: 41 }, (_, i) => pr(di(i / 40)));
  if (k.some((x) => !x)) return null;
  return (
    <g>
      <path d={`M${k.map((x) => `${x![0].toFixed(1)} ${x![1].toFixed(1)}`).join("L")}`} fill="none" stroke="#1A1626" strokeWidth={Math.max(2, k[20]![2] * 0.018)} />
      {Array.from({ length: 14 }, (_, i) => {
        const p = pr(di((i + 1) / 15))!; const s = p[2] / 100; const n = 0.9 + 0.1 * Math.sin(f * 0.13 + i * 1.9);
        return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s})`}><circle cy={10} r={46} fill="url(#pendar)" opacity={0.8 * n} /><path d="M-2.4 -1h4.8v5c5 5 6 11 0 14.5h-4.8c-6 -3.5 -5 -9.5 0 -14.5Z" fill="#FFF6DE" /><rect x={-2.6} y={-1.5} width={5.2} height={5} fill="#3A3040" /></g>;
      })}
    </g>
  );
};
/** Umbul-umbul melintang di jalan duel, berkibar. */
export const Umbul: React.FC<{ pr: Pr; f: number }> = ({ pr, f }) => {
  const di = (q: number, dz = 0): V3 => [-3.3 + 6.6 * q, -5.5 + Math.sin(f * 0.12 + q * 20) * dz * 0.25, 6.2 - 2 * q * (1 - q) - dz];
  const n = 22; const k = Array.from({ length: n + 1 }, (_, i) => pr(di(i / n)));
  if (k.some((x) => !x)) return null;
  return <g><path d={`M${k.map((x) => `${x![0]} ${x![1]}`).join("L")}`} fill="none" stroke="#2B1F2A" strokeWidth={3} />{Array.from({ length: n }, (_, i) => { const c = pr(di((i + 0.45) / n, 0.38))!; const [a, b] = [k[i]!, pr(di((i + 0.86) / n))!]; return <path key={i} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}Z`} fill={["#C61C2A", "#1C5AA0", "#E8A81C"][i % 3]} />; })}</g>;
};
