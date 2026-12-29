import React from "react";
import { AbsoluteFill } from "remotion";
import { Film } from "./Film";

const Tx: React.FC<{ y: number; s: number; w: string; tepi?: number; children: string }> = ({ y, s, w, tepi = 34, children }) => <text x={540} y={y} fontFamily="Jakarta" fontWeight={800} fontSize={s} letterSpacing={-s * 0.03} textAnchor="middle" fill={w} stroke="#10143A" strokeWidth={tepi} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
/** Sampul: narator dikepung motor. Teks dari judul pemilik; nama Gojek sengaja tidak disebut (jawabannya ada di video). */
export const Sampul: React.FC<{ draf?: boolean }> = ({ draf = false }) => (
  <AbsoluteFill>
    <Film suara={false} musik={false} draf={draf} sampul={40} />
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="rotate(-3 540 250)"><Tx y={210} s={124} w="#fff">GUE CURIGA</Tx><Tx y={360} s={138} w="#FFD23F">INDONESIA INI</Tx></g>
      <g transform="rotate(-3 540 1690)"><rect x={60} y={1520} width={960} height={280} rx={34} fill="#D8322C" stroke="#10143A" strokeWidth={14} /><Tx y={1620} s={76} w="#fff" tepi={0}>SEBENARNYA CUMA</Tx><Tx y={1756} s={122} w="#FFD23F" tepi={0}>1 PERUSAHAAN</Tx></g>
    </svg>
  </AbsoluteFill>
);
