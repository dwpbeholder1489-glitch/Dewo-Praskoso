import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { W, FONT, AMAN } from "./tema";

// Satu potongan subtitle: teks tampil dari frame `dari` sampai `sampai` (frame komposisi)
export type Potongan = { dari: number; sampai: number; teks: string };

// Subtitle besar, maks. 2 baris, di atas area tombol TikTok/Reels (tidak terlalu bawah/kanan)
export const Subtitle: React.FC<{ potongan: Potongan[]; geser?: number }> = ({ potongan, geser = 0 }) => {
  const f = useCurrentFrame() + geser;
  const p = potongan.find((x) => f >= x.dari && f < x.sampai);
  if (!p) return null;
  const o = interpolate(f, [p.dari, p.dari + 5, p.sampai - 4, p.sampai], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: AMAN.kiri,
        right: AMAN.kanan,
        bottom: AMAN.bawah,
        display: "flex",
        justifyContent: "center",
        opacity: o,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 54,
          lineHeight: 1.22,
          color: W.putih,
          background: "rgba(15,40,25,.86)",
          borderRadius: 24,
          padding: "16px 30px",
          textAlign: "center",
          maxWidth: "100%",
        }}
      >
        {p.teks}
      </div>
    </div>
  );
};
