import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AMAN, FONT, VIDEO, warna } from "./tema";

export type Potongan = { dari: number; sampai: number; teks: string };

/**
 * Subtitle per frasa (maks. 2 baris), di dalam area aman TikTok/Reels.
 * `potongan` dalam detik global. Kata dalam *bintang* = warna aksen (hijau Lyra).
 */
export const Subtitle: React.FC<{ potongan: Potongan[]; ukuran?: number }> = ({ potongan, ukuran = 54 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const aktif = potongan.find((p) => t >= p.dari && t < p.sampai);
  if (!aktif) return null;
  const masuk = interpolate(t, [aktif.dari, aktif.dari + 0.15], [0, 1], { extrapolateRight: "clamp" });
  const bagian = aktif.teks.split(/(\*[^*]+\*)/g);
  return (
    <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, bottom: AMAN.bawah + 20, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: ukuran,
          fontWeight: 800,
          lineHeight: 1.2,
          textAlign: "center",
          color: warna.putih,
          background: "rgba(17,19,24,.88)",
          borderRadius: 24,
          padding: "14px 28px 16px",
          maxWidth: VIDEO.width - AMAN.kiri - AMAN.kanan,
          opacity: masuk,
          transform: `translateY(${(1 - masuk) * 14}px)`,
          textWrap: "balance",
        }}
      >
        {bagian.map((b, i) =>
          b.startsWith("*") ? (
            <span key={i} style={{ color: "#4ADE80" }}>
              {b.slice(1, -1)}
            </span>
          ) : (
            <React.Fragment key={i}>{b}</React.Fragment>
          ),
        )}
      </div>
    </div>
  );
};

/** Tanda seri di pojok kiri atas (hanya di awal). */
export const TandaSeri: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div style={{ position: "absolute", left: AMAN.kiri, top: AMAN.atas - 20, fontFamily: FONT, opacity, display: "flex", flexDirection: "column", gap: 8 }}>
    <div style={{ fontWeight: 900, fontSize: 34, color: warna.tinta, letterSpacing: 1 }}>
      AI JUGA PUNYA <span style={{ color: warna.jingga }}>CERITA</span>
      <span style={{ color: warna.abu, fontWeight: 800 }}> · Ep 01</span>
    </div>
    <div style={{ fontWeight: 700, fontSize: 24, color: warna.abu }}>Parodi fiktif · bukan klaim tentang kesadaran AI</div>
  </div>
);
