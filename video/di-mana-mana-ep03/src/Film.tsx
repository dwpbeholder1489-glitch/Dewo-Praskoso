import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import * as Ak from "./akhir";
import { Bahan, Umbul, Untaian } from "./gaya3d";
import * as Is from "./isi";
import { proyeksi, SHOT, shotPada } from "./jalur";
import { m, TUTUP } from "./naskah";
import { P } from "./pemain";
import * as Bu from "./pembuka";
import { Gaya, Teks } from "./Teks";

const ADEGAN: Record<string, React.FC<P>> = {
  jalan: Bu.Jalan, naik: Bu.Naik, angkasa: Bu.Angkasa, mars: Bu.Mars, kasir: Bu.Kasir,
  dekat: Is.Dekat, rebut: Is.Rebut, koboi: Is.Koboi, mantan: Is.Mantan, sisi: Is.Sisi, gampang: Is.Gampang, ekspedisi: Is.Ekspedisi, lokasi: Is.Lokasi, papan: Is.Papan, gudang: Is.Gudang, ban: Is.Ban, truk: Is.TrukJalan, data: Is.Data,
  peta: Ak.Peta, total: Ak.Total, pikir: Ak.Pikir, lorong: Ak.Lorong, mudah: Ak.Mudah, praktis: Ak.Praktis, efisien: Ak.Efisien, warung: Ak.Warung, galon: Ak.Galon, fair: Ak.Fair,
};
const GAYA: Record<string, Gaya> = {
  eh: { y: 150 }, kenapa: { y: 70, keras: true, besar: 118 }, bumi: { y: 1510, keras: true, warna: "#8CFFD9", besar: 128 }, mars: { y: 200, keras: true, warna: "#FFD23F" }, kasir: { y: 1545, keras: true, besar: 190 },
  dekat: { y: 80, besar: 140 }, rebut: { y: 80, besar: 140 }, sisi: { y: 70, besar: 130 }, mantan: { y: 150 }, ternyata: { y: 90 }, data: { y: 130 }, tambah: { y: 1270 }, total: { y: 1270 }, ribu: { lewat: true }, jadi: { y: 150 }, mudah: { y: 130, keras: true }, galon: { y: 130 }, fair: { y: 170, sampai: m("fair") + 60 },
};
export const Film: React.FC<{ suara?: boolean; musik?: boolean; sampul?: number }> = ({ suara = true, musik = true, sampul }) => {
  const kini = useCurrentFrame(); const f0 = sampul ?? kini;
  const f = Math.min(f0, TUTUP - 1);
  const s = shotPada(f) ?? SHOT[SHOT.length - 1];
  const A = ADEGAN[s.nama];
  const pr = proyeksi(s, f);
  return (
    <AbsoluteFill style={{ background: "#0B0D22" }}>
      <AbsoluteFill style={{ transform: "scale(1.035)" }}>
      <Img src={staticFile(`latar/${String(f).padStart(5, "0")}.jpg`)} style={{ position: "absolute", width: 1080, height: 1920 }} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <Bahan />
        {s.set === "jalan" || s.set === "warung" ? <Untaian pr={pr} f={f} /> : s.set === "duel" ? <Umbul pr={pr} f={f} /> : null}
        <A f={f} s={s} pr={pr} />
      </svg>
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={1892} fontFamily="Jakarta" fontWeight={800} fontSize={24} fill="#fff" stroke="#10143A" strokeWidth={5} paintOrder="stroke" opacity={0.85} textAnchor="middle">Ilustrasi. Bukan iklan, tidak berafiliasi dengan Indomaret</text>
      </svg>
      {sampul !== undefined || f0 >= TUTUP ? null : <Teks f={f} gaya={GAYA} />}
      {f0 >= TUTUP && sampul === undefined ? <svg width={1080} height={1920} style={{ position: "absolute" }}><Ak.Penutup l={f0 - TUTUP} /></svg> : null}
      {suara ? <Audio src={staticFile(musik ? "audio/campuran.m4a" : "audio/tanpa-musik.m4a")} /> : null}
    </AbsoluteFill>
  );
};
