import React from "react";

/** Ikon sederhana buatan sendiri, kotak -50..50 */
export type Nama = "orang" | "motor" | "makan" | "dus" | "toko" | "keranjang" | "telepon" | "peta" | "bintang" | "dompet";
const T = "#10143A";
export const Ikon: React.FC<{ n: Nama; w?: string }> = ({ n, w = "#fff" }) => {
  const g = { stroke: w, strokeWidth: 9, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  switch (n) {
    case "orang": return <g fill={w}><circle cy={-20} r={17} /><path d="M-32 36Q-32 4 0 4T32 36Z" /></g>;
    case "motor": return <g {...g}><circle cx={-27} cy={20} r={14} /><circle cx={28} cy={20} r={14} /><path d="M-27 18L-14 0H14L28 20L16 -24H4M-30 -6H-8" /></g>;
    case "makan": return <g {...g}><path d="M-34 -2H34Q32 34 0 34T-34 -2ZM-12 -16q-7 -9 0 -18M8 -16q-7 -9 0 -18" fill={w} fillOpacity={0.25} /></g>;
    case "dus": return <g {...g}><path d="M-32 -14L0 -32L32 -14V20L0 36L-32 20ZM-32 -14L0 2L32 -14M0 2V36" /></g>;
    case "toko": return <g {...g}><path d="M-32 -8V32H32V-8M-38 -10L-30 -32H30L38 -10ZM-8 32V10H12V32" /></g>;
    case "keranjang": return <g {...g}><path d="M-38 -28H-26L-14 14H24L34 -14H-22" /><circle cx={-8} cy={30} r={5} fill={w} /><circle cx={20} cy={30} r={5} fill={w} /></g>;
    case "telepon": return <path d="M-30 -34L-14 -36L-4 -14L-16 -5Q-8 12 8 18L17 6L38 16L34 32Q24 40 8 34Q-28 20 -38 -18Q-38 -30 -30 -34Z" fill={w} />;
    case "peta": return <g {...g}><path d="M0 36Q-26 4 -26 -10A26 26 0 0 1 26 -10Q26 4 0 36Z" /><circle cy={-10} r={8} fill={w} /></g>;
    case "bintang": return <path d="M0 -36L10 -11L37 -9L16 8L23 34L0 20L-23 34L-16 8L-37 -9L-10 -11Z" fill={w} />;
    case "dompet": return <g {...g}><rect x={-36} y={-24} width={72} height={50} rx={10} /><path d="M36 -8H12a8 8 0 0 0 0 18H36" /></g>;
  }
};
export const Bulat: React.FC<{ n: Nama; warna: string; r?: number }> = ({ n, warna, r = 50 }) => <g><circle r={r + 7} fill={T} /><circle r={r} fill={warna} /><g transform={`scale(${r / 66})`}><Ikon n={n} w={warna === "#FFD23F" || warna === "#fff" ? T : "#fff"} /></g></g>;
/** lambang yang digambar ulang: cincin terbuka di bawah + titik (lihat blender/logo5.py) */
export const Lambang: React.FC<{ w: string; r?: number }> = ({ w, r = 50 }) => { const m = 0.8 * r, s = Math.sin((28 * Math.PI) / 180) * m, c = Math.cos((28 * Math.PI) / 180) * m; return <g><path d={`M${-s} ${c}A${m} ${m} 0 1 1 ${s} ${c}`} fill="none" stroke={w} strokeWidth={0.4 * r} strokeLinecap="round" /><circle r={0.35 * r} fill={w} /></g>; };
