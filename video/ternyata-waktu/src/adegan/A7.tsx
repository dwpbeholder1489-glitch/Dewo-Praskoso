import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Lapis, Panggung } from "../Panggung";
import { Stickman } from "../rig/Stickman";
import { FONT, w } from "../tema";
import { kf, maju, pose, tahan2 } from "../util";
import { LT, TokoBelakang } from "./Toko";

const C = w.charcoal;

/** Medium close di meja toko: geser daftar, tutup buku, lalu diam menatap. Fade ke hitam sejak 02:34. */
export const A7: React.FC = () => {
  const f = useCurrentFrame();
  const fc = tahan2(f);
  const geser = maju(f, 30, 70);
  const tutup = f >= 200 ? (f >= 208 ? 1 : 0.5) : 0; // dua pose
  const kam = { x: 540, y: kf(f, [[0, 1180], [420, 860]]), z: kf(f, [[0, 1.5], [420, 1.75]]) };
  const gelap = maju(f, 480, 735);
  const p = f < 90 ? pose({ ra1: -40 - geser * 30, ra2: -50, la1: 14 }) : f < 230 ? pose({ la1: 50, la2: -70, ra1: -50, ra2: 70, lean: 6 }) : pose({ la1: 14, ra1: -14 });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Panggung kam={kam} latar="#EFE7D6">
        <TokoBelakang />
        <Lapis d={1}>
          <Stickman x={540} y={LT - 188 - 40} p={p} apron ekspresi="datar" kedip={fc % 120 > 114} />
          {/* meja depan */}
          <rect x={-200} y={1200} width={1480} height={600} fill="#D9A066" stroke={C} strokeWidth={8} />
          <rect x={-200} y={1180} width={1480} height={40} fill={w.kayu} stroke={C} strokeWidth={8} />
          {/* kartu daftar */}
          <g transform={`translate(${300 + geser * 140} 1150) rotate(-4)`}>
            <rect x={-120} y={-60} width={240} height={110} rx={12} fill={w.putih} stroke={C} strokeWidth={5} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={-96} y={-40 + i * 28} width={18} height={18} rx={4} fill={i === 0 ? w.hijau : w.putih} stroke={C} strokeWidth={3} />
                <rect x={-66} y={-36 + i * 28} width={140 - i * 20} height={10} rx={5} fill="#94A3B8" />
              </g>
            ))}
          </g>
          {/* buku */}
          <g transform="translate(760 1150)">
            {tutup < 1 ? (
              <g>
                <rect x={-140} y={-40} width={140} height={90} fill={w.putih} stroke={C} strokeWidth={5} transform={tutup ? "skewY(-20)" : undefined} />
                <rect x={0} y={-40} width={140} height={90} fill={w.putih} stroke={C} strokeWidth={5} />
              </g>
            ) : (
              <rect x={0} y={-40} width={140} height={90} rx={6} fill="#B45309" stroke={C} strokeWidth={5} />
            )}
          </g>
        </Lapis>
        <rect x={-500} y={-500} width={3000} height={3000} fill="#000" opacity={gelap} />
      </Panggung>
      <div style={{ position: "absolute", inset: 0, fontFamily: FONT }} />
    </AbsoluteFill>
  );
};
