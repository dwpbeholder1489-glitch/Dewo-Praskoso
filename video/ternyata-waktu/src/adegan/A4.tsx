import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Pintu } from "../Benda";
import { Lapis, Panggung } from "../Panggung";
import { Boss, Monster } from "../rig/Monster";
import { Stickman } from "../rig/Stickman";
import { w } from "../tema";
import { Gelembung, Stempel } from "../Teks";
import { kf, maju, pop, pose, tahan2 } from "../util";

const C = w.charcoal;
const VP = { x: 540, y: 760 };
const UJUNG = { l: 380, r: 700, t: 560, b: 1010 };

const Lorong: React.FC = () => (
  <g>
    <rect x={-2000} y={-2000} width={5000} height={5000} fill="#D8CFC0" />
    {/* lantai */}
    <path d={`M -900 3000 L ${UJUNG.l} ${UJUNG.b} L ${UJUNG.r} ${UJUNG.b} L 1980 3000 Z`} fill={w.lantai} stroke={C} strokeWidth={4} />
    {/* dinding kiri & kanan (warna beda = bidang trapesium) */}
    <path d={`M -900 -1500 L ${UJUNG.l} ${UJUNG.t} L ${UJUNG.l} ${UJUNG.b} L -900 3000 Z`} fill="#E9E1D3" stroke={C} strokeWidth={4} />
    <path d={`M 1980 -1500 L ${UJUNG.r} ${UJUNG.t} L ${UJUNG.r} ${UJUNG.b} L 1980 3000 Z`} fill="#E2D8C7" stroke={C} strokeWidth={4} />
    <path d={`M -900 -1500 L ${UJUNG.l} ${UJUNG.t} L ${UJUNG.r} ${UJUNG.t} L 1980 -1500 Z`} fill="#F1EBE0" stroke={C} strokeWidth={4} />
    {/* garis lantai */}
    {[0.2, 0.4, 0.6, 0.75, 0.87].map((k, i) => {
      const y = UJUNG.b + (3000 - UJUNG.b) * k * k;
      const t = (y - UJUNG.b) / (3000 - UJUNG.b);
      return <line key={i} x1={UJUNG.l + (-900 - UJUNG.l) * t} y1={y} x2={UJUNG.r + (1980 - UJUNG.r) * t} y2={y} stroke={C} strokeWidth={3} opacity={0.3} />;
    })}
    {/* bingkai foto di dinding (penanda gerak) */}
    {[0.35, 0.65].map((k, i) => (
      <g key={i}>
        <path d={`M ${UJUNG.l + (-900 - UJUNG.l) * k * 0.55} ${UJUNG.t + 120 - k * 500} l ${120 * (1 + k)} ${60 * k} l 0 ${180 * (1 + k)} l ${-120 * (1 + k)} ${-30 * k} Z`} fill="#BFDBFE" stroke={C} strokeWidth={5} />
        <path d={`M ${UJUNG.r - (UJUNG.r - 1980) * k * 0.55} ${UJUNG.t + 120 - k * 500} l ${-120 * (1 + k)} ${60 * k} l 0 ${180 * (1 + k)} l ${120 * (1 + k)} ${-30 * k} Z`} fill="#FDE68A" stroke={C} strokeWidth={5} />
      </g>
    ))}
    <rect x={UJUNG.l} y={UJUNG.t} width={UJUNG.r - UJUNG.l} height={UJUNG.b - UJUNG.t} fill="#CFC5B4" stroke={C} strokeWidth={4} />
  </g>
);

