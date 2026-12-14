import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { IlustrasiHarga } from "../seri/LabelHarga";
import { FONT, warna } from "../seri/tema";

/** Komponen khusus seri "Di Balik Sebuah Bisnis" (gaya investigasi). */

export const GELAP = "#0B2A20";

/** Latar investigasi: hijau sangat tua + kisi halus + vinyet. */
export const LatarSelidik: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: GELAP, overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "linear-gradient(rgba(134,239,172,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(134,239,172,.07) 2px, transparent 2px)",
        backgroundSize: "80px 80px",
      }}
    />
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(0,0,0,.45))" }} />
    {children}
  </AbsoluteFill>
);

/** Label wajib untuk semua angka contoh. */
export const LabelSimulasi: React.FC<{ x?: number; y: number; mulai?: number }> = ({ x = 80, y, mulai = 0 }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [mulai, mulai + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: o }}>
      <IlustrasiHarga teks="Angka simulasi" style={{ fontSize: 28, padding: "8px 20px" }} />
    </div>
  );
};

/** Kartu istilah (muncul setelah konsep terlihat). */
export const Istilah: React.FC<{ label?: string; teks: string; y: number; mulai: number; gelap?: boolean }> = ({
  label = "Nama konsepnya",
  teks,
  y,
  mulai,
  gelap = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 150,
        top: y,
        opacity: Math.min(1, p * 1.5),
        transform: `translateY(${(1 - p) * 40}px)`,
        background: gelap ? "#fff" : warna.hijauTua,
        color: gelap ? warna.hijauTua : "#fff",
        borderRadius: 30,
        padding: "22px 30px 26px",
        boxShadow: "0 20px 50px rgba(0,0,0,.25)",
        fontFamily: FONT,
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 2, color: warna.kuning, textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.1, marginTop: 8, letterSpacing: -0.5 }}>{teks}</div>
    </div>
  );
};

/** Teks besar (judul/temuan) dengan pegas + getar opsional. */
export const TeksBesar: React.FC<{
  baris: string[];
  y: number;
  mulai: number;
  ukuran?: number;
  warnaTeks?: string;
  getar?: boolean;
  tengah?: boolean;
  latar?: string | null;
}> = ({ baris, y, mulai, ukuran = 96, warnaTeks = warna.kuning, getar = false, tengah = true, latar = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 11, stiffness: 160 } });
  const d = frame - mulai;
  const g = getar && d >= 0 && d < 14 ? Math.sin(d * 2.4) * (14 - d) * 0.9 : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 150,
        top: y,
        textAlign: tengah ? "center" : "left",
        opacity: Math.min(1, p * 1.6),
        transform: `translateX(${g}px) scale(${0.7 + 0.3 * p})`,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: ukuran,
        lineHeight: 1.02,
        letterSpacing: -1.5,
        color: warnaTeks,
      }}
    >
      {baris.map((b, i) => (
        <div key={i}>
          <span style={latar ? { background: latar, padding: "0 18px", borderRadius: 14, boxDecorationBreak: "clone" } : undefined}>{b}</span>
        </div>
      ))}
    </div>
  );
};

