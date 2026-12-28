import React from "react";
import { AbsoluteFill } from "remotion";
import { Film } from "./Film";
import { SHOT } from "./jalur";

const Tx: React.FC<{ y: number; s: number; w: string; tepi?: number; children: string }> = ({ y, s, w, tepi = 34, children }) => <text x={540} y={y} fontFamily="Jakarta" fontWeight={800} fontSize={s} letterSpacing={-s * 0.03} textAnchor="middle" fill={w} stroke="#10143A" strokeWidth={tepi} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
/** Sampul: narator di balik kios air putih, pembeli kaget. Teks dari judul pemilik. */
export const Sampul: React.FC<{ draf?: boolean }> = ({ draf = false }) => (
  <AbsoluteFill>
    <Film suara={false} musik={false} draf={draf} sampul={SHOT.find((x) => x.nama === "ribu")!.f0 + 54} />
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="rotate(-3 540 250)"><Tx y={210} s={118} w="#fff">JUALAN AIR PUTIH,</Tx><Tx y={385} s={172} w="#FFD23F">KOK BISA</Tx></g>
      <g transform="rotate(-3 540 1690)"><rect x={70} y={1560} width={940} height={250} rx={34} fill="#1F6FD6" stroke="#10143A" strokeWidth={14} /><Tx y={1662} s={80} w="#fff" tepi={0}>JADI BISNIS</Tx><Tx y={1782} s={128} w="#FFD23F" tepi={0}>RAKSASA?!</Tx></g>
    </svg>
  </AbsoluteFill>
);
