import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { rupiah } from "./tema";

/** Angka berhitung dari `dari` ke `ke` dalam `durasi` frame, dimulai `mulai`. */
export const AngkaBerhitung: React.FC<{
  dari?: number;
  ke: number;
  mulai?: number;
  durasi?: number;
  format?: "rupiah" | "biasa";
  style?: React.CSSProperties;
}> = ({ dari = 0, ke, mulai = 0, durasi = 30, format = "rupiah", style }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [mulai, mulai + durasi], [dari, ke], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const teks = format === "rupiah" ? rupiah(v) : String(Math.round(v));
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{teks}</span>;
};
