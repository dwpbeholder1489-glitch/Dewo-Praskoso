import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../seri/tema";
import { sumber } from "./gerak";
import TITIK from "./titik.json"; // salinan public/3d/titik.json (hasil blender/aset.py) agar render tidak bergantung pada berkas yang sedang ditulis Blender

/** Gaya seri "TERNYATA ADA ALASANNYA": malam sinematik, aksen kuning hangat, teks putih tebal. */
export const W = {
  kuning: "#FFD166",
  sian: "#5EE7FF",
  hijauPrasara: "#22C55E",
  merah: "#FF5A5F",
  gelap: "#0B0F17",
  putih: "#FFFFFF",
} as const;

export const lin = (f: number, a: number, b: number, from = 0, to = 1, ease?: (t: number) => number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

const halus = Easing.inOut(Easing.cubic);

/**
 * Gambar 3D penuh (9:16) dengan gerak kamera pelan (push-in / geser).
 * zoom & titik fokus berubah linear dari `dari` ke `sampai` (frame lokal). Anak = lapisan yang ikut bergerak bersama gambar.
 */
export const Bidikan: React.FC<{
  src: string;
  dari?: number;
  sampai: number;
  zoom?: [number, number];
  fokus?: [number, number, number, number]; // x0,y0 → x1,y1 (pecahan 0..1 titik yang tetap di tengah)
  blur?: number;
  gelap?: number;
  /** frame lokal saat urutan gerak tokoh dimulai (bawaan = `dari`) */
  gerakMulai?: number;
  children?: React.ReactNode;
}> = ({ src, dari = 0, sampai, zoom = [1, 1.08], fokus = [0.5, 0.5, 0.5, 0.5], blur = 0, gelap = 0, gerakMulai, children }) => {
  const f = useCurrentFrame();
  const p = lin(f, dari, sampai, 0, 1, halus);
  const z = zoom[0] + (zoom[1] - zoom[0]) * p;
  const fx = fokus[0] + (fokus[2] - fokus[0]) * p;
  const fy = fokus[1] + (fokus[3] - fokus[1]) * p;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: W.gelap }}>
      <AbsoluteFill
        style={{
          transformOrigin: `${fx * 100}% ${fy * 100}%`,
          transform: `scale(${z})`,
          filter: blur ? `blur(${blur}px)` : undefined,
        }}
      >
        <Img src={sumber(src, f - (gerakMulai ?? dari))} style={{ width: 1080, height: 1920 }} />
        {children}
      </AbsoluteFill>
      {gelap ? <AbsoluteFill style={{ background: `rgba(5,8,14,${gelap})` }} /> : null}
    </AbsoluteFill>
  );
};

/** Lapisan transparan (t_*.png, 720×1280 → ditampilkan selebar `lebar`), jangkar = titik tengah-bawah kaki di (x, y). */
export const Lapis: React.FC<{
  src: string;
  x: number;
  y: number;
  lebar?: number;
  mulai?: number;
  style?: React.CSSProperties;
  balik?: boolean;
  goyang?: number; // amplitudo langkah (px) untuk tokoh berjalan
  diam?: boolean; // pakai gambar diam walau ada urutan gerak (mis. tokoh berhenti berjalan)
}> = ({ src, x, y, lebar = 1080, mulai = 0, style, balik, goyang = 0, diam }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - mulai, fps, config: { damping: 14 } });
  const tinggi = (lebar * 16) / 9;
  const loncat = goyang ? -Math.abs(Math.sin((f / fps) * Math.PI * 2.2)) * goyang : 0;
  return (
    <Img
      src={sumber(src, f - mulai, diam)}
      style={{
        position: "absolute",
        width: lebar,
        height: tinggi,
        left: x - lebar / 2,
        top: y - tinggi + loncat,
        opacity: p,
        transform: `scale(${0.92 + 0.08 * p}) ${balik ? "scaleX(-1)" : ""}`,
        transformOrigin: "50% 100%",
        ...style,
      }}
    />
  );
};

