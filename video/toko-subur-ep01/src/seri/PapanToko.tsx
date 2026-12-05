import React from "react";
import { W, FONT } from "./tema";

// Papan nama TOKO SUBUR (branding di dalam adegan, bukan logo besar)
export const PapanToko: React.FC<{ lebar?: number; style?: React.CSSProperties }> = ({ lebar = 520, style }) => (
  <div
    style={{
      width: lebar,
      background: W.hijau,
      border: `8px solid ${W.hijauTua}`,
      borderRadius: 20,
      padding: "14px 0",
      textAlign: "center",
      fontFamily: FONT,
      boxShadow: "0 12px 0 rgba(0,0,0,.12)",
      ...style,
    }}
  >
    <div style={{ fontSize: lebar * 0.13, fontWeight: 800, color: W.putih, letterSpacing: lebar * 0.008 }}>TOKO SUBUR</div>
    <div style={{ fontSize: lebar * 0.05, fontWeight: 600, color: W.hijauMuda }}>sembako · eceran & grosir</div>
  </div>
);
