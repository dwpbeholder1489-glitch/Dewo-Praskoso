import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { lepas } from "./waktu";

export type Baris = { kata: string[]; gaya?: "tegas" | "miring" };

/** Teks kinetik: kata naik dari balik garis, satu per satu; keluar bersamaan. */
export const Teks: React.FC<{
  mulai: number;
  selesai: number;
  y: number;
  baris: Baris[];
  warna: string;
  aksen: string;
  jeda?: number;
  besar?: number;
  putar?: number;
}> = ({ mulai, selesai, y, baris, warna, aksen, jeda = 6, besar = 128, putar = -2 }) => {
  const f = useCurrentFrame();
  if (f < mulai || f > selesai + 8) return null;
  const keluar = interpolate(f, [selesai, selesai + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  let n = 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: y,
        textAlign: "center",
        rotate: `${putar + (f - mulai) * 0.012}deg`,
        scale: String(1 + (f - mulai) * 0.0004),
        opacity: 1 - keluar,
        translate: `0 ${keluar * 34}px`,
      }}
    >
      {baris.map((b, i) => {
        const m = b.gaya === "miring";
        return (
          <div key={i} style={{ display: "flex", justifyContent: "center", gap: m ? 26 : 22, marginTop: i ? -14 : 0 }}>
            {b.kata.map((kt, j) => {
              const t0 = mulai + n++ * jeda;
              const p = interpolate(f, [t0, t0 + 13], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: lepas });
              return (
                <span key={j} style={{ display: "inline-block", overflow: "hidden", flexShrink: 0, padding: m ? "8px 30px 30px" : "8px 4px 18px", margin: m ? "0 -30px" : 0 }}>
                  <span
                    style={{
                      display: "inline-block",
                      fontFamily: m ? "Playfair" : "Jakarta",
                      fontStyle: m ? "italic" : "normal",
                      fontWeight: m ? 600 : 800,
                      whiteSpace: "nowrap",
                      fontSize: m ? besar : 82,
                      lineHeight: 1.1,
                      letterSpacing: m ? "-0.01em" : "-0.03em",
                      color: m ? aksen : warna,
                      translate: `0 ${(1 - p) * 125}%`,
                      rotate: `${(1 - p) * 9}deg`,
                    }}
                  >
                    {kt}
                  </span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
