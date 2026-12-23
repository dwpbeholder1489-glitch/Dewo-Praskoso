import React from "react";
import { AbsoluteFill } from "remotion";

export type Kamera = { x: number; y: number; z: number; rx: number; ry: number; rz?: number; jarak: number };
export const PERSPEKTIF = 1700;
const p3: React.CSSProperties = { transformStyle: "preserve-3d" };

/** Panggung 3D: kamera mengorbit titik (x,y,z). y negatif = atas, lantai y=0. */
export const Panggung: React.FC<{ kam: Kamera; blur?: number; tengahY?: number; children: React.ReactNode }> = ({
  kam,
  blur = 0,
  tengahY = 960,
  children,
}) => (
  <AbsoluteFill style={{ filter: blur > 0.4 ? `blur(${blur}px)` : undefined }}>
    <AbsoluteFill style={{ perspective: PERSPEKTIF, perspectiveOrigin: `540px ${tengahY}px`, overflow: "hidden" }}>
      <div
        style={{
          ...p3,
          position: "absolute",
          left: 540,
          top: tengahY,
          transform: `translateZ(${-kam.jarak}px) rotateZ(${kam.rz ?? 0}deg) rotateX(${kam.rx}deg) rotateY(${kam.ry}deg) translate3d(${-kam.x}px, ${-kam.y}px, ${-kam.z}px)`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

/** Bidang datar w×h yang berpusat di (x,y,z). */
export const Bidang: React.FC<{
  w: number;
  h: number;
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({ w, h, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, style, children }) => (
  <div
    style={{
      position: "absolute",
      width: w,
      height: h,
      left: -w / 2,
      top: -h / 2,
      transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Balok: (x,y,z) = tengah sisi BAWAH. */
export const Balok: React.FC<{
  w: number;
  h: number;
  d: number;
  x?: number;
  y?: number;
  z?: number;
  depan: string;
  atas: string;
  samping: string;
  r?: number;
  children?: React.ReactNode;
}> = ({ w, h, d, x = 0, y = 0, z = 0, depan, atas, samping, r = 0, children }) => (
  <>
    <Bidang w={d} h={h} x={x - w / 2} y={y - h / 2} z={z} ry={-90} style={{ background: samping }} />
    <Bidang w={d} h={h} x={x + w / 2} y={y - h / 2} z={z} ry={90} style={{ background: samping }} />
    <Bidang w={w} h={d} x={x} y={y - h} z={z} rx={90} style={{ background: atas }} />
    <Bidang w={w} h={h} x={x} y={y - h / 2} z={z + d / 2} style={{ background: depan, borderRadius: `0 0 ${r}px ${r}px` }}>
      {children}
    </Bidang>
  </>
);

const KERTAS = { w: 900, h: 950, kaki: 720 };
/**
 * Benda kertas berdiri yang sedikit menoleh ke kamera. (x,y,z) = titik kaki.
 * Lembarnya harus punya ukuran: Chrome membuang lapisan 3D berukuran nol.
 */
export const Berdiri: React.FC<{
  x: number;
  y: number;
  z: number;
  kam: Kamera;
  skala?: number;
  hadap?: number;
  children: React.ReactNode;
}> = ({ x, y, z, kam, skala = 1, hadap = 0.75, children }) => (
  <div
    style={{
      position: "absolute",
      width: KERTAS.w,
      height: KERTAS.h,
      left: -KERTAS.w / 2,
      top: -KERTAS.kaki,
      transformOrigin: `${KERTAS.w / 2}px ${KERTAS.kaki}px`,
      transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${-kam.ry * hadap}deg) scale(${skala})`,
    }}
  >
    <div style={{ position: "absolute", left: KERTAS.w / 2, top: KERTAS.kaki }}>{children}</div>
  </div>
);

export const Bayangan: React.FC<{ x: number; y: number; z: number; w: number; tinggi?: number; warna?: string }> = ({
  x,
  y,
  z,
  w,
  tinggi = 0,
  warna = "60,30,40",
}) => {
  const s = 1 / (1 + tinggi / 380);
  return (
    <Bidang
      w={w * s}
      h={w * 0.55 * s}
      x={x}
      y={y - 1.5}
      z={z}
      rx={90}
      style={{ background: `radial-gradient(closest-side, rgba(${warna},${0.5 * s}), rgba(${warna},${0.2 * s}) 55%, transparent)` }}
    />
  );
};

/** Berkas cahaya diagonal + vinyet halus. */
export const Cahaya: React.FC<{ f: number; kuat?: number }> = ({ f, kuat = 0.4 }) => (
  <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
    {[0, 1, 2, 3].map((i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 60 + i * 300 + Math.sin(f * 0.012 + i * 2) * 40,
          top: -300,
          width: 70 + (i % 2) * 90,
          height: 2600,
          rotate: "14deg",
          filter: "blur(16px)",
          opacity: kuat * (0.55 + 0.45 * Math.sin(f * 0.03 + i * 1.7)),
          background: "linear-gradient(180deg, rgba(255,255,255,.95), rgba(255,255,255,.25) 60%, transparent)",
        }}
      />
    ))}
    <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 50% 45%, transparent 60%, rgba(50,20,50,.2))" }} />
  </AbsoluteFill>
);
