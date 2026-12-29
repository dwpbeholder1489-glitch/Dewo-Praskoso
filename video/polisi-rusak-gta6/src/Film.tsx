import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import * as A from "./adegan";
import { Bahan } from "./gaya3d";
import { proyeksi, SHOT, shotPada } from "./jalur";
import { p, TUTUP } from "./naskah";
import { Gaya, Teks } from "./Teks";

const ADEGAN: Record<string, React.FC<A.P>> = { lantai: A.Lantai, kampung: A.Kampung, tunggu: A.Tunggu };
const GAYA: Record<string, Gaya> = { lantai: { y: 90, besar: 150 }, kampung: { y: 90, keras: true, besar: 150 }, tunggu: { y: 90, keras: true, besar: 150 } };
/** benda bergerak digambar di atas tokoh pada shot ini */
const DEPAN = new Set<string>([]);
export const Film: React.FC<{ teks?: boolean; suara?: boolean; gerak?: boolean }> = ({ teks = true, suara = true, gerak = true }) => {
  const f0 = useCurrentFrame();
  const f = Math.min(f0, TUTUP - 1);
  const s = shotPada(f) ?? SHOT[SHOT.length - 1];
  const B = ADEGAN[s.nama];
  const n = String(f).padStart(5, "0");
  const L = gerak ? <Img src={staticFile(`gerak/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920 }} /> : null;
  const T = <svg width={1080} height={1920} style={{ position: "absolute" }}><Bahan /><B f={f} s={s} pr={proyeksi(s, f)} /></svg>;
  return (
    <AbsoluteFill style={{ background: "#0B0D22" }}>
      <AbsoluteFill style={{ transform: `scale(1.035)` }}>
        <Img src={staticFile(`latar/${n}.jpg`)} style={{ position: "absolute", width: 1080, height: 1920 }} />
        {DEPAN.has(s.nama) ? <>{T}{L}</> : <>{L}{T}</>}
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={1892} fontFamily="Jakarta" fontWeight={800} fontSize={24} fill="#fff" stroke="#10143A" strokeWidth={5} paintOrder="stroke" opacity={0.85} textAnchor="middle">{f < p("gta", 1) ? "Ilustrasi. Cerita disederhanakan" : "Cerita disederhanakan. Tidak berafiliasi dengan Rockstar Games"}</text>
      </svg>
      {teks && f0 < TUTUP ? <Teks f={f} gaya={GAYA} /> : null}
      {f0 >= TUTUP ? <svg width={1080} height={1920} style={{ position: "absolute" }}><A.Penutup l={f0 - TUTUP} /></svg> : null}
      {suara ? <Audio src={staticFile("audio/tanpa-musik.m4a")} /> : null}
    </AbsoluteFill>
  );
};
