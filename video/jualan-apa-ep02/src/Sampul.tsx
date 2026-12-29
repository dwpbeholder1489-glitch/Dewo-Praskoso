import React from "react";
import { AbsoluteFill, Freeze } from "remotion";
import { S } from "./adegan";
import { T, TINTA } from "./benda";
import { Film } from "./Film";

/** Sampul: ayam menatap kamera di depan papan GRATIS APA AJA. */
export const Sampul: React.FC = () => (
  <AbsoluteFill>
    <Freeze frame={S.ayamToleh + 9}><Film suara={false} /></Freeze>
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform="rotate(-3 540 300)"><T x={540} y={270} s={132} w="#fff" tepi={TINTA} lebarTepi={34}>{"KAMU\u00a0\u00a0JUALAN"}</T><T x={540} y={452} s={216} w="#FFD23F" tepi={TINTA} lebarTepi={42}>APA?</T></g>
      <g transform="rotate(-3 540 1500)"><rect x={70} y={1390} width={940} height={270} rx={34} fill="#EF4B55" stroke={TINTA} strokeWidth={14} /><T x={540} y={1505} s={88} w="#fff">{"KOK\u00a0\u00a0YANG\u00a0\u00a0BELI"}</T><T x={540} y={1622} s={112} w="#FFD23F">{"NGGAK\u00a0\u00a0ADA?"}</T></g>
    </svg>
  </AbsoluteFill>
);
