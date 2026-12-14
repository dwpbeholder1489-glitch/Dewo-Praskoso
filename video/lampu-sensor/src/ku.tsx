import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DATA, DISPLAY, FONT, W } from "./tema";

const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Kacang polong melayang dari (x0,y0) ke (x1,y1) dalam lengkung; `dari` = frame tembakan pertama. */
export const Kacang: React.FC<{ dari: number; x0: number; y0: number; x1: number; y1: number; n?: number; jeda?: number; durasi?: number; r?: number }> = ({ dari, x0, y0, x1, y1, n = 3, jeda = 6, durasi = 12, r = 16 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      {Array.from({ length: n }).map((_, i) => {
        const t = (f - dari - i * jeda) / durasi;
        if (t < 0 || t > 1.6) return null;
        const u = Math.min(1, t);
        const x = x0 + (x1 - x0) * u + (i - 1) * 14 * u;
        const y = y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 120 + (i - 1) * 10 * u;
        const pantul = t > 1 ? (t - 1) / 0.6 : 0;
        return (
          <g key={i} opacity={t > 1 ? 1 - pantul : 1}>
            {t <= 1 && <line x1={x - (x1 - x0) * 0.06} y1={y - (y1 - y0) * 0.06 + 10} x2={x} y2={y} stroke="rgba(255,255,255,.5)" strokeWidth={6} strokeLinecap="round" />}
            <circle cx={x - pantul * 60 * (i - 1)} cy={y + pantul * pantul * 180} r={r} fill="#6BBF3A" stroke="#2F6B17" strokeWidth={4} />
            <circle cx={x - pantul * 60 * (i - 1) - r * 0.3} cy={y + pantul * pantul * 180 - r * 0.3} r={r * 0.3} fill="rgba(255,255,255,.6)" />
          </g>
        );
      })}
    </svg>
  );
};

/** Stempel miring (cap tinta) muncul menghantam. */
export const Stempel: React.FC<{ dari: number; teks: string; x: number; y: number; warna?: string; ukuran?: number; miring?: number }> = ({ dari, teks, x, y, warna = W.magenta, ukuran = 70, miring = -10 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < dari) return null;
  const p = spring({ frame: f - dari, fps, config: { damping: 11, stiffness: 260 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${miring}deg) scale(${2.2 - 1.2 * p})`, opacity: Math.min(1, p * 2), fontFamily: DISPLAY, fontSize: ukuran, color: warna, border: `8px solid ${warna}`, borderRadius: 18, padding: "6px 30px", letterSpacing: 4, textTransform: "uppercase", whiteSpace: "nowrap", background: "rgba(14,20,36,.35)" }}>
      {teks}
    </div>
  );
};

/** Bingkai ponsel tiruan (layar gelap/terang). */
export const Ponsel: React.FC<{ x: number; y: number; lebar: number; tinggi: number; terang?: boolean; dari?: number; children?: React.ReactNode }> = ({ x, y, lebar, tinggi, terang = false, dari = 0, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - dari, fps, config: { damping: 14 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, height: tinggi, borderRadius: 56, background: "#05070C", padding: 14, boxSizing: "border-box", boxShadow: "0 30px 80px rgba(0,0,0,.55)", opacity: p, transform: `translateY(${(1 - p) * 80}px)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 44, overflow: "hidden", position: "relative", background: terang ? "#F7FAF8" : "linear-gradient(180deg,#1A2240,#0B1020)", fontFamily: FONT, color: terang ? "#14251F" : W.putih }}>
        {children}
      </div>
    </div>
  );
};

/** Baris tabel banding: label + dua sel (kiri/kanan) dengan tanda. */
export const BarisBanding: React.FC<{ dari: number; y: number; label: string; kiri: boolean; kanan: boolean; x?: number; lebar?: number }> = ({ dari, y, label, kiri, kanan, x = 80, lebar = 850 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [dari, dari + 10], [0, 1], { ...klem, easing: Easing.out(Easing.cubic) });
  const sel = (ok: boolean) => (
    <div style={{ width: 150, display: "flex", justifyContent: "center" }}>
      <span style={{ width: 64, height: 64, borderRadius: 40, display: "inline-flex", alignItems: "center", justifyContent: "center", background: ok ? W.kuning : W.magenta, color: W.malam, fontFamily: DATA, fontWeight: 700, fontSize: 38 }}>{ok ? "✓" : "✕"}</span>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, display: "flex", alignItems: "center", gap: 10, padding: "18px 24px", boxSizing: "border-box", borderRadius: 22, background: "linear-gradient(160deg, rgba(36,49,84,.92), rgba(16,23,42,.92))", border: "2px solid rgba(255,255,255,.1)", opacity: p, transform: `translateX(${(1 - p) * 60}px)` }}>
      <div style={{ flex: 1, fontFamily: DATA, fontWeight: 700, fontSize: 34, color: W.putih }}>{label}</div>
      {sel(kiri)}
      {sel(kanan)}
    </div>
  );
};

