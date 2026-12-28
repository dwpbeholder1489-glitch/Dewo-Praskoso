import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Mood, moodPada, Tanya } from "./Tanya";

/** Contoh gaya: gambar Blender + Si Tanda Tanya yang ikut kena cahaya set. */
export type Contoh = { plat: string; x: number; y: number; s: number; mood: Mood; lihat: number; kiri: [number, number]; kanan: [number, number]; miring: number; pantul: boolean; judul: [string, string]; ty: number; besar: number };
export const Gaya: React.FC<Contoh> = (c) => {
  const tokoh = <Tanya f={30} p={{ wajah: moodPada(30, [[0, c.mood]]), kiri: c.kiri, kanan: c.kanan, lihat: c.lihat, lihatY: -0.4, rambut: 9, miring: c.miring }} />;
  return (
    <AbsoluteFill>
      <Img src={staticFile(c.plat)} style={{ position: "absolute", width: 1080, height: 1920 }} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          {/* rona malam + tepi terang dari lampu toko di belakang */}
          <filter id="malam" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            {/* bahan: serat halus + bopeng tanah liat, disinari dari kanan atas */}
            <feTurbulence type="fractalNoise" baseFrequency="0.32" numOctaves={4} seed={4} result="serat" />
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={3} seed={9} result="bopeng" />
            <feDiffuseLighting in="serat" surfaceScale={0.85} diffuseConstant={1.18} lightingColor="#fff" result="s1"><feDistantLight azimuth={-55} elevation={58} /></feDiffuseLighting>
            <feDiffuseLighting in="bopeng" surfaceScale={4.5} diffuseConstant={1.16} lightingColor="#fff" result="s2"><feDistantLight azimuth={-55} elevation={60} /></feDiffuseLighting>
            {/* badan membulat: tepi menggelap */}
            <feGaussianBlur in="SourceAlpha" stdDeviation="20" result="bulat" />
            <feDiffuseLighting in="bulat" surfaceScale={34} diffuseConstant={1.24} lightingColor="#FFF1DC" result="s3"><feDistantLight azimuth={-58} elevation={54} /></feDiffuseLighting>
            <feBlend in="SourceGraphic" in2="s1" mode="multiply" result="m1" /><feBlend in="m1" in2="s2" mode="multiply" result="m2" /><feBlend in="m2" in2="s3" mode="multiply" result="m3" />
            <feColorMatrix in="m3" values="1.06 .02 0 0 0  .02 .92 .03 0 0  .03 .05 .98 0 .02  0 0 0 1 0" result="m4" /><feComposite in="m4" in2="SourceAlpha" operator="in" result="badan" />
            {/* cahaya toko hanya menyapu satu sisi, bukan garis keliling */}
            <feOffset in="SourceAlpha" dx={-7} dy={8} result="g" /><feGaussianBlur in="g" stdDeviation="4" result="gb" /><feComposite in="SourceAlpha" in2="gb" operator="out" result="tepi" />
            <feFlood floodColor="#FFE6B4" floodOpacity={0.8} /><feComposite in2="tepi" operator="in" result="rim" />
            <feMerge><feMergeNode in="badan" /><feMergeNode in="rim" /></feMerge>
          </filter>
          <filter id="kabur"><feGaussianBlur stdDeviation="16 7" /></filter>
          <linearGradient id="gelap" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#0C1030" stopOpacity=".55" /><stop offset="1" stopColor="#0C1030" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={1080} height={700} fill="url(#gelap)" />
        {c.pantul ? <g transform={`translate(${c.x} ${c.y + 6}) scale(${c.s} ${-c.s * 0.75})`} opacity={0.2} filter="url(#kabur)">{tokoh}</g> : null}
        <ellipse cx={c.x + 26} cy={c.y + 4} rx={190 * c.s} ry={34 * c.s} fill="#170A1C" opacity={0.6} filter="url(#kabur)" />
        <g transform={`translate(${c.x} ${c.y}) scale(${c.s})`} filter="url(#malam)">{tokoh}</g>
        <g fontFamily="Jakarta" fontWeight={800} textAnchor="middle" paintOrder="stroke" strokeLinejoin="round" stroke="#10143A" strokeWidth={22}>
          <text x={540} y={c.ty} fontSize={82} fill="#fff">{c.judul[0]}</text><text x={540} y={c.ty + 118} fontSize={c.besar} fill="#FFD23F">{c.judul[1]}</text>
        </g>
        <text x={540} y={1886} fontFamily="Jakarta" fontWeight={800} fontSize={25} fill="#fff" opacity={0.75} textAnchor="middle">Ilustrasi. Bukan iklan, tidak berafiliasi dengan Indomaret</text>
      </svg>
    </AbsoluteFill>
  );
};
