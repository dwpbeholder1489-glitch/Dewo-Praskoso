import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { TandaSeri } from "../seri/Latar";
import { IlustrasiHarga, LabelHarga } from "../seri/LabelHarga";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";

/** Uji coba: latar & karakter 3D (Blender) — untuk dibandingkan dengan gaya 2D yang sudah disetujui. */
export const UjiGaya3D: React.FC = () => {
  const frame = useCurrentFrame();
  // kedip: tukar ke gambar mata tertutup selama 4 frame tiap ~3,3 detik
  const kedip = (frame + 50) % 100 < 4;
  return (
    <AbsoluteFill>
      <Img src={staticFile("3d/latar_warung.png")} style={{ width: 1080, height: 1920 }} />
      <TandaSeri episode="Bagaimana & Mengapa? · Ep 01" />
      <Objek3D nama="dus_tertutup" lebar={560} x={720} y={1110} masuk={-60} lantai={0.3} />
      <Objek3D nama={kedip ? "pemilik_kedip" : "pemilik_tunjuk"} lebar={900} x={290} y={960} masuk={-60} />
      <div style={{ position: "absolute", left: 440, top: 560 }}>
        <LabelHarga judul="1 dus · isi 40 bungkus" harga={100000} catatan="= Rp2.500 per bungkus" mulai={-60} skala={0.85} />
      </div>
      <IlustrasiHarga style={{ position: "absolute", left: 80, top: 310 }} />
      <Subtitle potongan={[{ dari: -1, sampai: 99, teks: "Satu dus isi 40 bungkus, harganya *seratus ribu rupiah*." }]} />
    </AbsoluteFill>
  );
};
