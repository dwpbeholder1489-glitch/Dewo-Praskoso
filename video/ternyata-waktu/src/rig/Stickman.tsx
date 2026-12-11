import React from "react";
import { w } from "../tema";
import { Pose } from "../util";

export type Ekspresi = "santai" | "panik" | "bingung" | "lega" | "datar" | "fokus" | "malas" | "senyum";
export type Tampak = "depan" | "samping" | "belakang";

const L = { badan: 150, lenganA: 82, lenganB: 76, pahaA: 96, betis: 92, kepala: 46 };
const T = 14; // tebal garis charcoal

type Props = {
  x: number;
  y: number; // posisi pinggul
  s?: number; // skala
  p: Pose;
  ekspresi?: Ekspresi;
  tampak?: Tampak;
  balik?: boolean; // cermin (menghadap kiri)
  apron?: boolean; // pemilik toko
  ideal?: boolean; // diri ideal: outline kuning tipis
  keringat?: number; // 0..1
  kedip?: boolean;
  mataKe?: number; // arah pupil -1..1
  tanganKiri?: React.ReactNode; // benda di tangan (koordinat tangan)
  tanganKanan?: React.ReactNode;
  opacity?: number;
  wajah?: Tampak; // arah wajah bila beda dari badan (memalingkan kepala ke kamera)
};

const Anggota: React.FC<{ a1: number; a2: number; l1: number; l2: number; warna: string; tebal: number; ujung?: React.ReactNode; kaki?: boolean }> = ({ a1, a2, l1, l2, warna, tebal, ujung, kaki }) => (
  <g transform={`rotate(${a1})`}>
    <line x1={0} y1={0} x2={0} y2={l1} stroke={warna} strokeWidth={tebal} strokeLinecap="round" />
    <g transform={`translate(0 ${l1}) rotate(${a2})`}>
      <line x1={0} y1={0} x2={0} y2={l2} stroke={warna} strokeWidth={tebal} strokeLinecap="round" />
      {kaki ? null : null}
      <g transform={`translate(0 ${l2})`}>{ujung}</g>
    </g>
  </g>
);

const Wajah: React.FC<{ e: Ekspresi; tampak: Tampak; kedip?: boolean; mataKe: number; keringat: number }> = ({ e, tampak, kedip, mataKe, keringat }) => {
  if (tampak === "belakang") {
    return <path d="M -30 -20 Q 0 -38 30 -20" stroke={w.charcoal} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.35} />;
  }
  const sm = tampak === "samping";
  const ex = sm ? [20] : [-16, 16];
  const ey = -6;
  const c = w.charcoal;
  const besar = e === "panik";
  const mata = ex.map((x, i) => {
    if (kedip || e === "lega") {
      return <path key={i} d={`M ${x - 8} ${ey} Q ${x} ${ey - 9} ${x + 8} ${ey}`} stroke={c} strokeWidth={5} fill="none" strokeLinecap="round" />;
    }
    if (e === "malas") {
      return (
        <g key={i}>
          <circle cx={x} cy={ey + 2} r={5} fill={c} />
          <line x1={x - 9} y1={ey - 2} x2={x + 9} y2={ey - 2} stroke={c} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    }
    if (besar) {
      return (
        <g key={i}>
          <circle cx={x} cy={ey} r={12} fill={w.putih} stroke={c} strokeWidth={4} />
          <circle cx={x + mataKe * 4} cy={ey} r={4.5} fill={c} />
        </g>
      );
    }
    return <ellipse key={i} cx={x + mataKe * 3} cy={ey} rx={5} ry={6.5} fill={c} />;
  });
  // alis
  const alis = ex.map((x, i) => {
    const kiri = i === 0 && !sm;
    let d = "";
    if (e === "panik") d = kiri ? `M ${x - 10} ${ey - 16} L ${x + 8} ${ey - 22}` : `M ${x - 8} ${ey - 22} L ${x + 10} ${ey - 16}`;
    else if (e === "bingung") d = kiri ? `M ${x - 10} ${ey - 16} L ${x + 8} ${ey - 15}` : `M ${x - 8} ${ey - 24} L ${x + 10} ${ey - 19}`;
    else if (e === "fokus") d = kiri ? `M ${x - 10} ${ey - 18} L ${x + 8} ${ey - 13}` : `M ${x - 8} ${ey - 13} L ${x + 10} ${ey - 18}`;
    else if (e === "malas") return null;
    else d = `M ${x - 9} ${ey - 17} L ${x + 9} ${ey - 17}`;
    return <path key={`a${i}`} d={d} stroke={c} strokeWidth={4.5} strokeLinecap="round" />;
  });
  const mx = sm ? 22 : 0;
  const my = 16;
  let mulut: React.ReactNode;
  if (e === "panik") mulut = <ellipse cx={mx} cy={my + 2} rx={7} ry={9} fill={c} />;
  else if (e === "bingung") mulut = <path d={`M ${mx - 10} ${my} q 5 -5 10 0 t 10 0`} stroke={c} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
  else if (e === "lega" || e === "senyum" || e === "santai") mulut = <path d={`M ${mx - 11} ${my - 2} Q ${mx} ${my + (e === "santai" ? 6 : 10)} ${mx + 11} ${my - 2}`} stroke={c} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
  else if (e === "malas") mulut = <path d={`M ${mx - 8} ${my + 2} L ${mx + 8} ${my}`} stroke={c} strokeWidth={4.5} strokeLinecap="round" />;
  else mulut = <line x1={mx - 9} y1={my} x2={mx + 9} y2={my} stroke={c} strokeWidth={4.5} strokeLinecap="round" />;
  return (
    <g>
      {mata}
      {alis}
      {mulut}
      {keringat > 0 ? (
        <path d="M 34 -30 q 8 12 0 18 q -8 -6 0 -18" fill="#7DD3FC" stroke={c} strokeWidth={3} opacity={keringat} transform={`translate(0 ${(1 - keringat) * -6})`} />
      ) : null}
    </g>
  );
};

