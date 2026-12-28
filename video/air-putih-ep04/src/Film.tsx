import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import * as A1 from "./adegan1";
import * as A2 from "./adegan2";
import { Bahan } from "./gaya3d";
import { proyeksi, SHOT, shotPada } from "./jalur";
import { m, TUTUP } from "./naskah";
import { P } from "./pemain";
import { Gaya, Teks } from "./Teks";

const ADEGAN: Record<string, React.FC<P>> = {
  meja: A1.Meja, gratis: A1.Gratis, emas: A1.Emas, coba: A1.Coba, ribu: A1.Ribu, hah: A1.Hah, iya: A1.Iya, krisis: A1.Krisis, rumah: A1.Rumah, jalan: A1.Halte, kerja: A1.Kerja, pergi: A1.Pergi, haus: A1.Haus, nah: A1.Nah, kapan: A1.Kapan, kemas: A1.Kemas,
  sedia: A2.Sedia, beda: A2.Beda, siapa: A2.Siapa, tahun: A2.Tahun, tirto: A2.Tirto, dirikan: A2.Dirikan, aqua: A2.Aqua, sejarah: A2.Sejarah, sulit: A2.Sulit, sumber: A2.Sumber, proses: A2.Proses, kirim: A2.Kirim, sederhana: A2.Sederhana, sistem: A2.Sistem, galon: A2.Galon, ulang: A2.Ulang, biasa: A2.Biasa, ajar: A2.Ajar, peluang: A2.Peluang, butuh: A2.Butuh, mudah: A2.Mudah, hujan: A2.AirHujan, langit: A2.Langit, siap: A2.Siap,
};
const GAYA: Record<string, Gaya> = {
  emas: { keras: true }, jual: { keras: true, besar: 170 }, hah: { keras: true, besar: 260, y: 130 }, nah: { keras: true, besar: 170 }, kapan: { keras: true, besar: 190 }, sedia: { keras: true, y: 130, besar: 150, warna: "#8CFFD9" }, beda: { y: 130 }, tahun: { y: 130 }, aqua: { keras: true, y: 110, besar: 290, warna: "#8FDCFF", sampai: m("aqua") + 52 }, proses: { lewat: true }, kirim: { lewat: true }, kecil: { y: 130 }, galon: { y: 110 }, ulang: { y: 90, besar: 150 }, jaring: { y: 90, besar: 150 }, biasa: { y: 110, besar: 170 }, mudah: { y: 110, besar: 140 }, siap: { sampai: m("siap") + 70 },
};
export const Film: React.FC<{ suara?: boolean; musik?: boolean; sampul?: number; draf?: boolean }> = ({ suara = true, musik = true, sampul, draf }) => {
  const kini = useCurrentFrame(); const f0 = sampul ?? kini;
  const f = Math.min(f0, TUTUP - 1);
  const s = shotPada(f) ?? SHOT[SHOT.length - 1];
  const A = ADEGAN[s.nama];
  const latar = draf ? `draf/${String(f).padStart(5, "0")}.jpg` : `latar/${String(f).padStart(5, "0")}.jpg`;
  return (
    <AbsoluteFill style={{ background: "#0B0D22" }}>
      <AbsoluteFill style={{ transform: "scale(1.035)" }}>
        <Img src={staticFile(latar)} style={{ position: "absolute", width: 1080, height: 1920 }} />
        <svg width={1080} height={1920} style={{ position: "absolute" }}><Bahan /><A f={f} s={s} pr={proyeksi(s, f)} /></svg>
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute" }}><text x={540} y={1892} fontFamily="Jakarta" fontWeight={800} fontSize={24} fill="#fff" stroke="#10143A" strokeWidth={5} paintOrder="stroke" opacity={0.85} textAnchor="middle">Ilustrasi. Bukan iklan, tidak berafiliasi dengan AQUA</text></svg>
      {sampul !== undefined || f0 >= TUTUP ? null : <Teks f={f} gaya={GAYA} />}
      {f0 >= TUTUP && sampul === undefined ? <svg width={1080} height={1920} style={{ position: "absolute" }}><A2.Penutup l={f0 - TUTUP} /></svg> : null}
      {suara && !draf ? <Audio src={staticFile(musik ? "audio/campuran.m4a" : "audio/tanpa-musik.m4a")} /> : null}
    </AbsoluteFill>
  );
};
