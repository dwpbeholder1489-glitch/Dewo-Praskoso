import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Menampilkan gambar 3D diam (public/3d/<nama>.png, latar transparan) dengan gerak kamera 2D:
 * masuk (pegas), zoom & geser pelan (Ken Burns), dan keluar.
 */
export const Objek3D: React.FC<{
  nama: string;
  lebar: number;
  x: number; // pusat, px
  y: number; // pusat, px
  masuk?: number; // frame mulai muncul
  keluar?: number | null; // frame mulai menghilang
  masukDari?: "bawah" | "kiri" | "kanan" | "skala";
  zoom?: [number, number]; // skala awal → akhir selama durasi
  geser?: [number, number]; // geser x px (awal → akhir)
  durasi?: number; // frame untuk zoom/geser
  bayangan?: boolean;
  /** Bayangan elips di lantai: posisi y relatif pusat (fraksi lebar), null = tanpa. */
  lantai?: number | null;
  style?: React.CSSProperties;
}> = ({
  nama,
  lebar,
  x,
  y,
  masuk = 0,
  keluar = null,
  masukDari = "skala",
  zoom = [1, 1],
  geser = [0, 0],
  durasi = 150,
  bayangan = true,
  lantai = null,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - masuk, fps, config: { damping: 15, mass: 0.8 } });
  const k = keluar === null ? 0 : interpolate(frame, [keluar, keluar + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const gerak = interpolate(frame, [masuk, masuk + durasi], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const s = interpolate(gerak, [0, 1], zoom) * (masukDari === "skala" ? 0.6 + 0.4 * p : 1) * (1 - 0.3 * k);
  let dx = interpolate(gerak, [0, 1], geser);
  let dy = 0;
  if (masukDari === "bawah") dy = (1 - p) * 500;
  if (masukDari === "kiri") dx -= (1 - p) * 900;
  if (masukDari === "kanan") dx += (1 - p) * 900;
  const img = (
    <Img
      src={staticFile(`3d/${nama}.png`)}
      style={{
        position: "absolute",
        width: lebar,
        left: x - lebar / 2,
        top: y - lebar / 2,
        transform: `translate(${dx}px, ${dy}px) scale(${s})`,
        opacity: Math.min(1, p * 1.4) * (1 - k),
        filter: bayangan ? "drop-shadow(0 30px 30px rgba(6,78,59,.18))" : undefined,
        ...style,
      }}
    />
  );
  if (lantai === null) return img;
  return (
    <>
      <div
        style={{
          position: "absolute",
          width: lebar * 0.78,
          height: lebar * 0.12,
          left: x - lebar * 0.39,
          top: y + lebar * lantai - lebar * 0.06,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(6,60,40,.32), rgba(6,60,40,0))",
          transform: `translate(${dx}px, ${dy}px) scale(${s})`,
          opacity: Math.min(1, p * 1.4) * (1 - k),
        }}
      />
      {img}
    </>
  );
};
