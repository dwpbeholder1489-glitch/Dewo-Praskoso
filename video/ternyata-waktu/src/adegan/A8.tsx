import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT, w } from "../tema";

/** Kartu akhir: hitam, "Komen satu kata:" putih progresif, jeda, PRASARA hijau. Tanpa apa pun sesudahnya. */
export const A8: React.FC = () => {
  const f = useCurrentFrame();
  const kata = ["Komen", "satu", "kata:"];
  const prasara = f >= 66;
  const s = prasara ? Math.min(1, (f - 66) / 8) : 0;
  return (
    <AbsoluteFill style={{ background: w.hitam, alignItems: "center", justifyContent: "center", fontFamily: FONT }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30, marginTop: -120 }}>
        <div style={{ display: "flex", gap: 22, fontSize: 70, fontWeight: 700, color: w.putih }}>
          {kata.map((k, i) => (
            <span key={k} style={{ opacity: Math.min(1, Math.max(0, (f - 8 - i * 9) / 6)) }}>{k}</span>
          ))}
        </div>
        <div style={{ fontSize: 170, fontWeight: 900, color: w.prasara, letterSpacing: 4, opacity: s, transform: `scale(${0.92 + 0.08 * s})` }}>PRASARA</div>
      </div>
    </AbsoluteFill>
  );
};
