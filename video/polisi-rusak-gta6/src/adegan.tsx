import React from "react";
import { Di, Pr } from "./gaya3d";
import { jarakX, Shot, V3 } from "./jalur";
import { k, m, p as pt } from "./naskah";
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
/** cap karet yang menghantam layar */
const Stempel: React.FC<{ f: number; t: number; x: number; y: number; teks: string; warna: string; s?: number; r?: number }> = ({ f, t, x, y, teks, warna, s = 1, r = -9 }) => {
  if (f < t) return null;
  const q = kf(f, [[t, 2.8], [t + 5, 0.92], [t + 8, 1.05], [t + 12, 1]]); const w = teks.length * 84 + 90;
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${q * s})`} opacity={naik(f, t, 3)}><rect x={-w / 2} y={-84} width={w} height={168} rx={26} fill="#fff" stroke={warna} strokeWidth={16} /><text y={42} fontFamily="Jakarta" fontWeight={800} fontSize={118} letterSpacing={-3} textAnchor="middle" fill={warna}>{teks}</text></g>;
};
/** garis hantam di sekitar titik */
const Hantam: React.FC<{ f: number; t: number; x: number; y: number; s?: number; warna?: string }> = ({ f, t, x, y, s = 1, warna = "#fff" }) => {
  const l = f - t; if (l < 0 || l > 11) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={warna} strokeWidth={14 * (1 - l / 12)} strokeLinecap="round">{Array.from({ length: 12 }, (_, i) => { const q = (i / 12) * 6.283 + 0.2; const r0 = 90 + l * 22; const r1 = r0 + 70 * (1 - l / 12) + (i % 3) * 16; return <line key={i} x1={Math.cos(q) * r0} y1={Math.sin(q) * r0} x2={Math.cos(q) * r1} y2={Math.sin(q) * r1} />; })}</g>;
};
export const Bayang: React.FC<{ pr: Pr; di: V3; r: number; kuat?: number }> = ({ pr, di, r, kuat = 0.45 }) => { const p = pr(di); return p && r > 0 ? <ellipse cx={p[0]} cy={p[1]} rx={r * p[2]} ry={Math.max(4, r * p[2] * 0.2)} fill="#150A1C" opacity={kuat} filter="url(#kabur)" /> : null; };

/** lembar kalender yang angkanya berlari */
const Kalender: React.FC<{ f: number; n: number; q: number; x: number; y: number; kata: string; goyang?: boolean }> = ({ f, n, q, x, y, kata, goyang }) => (q <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${6 + go(f, 1.5, 0.15)}) scale(${q})`}><rect x={-150} y={-150} width={300} height={330} rx={28} fill={TINTA} /><rect x={-138} y={-138} width={276} height={306} rx={20} fill="#fff" /><path d="M-138 -118q0 -20 20 -20h236q20 0 20 20v48h-276z" fill="#D81828" /><text y={78 + (goyang ? go(f, 10, 0.9) : 0)} fontFamily="Jakarta" fontWeight={800} fontSize={176} letterSpacing={-6} textAnchor="middle" fill={TINTA}>{n}</text><text y={138} fontFamily="Jakarta" fontWeight={800} fontSize={48} textAnchor="middle" fill={TINTA}>{kata}</text></g>
));
/** gelembung ucapan */
const Balon: React.FC<{ f: number; t: number; x: number; y: number; teks: string; s?: number }> = ({ f, t, x, y, teks, s = 1 }) => { const q = pop(f, t); const w = teks.length * 31 + 90; return q > 0 ? <g transform={`translate(${x} ${y}) scale(${q * s}) rotate(${go(f, 1.2, 0.1)})`}><path d="M-30 34L-96 104L22 46Z" fill="#fff" stroke={TINTA} strokeWidth={9} strokeLinejoin="round" /><rect x={-w / 2} y={-62} width={w} height={116} rx={56} fill="#fff" stroke={TINTA} strokeWidth={9} /><path d="M-26 36L14 44" stroke="#fff" strokeWidth={14} /><text y={16} fontFamily="Jakarta" fontWeight={800} fontSize={54} letterSpacing={-1.5} textAnchor="middle" fill={TINTA}>{teks}</text></g> : null; };
/** alat & topi, digambar dalam satuan tokoh (kaki di 0,0) */
const Palu: React.FC<{ r?: number }> = ({ r = 0 }) => <g transform={`rotate(${r})`}><rect x={-16} y={-230} width={32} height={260} rx={12} fill="#B07A45" stroke={TINTA} strokeWidth={8} /><rect x={-90} y={-310} width={180} height={96} rx={18} fill="#6B7488" stroke={TINTA} strokeWidth={8} /></g>;
const Kunci: React.FC<{ r?: number }> = ({ r = 0 }) => <g transform={`rotate(${r})`}><rect x={-17} y={-190} width={34} height={200} rx={14} fill="#C9CED6" stroke={TINTA} strokeWidth={8} /><path d="M-52 -262Q-62 -196 0 -182Q62 -196 52 -262L22 -240V-214H-22V-240Z" fill="#DDE2EA" stroke={TINTA} strokeWidth={8} strokeLinejoin="round" /></g>;
const TopiPolisi: React.FC = () => <g transform="translate(0 -384)"><path d="M-150 -16Q-176 -96 0 -112Q176 -96 150 -16Z" fill="#1F2E6E" stroke={TINTA} strokeWidth={8} /><rect x={-132} y={-26} width={264} height={44} rx={12} fill="#10143A" stroke={TINTA} strokeWidth={8} /><path d="M-128 18Q0 66 128 18Q90 72 0 74Q-90 72 -128 18Z" fill="#0B0D22" /><path d="M0 -96L16 -66L48 -62L24 -40L30 -8L0 -24L-30 -8L-24 -40L-48 -62L-16 -66Z" fill={KUNING} stroke={TINTA} strokeWidth={6} /></g>;
const Kacamata: React.FC = () => <g transform="translate(0 -272)" stroke={TINTA} strokeWidth={8}><path d="M-110 -30H-14Q-10 40 -62 42Q-112 40 -110 -30ZM14 -30H110Q112 40 62 42Q10 40 14 -30Z" fill="#15131F" /><path d="M-14 -20H14" /><path d="M-94 -14L-64 26M30 -14L60 26" stroke="#fff" strokeWidth={9} opacity={0.5} /></g>;
const Janggut: React.FC<{ q: number; f: number }> = ({ q, f }) => (q <= 0.03 ? null : <g transform={`translate(0 -205) scale(1 ${q})`}><path d={`M-120 -26Q-60 6 0 -4Q60 6 120 -26Q118 60 74 120Q${go(f, 14, 0.2)} 260 -74 120Q-118 60 -120 -26Z`} fill="#F6F3EC" stroke="#CFC9BC" strokeWidth={6} /><path d={`M-60 20Q-50 80 -30 120M0 10Q4 90 ${go(f, 8, 0.2)} 160M60 20Q50 80 30 120`} stroke="#CFC9BC" strokeWidth={7} fill="none" /></g>);
/** gamepad jadul */
const Stik: React.FC<{ tekan: number }> = ({ tekan }) => <g transform="translate(0 -120)"><path d="M-150 -40Q-190 60 -130 70Q-90 66 -70 34H70Q90 66 130 70Q190 60 150 -40Q120 -66 0 -60Q-120 -66 -150 -40Z" fill="#3A3F55" stroke={TINTA} strokeWidth={8} /><path d="M-118 -10h22v-22h22v22h22v22h-22v22h-22v-22h-22z" fill="#C9CED6" /><circle cx={70} cy={4 + tekan} r={18} fill="#E8432E" /><circle cx={112} cy={-14 - tekan} r={18} fill={KUNING} /></g>;
const Hati: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 36C-58 -6 -40 -50 -14 -46Q0 -42 0 -26Q0 -42 14 -46C40 -50 58 -6 0 36Z" fill="#FF3E6C" stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />;
/** ditabrak berulang: 0..1 tinggi lompatan */
const lompat = (f: number, t0: number) => { const h = (((f - t0) % 26) + 26) % 26; return f >= t0 && h > 11 && h < 24 ? Math.sin(((h - 11) / 13) * Math.PI) * 0.3 : 0; };

