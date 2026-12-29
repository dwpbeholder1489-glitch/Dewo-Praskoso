import React from "react";
import { Img, staticFile } from "remotion";
import { Pr } from "./gaya3d";
import { V3 } from "./jalur";

export const TINTA = "#2B1F3A";
/** Benda 3D hasil Blender (blender/benda.py), berlatar transparan. n = jumlah gambar putaran, r = lebar : tinggi, isi = bagian tinggi yang terisi benda */
const B = {
  botol: { n: 14, r: 0.86 / 2.36, isi: 0.93 }, polos: { n: 14, r: 0.86 / 2.36, isi: 0.93 }, klasik: { n: 14, r: 1.2 / 2.92, isi: 0.93 }, galon: { n: 12, r: 3.1 / 5.2, isi: 0.93 },
  gelas: { n: 1, r: 0.6, isi: 0.95 }, gelasisa: { n: 1, r: 0.6, isi: 0.95 },
} as const;
export type NamaBenda = keyof typeof B;
/** gambar benda di koordinat SVG: (0,0) = tengah alas, h = tinggi benda */
export const Gb: React.FC<{ n: NamaBenda; h: number; putar?: number; op?: number; saring?: string }> = ({ n, h, putar = 0, op = 1, saring }) => {
  const b = B[n]; const t = h / b.isi; const w = t * b.r; const i = ((Math.floor(putar * b.n) % b.n) + b.n) % b.n;
  return <foreignObject x={-w / 2} y={-t * 0.975} width={w} height={t} opacity={op} style={{ overflow: "visible" }}><Img src={staticFile(`benda/${n}_${String(i).padStart(2, "0")}.webp`)} style={{ width: w, height: t, display: "block", filter: saring }} /></foreignObject>;
};
/** benda berdiri di titik dunia; `h` meter */
export const Bd: React.FC<{ pr: Pr; di: V3; n: NamaBenda; h: number; putar?: number; rot?: number; naik?: number; s?: number; sy?: number; op?: number; bayang?: number; saring?: string }> = ({ pr, di, n, h, putar, rot = 0, naik = 0, s = 1, sy = 1, op, bayang = 0.5, saring }) => {
  const p = pr([di[0], di[1], di[2] + naik]); const a = pr(di);
  if (!p || !a || s <= 0.01) return null;
  const H = h * p[2]; const w = H * B[n].r;
  return (
    <g>
      {bayang ? <ellipse cx={a[0] + w * 0.12} cy={a[1]} rx={w * 0.55 * s} ry={w * 0.13 * s} fill="#0C1226" opacity={bayang / (1 + naik * 2)} filter="url(#kabur)" /> : null}
      <g transform={`translate(${p[0]} ${p[1]}) scale(${s} ${s * sy}) translate(0 ${-H / 2}) rotate(${rot}) translate(0 ${H / 2})`}><Gb n={n} h={H} putar={putar} op={op} saring={saring} /></g>
    </g>
  );
};
