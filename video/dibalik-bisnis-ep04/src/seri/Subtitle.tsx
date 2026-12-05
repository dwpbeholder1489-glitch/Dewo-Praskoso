import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AMAN, FONT, VIDEO, warna } from "./tema";

export type Potongan = { dari: number; sampai: number; teks: string };

/**
 * Subtitle besar, di dalam area aman TikTok/Reels (di atas 420px terbawah, jauh dari tombol kanan).
 * `potongan` memakai detik relatif terhadap sequence induk. Kata dalam *bintang* disorot hijau.
 */
export const Subtitle: React.FC<{ potongan: Potongan[]; ukuran?: number }> = ({ potongan, ukuran = 58 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const aktif = potongan.find((p) => t >= p.dari && t < p.sampai);
  if (!aktif) return null;
  const masuk = interpolate(t, [aktif.dari, aktif.dari + 0.18], [0, 1], { extrapolateRight: "clamp" });
  const bagian = aktif.teks.split(/(\*[^*]+\*)/g);
  return (
    <div
      style={{
        position: "absolute",
        left: AMAN.kiri,
        right: AMAN.kanan,
        bottom: AMAN.bawah + 10,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: ukuran,
          fontWeight: 800,
          lineHeight: 1.22,
          textAlign: "center",
          color: warna.putih,
          background: "rgba(6,40,30,.86)",
          borderRadius: 26,
          padding: "18px 30px 20px",
          maxWidth: VIDEO.width - AMAN.kiri - AMAN.kanan,
          opacity: masuk,
          transform: `translateY(${(1 - masuk) * 16}px)`,
          textWrap: "balance",
        }}
      >
        {bagian.map((b, i) =>
          b.startsWith("*") ? (
            <span key={i} style={{ color: "#86EFAC" }}>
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
