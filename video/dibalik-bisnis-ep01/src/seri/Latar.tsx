import React from "react";
import { AbsoluteFill } from "remotion";
import { warna } from "./tema";

/** Latar seri: dinding mint lembut + lantai, tanpa gradien mencolok. */
export const Latar: React.FC<{ lantai?: number; children?: React.ReactNode; dinding?: string }> = ({
  lantai = 1300,
  children,
  dinding = "#EAF5EE",
}) => (
  <AbsoluteFill style={{ background: dinding }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: lantai, bottom: 0, background: "#DCEBE1" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: lantai - 6, height: 12, background: warna.garis }} />
    {children}
  </AbsoluteFill>
);

/** Penanda kecil seri di kiri atas (di bawah area judul TikTok). */
export const TandaSeri: React.FC<{ episode: string }> = ({ episode }) => (
  <div
    style={{
      position: "absolute",
      left: 80,
      top: 230,
      display: "flex",
      alignItems: "center",
      gap: 14,
      fontFamily: "Inter, sans-serif",
      fontWeight: 800,
      fontSize: 30,
      color: warna.hijauTua,
    }}
  >
    <span style={{ background: warna.hijauTua, color: "#fff", padding: "8px 16px", borderRadius: 12, letterSpacing: 1 }}>
      TOKO SUBUR
    </span>
    <span style={{ color: warna.teksLembut, fontWeight: 700 }}>{episode}</span>
  </div>
);