/** Cap miring ala berkas investigasi. */
export const Cap: React.FC<{ teks: string; x: number; y: number; mulai: number; warnaCap?: string; miring?: number; ukuran?: number }> = ({
  teks,
  x,
  y,
  mulai,
  warnaCap = "#EF4444",
  miring = -8,
  ukuran = 64,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 9, stiffness: 220 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${miring}deg) scale(${2.2 - 1.2 * p})`,
        opacity: Math.min(1, p * 2),
        border: `8px solid ${warnaCap}`,
        color: warnaCap,
        borderRadius: 16,
        padding: "8px 26px",
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: ukuran,
        letterSpacing: 3,
        whiteSpace: "nowrap",
        background: "rgba(255,255,255,.06)",
      }}
    >
      {teks}
    </div>
  );
};

/** Kartu putih berisi label + nilai (dipakai bagan angka). */
export const KartuNilai: React.FC<{
  label: string;
  nilai: React.ReactNode;
  x: number;
  y: number;
  lebar: number;
  mulai: number;
  aksen?: string;
  kecil?: string;
}> = ({ label, nilai, x, y, lebar, mulai, aksen = warna.hijau, kecil }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: lebar,
        opacity: Math.min(1, p * 1.5),
        transform: `translateY(${(1 - p) * 30}px)`,
        background: "#fff",
        borderRadius: 26,
        padding: "18px 24px",
        boxShadow: "0 14px 34px rgba(0,0,0,.16)",
        borderLeft: `12px solid ${aksen}`,
        fontFamily: FONT,
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 700, color: warna.teksLembut }}>{label}</div>
      <div style={{ fontSize: 50, fontWeight: 900, color: aksen, letterSpacing: -0.5, fontVariantNumeric: "tabular-nums" }}>{nilai}</div>
      {kecil ? <div style={{ fontSize: 24, fontWeight: 700, color: warna.teksLembut }}>{kecil}</div> : null}
    </div>
  );
};

/** Kaca pembesar yang menyapu gambar: lingkaran berisi salinan gambar diperbesar. */
export const KacaPembesar: React.FC<{
  gambar: string;
  /** posisi & ukuran gambar dasar di layar */
  gx: number;
  gy: number;
  glebar: number;
  /** lintasan pusat lensa (px layar) */
  dari: [number, number];
  ke: [number, number];
  mulai: number;
  durasi: number;
  r?: number;
  zoom?: number;
}> = ({ gambar, gx, gy, glebar, dari, ke, mulai, durasi, r = 150, zoom = 1.9 }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [mulai, mulai + durasi], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });
  const o = interpolate(frame, [mulai - 6, mulai + 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cx = dari[0] + (ke[0] - dari[0]) * t;
  const cy = dari[1] + (ke[1] - dari[1]) * t + Math.sin(t * Math.PI * 2) * 40;
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, opacity: o }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", border: "10px solid #fff", boxShadow: "0 18px 40px rgba(0,0,0,.35)", background: "#EEF6F1" }}>
        <Img
          src={staticFile(gambar)}
          style={{
            position: "absolute",
            width: glebar * zoom,
            left: r - (cx - gx) * zoom,
            top: r - (cy - gy) * zoom,
          }}
        />
      </div>
      <div style={{ position: "absolute", left: r * 1.55, top: r * 1.55, width: 34, height: r * 0.95, borderRadius: 17, background: "#3B2A1A", transform: "rotate(-45deg)", transformOrigin: "top center" }} />
    </div>
  );
};

/** Garis bercahaya dari a ke b, digambar sepanjang durasi. */
export const Jejak: React.FC<{ a: [number, number]; b: [number, number]; mulai: number; durasi?: number; warnaGaris?: string; lengkung?: number; nyala?: number }> = ({
  a,
  b,
  mulai,
  durasi = 18,
  warnaGaris = "#86EFAC",
  lengkung = 0.2,
  nyala = 1,
}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [mulai, mulai + durasi], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * lengkung;
  const my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * lengkung;
  const d = `M ${a[0]} ${a[1]} Q ${mx} ${my} ${b[0]} ${b[1]}`;
  const L = 3000;
  // titik cahaya yang berjalan di sepanjang garis
  const q = p;
  const px = (1 - q) * (1 - q) * a[0] + 2 * (1 - q) * q * mx + q * q * b[0];
  const py = (1 - q) * (1 - q) * a[1] + 2 * (1 - q) * q * my + q * q * b[1];
  return (
    <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width={1080} height={1920}>
      <path d={d} fill="none" stroke={warnaGaris} strokeOpacity={0.25 * nyala} strokeWidth={26} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      <path d={d} fill="none" stroke={warnaGaris} strokeWidth={8} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      {p > 0 && p < 1 ? <circle cx={px} cy={py} r={18} fill="#fff" stroke={warnaGaris} strokeWidth={8} /> : null}
    </svg>
  );
};

/** Simpul jaringan: lingkaran ikon + label. */
export const Simpul: React.FC<{ x: number; y: number; label: string; nilai?: React.ReactNode; mulai: number; warnaSimpul?: string; ukuran?: number }> = ({
  x,
  y,
  label,
  nilai,
  mulai,
  warnaSimpul = warna.hijau,
  ukuran = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 12 } });
  const denyut = 1 + Math.max(0, Math.sin((frame - mulai) / 9)) * 0.04;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${p * denyut * ukuran})`,
        opacity: Math.min(1, p * 1.5),
        background: "#fff",
        borderRadius: 28,
        padding: "16px 26px",
        border: `6px solid ${warnaSimpul}`,
        boxShadow: `0 0 40px ${warnaSimpul}66`,
        fontFamily: FONT,
        textAlign: "center",
        minWidth: 220,
      }}
    >
      <div style={{ fontSize: 30, fontWeight: 900, color: warnaSimpul, letterSpacing: 1 }}>{label}</div>
      {nilai !== undefined ? <div style={{ fontSize: 40, fontWeight: 900, color: warna.teks, fontVariantNumeric: "tabular-nums" }}>{nilai}</div> : null}
    </div>
  );
};

/** Gelembung ucapan putih. */
export const Gelembung: React.FC<{ teks: string; x: number; y: number; mulai: number; ukuran?: number; ekor?: "kiri" | "kanan" }> = ({
  teks,
  x,
  y,
  mulai,
  ukuran = 40,
  ekor = "kiri",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 12 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${p})`, transformOrigin: ekor === "kiri" ? "0% 100%" : "100% 100%", opacity: Math.min(1, p * 1.5) }}>
      <div style={{ background: "#fff", borderRadius: 30, padding: "18px 28px", fontFamily: FONT, fontWeight: 800, fontSize: ukuran, color: warna.teks, boxShadow: "0 14px 30px rgba(0,0,0,.18)", whiteSpace: "nowrap" }}>
        {teks}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: -22,
          [ekor === "kiri" ? "left" : "right"]: 40,
          width: 0,
          height: 0,
          borderLeft: "18px solid transparent",
          borderRight: "18px solid transparent",
          borderTop: "26px solid #fff",
        }}
      />
    </div>
  );
};

/** Retakan kaca (SVG) yang muncul di atas sebuah anggapan keliru. */
export const Retak: React.FC<{ x: number; y: number; mulai: number; skala?: number }> = ({ x, y, mulai, skala = 1 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [mulai, mulai + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const garis = [
    [0, 0, -260, -90], [0, 0, -180, 140], [0, 0, 220, -150], [0, 0, 280, 60], [0, 0, 40, 190], [0, 0, -40, -200],
    [-180, 140, -300, 160], [220, -150, 300, -220], [280, 60, 360, 30], [-260, -90, -330, -40], [40, 190, 120, 260],
  ];
  return (
    <svg style={{ position: "absolute", left: x - 400 * skala, top: y - 300 * skala, overflow: "visible", opacity: p }} width={800 * skala} height={600 * skala} viewBox="-400 -300 800 600">
      {garis.map(([a, b, c, d], i) => (
        <line key={i} x1={a} y1={b} x2={a + (c - a) * p} y2={b + (d - b) * p} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      ))}
      <circle cx={0} cy={0} r={16 * p} fill="#fff" />
    </svg>
  );
};
