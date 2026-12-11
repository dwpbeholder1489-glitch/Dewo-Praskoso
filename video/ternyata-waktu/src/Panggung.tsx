import React, { createContext, useContext } from "react";
import { AbsoluteFill } from "remotion";
import { VIDEO } from "./tema";

export type Kam = { x: number; y: number; z: number };
const Ctx = createContext<Kam>({ x: 540, y: 960, z: 1 });
const C = { x: VIDEO.width / 2, y: VIDEO.height / 2 };

/** Kamera virtual 2D. Isi = beberapa <Lapis d> (d<1 latar jauh, 1 tengah, >1 depan) → parallax tanpa 3D. */
export const Panggung: React.FC<{ kam: Kam; latar?: string; children: React.ReactNode }> = ({ kam, latar, children }) => (
  <AbsoluteFill style={{ background: latar }}>
    <svg width={VIDEO.width} height={VIDEO.height} viewBox={`0 0 ${VIDEO.width} ${VIDEO.height}`} style={{ position: "absolute", inset: 0 }}>
      <Ctx.Provider value={kam}>{children}</Ctx.Provider>
    </svg>
  </AbsoluteFill>
);

/** Satu lapisan kedalaman. fokus: 1 tajam, 0 = redup (rack focus lewat opacity + blur ringan). */
export const Lapis: React.FC<{ d?: number; fokus?: number; children: React.ReactNode }> = ({ d = 1, fokus = 1, children }) => {
  const k = useContext(Ctx);
  const z = 1 + d * (k.z - 1);
  const cx = C.x + d * (k.x - C.x);
  const cy = C.y + d * (k.y - C.y);
  const blur = (1 - fokus) * 5;
  return (
    <g transform={`translate(${C.x} ${C.y}) scale(${z}) translate(${-cx} ${-cy})`} opacity={0.35 + 0.65 * fokus} style={blur > 0.2 ? { filter: `blur(${blur}px)` } : undefined}>
      {children}
    </g>
  );
};