// ---------- bagian 1: cerita ----------
export const Lantai: React.FC<P> = ({ f, pr }) => {
  const T = k("lantai", 12) - 10; const n = lompat(f, T); const c = pr([-0.12, -1.8, 0.5]); const B = k("lantai", 9);
  return <><Di pr={pr} di={[-0.66 - n * 0.25, -1.7, 0.03]} tinggi={1.35} naik={n + (f < B ? Math.abs(go(f, 0.05, 0.2)) : 0)} putar={-n * 34} set="ruang"><Tn f={f} p={{ mood: [[0, "gembira"], [B, "kaget"]], lihat: 0.7, lihatY: 0.2, kaki: n * 2.6, kiri: [-215, 70 - n * 420], kanan: [225, (f < B ? 40 + go(f, 34, 0.23) : 60) - n * 420] }} /></Di>{c ? <Hantam f={(f - T + 2600) % 26 + (f < T ? 99 : 0)} t={11} x={c[0]} y={c[1]} s={1.3} warna="#FFF3CF" /> : null}</>;
};
export const Seru: React.FC<P> = ({ f, pr }) => {
  const T = k("seru", 3); const a = (f - T - 20) * 0.085 + 1.25; const lari = f > T + 14;
  const x = lari ? -0.45 + 1.35 * Math.cos(a) : 0.45; const y = lari ? -0.5 + 0.95 * Math.sin(a) : -1.55; const n = lari ? Math.abs(Math.sin(f * 0.42)) * 0.12 : f > T ? Math.sin(Math.min(1, (f - T) / 14) * Math.PI) * 0.35 : 0;
  return <Di pr={pr} di={[x, y, 0.03]} tinggi={1.35} naik={n} putar={lari ? (Math.sin(a) > 0 ? -7 : 7) : 0} set="ruang"><Tn f={f} p={{ mood: [[0, "datar"], [T, "kaget"], [k("seru", 5), "gembira"]], langkah: lari ? f * 0.62 : undefined, lihat: lari ? (Math.sin(a) > 0 ? -0.8 : 0.8) : 0.8, lihatY: lari ? 0 : -0.7, kiri: lari ? [-220, -60 + go(f, 60, 0.6)] : [-205, 90], kanan: lari ? [220, -60 - go(f, 60, 0.6)] : f < T ? [215, -190 + go(f, 14, 0.8)] : [225, -120] }} /></Di>;
};
export const Tembok: React.FC<P> = ({ f, s, pr }) => {
  const T = k("tembok", 7) + 3; const U = k("tembok", 8) + 8; const q = Math.min(1, Math.max(0, (f - s.f0) / (T - s.f0))); const kena = f >= T; const c = pr([-0.35, 1.7, 0.9]); const c2 = pr([0.2, 0.6, 0.5]);
  return <><Di pr={pr} di={[1.7 - 2.05 * q, -4.2 + 5.6 * q, 0.02]} tinggi={1.5} naik={kena ? getar(f, U, 0.18, 0.4, 0.14) : Math.abs(Math.sin(f * 0.45)) * 0.14} putar={kena ? getar(f, T, 16) + getar(f, U, 20) : -8} set="tembok"><Tn f={f} p={{ mood: [[0, "gembira"], [T, "kaget"], [U + 6, "cemas"]], langkah: kena ? undefined : f * 0.7, gepeng: kena ? Math.max(-0.3, getar(f, T, 0.34, 0.55, 0.12)) : 0, lihat: kena ? 0.6 : -0.5, lihatY: kena ? 0.4 : -0.3, kiri: kena ? [-225, -110] : [-220, -40 + go(f, 60, 0.65)], kanan: kena ? [225, -110] : [220, -40 - go(f, 60, 0.65)] }} /></Di>{c ? <Hantam f={f} t={T} x={c[0]} y={c[1]} s={1.8} /> : null}{c2 ? <Hantam f={f} t={U} x={c2[0]} y={c2[1]} s={1.2} warna="#FFF3CF" /> : null}</>;
};
export const Bobol: React.FC<P> = ({ f, pr }) => {
  const T = k("bobol", 2) + 4; const r = kf(f, [[T - 24, 20], [T - 7, -58], [T, 74], [T + 12, 52], [T + 26, 10]]); const c = pr([0, 2.0, 1.4]); const L = Math.min(1, Math.max(0, (f - T - 34) / 30));
  return <>{c ? <Hantam f={f} t={T} x={c[0]} y={c[1]} s={2.4} /> : null}<Di pr={pr} di={[-1.0 + L * 0.7, 1.0 + L * 3.2, 0.02]} tinggi={1.35} naik={getar(f, T, 0.12, 0.4) + (L > 0 ? Math.abs(Math.sin(f * 0.4)) * 0.1 : 0)} set="tembok"><Tn f={f} p={{ mood: [[0, "pikir"], [T, "gembira"]], lihat: 0.7, lihatY: -0.2, langkah: L > 0 && L < 1 ? f * 0.6 : undefined, kiri: [-205, 40], kanan: [225, -20 - (r < 0 ? 60 : 0)] }} /><g transform={`translate(225 ${-240 - (r < 0 ? 60 : 0)})`}><Palu r={r} /></g></Di></>;
};
export const Bikin: React.FC<P> = ({ f, pr }) => <Di pr={pr} di={[-1.95, 0.2, 0.02]} tinggi={1.7} naik={Math.abs(Math.sin(f * 0.3)) * 0.16} set="halaman"><Tn f={f} p={{ mood: [[0, "gembira"]], lihat: 0.8, lihatY: 0.1, kiri: [-215, -110 + go(f, 30, 0.6)], kanan: [235, -60 + go(f, 40, 0.6)] }} /></Di>;
export const Kardus: React.FC<P> = ({ f, pr }) => {
  const a = k("kardus", 3); const T = k("kardus", 7) + 2; const n = f > T ? Math.abs(Math.sin((f - T) * 0.25)) * 0.2 : 0;
  return <Di pr={pr} di={[0, -3.6, 0.04]} tinggi={1.6} naik={n} set="halaman"><Tn f={f} p={{ mood: [[0, "datar"], [a - 4, "pikir"], [T, "gembira"]], lihat: f < a ? Math.sin((f - 520) * 0.07) * 0.9 : Math.sin(f * 0.2) * 0.5, lihatY: f > T ? -0.5 : 0, kiri: f > a ? [-230, -120 + go(f, 26, 0.5)] : [-205, 95], kanan: f > a ? [230, -120 - go(f, 26, 0.5)] : [205, 95] }} /></Di>;
};
export const Orang: React.FC<P> = ({ f, pr }) => { const T = k("orang", 4) - 4; return <Di pr={pr} di={[0, -5.6, 0.04]} tinggi={1.35} naik={f > T ? Math.abs(go(f, 0.12, 0.26)) : 0} set="halaman"><Tn f={f} p={{ mood: [[0, "pikir"], [T, "gembira"]], lihat: f < T ? go(f, 0.9, 0.1) : 0, lihatY: f > T ? -0.7 : 0, kiri: f > T ? [-235, -150 + go(f, 40, 0.5)] : [-205, 95], kanan: f > T ? [235, -150 - go(f, 40, 0.5)] : [205, 95] }} /></Di>; };
export const Utang: React.FC<P> = ({ f, pr }) => {
  const [a, b, c] = [7, 8, 10].map((i) => k("utang", i)); const H = [-1.12, 0.38].map((x) => pr([x, -4.7, 1.62]));
  return <><Di pr={pr} di={[1.62, -4.5, 0.04]} tinggi={1.35} naik={f > c ? Math.abs(go(f, 0.08, 0.3)) : 0} set="halaman"><Tn f={f} p={{ mood: [[0, "datar"], [a, "senang"], [b, "gembira"], [c, "gembira"]], lihat: -0.8, lihatY: 0.1, kiri: [-225, f > a - 6 ? -90 + go(f, 24, 0.4) : 80], kanan: [205, 95] }} /></Di>
    {f > b && f < c + 4 ? H.map((h, i) => (h ? <Hati key={i} x={h[0]} y={h[1] - (f - b) * 1.6} s={pop(f, b + i * 5) * (1.3 + go(f, 0.12, 0.5))} /> : null)) : null}</>;
};
export const Kampung: React.FC<P> = ({ f, pr }) => { const l = Math.abs(Math.sin(f * 0.33)); return <Di pr={pr} di={[0.25 + 0.1 * Math.sin(f * 0.1), -3.9, 0.02]} tinggi={1.55} naik={l * 0.16} set="kampung"><Tn f={f} p={{ mood: [[0, "kaget"]], langkah: f * 0.7, lihat: 0.2, lihatY: 0.5, kiri: [-230, -120 + go(f, 40, 0.7)], kanan: [230, -120 - go(f, 40, 0.7)] }} /></Di>; };
const DiPagar: React.FC<P & { t: number; set: string }> = ({ f, pr, t, set }) => { const c = pr([0.9, 2.6, 6.0]); return <><Di pr={pr} di={[-0.5, 2.6, 4.28]} tinggi={1.35} set={set} bayang={0}><Tn f={f} p={{ mood: [[0, "senang"]], lihat: 0.1, lihatY: 0.5, kiri: [-205, 60], kanan: f > t - 6 ? [235, -100 + go(f, 18, 0.25)] : [205, 80] }} /></Di>{c ? <Balon f={f} t={t} x={Math.min(770, c[0] + 90)} y={c[1] - 40} teks="sebentar lagi" s={0.86} /> : null}</>; };
export const Antre: React.FC<P> = (q) => <DiPagar {...q} set="halaman" t={k("antre", 9) - 2} />;
export const Tunggu: React.FC<P> = (q) => { const { f, s } = q; const n = Math.round(kf(f, [[s.f0 + 4, 1], [k("tunggu", 4) + 8, 13]], (x) => x)); return <><DiPagar {...q} set="pagar" t={s.f0 - 30} /><Kalender f={f} n={n} q={pop(f, s.f0 + 2)} x={540} y={1610} kata="tahun" goyang={n < 13} /></>; };
export const Buka: React.FC<P> = ({ f, pr }) => {
  const T = k("gta", 2); const q = Math.min(1, Math.max(0, (f - T - 20) / 60)); const G = k("gta", 7);
  return <Di pr={pr} di={[0, -10.3 + q * 5.2, 0.03]} tinggi={1.6} naik={(q > 0 && q < 1) || f > G ? Math.abs(Math.sin(f * 0.3)) * 0.22 : 0} set="buka"><Tn f={f} p={{ mood: [[0, "senang"], [T, "gembira"]], langkah: q > 0 && q < 1 ? f * 0.6 : undefined, lihat: 0, lihatY: 0, kiri: [-235, f < T ? 0 : -130 + go(f, 24, 0.4)], kanan: [235, f < T ? 0 : -130 - go(f, 24, 0.4)] }} /></Di>;
};
export const Masih: React.FC<P> = ({ f, pr }) => {
  const T = k("masih", 4) + 3; const d = Math.max(0, f - T); const c = pr([-0.4, -4.7, 0.7]); const z = pr([-0.45, -4.9, 0.03]);
  const x = d * 9; const y = -Math.sin(Math.min(1, d / 34) * Math.PI) * 620 + Math.max(0, d - 34) * 46;
  return <>{d === 0 ? <Di pr={pr} di={[-0.45, -4.9, 0.03]} tinggi={1.35} set="buka"><Tn f={f} p={{ mood: [[0, "senang"], [T - 9, "kaget"]], lihat: 0, lihatY: 0, kiri: [-190, 40], kanan: [222, -70 + go(f, 10, 0.2)] }} /><Kacamata /></Di> : z ? <g transform={`translate(${z[0] + x} ${z[1] + y}) rotate(${d * 19}) scale(${((z[2] * 1.35) / 525) * (1 + d * 0.016)})`} filter="url(#b-buka)"><g transform="translate(0 262)"><Tn f={f} p={{ mood: [[0, "kaget"]], kiri: [-240, -130], kanan: [240, -130], lihat: 0, lihatY: 0 }} /></g></g> : null}{c ? <Hantam f={f} t={T} x={c[0]} y={c[1]} s={2.6} /> : null}</>;
};
// ---------- bagian 2: kisah nyata ----------
export const Nyata: React.FC<P> = ({ f, pr }) => {
  const a = k("nyata", 1); const b = pt("nyata", 1); const c = k("nyata", 5);
  return <><Di pr={pr} di={[-0.95, 0.0, 0.03]} tinggi={1.5} naik={getar(f, c + 4, 0.12, 0.5)} set="ruang"><Tn f={f} p={{ mood: [[0, "senang"], [a, "datar"], [b, "pikir"], [c, "kaget"]], lihat: f > b ? 0.8 : 0.1, lihatY: 0.6, kanan: f > b ? [230, -30] : [205, 90] }} /></Di>{f < b + 2 ? <Stempel f={f} t={a} x={540} y={1500} teks="BOHONG" warna="#D81828" s={0.95} /> : null}<Stempel f={f} t={c} x={540} y={1470} teks="KISAH NYATA" warna="#1E8E4E" s={0.82} r={-6} /></>;
};
const Pemain: React.FC<{ f: number; mood: [number, Mood][]; seru?: boolean; naikF?: number }> = ({ f, mood, seru, naikF = 0 }) => <g transform={`translate(540 ${1905 - naikF}) scale(1.0) rotate(${go(f, seru ? 3 : 1, seru ? 0.4 : 0.06)})`} filter="url(#b-ruang)"><Tn f={f} p={{ mood, lihat: 0, lihatY: -0.9, kiri: [-150, 130], kanan: [150, 130] }} /><Stik tekan={seru ? go(f, 7, 0.9) : 0} /></g>;
export const Bosan: React.FC<P> = ({ f, s, pr }) => {
  const c = pr([0.85, -1.9, 0.4]); const l = pr([2.6, -2.7, 0.3]); const n = (f - s.f0) / 30;
  return <>{l ? <g transform={`translate(${l[0]} ${l[1]})`}><rect x={-44} y={-104} width={88} height={208} rx={26} fill="#1C1F2B" stroke={TINTA} strokeWidth={8} /><circle cy={-54} r={32} fill="#FF2A2A" /><circle cy={-54} r={62} fill="#FF2A2A" opacity={0.28 + go(f, 0.1, 0.2)} /><circle cy={52} r={32} fill="#24402F" /></g> : null}
    {c ? [0, 1, 2].map((i) => { const q = (n * 0.9 + i / 3) % 1; return <text key={i} x={c[0] - 40 - q * 130} y={c[1] + 260 - q * 200} fontFamily="Jakarta" fontWeight={800} fontSize={60 + q * 50} fill="#fff" stroke={TINTA} strokeWidth={14} paintOrder="stroke" opacity={Math.sin(q * Math.PI)}>z</text>; }) : null}
    <Pemain f={f} mood={[[0, "datar"]]} /></>;
};
export const Batal: React.FC<P> = ({ f, s, pr }) => <Di pr={pr} di={[-1.0, -1.7, 0.03]} tinggi={1.4} set="ruang"><Tn f={f} p={{ mood: [[0, "cemas"], [s.f0 + 18, "kaget"]], lihat: 0.8, lihatY: -0.5, kiri: [-205, 20], kanan: [235, -170 + go(f, 16, 0.42)] }} /></Di>;
export const Salah: React.FC<P> = ({ f, pr }) => {
  const E = k("salah", 2); const L = k("salah", 4); const T = k("salah", 8) + 3; const n = f - E; const er = n >= 0 && n < 34; const c = pr([-3.4, -0.85, 0.4]); const h = pr([0.7, -3.4, 0.4]); const ml = pr([2.6 + Math.max(0, f - L) * 0.16, -0.85, 0.6]);
  return <>{er ? <g>{Array.from({ length: 9 }, (_, i) => { const r = Math.sin((Math.floor(f / 2) * 13 + i * 71) * 12.9898) * 43758.5; const u = r - Math.floor(r); const v = (u * 97) % 1; return <rect key={i} x={v * 900 - 60} y={480 + ((u * 1300 + i * 140) % 1000)} width={140 + u * 420} height={10 + v * 34} fill={["#FF2A6D", "#22E6D8", "#FFFFFF"][i % 3]} opacity={0.55} />; })}</g> : null}
    {er && c ? <g transform={`translate(${Math.max(230, c[0])} ${c[1] - 150}) scale(${pop(f, E)})`}><rect x={-190} y={-64} width={380} height={112} rx={12} fill="#0B0D22" stroke="#22E6D8" strokeWidth={8} /><text y={14} fontFamily="Jakarta" fontWeight={800} fontSize={60} textAnchor="middle" fill="#22E6D8">ERROR</text></g> : null}
    {ml && f > L ? <Balon f={f} t={L + 4} x={Math.min(820, Math.max(260, ml[0] - 60))} y={ml[1] - 150} teks="aku bebas?" s={0.8 * (f < T ? 1 : 0)} /> : null}
    {h ? <><Hantam f={f} t={T} x={h[0]} y={h[1]} s={2.4} /><Hantam f={f} t={T + 7} x={h[0] + 30} y={h[1] - 90} s={1.7} warna="#FFF3CF" /><Hantam f={f} t={T + 14} x={h[0] + 30} y={h[1] + 110} s={1.7} warna="#FFF3CF" /></> : null}
    <Pemain f={f} mood={[[0, "datar"], [E, "kaget"], [T + 10, "gembira"]]} seru={f > E} naikF={f > T ? Math.abs(go(f, 40, 0.4)) : 0} /></>;
};
export const Biar: React.FC<P> = ({ f, pr }) => {
  const B = k("biar", 3); const D = k("biar", 5); const c = pr([-0.7, -2.6, 2.6]); const r = kf(f, [[B - 10, -8], [B + 6, 28], [D - 4, 20], [D + 8, 150]]);
  return <><Di pr={pr} di={[1.15, -2.9, 0.02]} tinggi={1.5} set="studio" naik={f > D + 6 ? Math.abs(go(f, 0.12, 0.27)) : 0}><Tn f={f} p={{ mood: [[0, "pikir"], [B + 8, "kaget"], [D, "gembira"]], lihat: -0.7, lihatY: -0.3, kiri: [-215, f > D ? -120 : 60], kanan: [225, f > D ? 60 : -40] }} />{f < D + 12 ? <g transform={`translate(225 ${f > D ? -160 : -260})`}><Kunci r={r} /></g> : null}</Di>{c ? <Balon f={f} t={B} x={Math.max(390, c[0])} y={c[1]} teks="jangan diperbaiki!" s={0.95} /> : null}</>;
};
export const Mau: React.FC<P> = ({ f, pr }) => {
  const a = k("mau", 3); const T = pt("mau", 1);
  return <Di pr={pr} di={[-0.62, -1.5, 0.02]} tinggi={1.35} naik={f > a && f < T ? Math.abs(go(f, 0.1, 0.25)) : 0} set="halaman"><Tn f={f} p={{ mood: [[0, "senang"], [a, "gembira"], [T + 4, "kaget"], [T + 24, "datar"]], lihat: f > T ? 0.9 : -0.2, lihatY: 0, kiri: [-205, 80], kanan: f > a && f < T ? [150, -210] : [205, 90] }} /><g transform={`translate(0 ${-420 * (1 - kf(f, [[m("mau"), 0], [m("mau") + 12, 1]], mantul))})`}><TopiPolisi /></g></Di>;
};
export const Jarak: React.FC<P> = ({ f, pr }) => {
  const x = jarakX(f); const q = x / 26; const n = Math.min(13, Math.floor(q * 13 + 0.05)); const jln = Math.min(1, (jarakX(f + 1) - jarakX(f - 1)) * 2);
  return <><Di pr={pr} di={[x - 0.35, -1.0, 0.6]} tinggi={1.35} naik={0.03 * Math.abs(Math.sin(f * 0.9)) * jln} putar={-6 * jln} bayang={0} set="jalan"><Tn f={f} p={{ mood: [[0, "pikir"], [k("jarak", 3), "gembira"], [k("jarak", 8), "senang"]], lihat: 0.7, lihatY: -0.2, kiri: [-230, -80 * jln + 60 * (1 - jln) + go(f, 20, 0.5) * jln], kanan: [230, -80 * jln + 60 * (1 - jln) - go(f, 20, 0.5) * jln] }} /><Janggut q={q * 1.75} f={f} /></Di><Kalender f={f} n={n} q={pop(f, m("jarak") + 2)} x={540} y={1590} kata="tahun" goyang={jln > 0.4} /></>;
};
export const Jual: React.FC<P> = ({ f, pr }) => {
  const T = k("jual", 4) - 6; const L = k("jual", 6); const q = Math.min(1, Math.max(0, (f - T - 10) / 82)); const w = pop(f, L);
  return <><Di pr={pr} di={[-1.15, -4.5, 0.03]} tinggi={1.35} naik={f > T ? Math.abs(go(f, 0.18, 0.26)) : 0} set="buka"><Tn f={f} p={{ mood: [[0, "senang"], [T, "kaget"], [T + 30, "gembira"]], lihat: 0.7, lihatY: -q, kiri: f > T ? [-230, -140 + go(f, 30, 0.5)] : [-205, 90], kanan: f > T ? [230, -140 - go(f, 30, 0.5)] : [205, 90] }} /></Di>
    {w > 0 ? <g transform={`translate(540 1560) scale(${w}) rotate(${-2 + go(f, 0.6, 0.12)})`}><rect x={-370} y={-112} width={740} height={208} rx={36} fill={TINTA} /><rect x={-356} y={-98} width={712} height={180} rx={26} fill="#fff" /><text y={-8} fontFamily="Jakarta" fontWeight={800} fontSize={92} letterSpacing={-3} textAnchor="middle" fill={TINTA}>US$ 3,79 miliar</text><text y={54} fontFamily="Jakarta" fontWeight={800} fontSize={38} letterSpacing={-0.8} textAnchor="middle" fill="#5B5F7A">hari pertama, perkiraan perusahaan</text></g> : null}</>;
};
export const Akhir: React.FC<P> = ({ f, pr }) => {
  const a = k("akhir", 3); const N = k("akhir", 7); const T = k("akhir", 9) + 10; const n = f >= T ? lompat(f, T - 11) : 0; const c = pr([-0.12, -1.8, 0.5]);
  return <><Di pr={pr} di={[-0.66 - n * 0.25, -1.7, 0.03]} tinggi={1.35} naik={n} putar={-n * 34} set="ruang"><Tn f={f} p={{ mood: [[0, "pikir"], [N, "senang"], [T, "gembira"]], lihat: 0.7, lihatY: 0.3, kaki: n * 2.6, kiri: [-215, 80 - n * 420], kanan: [225, f < N ? 10 + (f > a ? go(f, 10, 0.5) : 0) : 70 - n * 420] }} />{f < N + 14 ? <g transform={`translate(225 ${-210 + Math.max(0, f - N) * 15})`} opacity={f > N + 11 ? 0 : 1}><Kunci r={kf(f, [[N, 34], [N + 14, 140]])} /></g> : null}</Di>{c ? <Hantam f={f < T ? -1 : (f - T) % 26} t={0} x={c[0]} y={c[1]} s={1.3} warna="#FFF3CF" /> : null}</>;
};
/** Kartu penutup seri. */
export const Penutup: React.FC<{ l: number }> = ({ l }) => {
  const q = naik(l, 6, 12, lepas); const b = pop(l, 18);
  const T: React.FC<{ y?: number; s: number; w: string; tepi?: number; children: string }> = ({ y = 0, s, w, tepi = 20, children }) => <text y={y} fontFamily="Jakarta" fontWeight={800} fontSize={s} letterSpacing={-s * 0.03} textAnchor="middle" fill={w} stroke={TINTA} strokeWidth={tepi} strokeLinejoin="round" paintOrder="stroke">{children}</text>;
  return <g><rect width={1080} height={1920} fill="#0B0D22" opacity={0.7 * naik(l, 0, 8)} /><g transform={`translate(540 ${720 - (1 - q) * 500}) rotate(${-4 + Math.sin(l * 0.12) * 1.2}) scale(${1 + Math.sin(l * 0.09) * 0.012})`}><rect x={-430} y={-170} width={860} height={420} rx={56} fill={TINTA} /><rect x={-414} y={-154} width={828} height={388} rx={44} fill="#FB8C3F" /><T y={20} s={170} w="#fff" tepi={30}>LHO,</T><T y={176} s={150} w={KUNING} tepi={28}>KOK GITU?</T></g>{b > 0 ? <g transform={`translate(540 1100) scale(${b})`}><T s={56} w="#fff">Kalau kamu,</T><T y={74} s={56} w="#fff">rusaknya dibuang atau disimpan?</T></g> : null}</g>;
};
