import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { W, FONT } from "./tema";

// Format rupiah Indonesia: 2500 -> "Rp2.500"
export const rupiah = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID");

// Penanda wajib setiap angka simulasi tampil
export const TandaIlustrasi: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div
    style={{
      display: "inline-block",
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 24,
      letterSpacing: 0.5,
      color: W.teks,
      background: W.putih,
      border: `2px dashed ${W.abu}`,
      borderRadius: 10,
      padding: "4px 12px",
      ...style,
    }}
  >
    Ilustrasi harga
  </div>
);

// Label harga gantung (kuning), selalu dengan tanda "Ilustrasi harga"
export const LabelIlustrasiHarga: React.FC<{
  harga: number;
  satuan: string;
  mulai?: number;
  warna?: string;
  ukuran?: number;
  style?: React.CSSProperties;
}> = ({ harga, satuan, mulai = 0, warna = W.kuning, ukuran = 1, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - mulai, fps, config: { damping: 12 } });
  const ayun = Math.sin((f - mulai) / 10) * 3 * Math.max(0, 1 - (f - mulai) / 60);
  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${p * ukuran}) rotate(${ayun}deg)`,
        transformOrigin: "50% 0%",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          background: warna,
          borderRadius: 22,
          padding: "26px 40px 20px",
          boxShadow: "0 10px 0 rgba(0,0,0,.12)",
          fontFamily: FONT,
          textAlign: "center",
          color: W.teks,
        }}
      >
        <div style={{ position: "absolute", top: 10, left: "50%", width: 18, height: 18, marginLeft: -9, borderRadius: 9, background: W.krem }} />
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, marginTop: 8 }}>{rupiah(harga)}</div>
        <div style={{ fontSize: 30, fontWeight: 600 }}>/ {satuan}</div>
      </div>
      <TandaIlustrasi style={{ marginTop: 10 }} />
    </div>
  );
};
