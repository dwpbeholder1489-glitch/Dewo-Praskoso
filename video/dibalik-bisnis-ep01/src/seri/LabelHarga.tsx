import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, rupiah, warna } from "./tema";

/** Label harga rak bergaya kartu: judul kecil + harga besar + keterangan per unit. */
export const LabelHarga: React.FC<{
  judul: string;
  harga: number;
  satuan?: string;
  catatan?: string;
  mulai?: number;
  aksen?: string;
  skala?: number;
  style?: React.CSSProperties;
}> = ({ judul, harga, satuan, catatan, mulai = 0, aksen = warna.hijau, skala = 1, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 13 } });
  return (
    <div
      style={{
        fontFamily: FONT,
        background: warna.putih,
        borderRadius: 28 * skala,
        padding: `${22 * skala}px ${30 * skala}px ${24 * skala}px`,
        boxShadow: "0 18px 40px rgba(6,78,59,.22)",
        borderTop: `${14 * skala}px solid ${aksen}`,
        transform: `scale(${p}) rotate(${(1 - p) * -8}deg)`,
        opacity: Math.min(1, p * 1.5),
        color: warna.teks,
        minWidth: 300 * skala,
        ...style,
      }}
    >
      <div style={{ fontSize: 34 * skala, fontWeight: 700, color: warna.teksLembut }}>{judul}</div>
      <div style={{ fontSize: 84 * skala, fontWeight: 900, letterSpacing: -2 * skala, lineHeight: 1.05 }}>
        {rupiah(harga)}
        {satuan ? (
          <span style={{ fontSize: 36 * skala, fontWeight: 700, color: warna.teksLembut, letterSpacing: 0 }}> /{satuan}</span>
        ) : null}
      </div>
      {catatan ? (
        <div style={{ fontSize: 30 * skala, fontWeight: 600, color: aksen, marginTop: 6 * skala }}>{catatan}</div>
      ) : null}
    </div>
  );
};

/** Penanda wajib setiap angka simulasi tampil. */
export const IlustrasiHarga: React.FC<{ style?: React.CSSProperties; teks?: string }> = ({
  style,
  teks = "Ilustrasi harga",
}) => (
  <div
    style={{
      fontFamily: FONT,
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      background: warna.kuning,
      color: warna.teks,
      fontWeight: 800,
      fontSize: 34,
      padding: "12px 26px",
      borderRadius: 999,
      boxShadow: "0 8px 20px rgba(0,0,0,.15)",
      ...style,
    }}
  >
    <svg width={30} height={30} viewBox="0 0 24 24" aria-hidden>
      <circle cx={12} cy={12} r={10} fill="none" stroke={warna.teks} strokeWidth={2.4} />
      <rect x={10.8} y={10} width={2.4} height={7.5} rx={1.2} fill={warna.teks} />
      <circle cx={12} cy={7} r={1.5} fill={warna.teks} />
    </svg>
    {teks}
  </div>
);
