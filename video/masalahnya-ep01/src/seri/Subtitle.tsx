import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AMAN, FONT, VIDEO } from "./tema";

export type Potongan = { dari: number; sampai: number; teks: string };

/** Subtitle seri: pil coklat tua, huruf putih Inter 800, di atas area aman bawah. Waktu = detik global. */
export const Subtitle: React.FC<{ potongan: Potongan[] }> = ({ potongan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const aktif = potongan.find((p) => t >= p.dari && t < p.sampai);
  if (!aktif) return null;
  const masuk = interpolate(t, [aktif.dari, aktif.dari + 0.12], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, bottom: AMAN.bawah + 10, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 56,
          fontWeight: 800,
          lineHeight: 1.2,
          textAlign: "center",
          color: "#FFFFFF",
          background: "rgba(43,33,24,.86)",
          borderRadius: 24,
          padding: "16px 28px 18px",
          maxWidth: VIDEO.width - AMAN.kiri - AMAN.kanan,
          opacity: masuk,
          transform: `translateY(${(1 - masuk) * 12}px)`,
          textWrap: "balance",
        }}
      >
        {aktif.teks}
      </div>
    </div>
  );
};
