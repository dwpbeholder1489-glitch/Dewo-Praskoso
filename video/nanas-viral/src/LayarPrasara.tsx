import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "./tema";

/**
 * Layar PRASARA TIRUAN (dibuat ulang dengan gaya desain PRASARA, bukan tangkapan layar) — DATA CONTOH.
 * Isi mengacu fitur yang ada: Kesehatan stok (kelas Lambat = stok cukup > 90 hari), tren penjualan & margin di Analisis Bisnis.
 */
const P = { latar: "#F7FAF8", kartu: "#FFFFFF", garis: "#DCE7E0", teks: "#14251F", lembut: "#64746D", hijau: "#15803D", forest: "#064E3B", merah: "#DC2626", amber: "#B45309", amberBg: "#FEF3C7" };

const Kartu: React.FC<{ judul: string; children: React.ReactNode; masuk: number; sorot?: boolean }> = ({ judul, children, masuk, sorot = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - masuk, fps, config: { damping: 14 } });
  return (
    <div style={{ background: P.kartu, border: sorot ? "4px solid #FFD23F" : `2px solid ${P.garis}`, boxShadow: sorot ? "0 0 0 6px rgba(255,210,63,.35), 0 10px 30px rgba(0,0,0,.15)" : undefined, borderRadius: 22, padding: sorot ? "16px 18px" : "18px 20px", marginBottom: 16, opacity: p, transform: `translateY(${(1 - p) * 30}px) scale(${sorot ? 1.03 : 1})` }}>
      <div style={{ fontSize: 22, fontWeight: 700, color: P.lembut, marginBottom: 8 }}>{judul}</div>
      {children}
    </div>
  );
};

export const LayarPrasara: React.FC<{ x: number; y: number; lebar: number; masuk?: [number, number, number]; sorot?: number }> = ({ x, y, lebar, masuk = [6, 12, 18], sorot = -1 }) => {
  const tinggi = lebar * 2.05;
  const titik = [40, 52, 70, 88, 92, 80, 62, 50, 38, 30, 24, 20];
  const mx = Math.max(...titik);
  const path = titik.map((v, i) => `${i === 0 ? "M" : "L"}${(i / (titik.length - 1)) * 440},${110 - (v / mx) * 100}`).join(" ");
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, height: tinggi, borderRadius: 64, background: "#0B0F14", padding: 16, boxSizing: "border-box", boxShadow: "0 30px 80px rgba(0,0,0,.5)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 50, background: P.latar, overflow: "hidden", fontFamily: FONT, color: P.teks, position: "relative" }}>
        <div style={{ background: P.forest, color: "#fff", padding: "40px 26px 22px" }}>
          <div style={{ fontSize: 22, opacity: 0.8, fontWeight: 600 }}>Barang & stok</div>
          <div style={{ fontSize: 34, fontWeight: 800 }}>Kesehatan stok</div>
        </div>
        <div style={{ margin: "14px 18px 0", background: "#FFF7E6", color: P.amber, fontWeight: 800, fontSize: 20, borderRadius: 12, padding: "6px 12px", display: "inline-block" }}>DATA CONTOH</div>
        <div style={{ padding: "14px 18px" }}>
          <Kartu judul="Penjualan · Barang Viral" masuk={masuk[0]} sorot={sorot === 0}>
            <svg width="100%" viewBox="0 0 440 115">
              <path d={path} fill="none" stroke={P.merah} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ fontSize: 30, fontWeight: 800, color: P.merah }}>Turun 4 minggu berturut-turut</div>
          </Kartu>
          <Kartu judul="Margin" masuk={masuk[1]} sorot={sorot === 1}>
            <div style={{ fontSize: 40, fontWeight: 800 }}>34% <span style={{ color: P.lembut, fontWeight: 600 }}>→</span> <span style={{ color: P.amber }}>18%</span></div>
          </Kartu>
          <Kartu judul="Stok" masuk={masuk[2]} sorot={sorot === 2}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ background: P.amberBg, color: P.amber, fontWeight: 800, fontSize: 24, borderRadius: 999, padding: "6px 16px" }}>Lambat</span>
              <span style={{ fontSize: 26, fontWeight: 700 }}>cukup ±120 hari</span>
            </div>
            <div style={{ fontSize: 22, color: P.lembut, marginTop: 8 }}>30 dus di gudang</div>
          </Kartu>
        </div>
      </div>
    </div>
  );
};
