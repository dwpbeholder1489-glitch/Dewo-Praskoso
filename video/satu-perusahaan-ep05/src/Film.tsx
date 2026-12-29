import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import * as A1 from "./adegan1";
import * as A2 from "./adegan2";
import { Bahan } from "./gaya3d";
import { proyeksi, SHOT, shotPada } from "./jalur";
import { Mini } from "./mini";
import ada from "./motor.json";
import adaDraf from "./motor-draf.json";
import { kata, m, TUTUP } from "./naskah";
import { P } from "./pemain";
import { Gaya, Teks } from "./Teks";
import { kf } from "./waktu";

const ADEGAN: Record<string, React.FC<P>> = { curiga: A1.Curiga, keluar: A1.Keluar, makanan: A1.Makanan, barang: A1.Barang, orang: A1.Orang5, lah: A1.Lah, aneh: A1.Aneh, motor: A1.MotorSaja,
  geprek: A2.Geprek, geprek2: A2.Geprek2, paket: A2.Paket, cita: A2.CitaCita, dulu: A2.Dulu, butuh: A2.Butuh, punya: A2.Punya, lihat: A2.Lihat, satu: A2.Satu, jodoh: A2.Jodoh,
  tahun: A2.Tahun, layanan: A2.Layanan, duapuluh: A2.DuaPuluh, call: A2.CallCenter, canggih: A2.Canggih, telepon: A2.Telepon, mutakhir: A2.Mutakhir, capek: A2.Capek, nama: A2.NamaNya, gojek: A2.Gojek,
  app: A2.App, ubah: A2.Ubah, tadinya: A2.Tadinya, pelan: A2.Pelan, bayang: A2.Bayang, manusia: A2.Manusia, makan: A2.Makan, kirim: A2.Kirim, harian: A2.Harian, layani: A2.Layani, pengguna: A2.Pengguna, pengemudi: A2.Pengemudi, efek: A2.Efek,
  bangun: A2.Bangun, jaring: A2.Hubung, jual: A2.Jual, sebentar: A2.Sebentar, kalau: A2.Kalau, nemenin: A2.Nemenin, kambing: A2.KambingAkhir };
const GAYA: Record<string, Gaya> = {
  curiga: { keras: true, besar: 200 }, makanan: { y: 150, warna: "#FF8A5E" }, barang: { y: 150, warna: "#8FDCFF" }, orang: { y: 150, warna: "#FFD23F" }, lah: { keras: true, y: 130, besar: 220 }, aneh: { y: 150 }, motor: { keras: true, y: 130, besar: 270 },
  dulu: { y: 200 }, tahun: { keras: true, y: 1240, besar: 330 }, duapuluh: { y: 150 }, call: { y: 180, warna: "#FF8A5E" }, gojek: { lewat: true }, nama: { y: 420 }, ubah: { keras: true, y: 160 }, efek: { keras: true, y: 140, besar: 210 }, bangun: { y: 130, besar: 125 }, akses: { keras: true, y: 180, besar: 260, warna: "#9BFFB0" }, manusia: { y: 150 }, makan: { y: 150, warna: "#FF8A5E", besar: 170 }, kirim: { y: 150, warna: "#FFC58A", besar: 190 }, harian: { y: 150, warna: "#8FDCFF" }, sebentar: { y: 260 },
};
/** kepadatan motor mini sepanjang bagian model bisnis: makin ramai (efek jaringan) */
const rapat = (f: number) => kf(f, [[m("ubah") + 6, 0], [m("tadinya"), 0.05], [m("pelan"), 0.08], [m("bayang"), 0.2], [m("manusia"), 0.3], [m("layani"), 0.36], [kata("pengguna", "mitra"), 0.4], [m("pengemudi"), 0.52], [m("pengemudi") + 70, 0.8], [m("efek"), 0.86], [m("efek") + 40, 1]], (q) => q);
export const Film: React.FC<{ suara?: boolean; musik?: boolean; sampul?: number; draf?: boolean }> = ({ suara = true, musik = true, sampul, draf }) => {
  const kini = useCurrentFrame(); const f0 = sampul ?? kini;
  const f = Math.min(f0, TUTUP - 1);
  const s = shotPada(f) ?? SHOT[SHOT.length - 1];
  const A = ADEGAN[s.nama];
  const M = (draf ? adaDraf : ada) as Record<string, 1>;
  return (
    <AbsoluteFill style={{ background: "#0B0D22" }}>
      <AbsoluteFill style={{ transform: "scale(1.035)", filter: "saturate(1.32) contrast(1.05)" }}>
        <Img src={staticFile(`${draf ? "draf" : "latar"}/${String(f).padStart(5, "0")}.jpg`)} style={{ position: "absolute", width: 1080, height: 1920 }} />
        <A1.Motor f={f} lap="b" ada={M} draf={draf} />
        {s.nama === "app" || s.nama === "ubah" ? <A2.LayarHp f={f} s={s} pr={proyeksi(s, f)} /> : null}
        {s.set === "kotahp" || s.set === "kotamalam" ? <Mini pr={proyeksi(s, f)} f={f} rapat={rapat} malam={s.set === "kotamalam"} /> : null}
        <svg width={1080} height={1920} style={{ position: "absolute" }}><Bahan /><A f={f} s={s} pr={proyeksi(s, f)} /></svg>
        <A1.Motor f={f} lap="d" ada={M} draf={draf} />
      </AbsoluteFill>
      {f0 >= TUTUP && sampul === undefined ? <svg width={1080} height={1920} style={{ position: "absolute" }}><A2.Penutup l={f0 - TUTUP} /></svg> : null}
      {f >= m("gojek") - 2 ? <svg width={1080} height={1920} style={{ position: "absolute" }}><text x={540} y={1892} fontFamily="Jakarta" fontWeight={800} fontSize={24} fill="#fff" stroke="#10143A" strokeWidth={5} paintOrder="stroke" opacity={0.85} textAnchor="middle">Ilustrasi. Bukan iklan, tidak berafiliasi dengan Gojek</text></svg> : null}
      {sampul !== undefined || f0 >= TUTUP ? null : <Teks f={f} gaya={GAYA} />}
      {suara ? <Audio src={staticFile(musik ? "audio/campuran.m4a" : "audio/tanpa-musik.m4a")} /> : null}
    </AbsoluteFill>
  );
};
