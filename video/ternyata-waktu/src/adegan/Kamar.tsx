import React from "react";
import { Jendela, Kalender, Meja, Mug, Sofa, TV, Laptop } from "../Benda";
import { w } from "../tema";

/** Lantai kamar = y 1320. Area sofa x 200–800, TV x 1000, meja x 1250–1850. */
export const LANTAI = 1320;
export const MEJA = { x: 1250, atas: 1040, lebar: 600 };
export const KURSI = { x: 1360, duduk: 1110 };

export const Dinding: React.FC<{ malam?: boolean }> = ({ malam }) => (
  <g>
    <rect x={-800} y={-600} width={3600} height={LANTAI + 600} fill={malam ? w.malamDinding : w.dinding} />
    <rect x={-800} y={LANTAI} width={3600} height={1400} fill={malam ? "#1B2747" : w.lantai} />
    <line x1={-800} y1={LANTAI} x2={2800} y2={LANTAI} stroke={w.charcoal} strokeWidth={6} />
    <Jendela x={420} y={380} malam={malam} />
    <rect x={1500} y={430} width={180} height={230} rx={8} fill={malam ? "#334155" : "#F8E7C9"} stroke={w.charcoal} strokeWidth={6} />
    <rect x={1530} y={470} width={120} height={20} rx={6} fill={w.charcoal} opacity={0.25} />
    <rect x={1530} y={510} width={90} height={20} rx={6} fill={w.charcoal} opacity={0.25} />
  </g>
);

export const Perabot: React.FC<{ malam?: boolean; tv?: boolean; f?: number; layar?: string }> = ({ malam, tv, f = 0, layar }) => (
  <g>
    <Sofa x={500} y={LANTAI} warna={malam ? "#9A5A4A" : "#E58E6B"} />
    <TV x={1010} y={LANTAI - 60} s={0.8} nyala={tv} f={f} />
    <Meja x={MEJA.x} y={MEJA.atas} lebar={MEJA.lebar} tinggi={LANTAI - MEJA.atas - 30} />
    <Laptop x={1600} y={MEJA.atas} s={1} layar={layar ?? (malam ? w.jingga : "#CBD5E1")} />
    {/* kursi */}
    <g>
      <rect x={KURSI.x - 70} y={KURSI.duduk} width={150} height={24} rx={8} fill={w.kayuTua} stroke={w.charcoal} strokeWidth={6} />
      <rect x={KURSI.x - 80} y={KURSI.duduk - 200} width={24} height={220} rx={8} fill={w.kayuTua} stroke={w.charcoal} strokeWidth={6} />
      <line x1={KURSI.x - 50} y1={KURSI.duduk + 24} x2={KURSI.x - 60} y2={LANTAI} stroke={w.charcoal} strokeWidth={10} />
      <line x1={KURSI.x + 60} y1={KURSI.duduk + 24} x2={KURSI.x + 70} y2={LANTAI} stroke={w.charcoal} strokeWidth={10} />
    </g>
  </g>
);

export const MugMeja: React.FC<{ f: number; uap?: number }> = ({ f, uap = 1 }) => <Mug x={1780} y={MEJA.atas} s={0.8} uap={uap} f={f} />;

/** Kalender di latar depan, koordinat layar TETAP (kontinuitas match cut). */
export const KalenderTetap: React.FC<{ hari: string; sub?: string; malam?: boolean; lingkar?: boolean; sobek?: number }> = (p) => <Kalender x={110} y={300} s={0.9} {...p} />;
