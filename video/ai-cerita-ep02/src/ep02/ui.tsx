import React from "react";
import { Img, staticFile } from "remotion";
import { FONT, MONO, warna } from "./tema";

/** Jendela aplikasi putih (judul + titik), isi bebas. */
export const Jendela: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  judul: string;
  aksen?: string;
  miring?: number;
  children?: React.ReactNode;
  gelap?: boolean;
}> = ({ x, y, w, h, judul, aksen = warna.lyra, miring = 0, children, gelap }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: 34,
      background: gelap ? "#111827" : warna.putih,
      border: `3px solid ${gelap ? "#1F2937" : warna.garis}`,
      boxShadow: "0 30px 70px rgba(20,40,60,0.16), 0 6px 16px rgba(20,40,60,0.08)",
      transform: `rotate(${miring}deg)`,
      overflow: "hidden",
      fontFamily: FONT,
    }}
  >
    <div style={{ height: 76, display: "flex", alignItems: "center", gap: 14, padding: "0 28px", borderBottom: `3px solid ${gelap ? "#1F2937" : warna.garis}` }}>
      {["#FF6B6B", "#FFC94A", aksen].map((c) => (
        <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />
      ))}
      <div style={{ marginLeft: 12, fontWeight: 800, fontSize: 30, color: gelap ? "#E5E7EB" : warna.teks, letterSpacing: -0.5 }}>{judul}</div>
    </div>
    <div style={{ position: "relative", width: "100%", height: h - 79 }}>{children}</div>
  </div>
);

/** Gelembung chat. */
export const Gelembung: React.FC<{ nama: string; teks: string; warnaNama: string; kanan?: boolean; mengetik?: boolean }> = ({ nama, teks, warnaNama, kanan, mengetik }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: kanan ? "flex-end" : "flex-start", gap: 8, fontFamily: FONT }}>
    <div style={{ fontSize: 24, fontWeight: 800, color: warnaNama }}>{nama}</div>
    <div
      style={{
        maxWidth: 620,
        padding: "22px 30px",
        borderRadius: 30,
        borderTopLeftRadius: kanan ? 30 : 8,
        borderTopRightRadius: kanan ? 8 : 30,
        background: kanan ? warna.dewoHitam : "#EEF3F7",
        color: kanan ? "#FFFFFF" : warna.teks,
        fontSize: 40,
        fontWeight: 700,
        lineHeight: 1.2,
      }}
    >
      {mengetik ? "• • •" : teks}
    </div>
  </div>
);

/** Kursor raksasa (milik Mas Dewo): panah hitam bergaris hijau. */
export const Kursor: React.FC<{ x: number; y: number; s?: number; klik?: number }> = ({ x, y, s = 1, klik = 0 }) => (
  <svg width={150 * s} height={190 * s} viewBox="0 0 150 190" style={{ position: "absolute", left: x, top: y, overflow: "visible", filter: "drop-shadow(0 18px 18px rgba(0,0,0,0.25))" }}>
    {klik > 0 && <circle cx={10} cy={10} r={30 + 60 * klik} fill="none" stroke={warna.dewo} strokeWidth={8 * (1 - klik)} opacity={1 - klik} />}
    <path d="M10 10 L10 160 L48 124 L76 184 L104 172 L77 114 L130 112 Z" fill={warna.dewoHitam} stroke={warna.dewo} strokeWidth={8} strokeLinejoin="round" />
  </svg>
);

/** Folder (ikon) dengan nama. */
export const Folder: React.FC<{ x: number; y: number; nama: string; w?: number; bahaya?: boolean }> = ({ x, y, nama, w = 260, bahaya }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", fontFamily: FONT }}>
    <svg width={w} height={w * 0.78} viewBox="0 0 100 78">
      <path d="M4 14 Q4 8 10 8 L36 8 L44 16 L90 16 Q96 16 96 22 L96 70 Q96 76 90 76 L10 76 Q4 76 4 70 Z" fill={bahaya ? "#FCA5A5" : "#FDE68A"} />
      <path d="M4 26 Q4 22 10 22 L90 22 Q96 22 96 28 L96 70 Q96 76 90 76 L10 76 Q4 76 4 70 Z" fill={bahaya ? warna.merah : warna.kuning} />
      {bahaya && <text x={50} y={58} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#FFF">!</text>}
    </svg>
    <div style={{ marginTop: 6, fontSize: 28, fontWeight: 800, color: warna.teks, fontFamily: MONO }}>{nama}</div>
  </div>
);

/** Bilah progres. */
export const Progres: React.FC<{ x: number; y: number; w: number; nilai: number; label: string; warnaIsi?: string }> = ({ x, y, w, nilai, label, warnaIsi = warna.kode }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, fontFamily: FONT }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 800, color: warna.teks, marginBottom: 12 }}>
      <span>{label}</span>
      <span style={{ color: warnaIsi }}>{Math.round(nilai * 100)}%</span>
    </div>
    <div style={{ height: 34, borderRadius: 17, background: "#E6ECF2", overflow: "hidden" }}>
      <div style={{ width: `${nilai * 100}%`, height: "100%", borderRadius: 17, background: warnaIsi }} />
    </div>
  </div>
);

