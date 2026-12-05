import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { W, FONT } from "./seri/tema";
import { Pelanggan, PemilikWarung } from "./seri/Karakter";
import { Panggung3D, Dus, BungkusMi } from "./seri/Objek3D";
import { LabelIlustrasiHarga } from "./seri/Harga";
import { Subtitle } from "./seri/Subtitle";
import { PapanToko } from "./seri/PapanToko";

// Sketsa gaya untuk persetujuan pemilik (bukan bagian episode)
export const Sketsa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: W.krem, fontFamily: FONT }}>
      <div style={{ position: "absolute", top: 150, width: "100%", textAlign: "center", fontSize: 44, fontWeight: 800, color: W.hijauTua }}>
        SKETSA GAYA (bukan adegan final)
      </div>
      <PapanToko lebar={460} style={{ position: "absolute", left: 310, top: 230 }} />
      <div style={{ position: "absolute", left: 40, top: 860 }}>
        <Pelanggan tinggi={760} pose="menunjuk" mulai={0} />
      </div>
      <div style={{ position: "absolute", right: 220, top: 900 }}>
        <PemilikWarung tinggi={700} pose="memegang" mengangguk mulai={0} menghadap="kiri" />
      </div>
      <Panggung3D lebar={1080} tinggi={700} zoom={150} style={{ position: "absolute", top: 400 }}>
        <Dus posisi={[1.15, 0.2, 0]} putar={{ x: 0.35, y: -0.55 + f * 0 }} />
        <BungkusMi posisi={[-1.5, 0.35, 0]} putar={{ x: 0.15, y: 0.35 }} />
      </Panggung3D>
      <div style={{ position: "absolute", left: 90, top: 400 }}>
        <LabelIlustrasiHarga harga={2500} satuan="bungkus" ukuran={0.8} />
      </div>
      <div style={{ position: "absolute", right: 160, top: 400 }}>
        <LabelIlustrasiHarga harga={100000} satuan="dus (40)" ukuran={0.8} />
      </div>
      <Subtitle potongan={[{ dari: 0, sampai: 60, teks: "Kenapa beli satu dus bisa lebih murah per bungkus?" }]} />
    </AbsoluteFill>
  );
};
