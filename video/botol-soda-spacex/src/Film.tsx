import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import * as A from "./adegan";
import { Bahan } from "./gaya3d";
import { proyeksi, SHOT, shotPada } from "./jalur";
import { a, m, TUTUP } from "./naskah";
import { Gaya, Teks } from "./Teks";
import { getar } from "./waktu";

const ADEGAN: Record<string, React.FC<A.P>> = { kocok: A.Kocok, soda: A.Soda, habis: A.Habis, tabung: A.Tabung, bocor: A.Bocor, uang: A.Uang, api: A.Api, nyala: A.Nyala, laut: A.Laut, kaki: A.Kaki, gedung: A.Gedung, berat: A.Berat, sumpit: A.Sumpit, spacex: A.Spacex, bohong: A.Bohong, mars: A.Mars, rusia: A.Rusia, mahal: A.Mahal, sendiri: A.Sendiri, mur: A.Mur, gagal: A.Gagal, sisa: A.Sisa, tutup: A.Tutup, berhasil: A.Berhasil, nasa: A.Nasa, julukan: A.Julukan, tangkap: A.Tangkap, akhir: A.Akhir };
const GAYA: Record<string, Gaya> = {
  soda: { y: 90, besar: 150 }, habis: { y: 1470, besar: 170 }, tabung: { y: 90, besar: 150 }, bocor: { y: 90, besar: 140 }, uang: { y: 60, besar: 118 }, nyala: { y: 1430, besar: 150, sampai: a("nyala") + 30 }, laut: { y: 90, besar: 160 }, kaki: { y: 90, besar: 150 }, gedung: { y: 60, keras: true, besar: 120 }, berat: { y: 1450, besar: 150 },
  sumpit: { y: 60, keras: true, besar: 124 }, spacex: { y: 90, keras: true, biasa: true, besar: 230, warna: "#FFFFFF", sampai: a("spacex") + 28 },
  bohong: { y: 90, besar: 140 }, mars: { y: 90, besar: 150 }, rusia: { y: 90 }, sendiri: { y: 90, besar: 140 }, mur: { y: 90, besar: 150 }, gagal: { y: 90, keras: true, besar: 150 }, sisa: { y: 90, besar: 140 }, tutup: { y: 90, besar: 150 }, nasa: { y: 60, keras: true, besar: 120 }, julukan: { y: 90, besar: 140 }, tangkap: { y: 90, besar: 140 }, akhir: { y: 1470, besar: 140, sampai: a("akhir") + 24 },
};
/** benda bergerak digambar di atas tokoh pada shot ini */
const DEPAN = new Set(["habis", "nasa"]);
/** guncangan kamera saat mesin menyala atau benturan */
const GUNCANG: [string, number][] = [["api", 14], ["bocor", 5], ["berat", 0], ["mur", 0]];
export const Film: React.FC<{ teks?: boolean; suara?: boolean; gerak?: boolean }> = ({ teks = true, suara = true, gerak = true }) => {
  const f0 = useCurrentFrame();
  const f = Math.min(f0, TUTUP - 1);
  const s = shotPada(f) ?? SHOT[SHOT.length - 1];
  const B = ADEGAN[s.nama];
  const g = GUNCANG.find(([n]) => n === s.nama)?.[1] ?? 0;
  const hit = s.nama === "berat" ? getar(f, s.f0 + 38, 26, 1.7, 0.14) : 0;
  const gx = Math.sin(f * 2.7) * g + hit, gy = Math.cos(f * 3.3) * g + hit * 0.7;
  const n = String(f).padStart(5, "0");
  const L = gerak ? <Img src={staticFile(`gerak/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920 }} /> : null;
  const T = <svg width={1080} height={1920} style={{ position: "absolute" }}><Bahan /><B f={f} s={s} pr={proyeksi(s, f)} /></svg>;
  return (
    <AbsoluteFill style={{ background: "#0B0D22" }}>
      <AbsoluteFill style={{ transform: `translate(${gx}px, ${gy}px) scale(1.035)` }}>
        <Img src={staticFile(`latar/${n}.jpg`)} style={{ position: "absolute", width: 1080, height: 1920 }} />
        {DEPAN.has(s.nama) ? <>{T}{L}</> : <>{L}{T}</>}
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={540} y={1892} fontFamily="Jakarta" fontWeight={800} fontSize={24} fill="#fff" stroke="#10143A" strokeWidth={5} paintOrder="stroke" opacity={0.85} textAnchor="middle">{f < m("spacex") ? "Ilustrasi. Cerita disederhanakan" : "Cerita disederhanakan. Tidak berafiliasi dengan SpaceX atau NASA"}</text>
      </svg>
      {teks && f0 < TUTUP ? <Teks f={f} gaya={GAYA} /> : null}
      {f0 >= TUTUP ? <svg width={1080} height={1920} style={{ position: "absolute" }}><A.Penutup l={f0 - TUTUP} /></svg> : null}
      {suara ? <Audio src={staticFile("audio/tanpa-musik.m4a")} /> : null}
    </AbsoluteFill>
  );
};
