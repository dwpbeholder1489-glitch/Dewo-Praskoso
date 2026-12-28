import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import * as A1 from "./adegan1";
import { Bahan } from "./gaya3d";
import { proyeksi, SHOT, shotPada } from "./jalur";
import ada from "./motor.json";
import { m, TUTUP } from "./naskah";
import { P } from "./pemain";
import { Gaya, Teks } from "./Teks";

const ADEGAN: Record<string, React.FC<P>> = { curiga: A1.Curiga, keluar: A1.Keluar, makanan: A1.Makanan, barang: A1.Barang, orang: A1.Orang5, lah: A1.Lah, aneh: A1.Aneh, motor: A1.MotorSaja };
const GAYA: Record<string, Gaya> = {
  curiga: { keras: true, besar: 200 }, makanan: { y: 150, warna: "#FF8A5E" }, barang: { y: 150, warna: "#8FDCFF" }, orang: { y: 150, warna: "#FFD23F" }, lah: { keras: true, y: 130, besar: 220 }, aneh: { y: 150 }, motor: { keras: true, y: 130, besar: 270 },
};
export const Film: React.FC<{ suara?: boolean; musik?: boolean; sampul?: number; draf?: boolean }> = ({ suara = true, musik = true, sampul, draf }) => {
  const kini = useCurrentFrame(); const f0 = sampul ?? kini;
  const f = Math.min(f0, TUTUP - 1);
  const s = shotPada(f) ?? SHOT[SHOT.length - 1];
  const A = ADEGAN[s.nama];
  const M = ada as Record<string, 1>;
  return (
    <AbsoluteFill style={{ background: "#0B0D22" }}>
      <AbsoluteFill style={{ transform: "scale(1.035)", filter: "saturate(1.32) contrast(1.05)" }}>
        <Img src={staticFile(`${draf ? "draf" : "latar"}/${String(f).padStart(5, "0")}.jpg`)} style={{ position: "absolute", width: 1080, height: 1920 }} />
        <A1.Motor f={f} lap="b" ada={M} draf={draf} />
        <svg width={1080} height={1920} style={{ position: "absolute" }}><Bahan /><A f={f} s={s} pr={proyeksi(s, f)} /></svg>
        <A1.Motor f={f} lap="d" ada={M} draf={draf} />
      </AbsoluteFill>
      {f >= m("gojek") - 2 ? <svg width={1080} height={1920} style={{ position: "absolute" }}><text x={540} y={1892} fontFamily="Jakarta" fontWeight={800} fontSize={24} fill="#fff" stroke="#10143A" strokeWidth={5} paintOrder="stroke" opacity={0.85} textAnchor="middle">Ilustrasi. Bukan iklan, tidak berafiliasi dengan Gojek</text></svg> : null}
      {sampul !== undefined || f0 >= TUTUP ? null : <Teks f={f} gaya={GAYA} />}
      {suara ? <Audio src={staticFile(musik ? "audio/campuran.m4a" : "audio/tanpa-musik.m4a")} /> : null}
    </AbsoluteFill>
  );
};
