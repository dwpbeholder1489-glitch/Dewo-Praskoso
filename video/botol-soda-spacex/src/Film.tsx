import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Nyala, P, Soda, Sumpit } from "./adegan";
import { Bahan } from "./gaya3d";
import { proyeksi, shotPada } from "./jalur";
import { a, m } from "./naskah";
import { Gaya, Teks } from "./Teks";

const ADEGAN: Record<string, React.FC<P>> = { soda: Soda, nyala: Nyala, sumpit: Sumpit };
const GAYA: Record<string, Gaya> = { soda: { y: 90, besar: 150 }, nyala: { y: 1290, sampai: a("nyala") + 30 }, sumpit: { y: 60, keras: true, besar: 124 } };
export const Film: React.FC<{ teks?: boolean }> = ({ teks = true }) => {
  const f = useCurrentFrame();
  const s = shotPada(f);
  if (!s) return <AbsoluteFill style={{ background: "#0B0D22" }} />;
  const A = ADEGAN[s.nama];
  return (
    <AbsoluteFill style={{ background: "#0B0D22" }}>
      <AbsoluteFill style={{ transform: "scale(1.035)" }}>
        <Img src={staticFile(`latar/${String(f).padStart(5, "0")}.jpg`)} style={{ position: "absolute", width: 1080, height: 1920 }} />
        <svg width={1080} height={1920} style={{ position: "absolute" }}><Bahan /><A f={f} s={s} pr={proyeksi(s, f)} /></svg>
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={1892} fontFamily="Jakarta" fontWeight={800} fontSize={24} fill="#fff" stroke="#10143A" strokeWidth={5} paintOrder="stroke" opacity={0.85} textAnchor="middle">{f < m("spacex") ? "Ilustrasi. Cerita disederhanakan" : "Cerita disederhanakan. Tidak berafiliasi dengan SpaceX atau NASA"}</text>
      </svg>
      {teks ? <Teks f={f} gaya={GAYA} /> : null}
    </AbsoluteFill>
  );
};
