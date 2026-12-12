import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AMAN, FONT, VIDEO, W } from "./tema";

const KAKI = 0.864, ATAS = 0.103, TENGAH = 0.54;

/** Tokoh 3D (PNG Blender, kamera sama untuk semua pose). x = pusat badan, kaki = posisi telapak, tinggi = px layar. */
export const Tokoh: React.FC<{ nama: string; x: number; kaki: number; tinggi: number; cermin?: boolean; masuk?: number }> = ({
  nama, x, kaki, tinggi, cermin = false, masuk = 0,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - masuk, fps, config: { damping: 14 } });
  const lebar = tinggi / (KAKI - ATAS);
  return (
    <>
      <div style={{ position: "absolute", left: x - tinggi * 0.22, top: kaki - tinggi * 0.035, width: tinggi * 0.44, height: tinggi * 0.07, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(0,0,0,.4), rgba(0,0,0,0))" }} />
      <Img
        src={staticFile(`3d/${nama}.png`)}
        style={{ position: "absolute", left: x - lebar * TENGAH, top: kaki - lebar * KAKI, width: lebar, height: lebar, transform: `translateY(${(1 - p) * 60}px) scaleX(${cermin ? -1 : 1})`, opacity: p }}
      />
    </>
  );
};

/** Objek 3D diam (PNG transparan persegi) di pusat x,y. */
export const Benda: React.FC<{ nama: string; x: number; y: number; lebar: number; putar?: number; masuk?: number }> = ({ nama, x, y, lebar, putar = 0, masuk = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - masuk, fps, config: { damping: 12 } });
  return <Img src={staticFile(`3d/${nama}.png`)} style={{ position: "absolute", left: x - lebar / 2, top: y - lebar / 2, width: lebar, height: lebar, transform: `scale(${0.6 + 0.4 * p}) rotate(${putar}deg)`, opacity: p }} />;
};

/** Latar 3D penuh (render 9:16). */
export const Latar: React.FC<{ nama: string; skala?: number; gelap?: number; children?: React.ReactNode }> = ({ nama, skala = 1, gelap = 0, children }) => (
  <AbsoluteFill style={{ background: W.malam, overflow: "hidden" }}>
    <Img src={staticFile(`3d/${nama}.png`)} style={{ position: "absolute", width: VIDEO.width, height: VIDEO.height, transform: `scale(${skala})`, transformOrigin: "50% 100%" }} />
    {gelap > 0 && <AbsoluteFill style={{ background: `rgba(14,20,36,${gelap})` }} />}
    {children}
  </AbsoluteFill>
);

export const Gelap: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 40%, #1A2440 0%, ${W.malam} 70%)` }}>{children}</AbsoluteFill>
);

/** Subtitle: kata dalam *bintang* = kuning. */
export const Sub: React.FC<{ teks: string }> = ({ teks }) => (
  <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, bottom: AMAN.bawah + 10, display: "flex", justifyContent: "center" }}>
    <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 800, lineHeight: 1.22, textAlign: "center", color: W.putih, background: "rgba(14,20,36,.82)", borderRadius: 24, padding: "16px 28px 18px", textWrap: "balance" }}>
      {teks.split(/(\*[^*]+\*)/g).map((b, i) => (b.startsWith("*") ? <span key={i} style={{ color: W.kuning }}>{b.slice(1, -1)}</span> : <React.Fragment key={i}>{b}</React.Fragment>))}
    </div>
  </div>
);

export const TandaSeri: React.FC = () => (
  <div style={{ position: "absolute", left: AMAN.kiri, top: AMAN.atas + 10, fontFamily: FONT, fontWeight: 900, fontSize: 28, letterSpacing: 1, display: "flex", gap: 10, alignItems: "center" }}>
    <span style={{ background: W.kuning, color: W.malam, padding: "6px 14px", borderRadius: 10 }}>TERNYATA</span>
    <span style={{ color: W.putih }}>ADA ALASANNYA</span>
  </div>
);

/** Judul besar (gaya satir). */
export const Judul: React.FC<{ teks: string; y: number; warna?: string; ukuran?: number; miring?: number }> = ({ teks, y, warna = W.putih, ukuran = 110, miring = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 4, fps, config: { damping: 9, stiffness: 160 } });
  return (
    <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, top: y, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: ukuran, lineHeight: 1.0, color: warna, letterSpacing: -2, textShadow: "0 8px 0 rgba(0,0,0,.35)", transform: `scale(${0.4 + 0.6 * p}) rotate(${miring}deg)`, whiteSpace: "pre-line" }}>
      {teks}
    </div>
  );
};

/** Gelembung ucapan. ekor: arah ekor ke tokoh. */
export const Gelembung: React.FC<{ teks: string; x: number; y: number; lebar: number; ekor?: "kiri" | "kanan"; teriak?: boolean }> = ({ teks, x, y, lebar, ekor = "kiri", teriak = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 8, fps, config: { damping: 10 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, transform: `scale(${p})`, transformOrigin: ekor === "kiri" ? "10% 100%" : "90% 100%" }}>
      <div style={{ background: teriak ? W.kuning : W.putih, color: W.malam, fontFamily: FONT, fontWeight: 900, fontSize: teriak ? 50 : 44, lineHeight: 1.1, padding: "22px 26px", borderRadius: 30, border: `5px solid ${W.malam}`, textAlign: "center" }}>{teks}</div>
      <div style={{ position: "absolute", bottom: -34, [ekor === "kiri" ? "left" : "right"]: 60, width: 0, height: 0, borderLeft: "22px solid transparent", borderRight: "22px solid transparent", borderTop: `40px solid ${W.malam}` }} />
    </div>
  );
};

export const Label: React.FC<{ teks: string; x: number; y: number; warna?: string }> = ({ teks, x, y, warna = W.putih }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: warna, background: "rgba(14,20,36,.72)", padding: "8px 16px", borderRadius: 12, letterSpacing: 0.5 }}>{teks}</div>
);
