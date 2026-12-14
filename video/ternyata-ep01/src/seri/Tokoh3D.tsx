import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Karakter 3D (render Blender, gambar diam per pose) yang "dihidupkan" di Remotion:
 * berkedip (tukar ke gambar mata tertutup), ganti pose (mis. berdiri → tunjuk) dengan sedikit pegas,
 * angguk (ayun kecil), dan napas halus. Gambar: public/3d/<tokoh>_<pose>[_kedip].png (1080², kamera sama).
 * Ukuran dalam gambar: kaki di 86,4% tinggi, kepala di 10,3%, badan di tengah x 54%.
 */
export type Tokoh = "pemilik" | "pembeli" | "pedagang" | "pembeli2" | "pedagang2" | "tokoA" | "tokoB" | "bocil";

const KAKI = 0.864;
const ATAS = 0.103;
const TENGAH = 0.54;

export const Tokoh3D: React.FC<{
  tokoh: Tokoh;
  pose: string;
  /** Ganti pose di frame tertentu (relatif sequence). */
  ganti?: { frame: number; pose: string } | null;
  /** Pusat badan (px layar). */
  x: number;
  /** Posisi telapak kaki (px layar). */
  kaki: number;
  /** Tinggi karakter di layar (px). */
  tinggi: number;
  masuk?: number;
  kedipGeser?: number;
  anggukMulai?: number | null;
  style?: React.CSSProperties;
}> = ({ tokoh, pose, ganti = null, x, kaki, tinggi, masuk = -30, kedipGeser = 0, anggukMulai = null, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lebar = tinggi / (KAKI - ATAS);
  const aktif = ganti && frame >= ganti.frame ? ganti.pose : pose;
  const kedip = (frame + kedipGeser) % 100 < 4;
  const p = spring({ frame: frame - masuk, fps, config: { damping: 15, mass: 0.8 } });
  // pegas kecil saat ganti pose
  const g = ganti ? spring({ frame: frame - ganti.frame, fps, config: { damping: 9, stiffness: 180 } }) : 1;
  const pop = ganti && frame >= ganti.frame ? 1 + (1 - g) * 0.05 : 1;
  let angguk = 0;
  if (anggukMulai !== null && frame >= anggukMulai) {
    const t = frame - anggukMulai;
    if (t < 32) angguk = Math.sin((t / 16) * Math.PI) * (1 - t / 40);
  }
  const napas = 1 + Math.sin((frame + kedipGeser) / 22) * 0.006;
  const nama = `${tokoh}_${aktif}${kedip ? "_kedip" : ""}`;
  return (
    <>
      {/* bayangan di lantai */}
      <div
        style={{
          position: "absolute",
          left: x - tinggi * 0.22,
          top: kaki - tinggi * 0.035,
          width: tinggi * 0.44,
          height: tinggi * 0.07,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(6,40,30,.35), rgba(6,40,30,0))",
          opacity: p,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: x - lebar * TENGAH,
          top: kaki - lebar * KAKI,
          width: lebar,
          height: lebar,
          opacity: Math.min(1, p * 1.4),
          transformOrigin: `${TENGAH * 100}% ${KAKI * 100}%`,
          transform: `translateY(${(1 - p) * 80 + angguk * 10}px) scale(${pop}, ${pop * napas}) rotate(${angguk * 1.5}deg)`,
          ...style,
        }}
      >
        <Img src={staticFile(`3d/${nama}.png`)} style={{ width: "100%", height: "100%" }} />
      </div>
    </>
  );
};

/** Latar 3D penuh layar (render Blender 1080×1920) dengan zoom pelan. */
export const Latar3D: React.FC<{
  nama: string;
  zoom?: [number, number];
  durasi?: number;
  /** Skala dasar dari tepi bawah: >1 menaikkan garis lantai (ruang untuk kaki di atas subtitle). */
  skala?: number;
  children?: React.ReactNode;
}> = ({
  nama,
  skala = 1,
  zoom = [1, 1.04],
  durasi = 300,
  children,
}) => {
  const frame = useCurrentFrame();
  const s = skala * (zoom[0] + (zoom[1] - zoom[0]) * Math.min(1, Math.max(0, frame / durasi)));
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Img src={staticFile(`3d/${nama}.png`)} style={{ position: "absolute", width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: "50% 100%" }} />
      {children}
    </div>
  );
};
