import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AMAN, DATA, DISPLAY, W } from "./tema";

/** Detik absolut → frame relatif adegan (adegan dimulai di `mulai` detik). */
export const SceneCtx = React.createContext(0);
export const useAt = () => {
  const mulai = React.useContext(SceneCtx);
  const { fps } = useVideoConfig();
  return (detik: number) => Math.round((detik - mulai) * fps);
};

export const usePegas = (dari: number, damping = 12, stiffness = 140) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - dari, fps, config: { damping, stiffness } });
};

/** Muncul pada frame `dari` (pegas skala + naik). */
export const Muncul: React.FC<{ dari: number; children: React.ReactNode; style?: React.CSSProperties; dariBawah?: number; skala?: boolean }> = ({ dari, children, style, dariBawah = 40, skala = true }) => {
  const f = useCurrentFrame();
  const p = usePegas(dari, 11, 160);
  if (f < dari) return null;
  return <div style={{ position: "absolute", ...style, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * dariBawah}px) scale(${skala ? 0.5 + 0.5 * p : 1})` }}>{children}</div>;
};

/** Guncang layar sesaat pada frame `dari`. */
export const Guncang: React.FC<{ dari: number; kuat?: number; children: React.ReactNode }> = ({ dari, kuat = 16, children }) => {
  const f = useCurrentFrame();
  const t = f - dari;
  const g = t >= 0 && t < 14 ? (1 - t / 14) * kuat : 0;
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(t * 2.7) * g}px, ${Math.cos(t * 3.3) * g * 0.7}px)` }}>{children}</AbsoluteFill>;
};

/** Zoom-masuk cepat (punch-in) di frame `dari`, menetap pada skala `ke`. */
export const PunchIn: React.FC<{ dari: number; ke?: number; asal?: string; children: React.ReactNode }> = ({ dari, ke = 1.08, asal = "50% 45%", children }) => {
  const p = usePegas(dari, 13, 220);
  const f = useCurrentFrame();
  const s = f < dari ? 1 : 1 + (ke - 1) * p;
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: asal }}>{children}</AbsoluteFill>;
};

/** Ledakan gaya anime (garis kecepatan memusat + bintang) — digambar kode (SVG). */
export const Ledak: React.FC<{ dari: number; x: number; y: number; r?: number; warna?: string; garis?: boolean }> = ({ dari, x, y, r = 420, warna = W.kuning, garis = true }) => {
  const f = useCurrentFrame();
  const t = f - dari;
  if (t < 0 || t > 22) return null;
  const k = interpolate(t, [0, 4, 22], [0.3, 1, 1.15], { extrapolateRight: "clamp" });
  const o = interpolate(t, [0, 2, 14, 22], [0, 1, 0.9, 0]);
  const n = 18;
  const tit: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const rr = (i % 2 ? 0.45 : 1) * r * k * (0.85 + ((i * 37) % 7) / 30);
    tit.push(`${x + Math.cos(a) * rr},${y + Math.sin(a) * rr}`);
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
      {garis &&
        Array.from({ length: 36 }).map((_, i) => {
          const a = (i / 36) * Math.PI * 2 + i;
          const r1 = 560 + ((i * 53) % 200), r2 = 1500;
          return <line key={i} x1={x + Math.cos(a) * r1} y1={y + Math.sin(a) * r1} x2={x + Math.cos(a) * r2} y2={y + Math.sin(a) * r2} stroke="#fff" strokeWidth={6 + (i % 4) * 4} strokeLinecap="round" opacity={0.75} />;
        })}
      <polygon points={tit.join(" ")} fill={warna} stroke={W.malam} strokeWidth={10} strokeLinejoin="round" />
    </svg>
  );
};

/** Kata satir besar (momen beku). */
export const KataBesar: React.FC<{ dari: number; teks: string; y: number; warna?: string; ukuran?: number; miring?: number }> = ({ dari, teks, y, warna = W.magenta, ukuran = 170, miring = -4 }) => {
  const f = useCurrentFrame();
  const p = usePegas(dari, 8, 200);
  if (f < dari) return null;
  return (
    <div style={{ position: "absolute", left: AMAN.kiri - 20, right: AMAN.kanan - 20, top: y, textAlign: "center", fontFamily: DISPLAY, fontSize: ukuran * 1.05, lineHeight: 0.92, color: warna, letterSpacing: 1, textTransform: "uppercase", whiteSpace: "pre-line", WebkitTextStroke: `8px ${W.malam}`, paintOrder: "stroke fill", textShadow: "0 10px 0 rgba(0,0,0,.4)", transform: `scale(${0.3 + 0.7 * p}) rotate(${miring}deg)` }}>
      {teks}
    </div>
  );
};

/** Chip berisi teks (+ centang / silang). */
export const Chip: React.FC<{ teks: string; tanda?: "ya" | "tidak" | null; warna?: string; ukuran?: number; coret?: boolean }> = ({ teks, tanda = null, warna = W.putih, ukuran = 40, coret = false }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 14, fontFamily: DATA, fontWeight: 700, fontSize: ukuran, color: warna, background: "linear-gradient(160deg, rgba(36,49,84,.94), rgba(14,20,36,.94))", border: `2px solid ${tanda === "ya" ? W.kuning : tanda === "tidak" ? W.magenta : "rgba(255,255,255,.16)"}`, borderRadius: 18, padding: "12px 24px", whiteSpace: "nowrap", letterSpacing: -0.5, boxShadow: "0 14px 30px rgba(0,0,0,.35)" }}>
    {tanda && <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: ukuran * 1.05, height: ukuran * 1.05, borderRadius: ukuran, background: tanda === "ya" ? W.kuning : W.magenta, color: W.malam, fontSize: ukuran * 0.62, fontWeight: 700 }}>{tanda === "ya" ? "✓" : "✕"}</span>}
    <span style={{ textDecoration: coret ? "line-through" : undefined, textDecorationThickness: 5 }}>{teks}</span>
  </div>
);

/** Transisi masuk adegan: tirai cepat dari kanan (kecuali `tanpa`). */
export const Masuk: React.FC<{ children: React.ReactNode; gaya?: "geser" | "pudar" | "potong" }> = ({ children, gaya = "potong" }) => {
  const f = useCurrentFrame();
  if (gaya === "potong") return <AbsoluteFill>{children}</AbsoluteFill>;
  if (gaya === "pudar") return <AbsoluteFill style={{ opacity: interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" }) }}>{children}</AbsoluteFill>;
  const x = interpolate(f, [0, 9], [1080, 0], { extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
  return <AbsoluteFill style={{ transform: `translateX(${x}px)` }}>{children}</AbsoluteFill>;
};
