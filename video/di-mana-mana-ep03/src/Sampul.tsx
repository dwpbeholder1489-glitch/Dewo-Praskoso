import React from "react";
import { AbsoluteFill, Freeze } from "remotion";
import { Film } from "./Film";
import { SHOT } from "./jalur";

const Tx: React.FC<{ y: number; s: number; w: string; tepi?: number; children: string }> = ({ y, s, w, tepi = 34, children }) => <text x={540} y={y} fontFamily="Jakarta" fontWeight={800} fontSize={s} letterSpacing={-s * 0.03} textAnchor="middle" fill={w} stroke="#10143A" strokeWidth={tepi} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
/** Sampul: UFO mengangkat toko, alien melambai. Teks dari naskah pemilik. */
export const Sampul: React.FC = () => (
  <AbsoluteFill>
    <Freeze frame={SHOT.find((x) => x.nama === "angkasa")!.f0 + 58}><Film suara={false} sampul /></Freeze>
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="rotate(-3 540 250)"><Tx y={190} s={92} w="#fff">KENAPA INDOMARET</Tx><Tx y={345} s={150} w="#FFD23F">ADA DI MANA-</Tx><Tx y={495} s={150} w="#FFD23F">MANA?!</Tx></g>
      <g transform="rotate(-3 540 1690)"><rect x={90} y={1580} width={900} height={230} rx={34} fill="#D81E2C" stroke="#10143A" strokeWidth={14} /><Tx y={1675} s={76} w="#fff" tepi={0}>MAU MENGUASAI</Tx><Tx y={1782} s={104} w="#FFD23F" tepi={0}>BUMI?!</Tx></g>
    </svg>
  </AbsoluteFill>
);
