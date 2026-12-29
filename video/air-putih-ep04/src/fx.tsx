import React from "react";
import { random } from "remotion";
import { kf, lepas, mantul, naik } from "./waktu";

const cis = (d: number, r: number): [number, number] => [Math.cos((d * Math.PI) / 180) * r, Math.sin((d * Math.PI) / 180) * r];
/** Garis kecepatan memusat (gaya manga). Pola berganti tiap 2 frame. */
export const GarisPusat: React.FC<{ f: number; x?: number; y?: number; kuat?: number; warna?: string; dalam?: number; n?: number }> = ({ f, x = 540, y = 860, kuat = 1, warna = "#fff", dalam = 430, n = 54 }) => {
  if (kuat <= 0.01) return null;
  const g = Math.floor(f / 2);
  return (
    <g transform={`translate(${x} ${y})`} fill={warna} opacity={Math.min(1, kuat)}>
      {Array.from({ length: n }, (_, i) => {
        const d = (i / n) * 360 + random(`a${i}${g}`) * 7;
        const r0 = dalam * (1 + random(`b${i}${g}`) * 0.75);
        const w = 0.5 + random(`c${i}${g}`) * 1.7;
        return <path key={i} d={`M${cis(d, r0)}L${cis(d - w, 1650)}L${cis(d + w, 1650)}Z`} />;
      })}
    </g>
  );
};
/** Sinar berputar di latar. */
export const Sinar: React.FC<{ f: number; x?: number; y?: number; a: string; b: string; n?: number; op?: number; laju?: number }> = ({ f, x = 540, y = 860, a, b, n = 14, op = 1, laju = 0.8 }) => (
  <g transform={`translate(${x} ${y}) rotate(${f * laju})`} opacity={op}>
    <circle r={2100} fill={a} />
    {Array.from({ length: n }, (_, i) => <path key={i} d={`M0 0L${cis((i / n) * 360, 2100)}L${cis(((i + 0.5) / n) * 360, 2100)}Z`} fill={b} />)}
  </g>
);
/** Ledakan benturan: bintang tajam + cincin + serpihan. l = frame sejak benturan. */
export const Hantam: React.FC<{ l: number; x?: number; y?: number; s?: number; warna?: string; tepi?: string; benih?: string }> = ({ l, x = 0, y = 0, s = 1, warna = "#FFD23F", tepi = "#EF4B55", benih = "h" }) => {
  if (l < 0 || l > 20) return null;
  const p = kf(l, [[0, 0.35], [4, 1], [9, 1.12]], lepas);
  const lubang = kf(l, [[3, 0], [11, 1.3]], lepas);
  const bintang = (R: number, r: number) => Array.from({ length: 26 }, (_, i) => cis((i / 26) * 360, (i % 2 ? r : R) * (0.78 + random(`${benih}${i}`) * 0.45)).join(" ")).join("L");
  const c = kf(l, [[0, 0.2], [16, 1.7]], lepas);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {l < 11 ? <g><path fillRule="evenodd" d={`M${bintang(330 * p, 190 * p)}ZM${bintang(300 * p * lubang, 170 * p * lubang)}Z`} fill={tepi} /><path fillRule="evenodd" d={`M${bintang(270 * p, 150 * p)}ZM${bintang(290 * p * lubang, 165 * p * lubang)}Z`} fill={warna} /></g> : null}
      <circle r={230 * c} fill="none" stroke="#fff" strokeWidth={26 * Math.max(0, 1 - l / 16)} />
      {Array.from({ length: 14 }, (_, i) => {
        const [dx, dy] = cis(random(`${benih}d${i}`) * 360, (130 + random(`${benih}e${i}`) * 330) * naik(l, 0, 18, lepas));
        const z = (1 - l / 20) * (9 + random(`${benih}g${i}`) * 17);
        return <rect key={i} x={dx - z} y={dy - z + l * l * 0.35} width={z * 2} height={z * 1.3} fill={[warna, tepi, "#fff"][i % 3]} transform={`rotate(${l * 17 + i * 40} ${dx} ${dy})`} />;
      })}
    </g>
  );
};
export const Asap: React.FC<{ l: number; x?: number; y?: number; s?: number; warna?: string; teduh?: string; lebar?: number }> = ({ l, x = 0, y = 0, s = 1, warna = "#FFF9EE", teduh = "#D9CBE0", lebar = 1 }) => {
  if (l < 0 || l > 26) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[1, 0].map((lap) => Array.from({ length: 12 }, (_, i) => {
        const [dx, dy] = cis(-180 * ((i + 0.5) / 12), (90 + (i % 3) * 58) * naik(l, 0, 16, lepas));
        const r = (34 + (i % 4) * 16) * kf(l, [[0, 0.3], [5, 1], [14, 0.8], [26, 0]]);
        return r > 1 ? <circle key={`${lap}${i}`} cx={dx * 1.5 * lebar + lap * 5} cy={dy * 0.7 - l * 1.4 + lap * 7} r={r} fill={lap ? teduh : warna} /> : null;
      }))}
    </g>
  );
};
export const Konfeti: React.FC<{ l: number; n?: number; x?: number; y?: number; kuat?: number; benih?: string }> = ({ l, n = 90, x = 540, y = 1300, kuat = 1, benih = "k" }) => {
  if (l < 0 || l > 100) return null;
  const W = ["#EF4B55", "#FFD23F", "#2FB6A8", "#3A7BE8", "#FF8A3D", "#C45BD0", "#fff"];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const q = (t: string) => random(`${benih}${t}${i}`);
        const vx = (q("x") - 0.5) * 52 * kuat;
        const vy = -(34 + q("y") * 48) * kuat;
        const e = (1 - Math.exp(-l * 0.07)) / 0.07;
        const px = x + vx * e + Math.sin(l * 0.15 + i) * 18;
        const py = y + vy * e + l * l * 0.16 + l * 6;
        const u = 11 + q("u") * 17;
        return <rect key={i} x={-u} y={-u * 0.55} width={u * 2} height={u * 1.1} rx={3} fill={W[i % 7]} transform={`translate(${px} ${py}) rotate(${l * (6 + q("r") * 14) + i * 50}) scale(1 ${Math.cos(l * 0.3 + i)})`} />;
      })}
    </g>
  );
};
export const KilatLayar: React.FC<{ l: number; warna?: string; lama?: number; kuat?: number }> = ({ l, warna = "#fff", lama = 6, kuat = 1 }) => (l < 0 || l >= lama ? null : <rect width={1080} height={1920} fill={warna} opacity={kuat * (1 - l / lama)} />);
export const Petir: React.FC<{ l: number; x: number }> = ({ l, x }) => (l < 0 || l > 12 || l === 4 || l === 5 ? null : (
  <g transform={`translate(${x} -40)`} opacity={l > 8 ? 0.5 : 1}><path d="M0 0L-90 330L10 310L-70 640L30 610L-40 920L190 500L80 520L180 220L70 240L130 0Z" fill="#FFF7C9" stroke="#fff" strokeWidth={22} strokeLinejoin="round" /></g>
));
/** Label tempel (stiker) yang membentur layar. */
export const Stiker: React.FC<{ l: number; x: number; y: number; r?: number; s?: number; children: React.ReactNode }> = ({ l, x, y, r = -6, s = 1, children }) => {
  if (l < 0) return null;
  const p = kf(l, [[0, 2.7], [5, 0.92], [9, 1.05], [13, 1]]);
  return <g transform={`translate(${x} ${y}) rotate(${r + (1 - naik(l, 0, 8)) * 14 + Math.sin(l * 0.09) * 1.4}) scale(${s * p})`} opacity={naik(l, 0, 3)}>{children}</g>;
};
export const pop = (f: number, a: number, n = 12) => (f < a ? 0 : naik(f, a, n, mantul));