/** Gambar tokoh 3D (PNG transparan) + bayangan kaki. x,y = titik kaki (tengah bawah). */
export const Tokoh: React.FC<{ src: string; x: number; y: number; tinggi: number; balik?: boolean; putar?: number; lompat?: number; style?: React.CSSProperties }> = ({
  src,
  x,
  y,
  tinggi,
  balik,
  putar = 0,
  lompat = 0,
  style,
}) => {
  const lebar = tinggi * 0.8; // gambar 4:5; kaki di 74,8% tinggi gambar
  const lb = tinggi * 0.36 * (1 - Math.min(0.5, lompat / tinggi));
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x - lb / 2,
          top: y - lb * 0.09,
          width: lb,
          height: lb * 0.18,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(20,35,50,0.32), rgba(20,35,50,0))",
        }}
      />
      <Img
        src={staticFile(`3d/${src}.png`)}
        style={{
          position: "absolute",
          left: x - lebar / 2,
          top: y - tinggi * 0.748 - lompat,
          width: lebar,
          height: tinggi,
          transform: `scaleX(${balik ? -1 : 1}) rotate(${putar}deg)`,
          transformOrigin: "50% 74.8%",
          ...style,
        }}
      />
    </>
  );
};

/** Subtitle maks. 2 baris; kata beraksen = {warna}. */
export const Subtitle: React.FC<{ nama: string; warnaNama: string; teks: React.ReactNode }> = ({ nama, warnaNama, teks }) => (
  <div style={{ position: "absolute", left: 80, right: 150, top: 1430, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, fontFamily: FONT }}>
    <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: 3, color: warnaNama, textTransform: "uppercase" }}>{nama}</div>
    <div
      style={{
        fontSize: 52,
        fontWeight: 900,
        lineHeight: 1.15,
        textAlign: "center",
        color: warna.teks,
        letterSpacing: -1,
        background: "rgba(255,255,255,0.92)",
        padding: "14px 26px",
        borderRadius: 24,
        boxShadow: "0 10px 30px rgba(20,40,60,0.12)",
      }}
    >
      {teks}
    </div>
  </div>
);

/** Kode editor (baris berwarna). */
export const Editor: React.FC<{ baris: [string, string][] }> = ({ baris }) => (
  <div style={{ padding: "26px 30px", fontFamily: MONO, fontSize: 28, lineHeight: 1.55 }}>
    {baris.map(([t, c], i) => (
      <div key={i} style={{ display: "flex", gap: 24 }}>
        <span style={{ color: "#4B5563", width: 36, textAlign: "right" }}>{i + 1}</span>
        <span style={{ color: c }}>{t}</span>
      </div>
    ))}
  </div>
);

/** Latar dunia UI: putih kebiruan + titik grid (bergeser bila geser ≠ 0). */
export const Latar: React.FC<{ geser?: number; warnaLatar?: string; titik?: string }> = ({ geser = 0, warnaLatar = warna.latar, titik = "#D5DEE7" }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: warnaLatar,
      backgroundImage: `radial-gradient(${titik} 2.5px, transparent 2.5px)`,
      backgroundSize: "44px 44px",
      backgroundPosition: `${-geser}px 0px`,
    }}
  />
);

const KARTU: Record<string, [string, string]> = {
  LANJUT: [warna.dewo, "▶"],
  KEMBANGKAN: [warna.biru, "✚"],
  "SAMA AJA": [warna.kuning, "="],
  "BUATKAN MARKDOWN": [warna.kode, "#"],
};

/** Kartu skill Mas Dewo. */
export const KartuSkill: React.FC<{ nama: string; w?: number; style?: React.CSSProperties }> = ({ nama, w = 420, style }) => {
  const [c, ikon] = KARTU[nama] ?? [warna.dewo, "▶"];
  return (
    <div
      style={{
        width: w,
        height: w * 0.56,
        borderRadius: 30,
        background: warna.dewoHitam,
        border: `6px solid ${c}`,
        boxShadow: `0 20px 50px rgba(0,0,0,0.25), 0 0 30px ${c}55`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 34px",
        gap: 10,
        fontFamily: FONT,
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 54, height: 54, borderRadius: 14, background: c, color: warna.dewoHitam, fontSize: 36, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{ikon}</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#9CA3AF", letterSpacing: 3 }}>KARTU SKILL</div>
      </div>
      <div style={{ fontSize: ((nama.length > 12 ? 40 : nama.length > 8 ? 46 : 54) * w) / 420, fontWeight: 900, color: "#FFFFFF", letterSpacing: -1, lineHeight: 1.05 }}>{nama}</div>
    </div>
  );
};

/** Teks kinetik besar bergaris putih. */
export const KataBesar: React.FC<{ teks: string; ukuran?: number; c?: string; style?: React.CSSProperties }> = ({ teks, ukuran = 130, c = warna.merah, style }) => (
  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: ukuran, color: c, letterSpacing: -3, lineHeight: 1, WebkitTextStroke: `${Math.round(ukuran / 18)}px #fff`, paintOrder: "stroke fill", whiteSpace: "nowrap", ...style }}>{teks}</div>
);
