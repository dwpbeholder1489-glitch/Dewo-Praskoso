import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, FONT } from "./brand";

const ease = Easing.bezier(0.2, 0.7, 0.2, 1);

// Logo P PRASARA (salinan SVG dari components/Logo.jsx, warna versi terang)
export const LogoMark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <g transform="skewX(-14) translate(9 0)">
      <path d="M8 6h9v36H8z" fill="#0F7A4E" />
      <path
        d="M19 6h11a12 12 0 0 1 0 24h-11v-8h11a4 4 0 0 0 0-8h-11z"
        fill="#2FBF7C"
      />
      <path d="M8 34h9v8H8z" fill="#0A5A39" />
    </g>
  </svg>
);

// Masuk-keluar halus untuk satu adegan (frame relatif terhadap Sequence)
export const useFade = (dur: number, inF = 12, outF = 12) => {
  const f = useCurrentFrame();
  return interpolate(f, [0, inF, dur - outF, dur], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

export const rise = (f: number, start: number, len = 14) =>
  interpolate(f, [start, start + len], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

// Teks besar dengan animasi naik
export const Caption: React.FC<{
  text: string;
  start: number;
  size?: number;
  weight?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ text, start, size = 64, weight = 800, color = C.text, style }) => {
  const f = useCurrentFrame();
  const p = rise(f, start);
  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize: size,
        fontWeight: weight,
        color,
        lineHeight: 1.15,
        letterSpacing: -0.5,
        textAlign: "center",
        opacity: p,
        transform: `translateY(${(1 - p) * 30}px)`,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

// Label wajib di setiap adegan yang memakai layar aplikasi
export const DataContoh: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 48,
      right: 48,
      fontFamily: FONT,
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: 1,
      color: C.forest,
      background: "#FEF3C7",
      border: "2px solid #F59E0B",
      borderRadius: 999,
      padding: "8px 20px",
    }}
  >
    DATA CONTOH
  </div>
);

export type Zoom = { f: number; s: number; x: number; y: number };

// Nilai zoom (skala + titik fokus, dalam piksel tangkapan layar) pada frame f
const zoomAt = (keys: Zoom[], f: number) => {
  const frames = keys.map((k) => k.f);
  const opt = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
    easing: Easing.inOut(Easing.cubic),
  };
  if (keys.length === 1) return keys[0];
  return {
    s: interpolate(f, frames, keys.map((k) => k.s), opt),
    x: interpolate(f, frames, keys.map((k) => k.x), opt),
    y: interpolate(f, frames, keys.map((k) => k.y), opt),
  };
};

export type Layer = { src: string; from: number; to?: number };
export type Tap = { f: number; x: number; y: number };
export type Mark = { from: number; to: number; x: number; y: number; w: number; h: number };
export type Cover = { x: number; y: number; w: number; h: number; text?: string; from?: number };

// Layar: tumpukan tangkapan layar yang berganti (crossfade), zoom, ketukan, sorotan.
// Koordinat x/y/w/h selalu dalam piksel tangkapan layar asli (imgW × imgH).
export const Screen: React.FC<{
  imgW: number;
  imgH: number;
  width: number;
  layers: Layer[];
  zoom?: Zoom[];
  taps?: Tap[];
  marks?: Mark[];
  covers?: Cover[];
}> = ({ imgW, imgH, width, layers, zoom = [{ f: 0, s: 1, x: 0, y: 0 }], taps = [], marks = [], covers = [] }) => {
  const f = useCurrentFrame();
  const k = width / imgW;
  const z = zoomAt(zoom, f);
  return (
    <div style={{ width, height: imgH * k, overflow: "hidden", position: "relative", background: "#fff" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: `${z.x * k}px ${z.y * k}px`,
          transform: `scale(${z.s})`,
        }}
      >
        {layers.map((l, i) => {
          const o =
            i === 0
              ? 1
              : interpolate(f, [l.from, l.from + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const out = l.to === undefined ? 1 : interpolate(f, [l.to, l.to + 8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <Img
              key={l.src}
              src={staticFile(`layar/${l.src}`)}
              style={{ position: "absolute", top: 0, left: 0, width, opacity: o * out }}
            />
          );
        })}
        {covers.map((c, i) => (
          <div
            key={i}
            style={{
              opacity: c.from === undefined ? 1 : interpolate(f, [c.from, c.from + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              position: "absolute",
              left: c.x * k,
              top: c.y * k,
              width: c.w * k,
              height: c.h * k,
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 15,
              color: C.muted,
            }}
          >
            {c.text}
          </div>
        ))}
        {marks.map((m, i) => {
          const o = interpolate(f, [m.from, m.from + 8, m.to - 8, m.to], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: m.x * k - 6,
                top: m.y * k - 6,
                width: m.w * k + 12,
                height: m.h * k + 12,
                borderRadius: 16,
                border: `5px solid ${C.green}`,
                boxShadow: "0 0 0 9999px rgba(6,78,59,.28)",
                opacity: o,
              }}
            />
          );
        })}
        {taps.map((t, i) => {
          const d = f - t.f;
          if (d < 0 || d > 20) return null;
          const p = d / 20;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: t.x * k,
                top: t.y * k,
                width: 70,
                height: 70,
                marginLeft: -35,
                marginTop: -35,
                borderRadius: "50%",
                background: "rgba(21,128,61,.35)",
                border: "4px solid rgba(255,255,255,.95)",
                transform: `scale(${0.4 + p * 1.1})`,
                opacity: 1 - p,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

// Bingkai HP sederhana (tanpa merek) di sekitar layar
export const Phone: React.FC<{ width: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  width,
  children,
  style,
}) => (
  <div
    style={{
      padding: 16,
      background: "#0B1A15",
      borderRadius: 64,
      boxShadow: "0 40px 80px rgba(6,78,59,.28), 0 0 0 3px #2C3E37 inset",
      width: width + 32,
      ...style,
    }}
  >
    <div style={{ borderRadius: 48, overflow: "hidden" }}>{children}</div>
  </div>
);

// Bingkai laptop sederhana (tanpa merek)
export const Laptop: React.FC<{ width: number; children: React.ReactNode }> = ({ width, children }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div
      style={{
        padding: 14,
        background: "#0B1A15",
        borderRadius: "22px 22px 6px 6px",
        boxShadow: "0 40px 80px rgba(6,78,59,.25)",
      }}
    >
      <div style={{ borderRadius: 6, overflow: "hidden" }}>{children}</div>
    </div>
    <div
      style={{
        width: width + 120,
        height: 26,
        background: "linear-gradient(#C9D3CE, #A8B5AF)",
        borderRadius: "0 0 26px 26px",
      }}
    />
  </div>
);

// Pop masuk dengan pegas
export const usePop = (start: number) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - start, fps, config: { damping: 14 } });
};

export const Bg: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.bg }) => (
  <AbsoluteFill style={{ background: color, fontFamily: FONT }}>{children}</AbsoluteFill>
);