/** Kepala kolom tabel banding. */
export const KepalaBanding: React.FC<{ dari: number; y: number; kiri: string; kanan: string; x?: number; lebar?: number }> = ({ dari, y, kiri, kanan, x = 80, lebar = 850 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [dari, dari + 10], [0, 1], klem);
  const k = (t: string, c: string) => <div style={{ width: 150, textAlign: "center", fontFamily: DATA, fontWeight: 700, fontSize: 24, letterSpacing: 2, textTransform: "uppercase", color: c, lineHeight: 1.15 }}>{t}</div>;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, display: "flex", gap: 10, padding: "0 24px", boxSizing: "border-box", opacity: p }}>
      <div style={{ flex: 1 }} />
      {k(kiri, W.abu)}
      {k(kanan, W.kuning)}
    </div>
  );
};

/** Filter sepia/hangat untuk bagian sejarah. */
export const Sejarah: React.FC<{ children: React.ReactNode; kuat?: number }> = ({ children, kuat = 0.3 }) => <AbsoluteFill style={{ filter: `sepia(${kuat}) saturate(1.05)` }}>{children}</AbsoluteFill>;

/** Gradasi gelap atas agar teks terbaca di atas latar 3D. */
export const Tudung: React.FC<{ sampai?: number; kuat?: number }> = ({ sampai = 45, kuat = 0.8 }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,10,20,${kuat}) 0%, rgba(7,10,20,0) ${sampai}%)` }} />
);

/** Kabut tanah bergerak pelan (lapisan gumpalan gradasi, tanpa blur agar render ringan). */
export const Kabut: React.FC<{ warna?: string; kuat?: number; atas?: number }> = ({ warna = "170,185,215", kuat = 0.22, atas = 900 }) => {
  const f = useCurrentFrame();
  const gumpal = [
    { x: -200, y: atas + 120, w: 900, h: 320, v: 0.6 },
    { x: 400, y: atas + 40, w: 1000, h: 380, v: -0.45 },
    { x: 100, y: atas + 260, w: 1200, h: 360, v: 0.35 },
    { x: 700, y: atas + 200, w: 800, h: 300, v: -0.7 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {gumpal.map((g, i) => {
        const x = ((g.x + f * g.v + 1600) % 2200) - 600;
        const o = kuat * (0.75 + 0.25 * Math.sin(f / 40 + i));
        return <div key={i} style={{ position: "absolute", left: x, top: g.y, width: g.w, height: g.h, borderRadius: "50%", background: `radial-gradient(closest-side, rgba(${warna},${o}), rgba(${warna},0))` }} />;
      })}
    </AbsoluteFill>
  );
};

/** Debu/partikel melayang di cahaya (posisi semu-acak tetap, gerak lambat). */
export const Debu: React.FC<{ n?: number; warna?: string; x?: number; y?: number; lebar?: number; tinggi?: number }> = ({ n = 26, warna = "255,230,180", x = 0, y = 300, lebar = 1080, tinggi = 1000 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i * 97.13) % 1, b = (i * 57.71) % 1, c = (i * 31.7) % 1;
        const px = x + ((a * lebar + Math.sin(f / (50 + c * 40) + i) * 30 + f * 0.15 * (c - 0.5)) % lebar);
        const py = y + ((b * tinggi - f * (0.2 + c * 0.4) + tinggi * 10) % tinggi);
        const r = 2 + c * 4;
        const o = 0.25 + 0.35 * Math.abs(Math.sin(f / 30 + i));
        return <div key={i} style={{ position: "absolute", left: px, top: py, width: r * 2, height: r * 2, borderRadius: r, background: `rgba(${warna},${o})`, boxShadow: `0 0 ${r * 3}px rgba(${warna},${o * 0.6})` }} />;
      })}
    </AbsoluteFill>
  );
};
