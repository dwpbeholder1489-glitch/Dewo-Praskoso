import React from "react";
import { w } from "../tema";

/** Monster kecil: lingkaran ungu, dua mata, kaki garis. squash = -1..1 (pegas ringan). */
export const Monster: React.FC<{ x: number; y: number; r?: number; squash?: number; langkah?: number; mataKe?: number; opacity?: number; warna?: string }> = ({ x, y, r = 50, squash = 0, langkah = 0, mataKe = 0, opacity = 1, warna = w.monster }) => {
  const sx = 1 + squash * 0.12;
  const sy = 1 - squash * 0.12;
  const kaki = [-0.35, 0.35].map((k, i) => {
    const ay = Math.sin(langkah + i * Math.PI) * 6;
    return <line key={i} x1={k * r} y1={r * 0.85} x2={k * r * 1.2} y2={r * 1.35 + Math.min(0, ay)} stroke={w.charcoal} strokeWidth={Math.max(5, r * 0.12)} strokeLinecap="round" />;
  });
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      {kaki}
      <g transform={`translate(0 ${r}) scale(${sx} ${sy}) translate(0 ${-r})`}>
        <circle r={r} fill={warna} stroke={w.charcoal} strokeWidth={Math.max(4, r * 0.1)} />
        {[-0.34, 0.34].map((k, i) => (
          <g key={i}>
            <circle cx={k * r} cy={-r * 0.12} r={r * 0.22} fill={w.putih} stroke={w.charcoal} strokeWidth={Math.max(2.5, r * 0.05)} />
            <circle cx={k * r + mataKe * r * 0.08} cy={-r * 0.1} r={r * 0.09} fill={w.charcoal} />
          </g>
        ))}
        <path d={`M ${-r * 0.2} ${r * 0.32} Q 0 ${r * 0.46} ${r * 0.2} ${r * 0.32}`} stroke={w.charcoal} strokeWidth={Math.max(3, r * 0.07)} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Final boss: gabungan bentuk monster yang sama dalam satu siluet besar (lucu, bukan seram). */
export const Boss: React.FC<{ x: number; y: number; s?: number; napas?: number }> = ({ x, y, s = 1, napas = 0 }) => {
  const b = [
    [0, 0, 260],
    [-230, 90, 170],
    [230, 90, 170],
    [-150, -190, 150],
    [160, -200, 140],
    [0, -330, 130],
  ];
  const mata = [
    [-90, -20, 34], [90, -20, 34], [-250, 70, 22], [250, 70, 22], [-150, -200, 24], [160, -210, 22], [-30, -340, 20], [30, -340, 20],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + napas * 0.015)} ${s * (1 - napas * 0.015)})`}>
      {[-180, -60, 60, 180].map((k, i) => (
        <line key={i} x1={k} y1={200} x2={k * 1.15} y2={330} stroke={w.charcoal} strokeWidth={26} strokeLinecap="round" />
      ))}
      {b.map(([cx, cy, r], i) => (
        <circle key={`o${i}`} cx={cx} cy={cy} r={r + 10} fill={w.charcoal} />
      ))}
      {b.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#7C4DEB" : w.monster} />
      ))}
      {mata.map(([cx, cy, r], i) => (
        <g key={`m${i}`}>
          <circle cx={cx} cy={cy} r={r} fill={w.putih} stroke={w.charcoal} strokeWidth={6} />
          <circle cx={cx} cy={cy + r * 0.2} r={r * 0.42} fill={w.charcoal} />
        </g>
      ))}
      <path d="M -70 90 Q 0 140 70 90" stroke={w.charcoal} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M -40 98 L -30 118 L -20 101 M 20 101 L 30 118 L 40 98" stroke={w.putih} strokeWidth={6} fill="none" strokeLinejoin="round" />
    </g>
  );
};
