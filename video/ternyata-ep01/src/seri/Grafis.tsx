import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, warna } from "./tema";

/** Panah melengkung yang "tergambar" (stroke-dashoffset) dari titik a ke b. */
export const Panah: React.FC<{
  a: [number, number];
  b: [number, number];
  lengkung?: number;
  mulai: number;
  durasi?: number;
  warnaGaris?: string;
  tebal?: number;
}> = ({ a, b, lengkung = 0.25, mulai, durasi = 24, warnaGaris = warna.hijau, tebal = 12 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [mulai, mulai + durasi], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const [x1, y1] = a;
  const [x2, y2] = b;
  const mx = (x1 + x2) / 2 - (y2 - y1) * lengkung;
  const my = (y1 + y2) / 2 + (x2 - x1) * lengkung;
  const d = `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
  // panjang perkiraan (cukup untuk dash)
  const L = Math.hypot(x2 - x1, y2 - y1) * 1.25;
  const sudut = (Math.atan2(y2 - my, x2 - mx) * 180) / Math.PI;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1080} height={1920}>
      <path
        d={d}
        fill="none"
        stroke={warnaGaris}
        strokeWidth={tebal}
        strokeLinecap="round"
        strokeDasharray={`${L} ${L}`}
        strokeDashoffset={L * (1 - p)}
      />
      <g transform={`translate(${x2} ${y2}) rotate(${sudut})`} opacity={p > 0.92 ? 1 : 0}>
        <path d={`M0 0 L${-tebal * 3} ${-tebal * 2} L${-tebal * 3} ${tebal * 2} Z`} fill={warnaGaris} />
      </g>
    </svg>
  );
};

/** Pil keterangan kecil (mis. "+ biaya kirim"). */
export const Pil: React.FC<{
  teks: string;
  x: number;
  y: number;
  mulai: number;
  latar?: string;
  warnaTeks?: string;
  ukuran?: number;
  ikon?: React.ReactNode;
}> = ({ teks, x, y, mulai, latar = "#fff", warnaTeks = warna.teks, ukuran = 36, ikon }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 13 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${p})`,
        opacity: Math.min(1, p * 1.5),
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: `${ukuran * 0.36}px ${ukuran * 0.7}px`,
        borderRadius: 999,
        background: latar,
        color: warnaTeks,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: ukuran,
        whiteSpace: "nowrap",
        boxShadow: "0 12px 28px rgba(6,78,59,.20)",
      }}
    >
      {ikon}
      {teks}
    </div>
  );
};

/** Koin "Rp" kecil sebagai simbol biaya. */
export const KoinRp: React.FC<{ ukuran?: number }> = ({ ukuran = 44 }) => (
  <span
    style={{
      width: ukuran,
      height: ukuran,
      borderRadius: "50%",
      background: warna.kuning,
      color: warna.teks,
      fontFamily: FONT,
      fontWeight: 900,
      fontSize: ukuran * 0.42,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      border: "3px solid #D69A14",
    }}
  >
    Rp
  </span>
);

/** Ikon jam dengan jarum berputar (menunggu pembeli). */
export const IkonJam: React.FC<{ ukuran?: number; mulai?: number; style?: React.CSSProperties }> = ({
  ukuran = 150,
  mulai = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 12 } });
  const t = Math.max(0, frame - mulai);
  return (
    <svg width={ukuran} height={ukuran} viewBox="0 0 100 100" style={{ transform: `scale(${p})`, ...style }}>
      <circle cx={50} cy={52} r={42} fill="#fff" stroke={warna.hijauTua} strokeWidth={7} />
      <rect x={40} y={2} width={20} height={9} rx={4} fill={warna.hijauTua} />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x={49} y={16} width={2} height={6} fill={warna.teksLembut} transform={`rotate(${i * 30} 50 52)`} />
      ))}
      <line x1={50} y1={52} x2={50} y2={30} stroke={warna.teks} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 0.5} 50 52)`} />
      <line x1={50} y1={52} x2={50} y2={20} stroke={warna.merah} strokeWidth={3.5} strokeLinecap="round" transform={`rotate(${t * 6} 50 52)`} />
      <circle cx={50} cy={52} r={4.5} fill={warna.teks} />
    </svg>
  );
};

/** Muncul (pegas) untuk elemen bebas. */
export const Muncul: React.FC<{
  mulai: number;
  dari?: "bawah" | "skala" | "kiri" | "kanan";
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ mulai, dari = "bawah", style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 14 } });
  const t =
    dari === "bawah"
      ? `translateY(${(1 - p) * 60}px)`
      : dari === "kiri"
        ? `translateX(${(1 - p) * -200}px)`
        : dari === "kanan"
          ? `translateX(${(1 - p) * 200}px)`
          : `scale(${0.6 + 0.4 * p})`;
  return <div style={{ position: "absolute", opacity: Math.min(1, p * 1.4), transform: t, ...style }}>{children}</div>;
};

/** Judul adegan dua baris (baris kedua hijau), gaya sama dengan adegan 8. */
export const JudulAdegan: React.FC<{ baris: [string, string]; mulai?: number; top?: number; ukuran?: number }> = ({
  baris,
  mulai = 0,
  top = 270,
  ukuran = 60,
}) => (
  <Muncul mulai={mulai} style={{ left: 80, right: 150, top }}>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: ukuran, lineHeight: 1.12, letterSpacing: -1, color: warna.teks }}>
      <div>{baris[0]}</div>
      <div style={{ color: warna.hijau }}>{baris[1]}</div>
    </div>
  </Muncul>
);

/** Bungkus mi datar 2D kecil untuk dipegang karakter / ikon. */
export const BungkusKecil: React.FC<{ lebar?: number }> = ({ lebar = 110 }) => (
  <svg width={lebar} height={lebar * 0.7} viewBox="0 0 110 77" style={{ overflow: "visible" }}>
    <rect x={0} y={0} width={110} height={77} rx={16} fill={warna.hijau} />
    <rect x={22} y={18} width={66} height={40} rx={8} fill="#F3E7CC" />
    <text x={55} y={45} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={warna.hijauTua}>
      MI
    </text>
  </svg>
);