export const Stickman: React.FC<Props> = ({ x, y, s = 1, p, ekspresi = "santai", tampak = "depan", balik, apron, ideal, keringat = 0, kedip, mataKe = 0, tanganKiri, tanganKanan, opacity = 1, wajah }) => {
  const gambar = (luar: boolean) => {
    const cw = luar ? w.kuning : w.charcoal;
    const add = luar ? 12 : 0;
    const kaki = luar ? w.kuning : w.kaki;
    const tKaki = luar ? T + 6 + add : T + 6;
    const tangan = (benda?: React.ReactNode) => (
      <g>
        <circle r={luar ? 15 : 9} fill={cw} />
        {luar ? null : benda}
      </g>
    );
    const badan = (
      <g>
        <rect x={-26 - add / 2} y={-L.badan - 6 - add / 2} width={52 + add} height={L.badan + 12 + add} rx={26 + add / 2} fill={luar ? w.kuning : w.badan} stroke={luar ? "none" : w.charcoal} strokeWidth={6} />
        {apron && !luar ? (
          <g>
            <path d="M -20 -112 L 20 -112 L 34 -4 L -34 -4 Z" fill={w.hijau} stroke={w.charcoal} strokeWidth={5} strokeLinejoin="round" />
            <path d="M -20 -112 Q 0 -150 20 -112" stroke={w.hijau} strokeWidth={6} fill="none" />
            <rect x={-14} y={-70} width={28} height={20} rx={4} fill="#15803D" stroke={w.charcoal} strokeWidth={3} />
            <line x1={6} y1={-82} x2={6} y2={-62} stroke={w.charcoal} strokeWidth={4} strokeLinecap="round" />
          </g>
        ) : null}
      </g>
    );
    return (
      <g>
        {/* kaki: garis charcoal di bawah, biru di atas */}
        <Anggota a1={p.ll1} a2={p.ll2} l1={L.pahaA} l2={L.betis} warna={luar ? w.kuning : w.charcoal} tebal={tKaki + (luar ? 0 : 6)} ujung={<line x1={0} y1={0} x2={tampak === "samping" ? 22 : -14} y2={0} stroke={cw} strokeWidth={T + add} strokeLinecap="round" />} />
        <Anggota a1={p.rl1} a2={p.rl2} l1={L.pahaA} l2={L.betis} warna={luar ? w.kuning : w.charcoal} tebal={tKaki + (luar ? 0 : 6)} ujung={<line x1={0} y1={0} x2={tampak === "samping" ? 22 : 14} y2={0} stroke={cw} strokeWidth={T + add} strokeLinecap="round" />} />
        {luar ? null : (
          <>
            <Anggota a1={p.ll1} a2={p.ll2} l1={L.pahaA} l2={L.betis - 4} warna={kaki} tebal={T} />
            <Anggota a1={p.rl1} a2={p.rl2} l1={L.pahaA} l2={L.betis - 4} warna={kaki} tebal={T} />
          </>
        )}
        <g transform={`rotate(${p.lean})`}>
          {/* lengan belakang (kiri) di balik badan saat tampak samping */}
          {tampak === "samping" ? (
            <g transform={`translate(0 ${-L.badan + 14})`}>
              <Anggota a1={p.la1} a2={p.la2} l1={L.lenganA} l2={L.lenganB} warna={cw} tebal={T + add} ujung={tangan(tanganKiri)} />
            </g>
          ) : null}
          {badan}
          <g transform={`translate(0 ${-L.badan + 14})`}>
            {tampak !== "samping" ? <Anggota a1={p.la1} a2={p.la2} l1={L.lenganA} l2={L.lenganB} warna={cw} tebal={T + add} ujung={tangan(tanganKiri)} /> : null}
            <Anggota a1={p.ra1} a2={p.ra2} l1={L.lenganA} l2={L.lenganB} warna={cw} tebal={T + add} ujung={tangan(tanganKanan)} />
          </g>
          <g transform={`translate(0 ${-L.badan - 10 - L.kepala}) rotate(${p.head})`}>
            <circle r={L.kepala + add / 2} fill={luar ? w.kuning : w.putih} stroke={luar ? "none" : w.charcoal} strokeWidth={7} />
            {luar ? null : <Wajah e={ekspresi} tampak={wajah ?? tampak} kedip={kedip} mataKe={mataKe} keringat={keringat} />}
          </g>
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${(balik ? -1 : 1) * s} ${s}) rotate(${p.root})`} opacity={opacity}>
      {ideal ? gambar(true) : null}
      {gambar(false)}
    </g>
  );
};

/** Tinggi berdiri dari pinggul ke ubun-ubun (untuk menata letak). */
export const TINGGI_ATAS = L.badan + 10 + L.kepala * 2;
export const TINGGI_KAKI = L.pahaA + L.betis;