/** Grading sinematik di atas semua gambar: vinyet + butiran film bergerak + sedikit kontras. */
export const Grade: React.FC<{ kuat?: number }> = ({ kuat = 1 }) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2) % 50;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 75% 62% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 100%)",
          opacity: kuat,
        }}
      />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.07 * kuat, mixBlendMode: "overlay" }}>
        <filter id={`butir${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#butir${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Pil label kecil (mis. "Ilustrasi harga", "Tampilan standar"). */
export const Pil: React.FC<{
  teks: React.ReactNode;
  x: number;
  y: number;
  mulai: number;
  sampai?: number;
  warna?: string;
  latar?: string;
  ukuran?: number;
  jangkar?: "tengah" | "kiri" | "kanan";
}> = ({ teks, x, y, mulai, sampai, warna = W.putih, latar = "rgba(10,14,22,.78)", ukuran = 34, jangkar = "tengah" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - mulai, fps, config: { damping: 13 } });
  const keluar = sampai === undefined ? 1 : lin(f, sampai - 8, sampai, 1, 0);
  if (f < mulai || p * keluar <= 0.001) return null;
  const tx = jangkar === "tengah" ? "-50%" : jangkar === "kanan" ? "-100%" : "0";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${tx}, -50%) scale(${0.6 + 0.4 * p})`,
        opacity: p * keluar,
        background: latar,
        color: warna,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: ukuran,
        padding: `${ukuran * 0.32}px ${ukuran * 0.7}px`,
        borderRadius: 999,
        whiteSpace: "nowrap",
        border: "2px solid rgba(255,255,255,.18)",
        boxShadow: "0 10px 30px rgba(0,0,0,.35)",
      }}
    >
      {teks}
    </div>
  );
};

/** Catatan kecil kejujuran di pojok (mis. "Ilustrasi · game fiktif"). Di atas area aman bawah, kiri. */
export const Catatan: React.FC<{ teks: string; mulai?: number; y?: number }> = ({ teks, mulai = 0, y = 1300 }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: y,
        fontFamily: FONT,
        fontWeight: 700,
        fontSize: 24,
        color: "rgba(255,255,255,.82)",
        background: "rgba(0,0,0,.45)",
        padding: "6px 14px",
        borderRadius: 10,
        opacity: lin(f, mulai, mulai + 10),
        letterSpacing: 0.5,
      }}
    >
      {teks}
    </div>
  );
};

/** Kartu istilah besar (Perceived Value / Customer Analytics). */
export const Istilah: React.FC<{ judul: string; arti?: string; mulai: number; artiMulai?: number; y?: number }> = ({
  judul,
  arti,
  mulai,
  artiMulai,
  y = 760,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - mulai, fps, config: { damping: 16, mass: 0.8 } });
  const q = artiMulai === undefined ? 0 : spring({ frame: f - artiMulai, fps, config: { damping: 15 } });
  if (f < mulai) return null;
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, textAlign: "center", fontFamily: FONT }}>
      <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 8, color: W.kuning, opacity: p }}>ISTILAHNYA</div>
      <div
        style={{
          fontSize: 104,
          fontWeight: 900,
          color: W.putih,
          lineHeight: 1.02,
          marginTop: 14,
          letterSpacing: -2,
          transform: `scale(${0.85 + 0.15 * p})`,
          opacity: p,
          textShadow: "0 8px 40px rgba(0,0,0,.6)",
        }}
      >
        {judul}
      </div>
      <div style={{ height: 6, width: 320 * p, background: W.kuning, margin: "26px auto 0", borderRadius: 3 }} />
      {arti ? (
        <div style={{ marginTop: 26, fontSize: 46, fontWeight: 700, color: "rgba(255,255,255,.92)", opacity: q, transform: `translateY(${(1 - q) * 20}px)` }}>
          {arti}
        </div>
      ) : null}
    </div>
  );
};

/** Kilau/partikel kecil (bintang) di sekitar titik. */
export const Kilau: React.FC<{ x: number; y: number; r?: number; n?: number; mulai: number; warna?: string; seed?: string }> = ({
  x,
  y,
  r = 220,
  n = 16,
  mulai,
  warna = W.kuning,
  seed = "k",
}) => {
  const f = useCurrentFrame();
  if (f < mulai) return null;
  const t = f - mulai;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const d = r * (0.4 + 0.6 * random(`${seed}d${i}`));
        const fase = random(`${seed}f${i}`) * 40;
        const s = 10 + 16 * random(`${seed}s${i}`);
        const o = Math.max(0, Math.sin(((t + fase) / 40) * Math.PI));
        const naik = ((t + fase) % 40) * 0.8;
        return (
          <svg key={i} width={s * 2} height={s * 2} style={{ position: "absolute", left: x + Math.cos(a) * d - s, top: y + Math.sin(a) * d * 0.8 - s - naik, opacity: o * lin(t, 0, 10) }} viewBox="-10 -10 20 20">
            <path d="M0 -10 Q1.5 -1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5 -10 0 Q-1.5 -1.5 0 -10Z" fill={warna} />
          </svg>
        );
      })}
    </>
  );
};

