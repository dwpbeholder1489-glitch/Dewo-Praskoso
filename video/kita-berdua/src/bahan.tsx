import React from "react";
import { Img, random, staticFile } from "remotion";
import { hentak, ke, pantul, useB } from "./waktu";

export const W = { krem: "#f1ebdf", tinta: "#26211f", merah: "#c22f36", abu: "#8d857b", gelap: "#15141a" };

/** Kotak dengan titik tengah di (x, y) dunia. */
export const Di: React.FC<{ x: number; y: number; w?: number; h?: number; r?: number; s?: number; o?: number; z?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, r = 0, s = 1, o = 1, z, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: o, zIndex: z, transform: `translate(-50%, -50%) rotate(${r}deg) scale(${s})`, ...style }}>{children}</div>
);

const sobek = (w: number, h: number, seed: string) => {
  const t: string[] = [];
  const n = 46;
  const j = (k: string) => random(seed + k) * 13;
  for (let i = 0; i <= n; i++) t.push(`${(w * i) / n}px ${j("a" + i)}px`);
  for (let i = 1; i <= n; i++) t.push(`${w - j("b" + i)}px ${(h * i) / n}px`);
  for (let i = n - 1; i >= 0; i--) t.push(`${(w * i) / n}px ${h - j("c" + i)}px`);
  for (let i = n - 1; i > 0; i--) t.push(`${j("d" + i)}px ${(h * i) / n}px`);
  return `polygon(${t.join(",")})`;
};

/** Lembar kertas besar bertepi sobek. */
export const Lembar: React.FC<{ x: number; y: number; w: number; h: number; warna: string; r?: number; garis?: boolean; children?: React.ReactNode }> = ({ x, y, w, h, warna, r = 0, garis, children }) => {
  const clip = sobek(w, h, `${x}${y}`);
  return (
    <Di x={x} y={y} w={w} h={h} r={r}>
      <div style={{ position: "absolute", inset: 0, background: "#0002", clipPath: clip, transform: "translate(12px, 20px)" }} />
      <div style={{ position: "absolute", inset: -6, background: "#fffdf7", clipPath: sobek(w + 12, h + 12, `${y}`) }} />
      <div style={{ position: "absolute", inset: 0, background: warna, clipPath: clip }}>
        {garis ? <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(transparent 0 76px, #9d8f7a44 76px 79px)" }} /> : null}
      </div>
      {children}
    </Di>
  );
};

/** Foto asli, hanya dipotong lewat posisi. zoom + (fx, fy) = titik fokus dalam persen. */
export const Isi: React.FC<{ n: string; fx?: number; fy?: number; zoom?: number; filter?: string }> = ({ n, fx = 50, fy = 50, zoom = 1, filter }) => (
  <Img src={staticFile(`foto/${n}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${fx}% ${fy}%`, transform: `scale(${zoom})`, transformOrigin: `${fx}% ${fy}%`, filter, display: "block" }} />
);

/** Foto cetak berbingkai putih + selotip, mendarat di ketukan b0. */
export const Cetak: React.FC<{ n: string; b0: number; x: number; y: number; w: number; h: number; r?: number; fx?: number; fy?: number; zoom?: number; ket?: string; z?: number; filter?: string }> = ({ n, b0, x, y, w, h, r = 0, ket, z, ...isi }) => {
  const b = useB();
  const p = pantul(b, b0);
  if (b < b0) return null;
  return (
    <Di x={x} y={y} w={w} h={h} z={z} r={r + (1 - p) * 14 + Math.sin((b * Math.PI) / 2) * 0.8} s={1.35 - 0.35 * p} o={ke(b, b0, b0 + 0.3, 0, 1)} style={{ background: "#fffefa", padding: 16, paddingBottom: ket ? 62 : 16, boxShadow: "0 16px 40px #0004", boxSizing: "border-box" }}>
      <div style={{ width: "100%", height: "100%", overflow: "hidden" }}><Isi n={n} {...isi} /></div>
      {ket ? <div style={{ position: "absolute", left: 20, bottom: 14, font: "500 24px mono", color: W.abu }}>{ket}</div> : null}
      <div style={{ position: "absolute", left: "50%", top: -20, width: 150, height: 42, background: "#e9dfb8cc", transform: "translateX(-50%) rotate(-3deg)" }} />
    </Di>
  );
};

/** Kata yang naik dari balik garis tepat di ketukan b0, lalu ikut menghentak. */
export const Kata: React.FC<{ b0: number; f?: string; u: number; c?: string; children: string; hentakan?: number; style?: React.CSSProperties }> = ({ b0, f = "sans", u, c = W.tinta, children, hentakan = 0.02, style }) => {
  const b = useB();
  return (
    <span style={{ display: "inline-block", overflow: "hidden", padding: "0.12em 0.14em 0.34em", margin: "-0.12em -0.14em -0.34em", verticalAlign: "bottom", ...style }}>
      <span style={{ display: "inline-block", whiteSpace: "nowrap", fontFamily: f, fontWeight: f === "sans" ? 800 : 400, fontStyle: "normal", fontSize: u, lineHeight: 1.04, letterSpacing: f === "sans" ? "-0.045em" : 0, color: c, opacity: b < b0 ? 0 : 1, transform: `translateY(${(1 - pantul(b, b0, 0.7)) * 115}%) scale(${1 + hentakan * hentak(b)})` }}>{children}</span>
    </span>
  );
};

/** Garis tangan merah yang tergambar dari b0 sampai b1. */
export const Coret: React.FC<{ d: string; b0: number; b1: number; w?: number; c?: string; x?: number; y?: number }> = ({ d, b0, b1, w = 9, c = W.merah, x = 0, y = 0 }) => {
  const b = useB();
  if (b < b0) return null;
  return (
    <svg style={{ position: "absolute", left: x, top: y, width: 10, height: 10, overflow: "visible" }}>
      <path d={d} pathLength={1} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1.1" strokeDashoffset={1 - ke(b, b0, b1, 0, 1)} />
    </svg>
  );
};
export const lingkar = (rx: number, ry: number) =>
  `M ${-rx * 0.7} ${-ry * 0.75} C ${-rx * 0.1} ${-ry * 1.25}, ${rx * 1.05} ${-ry * 1.1}, ${rx} ${ry * 0.05} C ${rx * 0.95} ${ry * 1.1}, ${-rx * 0.8} ${ry * 1.25}, ${-rx} ${ry * 0.2} C ${-rx * 1.1} ${-ry * 0.9}, ${-rx * 0.1} ${-ry * 1.05}, ${rx * 0.75} ${-ry * 0.85}`;

export const Rekam: React.FC<{ x: number; y: number; children: string; c?: string }> = ({ x, y, children, c = W.abu }) => (
  <Di x={x} y={y} style={{ font: "500 25px mono", color: c, whiteSpace: "nowrap" }}><span style={{ color: W.merah }}>● </span>{children}</Di>
);
export const ketik = (b: number, a: number, z: number, t: string) => t.slice(0, Math.floor(ke(b, a, z, 0, t.length, (v) => v) + 0.001));
