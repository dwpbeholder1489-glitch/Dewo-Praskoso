import React, { createContext, useContext } from "react";
import {
  Easing,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BBOX } from "../ep01/bbox";
import { VIDEO } from "./tema";

/**
 * Gaya 2.5D seri MASALAHNYAAA…: Blender hanya membuat GAMBAR DIAM (plat latar + lapisan tokoh berlatar tembus
 * dengan kamera & cahaya yang sama). Semua gerak di sini: kamera (zoom/geser), ganti ekspresi ala anime + squash,
 * kedip, langkah, bayangan lembut.
 */

/** Posisi kamera virtual: s = skala, x/y = geser gambar (px layar, + = gambar ke kanan/bawah). */
export type Kam = [s: number, x: number, y: number];

const KamCtx = createContext<{ k: Kam; lebar: number }>({ k: [1, 0, 0], lebar: VIDEO.width });

const halus = Easing.inOut(Easing.cubic);

/** Interpolasi kamera dari a ke b antara frame f0..f1 (lokal sequence). */
export const kamera = (f: number, f0: number, f1: number, a: Kam, b: Kam, ease = halus): Kam => {
  const t = interpolate(f, [f0, f1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
};

/**
 * Plat latar penuh layar. `rasio` = lebar/tinggi gambar asli (bawaan 9:16; top-down hampir persegi → lebih lebar dari layar).
 * Anak (Tokoh, grafis yang menempel di set) ikut bergerak bersama kamera.
 */
export const Plat: React.FC<{
  nama: string;
  k?: Kam;
  rasio?: number;
  filter?: string;
  opacity?: number;
  children?: React.ReactNode;
}> = ({ nama, k = [1, 0, 0], rasio = 9 / 16, filter, opacity = 1, children }) => {
  const lebar = Math.round(VIDEO.height * rasio);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", opacity }}>
      <div
        style={{
          position: "absolute",
          left: (VIDEO.width - lebar) / 2,
          top: 0,
          width: lebar,
          height: VIDEO.height,
          transform: `translate(${k[1]}px, ${k[2]}px) scale(${k[0]})`,
          transformOrigin: "50% 50%",
          filter,
        }}
      >
        <Img src={staticFile(`plat/${nama}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        <KamCtx.Provider value={{ k, lebar }}>{children}</KamCtx.Provider>
      </div>
    </div>
  );
};

/**
 * Lapisan tokoh berlatar tembus untuk plat yang sama (public/plat/<plat>_<varian>.png).
 * urutan: [[frame, varian], ...] — ganti varian = potong ala anime + squash/stretch kecil di kaki.
 * kedip: varian + "K" bila ada (mis. datar → datarK). langkah: dua varian bergantian (jalan).
 * geser: gerak tokoh di dalam set (px), parallax: tokoh bergeser lebih jauh dari latar saat kamera geser (2.5D).
 */
export const Tokoh: React.FC<{
  plat: string;
  urutan: [number, string][];
  langkah?: [string, string] | null;
  tempo?: number;
  geser?: { f0: number; f1: number; dari: [number, number]; ke: [number, number] };
  parallax?: number;
  bayangan?: boolean;
  masuk?: number | null;
}> = ({ plat, urutan, langkah = null, tempo = 8, geser, parallax = 0, bayangan = true, masuk = null }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { k, lebar } = useContext(KamCtx);
  let idx = 0;
  for (let i = 0; i < urutan.length; i++) if (f >= urutan[i][0]) idx = i;
  const [fGanti, dasar] = urutan[idx];
  let v = dasar;
  if (langkah && (dasar === langkah[0] || dasar === langkah[1])) v = langkah[Math.floor(f / tempo) % 2];
  const kedip = (f + plat.length * 13) % 96 < 4 && BBOX[`${plat}_${v}K`];
  const nama = kedip ? `${plat}_${v}K` : `${plat}_${v}`;
  const b = BBOX[`${plat}_${v}`] ?? [0.5, 0.95, 0.2, 0.3];
  // squash & stretch saat ganti ekspresi/pose (tidak pada frame 0 & tidak untuk langkah)
  const g = idx > 0 ? spring({ frame: f - fGanti, fps, config: { damping: 8, stiffness: 220, mass: 0.6 } }) : 1;
  const sq = idx > 0 ? (1 - g) : 0;
  const bob = langkah ? Math.abs(Math.sin((f / tempo) * Math.PI)) * 6 : 0;
  const pm = masuk === null ? 1 : spring({ frame: f - masuk, fps, config: { damping: 10, stiffness: 160 } });
  const gx = geser ? interpolate(f, [geser.f0, geser.f1], [geser.dari[0], geser.ke[0]], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const gy = geser ? interpolate(f, [geser.f0, geser.f1], [geser.dari[1], geser.ke[1]], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  // parallax: tokoh (lapisan depan) bergeser lebih dari latar → kedalaman (dibagi skala karena di dalam wadah ber-skala)
  const px = (k[1] * parallax) / k[0];
  const py = (k[2] * parallax) / k[0];
  const [cx, bawah, lebarB] = b;
  const tampakKaki = bawah < 0.965;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${gx + px}px, ${gy + py}px)` }}>
      {bayangan && tampakKaki ? (
        <div
          style={{
            position: "absolute",
            left: cx * lebar - lebarB * lebar * 0.42,
            top: bawah * VIDEO.height - lebarB * lebar * 0.07,
            width: lebarB * lebar * 0.84,
            height: lebarB * lebar * 0.14,
            borderRadius: "50%",
            background: "radial-gradient(closest-side, rgba(30,20,12,.42), rgba(30,20,12,0))",
            opacity: pm,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: `${cx * 100}% ${bawah * 100}%`,
          transform: `translateY(${-bob + (1 - pm) * 120}px) scale(${1 + sq * 0.06}, ${1 - sq * 0.08})`,
          opacity: Math.min(1, pm * 1.5),
        }}
      >
        <Img src={staticFile(`plat/${nama}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      </div>
    </div>
  );
};

/** Efek sakuga (WebM transparan 1080×1920 dari alat/rekam-kanvas.mjs) mulai di frame `dari`. */
export const Efek: React.FC<{ nama: string; dari: number; durasi?: number; style?: React.CSSProperties }> = ({
  nama,
  dari,
  durasi = 60,
  style,
}) => (
  <Sequence from={dari} durationInFrames={durasi} layout="none" name={`Efek ${nama}`}>
    <OffthreadVideo
      src={staticFile(`efek/${nama}.webm`)}
      transparent
      muted
      style={{ position: "absolute", left: 0, top: 0, width: VIDEO.width, height: VIDEO.height, ...style }}
    />
  </Sequence>
);

/** Klip orbit 3D (deret PNG dari blender/plat.py --orbit) diputar sebagai urutan gambar. */
export const Deret: React.FC<{ folder: string; awalan: string; jumlah: number }> = ({ folder, awalan, jumlah }) => {
  const f = useCurrentFrame();
  const i = Math.max(0, Math.min(jumlah - 1, f));
  return (
    <Img
      src={staticFile(`${folder}/${awalan}${String(i).padStart(4, "0")}.png`)}
      style={{ position: "absolute", inset: 0, width: VIDEO.width, height: VIDEO.height }}
    />
  );
};