/** Cap besar miring ("KALAH"). */
export const Cap: React.FC<{ teks: string; x: number; y: number; mulai: number; warna?: string; ukuran?: number; miring?: number }> = ({
  teks,
  x,
  y,
  mulai,
  warna = W.merah,
  ukuran = 64,
  miring = -8,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < mulai) return null;
  const p = spring({ frame: f - mulai, fps, config: { damping: 10, stiffness: 180 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%,-50%) rotate(${miring}deg) scale(${2 - p})`,
        opacity: Math.min(1, p * 1.5),
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: ukuran,
        color: warna,
        border: `6px solid ${warna}`,
        borderRadius: 14,
        padding: "4px 22px",
        background: "rgba(0,0,0,.35)",
        letterSpacing: 4,
      }}
    >
      {teks}
    </div>
  );
};

/** Perpindahan: kilatan putih singkat / layar hitam masuk. */
export const Kilat: React.FC<{ pada: number; lama?: number; warna?: string }> = ({ pada, lama = 8, warna = "#fff" }) => {
  const f = useCurrentFrame();
  const o = f < pada ? 0 : lin(f, pada, pada + lama, 0.85, 0);
  return o > 0 ? <AbsoluteFill style={{ background: warna, opacity: o }} /> : null;
};

export const Pudar: React.FC<{ masuk?: number; keluar?: number; lama?: number; children: React.ReactNode }> = ({ masuk, keluar, lama = 10, children }) => {
  const f = useCurrentFrame();
  const a = masuk === undefined ? 1 : lin(f, masuk, masuk + lama);
  const b = keluar === undefined ? 1 : lin(f, keluar - lama, keluar, 1, 0);
  if (a * b <= 0) return null;
  return <AbsoluteFill style={{ opacity: a * b }}>{children}</AbsoluteFill>;
};

/** Hanya tampil dalam rentang frame [dari, sampai). */
export const Saat: React.FC<{ dari: number; sampai?: number; children: React.ReactNode }> = ({ dari, sampai = 1e9, children }) => {
  const f = useCurrentFrame();
  return f >= dari && f < sampai ? <>{children}</> : null;
};

// ---------------------------------------------------------------------------------- layar HP berperspektif
type P2 = [number, number];
/** matrix3d CSS yang memetakan persegi (0,0)-(w,h) ke segi empat dst (kiri-atas, kanan-atas, kanan-bawah, kiri-bawah). */
export function matriksSegiEmpat(w: number, h: number, dst: P2[]): string {
  const src: P2[] = [[0, 0], [w, 0], [w, h], [0, h]];
  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  // eliminasi Gauss
  const n = 8;
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    [b[c], b[p]] = [b[p], b[c]];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const k = A[r][c] / A[c][c];
      for (let j = c; j < n; j++) A[r][j] -= k * A[c][j];
      b[r] -= k * b[c];
    }
  }
  const h8 = b.map((v, i) => v / A[i][i]);
  const [a0, a1, a2, b0, b1, b2, c0, c1] = h8;
  return `matrix3d(${a0},${b0},0,${c0},${a1},${b1},0,${c1},0,0,1,0,${a2},${b2},0,1)`;
}

/** Titik hasil proyeksi kamera Blender (src/ep01/titik.json) dalam piksel video 1080×1920. */
export const titik = (nama: string): P2[] => ((TITIK as Record<string, number[][]>)[nama] ?? []).map(([x, y]) => [x * 1080, y * 1920]);

/** Isi layar HP (konten HTML 400×826) yang ditempel di segi empat layar hasil Blender. */
export const IsiLayar: React.FC<{ sudut: P2[]; children: React.ReactNode; terang?: number }> = ({ sudut, children, terang = 1 }) => {
  const w = 400;
  const h = 826;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: w,
        height: h,
        transformOrigin: "0 0",
        transform: matriksSegiEmpat(w, h, sudut),
        overflow: "hidden",
        borderRadius: 26,
        filter: `brightness(${terang})`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Tokoh berdiri transparan (t_raka_depan dkk.): di render, kaki ada di 72,8% tinggi gambar dan tokoh setinggi 45,5% gambar.
 * Letakkan dengan posisi kaki (x, kaki) dan tinggi tokoh di layar (px).
 */
export const Orang: React.FC<{ src: string; x: number; kaki: number; tinggi: number; mulai?: number; goyang?: number; balik?: boolean; diam?: boolean; style?: React.CSSProperties }> = ({
  src,
  x,
  kaki,
  tinggi,
  mulai = 0,
  goyang = 0,
  balik,
  diam,
  style,
}) => {
  const lebar = tinggi / 0.455 / (16 / 9);
  const H = (lebar * 16) / 9;
  return <Lapis src={src} x={x} y={kaki + H * (1 - 0.728)} lebar={lebar} mulai={mulai} goyang={goyang} balik={balik} diam={diam} style={style} />;
};
