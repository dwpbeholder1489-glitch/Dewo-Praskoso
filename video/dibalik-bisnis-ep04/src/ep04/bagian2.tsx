import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, warna } from "../seri/tema";
import { Tokoh3D, type Tokoh } from "../seri/Tokoh3D";

/** Komponen bersama (dari Ep02). */

export const klem = (frame: number, dari: number[], ke: number[]) =>
  interpolate(frame, dari, ke, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** HP besar (bingkai gelap) berisi isi bebas; `geser` 0..1 = swipe dari isi a ke isi b. */
export const HPBesar: React.FC<{ lebar: number; x: number; y: number; tinggi: number; a: React.ReactNode; b?: React.ReactNode; geser?: number; style?: React.CSSProperties }> = ({
  lebar,
  x,
  y,
  tinggi,
  a,
  b,
  geser = 0,
  style,
}) => {
  const tepi = 18;
  return (
    <div
      style={{
        position: "absolute",
        left: x - lebar / 2 - tepi,
        top: y,
        width: lebar + tepi * 2,
        height: tinggi + tepi * 2,
        borderRadius: 70,
        background: "#0F1F1A",
        boxShadow: "0 40px 90px rgba(0,0,0,.45)",
        ...style,
      }}
    >
      <div style={{ position: "absolute", inset: tepi, borderRadius: 54, overflow: "hidden", background: "#fff" }}>
        <div style={{ position: "absolute", left: -geser * lebar, top: 0, width: lebar, height: tinggi }}>{a}</div>
        {b ? <div style={{ position: "absolute", left: (1 - geser) * lebar, top: 0, width: lebar, height: tinggi }}>{b}</div> : null}
      </div>
      <div style={{ position: "absolute", top: tepi + 14, left: "50%", width: 120, height: 32, marginLeft: -60, borderRadius: 20, background: "#0F1F1A" }} />
    </div>
  );
};

/** Tokoh yang berjalan/berlari melintas (bergoyang naik-turun). */
export const TokohJalan: React.FC<{ tokoh: Tokoh; pose: string; dari: number; ke: number; kaki: number; tinggi: number; mulai: number; durasi: number; geser?: number; balik?: boolean }> = ({
  tokoh,
  pose,
  dari,
  ke,
  kaki,
  tinggi,
  mulai,
  durasi,
  geser = 0,
  balik = false,
}) => {
  const frame = useCurrentFrame();
  const p = klem(frame, [mulai, mulai + durasi], [0, 1]);
  const x = dari + (ke - dari) * p;
  const loncat = p > 0 && p < 1 ? Math.abs(Math.sin((frame + geser) / 3.2)) * 16 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-loncat}px)` }}>
      <Tokoh3D tokoh={tokoh} pose={pose} x={x} kaki={kaki} tinggi={tinggi} masuk={mulai - 20} kedipGeser={geser} style={balik ? { transform: "scaleX(-1)" } : undefined} />
    </div>
  );
};

/** Gelembung notifikasi kecil (penjualan masuk). */
export const Notif: React.FC<{ teks: string; x: number; y: number; mulai: number; redup?: number }> = ({ teks, x, y, mulai, redup = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 12 } });
  const hilang = klem(frame, [mulai + 26, mulai + 40], [1, 0]);
  if (frame < mulai || hilang <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - (1 - hilang) * 50,
        transform: `translateX(-50%) scale(${p})`,
        opacity: hilang * redup,
        background: "#fff",
        borderRadius: 22,
        padding: "10px 20px",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 28,
        color: warna.teks,
        boxShadow: "0 10px 24px rgba(0,0,0,.25)",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      <span style={{ width: 30, height: 30, borderRadius: 15, background: warna.hijau, color: "#fff", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>
      {teks}
    </div>
  );
};

