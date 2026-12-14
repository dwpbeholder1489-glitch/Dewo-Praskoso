import React from "react";
import { FONT, warna } from "./tema";

/**
 * Tanda P PRASARA — path SAMA dengan components/Logo.jsx (kos-hunian, hanya dibaca).
 * Warna bawaan = tema terang aplikasi; `gelap` = warna di atas latar hijau tua.
 */
export const LogoPrasara: React.FC<{ ukuran?: number; gelap?: boolean; teks?: boolean }> = ({
  ukuran = 120,
  gelap = false,
  teks = true,
}) => {
  const [c1, c2, c3] = gelap ? ["#3DD68C", "#A7F3CB", "#22A86A"] : ["#0F7A4E", "#2FBF7C", "#0A5A39"];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: ukuran * 0.22 }}>
      <svg width={ukuran} height={ukuran} viewBox="0 0 48 48" aria-label="PRASARA">
        <g transform="skewX(-14) translate(9 0)">
          <path d="M8 6h9v36H8z" fill={c1} />
          <path d="M19 6h11a12 12 0 0 1 0 24h-11v-8h11a4 4 0 0 0 0-8h-11z" fill={c2} />
          <path d="M8 34h9v8H8z" fill={c3} />
        </g>
      </svg>
      {teks ? (
        <span
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: ukuran * 0.5,
            letterSpacing: ukuran * 0.02,
            color: gelap ? "#fff" : warna.hijauTua,
          }}
        >
          PRASARA
        </span>
      ) : null}
    </div>
  );
};

/** Papan nama TOKO SUBUR (identitas utama seri): papan hijau tua, list kuning, daun kuning. */
export const LogoTokoSubur: React.FC<{ lebar?: number; style?: React.CSSProperties }> = ({ lebar = 620, style }) => {
  const k = lebar / 620;
  return (
    <div
      style={{
        width: lebar,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 22 * k,
        background: "#0A5A39",
        border: `${8 * k}px solid ${warna.kuning}`,
        borderRadius: 28 * k,
        padding: `${22 * k}px ${30 * k}px`,
        boxShadow: "0 24px 50px rgba(6,40,30,.30)",
        ...style,
      }}
    >
      <svg width={70 * k} height={70 * k} viewBox="0 0 70 70" aria-hidden>
        <path d="M8 58 Q8 12 62 8 Q62 58 8 58 Z" fill={warna.kuning} />
        <path d="M12 56 Q32 34 56 14" stroke={warna.hijauTua} strokeWidth={4} fill="none" strokeLinecap="round" />
      </svg>
      <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 78 * k, letterSpacing: 2 * k, color: "#fff", whiteSpace: "nowrap" }}>
        TOKO SUBUR
      </span>
    </div>
  );
};
