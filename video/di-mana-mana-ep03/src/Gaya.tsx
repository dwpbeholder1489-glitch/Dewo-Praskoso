import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Mood, moodPada, Tanya } from "./Tanya";

/** Contoh gaya: gambar Blender + Si Tanda Tanya yang ikut kena cahaya set. */
export type Contoh = { plat: string; x: number; y: number; s: number; mood: Mood; lihat: number; kiri: [number, number]; kanan: [number, number]; miring: number; pantul: boolean; judul: [string, string]; ty: number };
export const Gaya: React.FC<Contoh> = (c) => {
  const tokoh = <Tanya f={30} p={{ wajah: moodPada(30, [[0, c.mood]]), kiri: c.kiri, kanan: c.kanan, lihat: c.lihat, lihatY: -0.4, rambut: 9, miring: c.miring }} />;
  return (
    <AbsoluteFill>
      <Img src={staticFile(c.plat)} style={{ position: "absolute", width: 1080, height: 1920 }} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          {/* rona malam + tepi terang dari lampu toko di belakang */}
          <filter id="malam" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" values=".86 .03 .02 0 0  .02 .76 .05 0 0  .03 .06 .86 0 .035  0 0 0 1 0" result="w" />
            <feMorphology in="SourceAlpha" operator="erode" radius="3" result="k" /><feGaussianBlur in="k" stdDeviation="5" result="kb" />
            <feComposite in="SourceAlpha" in2="kb" operator="arithmetic" k2={1} k3={-1} result="tepi" />
            <feFlood floodColor="#FFE2A6" /><feComposite in2="tepi" operator="in" result="rim" /><feComposite in="rim" in2="SourceAlpha" operator="in" result="rimm" />
            <feMerge><feMergeNode in="w" /><feMergeNode in="rimm" /></feMerge>
          </filter>
          <filter id="kabur"><feGaussianBlur stdDeviation="16 7" /></filter>
          <linearGradient id="gelap" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0C1030" stopOpacity=".55" /><stop offset="1" stopColor="#0C1030" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={1080} height={700} fill="url(#gelap)" />
        {c.pantul ? <g transform={`translate(${c.x} ${c.y + 6}) scale(${c.s} ${-c.s * 0.75})`} opacity={0.2} filter="url(#kabur)">{tokoh}</g> : null}
        <ellipse cx={c.x + 26} cy={c.y + 4} rx={190 * c.s} ry={34 * c.s} fill="#170A1C" opacity={0.6} filter="url(#kabur)" />
        <g transform={`translate(${c.x} ${c.y}) scale(${c.s})`} filter="url(#malam)">{tokoh}</g>
        <g fontFamily="Jakarta" fontWeight={800} textAnchor="middle" paintOrder="stroke" strokeLinejoin="round" stroke="#10143A" strokeWidth={22}>
          <text x={540} y={c.ty} fontSize={82} fill="#fff">{c.judul[0]}</text><text x={540} y={c.ty + 118} fontSize={118} fill="#FFD23F">{c.judul[1]}</text>
        </g>
        <text x={540} y={1886} fontFamily="Jakarta" fontWeight={800} fontSize={25} fill="#fff" opacity={0.75} textAnchor="middle">Ilustrasi. Bukan iklan, tidak berafiliasi dengan Indomaret</text>
      </svg>
    </AbsoluteFill>
  );
};
