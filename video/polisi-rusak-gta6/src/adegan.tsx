import React from "react";
import { Di, Pr } from "./gaya3d";
import { Shot, V3 } from "./jalur";
import { k } from "./naskah";
import { Mood, moodPada, PoseTanya, Tanya } from "./Tanya";
import { getar, kf, lepas, mantul, naik } from "./waktu";

export type P = { f: number; s: Shot; pr: Pr };
type PT = Partial<Omit<PoseTanya, "wajah">> & { mood: [number, Mood][] };
const TINTA = "#10143A";
const KUNING = "#FFD23F";
const Tn: React.FC<{ f: number; p: PT }> = ({ f, p }) => {
  const { mood, ...q } = p;
  const t = mood.reduce((n, [x]) => (f >= x ? x : n), 0);
  return <Tanya f={f} p={{ wajah: moodPada(f, mood), kiri: [-215, 95], kanan: [215, 95], rambut: Math.sin(f * 0.17) * 6 + getar(f, t, 22), gepeng: t ? getar(f, t, 0.07, 0.6, 0.16) : 0, ...q }} />;
};
const go = (f: number, amp: number, laju = 0.35, fase = 0) => Math.sin(f * laju + fase) * amp;
const pop = (f: number, t: number, n = 11) => (f < t ? 0 : naik(f, t, n, mantul));
/** stiker yang menempel di titik dunia */
export const Cap: React.FC<{ pr: Pr; di: V3; f: number; t: number; teks: string; warna?: string; s?: number }> = ({ pr, di, f, t, teks, warna = KUNING, s = 1 }) => {
  const p = pr(di); const q = pop(f, t);
  if (!p || q <= 0) return null;
  const w = teks.length * 40 + 64; const tepi = (w * s) / 2 + 48; const x = Math.max(tepi, Math.min(1080 - tepi, p[0]));
  return (
    <g transform={`translate(${x} ${p[1]}) scale(${q * s}) rotate(${-5 + getar(f, t + 6, 9)})`}>
      <path d="M-16 -8L0 26L16 -8Z" fill={TINTA} /><rect x={-w / 2 - 7} y={-93} width={w + 14} height={90} rx={24} fill={TINTA} /><rect x={-w / 2} y={-86} width={w} height={76} rx={18} fill={warna} />
      <text y={-29} fontFamily="Jakarta" fontWeight={800} fontSize={56} textAnchor="middle" fill={warna === "#D81828" || warna === "#1E8E4E" ? "#fff" : TINTA}>{teks}</text>
    </g>
  );
};
/** cap karet yang menghantam layar */
export const Stempel: React.FC<{ f: number; t: number; x: number; y: number; teks: string; warna: string; s?: number; r?: number }> = ({ f, t, x, y, teks, warna, s = 1, r = -9 }) => {
  if (f < t) return null;
  const q = kf(f, [[t, 2.8], [t + 5, 0.92], [t + 8, 1.05], [t + 12, 1]]); const w = teks.length * 84 + 90;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${q * s})`} opacity={naik(f, t, 3)}><rect x={-w / 2} y={-84} width={w} height={168} rx={26} fill="#fff" stroke={warna} strokeWidth={16} /><text y={42} fontFamily="Jakarta" fontWeight={800} fontSize={118} letterSpacing={-3} textAnchor="middle" fill={warna}>{teks}</text></g>;
};
/** garis hantam di sekitar titik */
const Hantam: React.FC<{ f: number; t: number; x: number; y: number; s?: number; warna?: string }> = ({ f, t, x, y, s = 1, warna = "#fff" }) => {
  const l = f - t; if (l < 0 || l > 11) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={warna} strokeWidth={14 * (1 - l / 12)} strokeLinecap="round">{Array.from({ length: 12 }, (_, i) => { const q = (i / 12) * 6.283 + 0.2; const r0 = 90 + l * 22; const r1 = r0 + 70 * (1 - l / 12) + (i % 3) * 16; return <line key={i} x1={Math.cos(q) * r0} y1={Math.sin(q) * r0} x2={Math.cos(q) * r1} y2={Math.sin(q) * r1} />; })}</g>;
};
/** garis kecepatan vertikal (arah: 1 = benda turun) */
export const Laju: React.FC<{ f: number; dari: number; sampai: number; kuat?: number }> = ({ f, dari, sampai, kuat = 0.5 }) => {
  if (f < dari || f > sampai) return null;
  const o = Math.min(1, (f - dari) / 5, (sampai - f) / 5) * kuat;
  return <g stroke="#fff" strokeLinecap="round" opacity={o}>{Array.from({ length: 16 }, (_, i) => { const x = 50 + ((i * 397) % 980); const l = 120 + ((i * 131) % 210); const y = ((((i * 733) % 2300) + f * (54 + (i % 5) * 9)) % 2400) - 300; return Math.abs(x - 540) < 190 ? null : <line key={i} x1={x} x2={x} y1={y} y2={y + l} strokeWidth={4 + (i % 3) * 2} />; })}</g>;
};
export const Bayang: React.FC<{ pr: Pr; di: V3; r: number; kuat?: number }> = ({ pr, di, r, kuat = 0.45 }) => { const p = pr(di); return p && r > 0 ? <ellipse cx={p[0]} cy={p[1]} rx={r * p[2]} ry={Math.max(4, r * p[2] * 0.2)} fill="#150A1C" opacity={kuat} filter="url(#kabur)" /> : null; };

/** lembar kalender yang angkanya berlari */
export const Kalender: React.FC<{ f: number; n: number; q: number; x: number; y: number; kata: string; goyang?: boolean }> = ({ f, n, q, x, y, kata, goyang }) => (q <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${6 + go(f, 1.5, 0.15)}) scale(${q})`}><rect x={-150} y={-150} width={300} height={330} rx={28} fill={TINTA} /><rect x={-138} y={-138} width={276} height={306} rx={20} fill="#fff" /><path d="M-138 -118q0 -20 20 -20h236q20 0 20 20v48h-276z" fill="#D81828" /><text y={78 + (goyang ? go(f, 10, 0.9) : 0)} fontFamily="Jakarta" fontWeight={800} fontSize={176} letterSpacing={-6} textAnchor="middle" fill={TINTA}>{n}</text><text y={138} fontFamily="Jakarta" fontWeight={800} fontSize={48} textAnchor="middle" fill={TINTA}>{kata}</text></g>
));
/** gelembung ucapan */
const Balon: React.FC<{ f: number; t: number; x: number; y: number; teks: string; s?: number }> = ({ f, t, x, y, teks, s = 1 }) => { const q = pop(f, t); const w = teks.length * 31 + 90; return q > 0 ? <g transform={`translate(${x} ${y}) scale(${q * s}) rotate(${go(f, 1.2, 0.1)})`}><path d="M-30 34L-96 104L22 46Z" fill="#fff" stroke={TINTA} strokeWidth={9} strokeLinejoin="round" /><rect x={-w / 2} y={-62} width={w} height={116} rx={56} fill="#fff" stroke={TINTA} strokeWidth={9} /><path d="M-26 36L14 44" stroke="#fff" strokeWidth={14} /><text y={16} fontFamily="Jakarta" fontWeight={800} fontSize={54} letterSpacing={-1.5} textAnchor="middle" fill={TINTA}>{teks}</text></g> : null; };
// ---------- bagian 1 ----------
export const Lantai: React.FC<P> = ({ f, pr }) => { const h = f % 26; const n = h > 11 && h < 24 ? Math.sin(((h - 11) / 13) * Math.PI) * 0.3 : 0; const c = pr([-0.12, -1.8, 0.5]); return <><Bayang pr={pr} di={[0.85, -1.7, 0.03]} r={0.75} /><Di pr={pr} di={[-0.66 - n * 0.25, -1.7, 0.03]} tinggi={1.35} naik={n} putar={-n * 34} set="ruang"><Tn f={f} p={{ mood: [[0, "senang"], [k("lantai", 9) + 4, "kaget"]], lihat: 0.7, lihatY: 0.2, kaki: n * 2.6, kiri: [-215, 70 - n * 420], kanan: [215, 60 - n * 420] }} /></Di>{c ? <Hantam f={h} t={11} x={c[0]} y={c[1]} s={1.3} warna="#FFF3CF" /> : null}</>; };
export const Kampung: React.FC<P> = ({ f, pr }) => { const l = Math.abs(Math.sin(f * 0.33)); return <><Bayang pr={pr} di={[0.3, -5.6, 0.03]} r={0.5} /><Di pr={pr} di={[0.25 + 0.1 * Math.sin(f * 0.1), -3.9, 0.02]} tinggi={1.55} naik={l * 0.16} set="kampung"><Tn f={f} p={{ mood: [[0, "kaget"]], langkah: f * 0.7, lihat: 0.2, lihatY: 0.5, kiri: [-230, -120 + go(f, 40, 0.7)], kanan: [230, -120 - go(f, 40, 0.7)] }} /></Di></>; };
export const Tunggu: React.FC<P> = ({ f, s, pr }) => { const c = pr([0.9, 2.6, 6.0]); return <><Bayang pr={pr} di={[1.75, -1.7, 0.02]} r={0.7} /><Di pr={pr} di={[-0.5, 2.6, 4.28]} tinggi={1.35} set="pagar" bayang={0}><Tn f={f} p={{ mood: [[0, "senang"]], lihat: 0.1, lihatY: 0.5, kiri: [-205, 60], kanan: [235, -100 + go(f, 18, 0.25)] }} /></Di>{c ? <Balon f={f} t={s.f0 + 4} x={Math.min(770, c[0] + 90)} y={c[1] - 40} teks="sebentar lagi" s={0.86} /> : null}</>; };
/** Kartu penutup seri. */
export const Penutup: React.FC<{ l: number }> = ({ l }) => {
  const q = naik(l, 6, 12, lepas); const b = pop(l, 18);
  const T: React.FC<{ y?: number; s: number; w: string; tepi?: number; children: string }> = ({ y = 0, s, w, tepi = 20, children }) => <text y={y} fontFamily="Jakarta" fontWeight={800} fontSize={s} letterSpacing={-s * 0.03} textAnchor="middle" fill={w} stroke={TINTA} strokeWidth={tepi} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
  return <g><rect width={1080} height={1920} fill="#0B0D22" opacity={0.7 * naik(l, 0, 8)} /><g transform={`translate(540 ${720 - (1 - q) * 500}) rotate(${-4 + Math.sin(l * 0.12) * 1.2}) scale(${1 + Math.sin(l * 0.09) * 0.012})`}><rect x={-430} y={-170} width={860} height={420} rx={56} fill={TINTA} /><rect x={-414} y={-154} width={828} height={388} rx={44} fill="#FB8C3F" /><T y={20} s={170} w="#fff" tepi={30}>LHO,</T><T y={176} s={150} w={KUNING} tepi={28}>KOK GITU?</T></g>{b > 0 ? <g transform={`translate(540 1100) scale(${b})`}><T s={56} w="#fff">Kalau kamu,</T><T y={74} s={56} w="#fff">rusaknya dibuang atau disimpan?</T></g> : null}</g>;
};
