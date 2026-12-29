import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import * as A from "./adegan";
import { Bahan } from "./gaya3d";
import { proyeksi, SHOT, shotPada } from "./jalur";
import { p, TUTUP } from "./naskah";
import { Gaya, Teks } from "./Teks";

const ADEGAN: Record<string, React.FC<A.P>> = { lantai: A.Lantai, seru: A.Seru, tembok: A.Tembok, bobol: A.Bobol, bikin: A.Bikin, kardus: A.Kardus, orang: A.Orang, utang: A.Utang, kampung: A.Kampung, antre: A.Antre, tunggu: A.Tunggu, buka: A.Buka, masih: A.Masih, nyata: A.Nyata, bosan: A.Bosan, batal: A.Batal, salah: A.Salah, biar: A.Biar, mau: A.Mau, jarak: A.Jarak, jual: A.Jual, akhir: A.Akhir };
/** huruf besar hanya di puncak cerita: kampung, tunggu, gta, masih, jual */
const B = (g: Gaya = {}): Gaya => ({ y: 90, keras: true, biasa: true, besar: 150, ...g });
const GAYA: Record<string, Gaya> = {
  lantai: { y: 90, besar: 150 }, seru: { y: 90, besar: 150, masuk: "kiri" }, tembok: B(), bobol: B(), kardus: { y: 90, besar: 150 }, orang: B({ masuk: "mantul" }), utang: B(), kampung: B({ biasa: false }), antre: { y: 90, besar: 150 }, tunggu: B({ biasa: false }), gta: B({ biasa: false, besar: 260 }), masih: B({ biasa: false, warna: "#FF6B5E" }),
  nyata: B(), bosan: { y: 90, besar: 140 }, salah: B({ besar: 140 }), biar: { y: 90, besar: 150 }, mau: B(), jarak: B({ besar: 190 }), jual: B({ biasa: false }), akhir: { y: 90, besar: 150 },
};
/** benda bergerak digambar di atas tokoh pada shot ini */
const DEPAN = new Set<string>([]);
export const Film: React.FC<{ teks?: boolean; suara?: boolean; gerak?: boolean }> = ({ teks = true, suara = true, gerak = true }) => {
  const f0 = useCurrentFrame();
  const f = Math.min(f0, TUTUP - 1);
  const s = shotPada(f) ?? SHOT[SHOT.length - 1];
  const Aksi = ADEGAN[s.nama];
  const n = String(f).padStart(5, "0");
  const L = gerak ? <Img src={staticFile(`gerak/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920 }} /> : null;
  const T = <svg width={1080} height={1920} style={{ position: "absolute" }}><Bahan /><Aksi f={f} s={s} pr={proyeksi(s, f)} /></svg>;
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
