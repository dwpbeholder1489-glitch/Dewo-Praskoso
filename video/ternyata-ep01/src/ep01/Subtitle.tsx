import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { Potongan } from "../seri/Subtitle";
import { AMAN, FONT } from "../seri/tema";
import { W } from "./komponen";

/**
 * Subtitle sinematik (maks. 2 baris; potongan panjang sudah dipecah dengan `|` di naskah).
 * Di atas area aman bawah TikTok/Reels (bawah 420px) dan jauh dari tombol kanan. *kata* = sorotan kuning.
 */
export const Subtitle: React.FC<{ potongan: Potongan[] }> = ({ potongan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const aktif = potongan.find((p) => t >= p.dari && t < p.sampai);
  if (!aktif) return null;
  const masuk = interpolate(t, [aktif.dari, aktif.dari + 0.15], [0, 1], { extrapolateRight: "clamp" });
  const bagian = aktif.teks.split(/(\*[^*]+\*)/g);
  return (
    <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, bottom: AMAN.bawah + 20, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 52,
          fontWeight: 800,
          lineHeight: 1.2,
          textAlign: "center",
          color: W.putih,
          background: "rgba(8,10,16,.62)",
          borderRadius: 22,
          padding: "14px 26px 16px",
          opacity: masuk,
          transform: `translateY(${(1 - masuk) * 12}px)`,
          textWrap: "balance",
          textShadow: "0 2px 8px rgba(0,0,0,.6)",
        }}
      >
        {bagian.map((b, i) =>
          b.startsWith("*") ? (
            <span key={i} style={{ color: W.kuning }}>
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