export const A4: React.FC = () => {
  const f = useCurrentFrame();
  const fc = tahan2(f);
  if (f >= 558) {
    // WIDE low angle: arena final boss (bentuk gabungan, lucu)
    const g = f - 558;
    return (
      <AbsoluteFill>
        <Panggung kam={{ x: 540, y: kf(g, [[0, 900], [40, 960]]), z: kf(g, [[0, 1.12], [132, 1]]) }} latar="#2E1A5C">
          <Lapis d={0.6}>
            {Array.from({ length: 16 }).map((_, i) => {
              const a = (i / 16) * Math.PI * 2;
              return <line key={i} x1={540 + Math.cos(a) * 520} y1={820 + Math.sin(a) * 520} x2={540 + Math.cos(a) * 1300} y2={820 + Math.sin(a) * 1300} stroke={w.unguMuda} strokeWidth={10} opacity={0.35 * maju(g, 4, 14)} />;
            })}
          </Lapis>
          <Lapis d={0.9}>
            <ellipse cx={540} cy={1330} rx={760} ry={120} fill="#3F2A78" />
            <Boss x={540} y={980} s={kf(g, [[0, 0.9], [10, 1.05], [16, 1]])} napas={Math.sin(g / 8)} />
          </Lapis>
          <Lapis d={1.2}>
            {/* kusen pintu di latar depan, pemain kecil dari belakang */}
            <rect x={-200} y={-400} width={260} height={2600} fill="#B07A4F" stroke={C} strokeWidth={8} />
            <rect x={1020} y={-400} width={260} height={2600} fill="#B07A4F" stroke={C} strokeWidth={8} />
            <Stickman x={540} y={1560} s={0.7} p={pose({ la1: 30, ra1: -30, la2: -20, ra2: 20 })} tampak="belakang" />
          </Lapis>
        </Panggung>
        <Stempel f={f} mulai={640} teks="FINAL BOSS" y={250} ukuran={120} warna={w.kuning} garis={C} putar={-3} />
      </AbsoluteFill>
    );
  }
  // back tracking: lorong mendekat (zoom ke titik hilang), tokoh tetap di tengah
  const z = kf(f, [[0, 1], [480, 2.35]]);
  const jalanAktif = f < 480;
  const s = Math.sin(fc * 0.3);
  const p = jalanAktif ? pose({ ll1: 4 * s, ll2: Math.max(0, s) * 22, rl1: -4 * s, rl2: Math.max(0, -s) * 22, la1: 14 + 8 * s, ra1: -14 + 8 * s, la2: -6, ra2: 6, head: s * 2 }) : pose({ la1: 20, ra1: -20 });
  const bob = jalanAktif ? Math.abs(s) * -8 : 0;
  const buka = maju(f, 492, 530);
  const muncul = [105, 168, 228];
  const besar = 1 + maju(f, 300, 470) * 0.35;
  return (
    <AbsoluteFill>
      <Panggung kam={{ x: VP.x, y: VP.y + (z - 1) * 160, z }} latar="#D8CFC0">
        <Lapis d={1}>
          <Lorong />
          <Pintu x={540} y={UJUNG.b} t={360} lebar={190} buka={buka} dalam="#2E1A5C" />
          {buka > 0 ? <rect x={445} y={UJUNG.b - 360} width={190 * buka * 0.8} height={360} fill="#4C1D95" opacity={0.5} /> : null}
        </Lapis>
        <Lapis d={0}>
          {muncul.map((m, i) => {
            if (f < m) return null;
            const sc = pop(f, m, 12) * besar;
            const pos = [
              { x: 300, y: 1330 },
              { x: 790, y: 1350 },
              { x: 210, y: 1520 },
            ][i];
            return (
              <g key={i} transform={`translate(${pos.x} ${pos.y}) scale(${sc}) translate(${-pos.x} ${-pos.y})`}>
                <Monster x={pos.x} y={pos.y + bob * 0.6} r={58} squash={Math.sin((fc + i * 7) / 5) * 0.6} langkah={fc / 2 + i} mataKe={0} />
              </g>
            );
          })}
          <Stickman x={540} y={1430 + bob} s={1.15} p={p} tampak="belakang" />
          {f >= 300 && f < 420 ? <Gelembung x={760} y={980} teks="nanti aja…" ekorX={600} ekorY={1110} s={Math.min(1, (f - 300) / 8)} pikir ukuran={48} /> : null}
        </Lapis>
      </Panggung>
      {["hari ini", "besok", "lusa"].map((t, i) =>
        f >= muncul[i] + 4 && f < 300 ? (
          <div key={t} style={{ position: "absolute", left: [200, 700, 110][i], top: [1150, 1170, 1340][i] - 20, fontFamily: "Inter", fontWeight: 800, fontSize: 32, color: w.putih, background: w.ungu, borderRadius: 999, padding: "4px 16px", border: `4px solid ${C}` }}>{t}</div>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
