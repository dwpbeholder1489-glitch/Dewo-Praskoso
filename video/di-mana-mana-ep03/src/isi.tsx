import React from "react";
import { Pion } from "./benda";
import { Asap, Hantam } from "./fx";
import { Di, Pr } from "./gaya3d";
import { V3 } from "./jalur";
import { a, m } from "./naskah";
import gedung from "./gedung.json";
import { Halang, Penghalang } from "./halang";
import { Cap, Kotak3, Label, P, pop, Tempel3, Tn, Truk } from "./pemain";
import { getar, kf, lepas, naik } from "./waktu";

const K = "#10143A";
const Tx: React.FC<{ x?: number; y?: number; s: number; w?: string; a?: "start" | "middle" | "end"; children: React.ReactNode }> = ({ x = 0, y = 0, s, w = K, a: an = "middle", children }) => <text x={x} y={y} fontFamily="Jakarta" fontWeight={800} fontSize={s} textAnchor={an} fill={w}>{children}</text>;
const TOKO: [V3, number][] = [[[-4.9, 2.4, 0.1], 0.92], [[4.9, 2.4, 0.1], -0.92]];
/** titik di muka toko duel: u ke kanan toko, z tinggi, maju ke depan */
const muka = (i: number, u: number, z: number, maju = 0.35): V3 => { const [[x, y, z0], r] = TOKO[i]; return [x + u * Math.cos(r) + maju * Math.sin(r), y + u * Math.sin(r) - maju * Math.cos(r), z0 + z]; };
/** benda yang ditempel di muka toko, satuan 100 = 1 m */
const DiToko: React.FC<{ pr: Pr; i: number; z: number; putar?: number; s?: number; geser?: number; children: React.ReactNode }> = ({ pr, i, z, putar = 0, s = 1, geser = 0, children }) => {
  const p = pr(muka(i, geser, z)); const q = pr(muka(i, geser + 1, z)); const v = pr(muka(i, geser, z + 1));
  if (!p || !q || !v || s <= 0) return null;
  return <g transform={`matrix(${(q[0] - p[0]) / 100} ${(q[1] - p[1]) / 100} ${(p[0] - v[0]) / 100} ${(p[1] - v[1]) / 100} ${p[0]} ${p[1]}) scale(${s}) rotate(${putar})`}>{children}</g>;
};
const Mata: React.FC<{ f: number; arah: number; marah?: number; sedih?: number }> = ({ f, arah, marah = 0, sedih = 0 }) => {
  const k = (f + arah * 13) % 71 < 5 ? 0.1 : 1;
  return (
    <g>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 105} 0)`}>
          <ellipse rx={70} ry={78 * k} fill="#fff" stroke={K} strokeWidth={9} /><circle cx={arah * 27} cy={sedih * 18} r={33 * k} fill={K} /><circle cx={arah * 27 + 11} cy={sedih * 18 - 12} r={10 * k} fill="#fff" />
          <path d={`M-78 ${-96 + s * -34 * marah + s * 26 * sedih}L78 ${-96 + s * 34 * marah - s * 26 * sedih}`} stroke={K} strokeWidth={26} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};
const TopiKoboi: React.FC = () => <g><path d="M-250 0Q-120 46 0 34T250 0Q214 -46 120 -30L96 -150Q48 -190 0 -158Q-48 -190 -96 -150L-120 -30Q-214 -46 -250 0Z" fill="#8A5A36" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d="M-122 -34Q0 6 122 -34L116 -66Q0 -30 -116 -66Z" fill="#D81828" /><path d="M-60 -140Q0 -112 60 -140" stroke="#6B4228" strokeWidth={12} fill="none" /></g>;
/** semak kering yang bergulir */
const Semak: React.FC<{ pr: Pr; f: number; dari: number; y: number; laju: number }> = ({ pr, f, dari, y, laju }) => {
  const p = pr([-4.6 + (f - dari) * laju, y, 0.42 + Math.abs(Math.sin((f - dari) * 0.16)) * 0.35]);
  if (!p) return null;
  return <g transform={`translate(${p[0]} ${p[1]}) rotate(${(f - dari) * 9}) scale(${p[2] / 100})`} fill="none" stroke="#7A4F2C" strokeWidth={5}>{Array.from({ length: 11 }, (_, i) => <ellipse key={i} rx={40 + (i % 3) * 3} ry={14 + ((i * 7) % 5) * 6} transform={`rotate(${i * 33})`} stroke={i % 2 ? "#9B6A3C" : "#6B4326"} />)}</g>;
};
const bola = (f: number, t: number, n: number) => Math.min(1, Math.max(0, (f - t) / n));

export const Dekat: React.FC<P> = ({ f, s, pr }) => {
  const [t1, t2] = [s.f0 + 16, s.f0 + 30];
  const g = pr([-3.2, 0.4, 3.0]); const h = pr([3.2, 0.4, 3.0]); const j = pop(f, s.f0 + 46);
  return (
    <>
      <Cap pr={pr} di={muka(0, 0, 4.7)} f={f} t={t1} teks="INI" warna="#FFD23F" />
      <Cap pr={pr} di={muka(1, 0, 4.7)} f={f} t={t2} teks="INI JUGA" warna="#fff" />
      {g && h && j > 0 ? <g opacity={j}><path d={`M${g[0]} ${g[1]}H${h[0]}M${g[0]} ${g[1] - 24}v48M${h[0]} ${g[1] - 24}v48`} stroke="#fff" strokeWidth={9} /><g transform={`translate(540 ${g[1]}) scale(${j})`}><rect x={-128} y={-37} width={256} height={74} rx={18} fill="#D81828" /><Tx y={16} s={44} w="#fff">DEKET!</Tx></g></g> : null}
      <Di pr={pr} di={[0, kf(f, [[s.f0, -9.5], [s.f1, -8.4]]), 0.03]} tinggi={1.95} set="duel" naik={Math.abs(getar(f, t2 + 8, 0.2, 0.35, 0.09))}>
        <Tn f={f} p={{ mood: [[0, "pikir"], [t2 + 6, "kaget"]], lihat: kf(f, [[t1, 0], [t1 + 6, -0.95], [t2, -0.95], [t2 + 7, 0.95], [s.f1 - 24, 0.95], [s.f1 - 16, 0]]), kiri: f > t1 && f < t2 ? [-250, -30] : [-205, 90], kanan: f > t2 ? [250, -30] : [205, 90] }} />
      </Di>
    </>
  );
};
export const Rebut: React.FC<P> = ({ f, s, pr }) => {
  const pr2 = (i: number, t: number, teks: string, w: string, z: number, n: number) => (
    <DiToko key={n} pr={pr} i={i} z={z} geser={i ? -0.8 : 0.8} s={pop(f, t, 8)} putar={(i ? -1 : 1) * 5 + getar(f, t + 6, 8)}><rect x={-160} y={-62} width={320} height={124} rx={18} fill={K} /><rect x={-150} y={-52} width={300} height={104} rx={12} fill={w} /><Tx y={24} s={teks.length > 7 ? 50 : 66} w={w === "#D81828" ? "#fff" : K}>{teks}</Tx></DiToko>
  );
  return (
    <>
      {[0, 1].map((i) => <DiToko key={i} pr={pr} i={i} z={2.15} s={pop(f, s.f0 + 2)}><Mata f={f} arah={i ? -1 : 1} marah={1} /></DiToko>)}
      {pr2(0, s.f0 + 8, "MURAH!", "#FFD23F", 4.65, 0)}{pr2(1, s.f0 + 18, "SENYUM!", "#D81828", 4.65, 1)}{pr2(0, s.f0 + 28, "AC DINGIN!", "#fff", 0.62, 2)}{pr2(1, s.f0 + 38, "LEBIH AC!", "#FFD23F", 0.62, 3)}
      <Di pr={pr} di={[-0.12, -8.2, 0.03]} tinggi={1.3} set="duel" putar={Math.sin(f * 0.32) * 5}>
        <Tn f={f} p={{ mood: [[0, "cemas"]], lihat: Math.sin((f - s.f0) * 0.3) * 0.95, kiri: [-190, -120 + Math.sin(f * 0.5) * 12], kanan: [190, -120 - Math.sin(f * 0.5) * 12] }} />
      </Di>
    </>
  );
};
export const Koboi: React.FC<P> = ({ f, s, pr }) => (
  <>
    {[0, 1].map((i) => <React.Fragment key={i}><DiToko pr={pr} i={i} z={2.15}><Mata f={f} arah={i ? -1 : 1} marah={0.75 + Math.sin(f * 0.1) * 0.15} /></DiToko><DiToko pr={pr} i={i} z={4.35 + (1 - pop(f, s.f0 + 6 + i * 7)) * 3} s={f > s.f0 + 5 + i * 7 ? 1.12 : 0} putar={getar(f, s.f0 + 17 + i * 7, 7)}><TopiKoboi /></DiToko></React.Fragment>)}
    <Semak pr={pr} f={f} dari={s.f0 + 14} y={-2} laju={0.105} />
    <Di pr={pr} di={[0.1, -5.2, 0.03]} tinggi={1.7} set="duel" putar={Math.sin(f * 0.5) * 1.6}>
      <Tn f={f} p={{ mood: [[0, "cemas"], [s.f0 + 50, "kaget"]], lihat: kf(f, [[s.f0 + 14, -0.9], [s.f0 + 62, 0.9]]), lihatY: 0.4, gepeng: 0.05, kiri: [-120, 60], kanan: [120, 60] }} />
    </Di>
  </>
);
export const Mantan: React.FC<P> = ({ f, s, pr }) => {
  const [t1, t2, t3] = [s.f0 + 12, s.f0 + 38, s.f0 + 64];
  const h = pr([0, 1.5, 4.15]); const b = pop(f, s.f0 + 4); const retak = pop(f, t3, 8);
  const Balon: React.FC<{ x: number; y: number; t: number; w: string; kanan?: boolean; children: string }> = ({ x, y, t, w, kanan, children }) => {
    const q = pop(f, t); const l = children.length * 25 + 60;
    return q > 0 ? <g transform={`translate(${x} ${y}) scale(${q})`}><path d={kanan ? "M-70 40L-20 92L-16 40Z" : "M70 40L20 92L16 40Z"} fill={K} /><rect x={kanan ? -l + 6 : -6} y={-56} width={l} height={106} rx={36} fill={K} /><rect x={kanan ? -l + 14 : 2} y={-48} width={l - 16} height={90} rx={30} fill={w} /><Tx x={kanan ? -l / 2 + 6 : l / 2 - 6} y={14} s={44}>{children}</Tx></g> : null;
  };
  return (
    <>
      {[0, 1].map((i) => <DiToko key={i} pr={pr} i={i} z={2.15}><Mata f={f} arah={(i ? -1 : 1) * kf(f, [[t2, 1], [t3, 1], [t3 + 8, -1]])} sedih={1} /></DiToko>)}
      {h && b > 0 ? <g transform={`translate(${h[0]} ${h[1]}) scale(${b * 1.25 + Math.max(0, Math.sin(f * 0.35)) * 0.06})`}>{[-1, 1].map((k) => <g key={k} transform={`translate(${k * retak * 20} 0) rotate(${k * retak * 9} 0 70)`}><path d={k < 0 ? "M0 -46C-22 -104 -112 -96 -112 -22C-112 38 -40 78 0 112L16 60L-14 26L12 -8Z" : "M0 -46C22 -104 112 -96 112 -22C112 38 40 78 0 112L16 60L-14 26L12 -8Z"} fill={k < 0 ? "#D81828" : "#F04452"} stroke={K} strokeWidth={9} strokeLinejoin="round" /></g>)}<path d="M-78 -46Q-62 -66 -40 -62" stroke="#FFC2C8" strokeWidth={12} strokeLinecap="round" /></g> : null}
      <Balon x={48} y={kf(f, [[t2, 1010], [t2 + 9, 985]])} t={t1} w="#fff">Kok kamu di sini?</Balon>
      <Balon x={1032} y={1130} t={t2} w="#FFD23F" kanan>Aku duluan, ya.</Balon>
      <Di pr={pr} di={[0, -8.6, 0.03]} tinggi={1.42} set="duel">
        <Tn f={f} p={{ mood: [[0, "datar"], [t3, "senang"]], lihat: kf(f, [[t1, -0.8], [t2, -0.8], [t2 + 8, 0.8], [t3, 0.8], [t3 + 8, 0]]), kiri: [-60, 96], kanan: f % 40 < 14 ? [40, 30] : [96, 80] }} />
        <g transform="translate(-14 -112)"><path d="M-52 -52L-40 44H40L52 -52Z" fill="#fff" /><path d="M-52 -52L-40 44H-18L-24 -52ZM6 -52L2 44H22L32 -52Z" fill="#D81828" />{[-40, -18, 4, 26, 42, -28, 14].map((x, i) => <circle key={`j${i}`} cx={x} cy={-60 - (i % 3) * 11} r={16} fill={i % 2 ? "#FFE9A8" : "#FFF7DC"} />)}</g>
      </Di>
    </>
  );
};
/* ---------- kota mini ---------- */
const RUMAH: V3[] = [[-4.8, -0.4, 0], [-2.8, -3.6, 0], [-1.1, -3.6, 0], [0.9, -0.4, 0], [1.8, -3.6, 0], [3.5, -5.5, 0], [5.5, -3.6, 0], [4.5, -0.4, 0], [-1.1, -5.5, 0], [1.8, -5.5, 0], [-3.8, -0.4, 0], [3.5, -2, 0]];
const TKO: V3[] = [[-3.9, -3.0, 0.05], [0.35, -3.0, 0.05], [4.6, -3.0, 0.05], [0.35, -6.45, 0.05]];
const dekat = (p: V3) => TKO.reduce((n, t) => (Math.hypot(t[0] - p[0], t[1] - p[1]) < Math.hypot(n[0] - p[0], n[1] - p[1]) ? t : n), TKO[0]);
const Warga: React.FC<{ pr: Pr; f: number; dari: number; n?: number }> = ({ pr, f, dari, n = 26 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const r = RUMAH[i % RUMAH.length]; const t = dekat(r); const q = ((f - dari - i * 9) / 78) % 1;
      if (f - dari - i * 9 < 0) return null;
      const o = (i % 3) * 0.18 - 0.18; const e: V3 = [r[0] + (t[0] - r[0]) * Math.min(1, q * 1.7) + o, r[1] - 0.45 + (t[1] - r[1] + 0.35) * Math.max(0, q * 1.7 - 0.7), 0.05];
      return { i, e, q };
    }).filter((x): x is { i: number; e: V3; q: number } => !!x).sort((x, y) => y.e[1] - x.e[1]).map(({ i, e, q }) => { const p = pr([e[0], e[1], e[2] + Math.abs(Math.sin(f * 0.4 + i)) * 0.07]); return p ? <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${(p[2] * 0.42) / 92})`} opacity={Math.min(1, q * 12, (1 - q) * 9)}><Pion i={i} /></g> : null; })}
  </>
);
const Pin: React.FC<{ pr: Pr; di: V3; f: number; t: number; s?: number }> = ({ pr, di, f, t, s = 1 }) => {
  const q = naik(f, t, 8, (x) => x * x); const p = pr([di[0], di[1], di[2] + (1 - q) * 6]);
  if (!p || f < t) return null;
  const g = 1 + getar(f, t + 8, 0.22);
  return <g transform={`translate(${p[0]} ${p[1]}) scale(${(p[2] / 135) * s * (2 - g)} ${(p[2] / 135) * s * g})`}><ellipse rx={26} ry={9} fill="#000" opacity={0.35} /><path d="M0 0C-16 -44 -58 -62 -58 -106A58 58 0 0 1 58 -106C58 -62 16 -44 0 0Z" fill="#D81828" stroke={K} strokeWidth={7} /><circle cy={-106} r={27} fill="#fff" /><path d="M-30 -138Q-14 -154 8 -154" stroke="#FF9AA2" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
};
const Sim = <Label y={1800} teks="Kota simulasi: ilustrasi" s={26} />;
export const Sisi: React.FC<P> = ({ f, s, pr }) => (
  <>
    {TKO.map((t, i) => <Pin key={i} pr={pr} di={[t[0], t[1] + 0.4, 0.95]} f={f} t={s.f0 + 6 + i * 4} />)}
    <Di pr={pr} di={[-0.75, -7.5 + (1 - naik(f, s.f0 + 20, 16, lepas)) * -4, 0.0]} tinggi={1.45} set="kota" naik={Math.sin(naik(f, s.f0 + 20, 16) * Math.PI) * 0.9}>
      <Tn f={f} p={{ mood: [[0, "senang"], [s.f0 + 38, "pikir"]], lihat: 0.5, lihatY: -0.4, kanan: [230, -40 + Math.sin(f * 0.2) * 8] }} />
    </Di>{Sim}
  </>
);
export const Gampang: React.FC<P> = ({ f, s, pr }) => {
  const q = kf(f, [[s.f0 + 6, 0], [s.f0 + 72, 1]], (x) => x); const x0 = 2.6; const x1 = 0.75; const l = f * 0.5;
  const jejak = Array.from({ length: 9 }, (_, i) => i / 8).filter((k) => k <= q);
  const tiba = f > s.f0 + 74;
  return (
    <>
      {jejak.map((k) => { const p = pr([x0 + (x1 - x0) * k, -7.12, 0.05]); return p ? <ellipse key={k} cx={p[0]} cy={p[1]} rx={15} ry={6} fill="#fff" /> : null; })}
      <Cap pr={pr} di={[0.35, -6.3, 1.0]} f={f} t={s.f0 + 58} teks="NYAMPE!" warna="#FFD23F" />
      <Di pr={pr} di={[x0 + (x1 - x0) * q, -7.15, 0.04]} tinggi={0.92} set="kota" naik={tiba ? Math.abs(Math.sin((f - s.f0) * 0.3)) * 0.12 : Math.abs(Math.sin(l)) * 0.03}>
        <Tn f={f} p={{ mood: [[0, "senang"], [s.f0 + 74, "gembira"]], langkah: tiba ? undefined : l, lihat: -0.6, kiri: tiba ? [-200, -110] : [-205 + Math.sin(l) * 24, 95], kanan: tiba ? [200, -110] : [205 + Math.sin(l) * 24, 95] }} />
      </Di>{Sim}
    </>
  );
};
const RUTE: [number, number][] = [[-3.2, -4.2], [-1.4, -2.2], [-3.4, 0.3], [-1.2, 2.2], [-0.9, 3.6], [-2.2, 5.0], [0.6, 5.6], [3.0, 6.6], [4.3, 8.3]];
const diRute = (q: number): V3 => {
  const t = Math.min(0.9999, Math.max(0, q)) * (RUTE.length - 1); const j = Math.floor(t); const u = t - j; const g = (n: number) => RUTE[Math.max(0, Math.min(RUTE.length - 1, n))];
  const [A, B, C, D] = [g(j - 1), g(j), g(j + 1), g(j + 2)]; const h = (k: 0 | 1) => 0.5 * (2 * B[k] + (C[k] - A[k]) * u + (2 * A[k] - 5 * B[k] + 4 * C[k] - D[k]) * u * u + (3 * B[k] - A[k] - 3 * C[k] + D[k]) * u ** 3);
  const y = h(1); return [h(0), y, y > 2.5 && y < 3.9 ? 0.24 : 0.1];
};
const Kambing: React.FC<{ f: number }> = ({ f }) => <g><path d="M-52 -40v40M-30 -40v40M26 -40v40M46 -40v40" stroke="#4A3A32" strokeWidth={11} /><rect x={-66} y={-92} width={126} height={62} rx={30} fill="#F4EFE4" /><path d="M-64 -78l-20 -14" stroke="#F4EFE4" strokeWidth={12} strokeLinecap="round" /><g transform={`translate(66 -98) rotate(${Math.sin(f * 0.25) * 4})`}><rect x={-22} y={-30} width={60} height={42} rx={18} fill="#F4EFE4" /><path d="M-10 -28q-14 -26 4 -38M8 -30q-4 -26 16 -34" stroke="#8A7458" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={12} cy={-14} r={5} fill={K} /><path d={`M36 ${-4 + Math.sin(f * 0.7) * 4}l22 -6`} stroke="#5FA83E" strokeWidth={7} strokeLinecap="round" /><path d="M10 12l4 20 10 -18z" fill="#D9CDB8" /></g></g>;
export const Ekspedisi: React.FC<P> = ({ f, s, pr }) => {
  const q = kf(f, [[s.f0 + 2, 0.02], [s.f0 + 118, 0.95]], (x) => x); const p = diRute(q); const l = f * 0.52; const lelah = f > s.f0 + 74;
  const jejak = Array.from({ length: 60 }, (_, i) => (i / 60) * 0.95).filter((k) => k < q);
  const kb = pr([1.5, 5.0, 0.12]);
  const H = [0.12, 0.45, 0.76];
  return (
    <>
      {jejak.map((k) => { const x = pr(diRute(k)); return x ? <ellipse key={k} cx={x[0]} cy={x[1]} rx={x[2] * 0.04} ry={x[2] * 0.018} fill="#fff" /> : null; })}
      {H.map((h, i) => { const d = diRute(h); return <Cap key={i} pr={pr} di={[d[0] + 0.5, d[1] + 0.2, 0.9]} f={f} t={Math.round(s.f0 + 2 + ((h - 0.02) / 0.93) * 116)} teks={`HARI ${i + 1}`} warna={["#FFD23F", "#fff", "#D81828"][i]} s={0.95} />; })}
      {kb ? <g transform={`translate(${kb[0]} ${kb[1]}) scale(${(kb[2] * 0.62) / 130})`} filter="url(#b-kota)"><Kambing f={f} /></g> : null}
      <Di pr={pr} di={p} tinggi={1.25} set="kota" naik={Math.abs(Math.sin(l)) * 0.04} putar={lelah ? 9 : Math.sin(l) * 3}>
        <g transform="translate(-118 -250)"><rect x={-88} y={-128} width={120} height={214} rx={36} fill="#3E7A4E" /><rect x={-94} y={-168} width={132} height={48} rx={24} fill="#D9A05B" /><path d="M-70 -20h84v66h-84z" fill="#2F6040" /></g>
        <Tn f={f} p={{ mood: [[0, "senang"], [s.f0 + 40, "datar"], [s.f0 + 74, "cemas"]], langkah: l, lihat: q > 0.5 ? 0.8 : 0.3, kiri: [-190, 110], kanan: [220, 60 + Math.sin(l) * 16] }} />
        <path d={`M222 ${60 + Math.sin(l) * 16 - 300}L236 0`} stroke="#8A5A36" strokeWidth={13} strokeLinecap="round" />
        {lelah ? [0, 1, 2].map((i) => { const u = ((f * 0.05 + i / 3) % 1); return <path key={i} d="M0 -14Q12 6 0 12T0 -14Z" transform={`translate(${-120 - u * 70} ${-420 - Math.sin(u * 3) * 60}) scale(2.2)`} fill="#8FD3FF" opacity={1 - u} />; }) : null}
      </Di>{Sim}
    </>
  );
};
export const Lokasi: React.FC<P> = ({ f, s, pr }) => (
  <>
    <Warga pr={pr} f={f} dari={m("datang") - 4} n={40} />
    {TKO.map((t, i) => <Pin key={i} pr={pr} di={[t[0], t[1] + 0.4, 0.95]} f={f} t={s.f0 + 14 + i * 7} s={1.15} />)}
    {TKO.map((t, i) => { const p = pr([t[0], t[1] + 0.3, 0.1]); const u = ((f - s.f0 - i * 9) % 46) / 46; return p && f > s.f0 + 40 ? <ellipse key={i} cx={p[0]} cy={p[1]} rx={p[2] * 2.1 * u} ry={p[2] * 1.5 * u} fill="none" stroke="#FFD23F" strokeWidth={8} opacity={0.8 * (1 - u)} /> : null; })}
    <Di pr={pr} di={[2.75, -7.45, 0]} tinggi={1.7 * naik(f, m("datang") + 24, 12, lepas) + 0.001} set="kota">
      <Tn f={f} p={{ mood: [[0, "senang"], [m("datang") + 70, "gembira"]], lihat: -0.7, kiri: [-240, -30 + Math.sin(f * 0.25) * 14], kanan: [200, 90] }} />
    </Di>{Sim}
  </>
);
export const Papan: React.FC<P> = ({ f, s, pr }) => {
  const lompat = m("ternyata") + 74; const q = naik(f, lompat, 15, (x) => x); const g = pr([-6, 0.1, 4.32]); const h = pr([6, 0.1, 4.32]);
  const intip = naik(f, s.f0 + 16, 12, lepas) - naik(f, lompat - 12, 6);
  const mood: [number, "kaget" | "pikir" | "senang"][] = [[0, "pikir"], [lompat, "kaget"], [lompat + 22, "pikir"]];
  return (
    <>
      <defs><clipPath id="atap">{g && h ? <path d={`M-200 -900H1300V${h[1]}L${g[0]} ${g[1]}L-200 ${g[1]}Z`} /> : null}</clipPath></defs>
      {f < lompat ? <g clipPath="url(#atap)"><Di pr={pr} di={[0.75, 0.4, 3.0 + intip * 1.0]} tinggi={1.45} set="jalan" bayang={0}><Tn f={f} p={{ mood, lihat: Math.sin(f * 0.09) * 0.8, lihatY: 0.8, kiri: [-150, 60], kanan: [150, 60] }} /></Di></g> : (
        <Di pr={pr} di={[kf(f, [[lompat, 0.75], [lompat + 15, -0.55]], (x) => x), kf(f, [[lompat, 0.2], [lompat + 15, -3.4]], (x) => x), 0.15]} tinggi={1.4} set="jalan" bayang={q} naik={(1 - q) * 3.9 + Math.sin(q * Math.PI) * 1.3}>
          <Tn f={f} p={{ mood, gepeng: getar(f, lompat + 15, 0.26, 0.5, 0.11), lihat: kf(f, [[lompat + 20, 0], [lompat + 30, 0.7]]), lihatY: -0.4, kiri: q < 1 ? [-215, -140] : [-190, 95], kanan: q < 1 ? [215, -140] : [130, 88] }} />
        </Di>
      )}
      {f >= lompat + 14 ? (() => { const p = pr([-0.55, -3.5, 0.15]); return p ? <Asap l={f - lompat - 14} x={p[0]} y={p[1]} s={0.9} /> : null; })() : null}
    </>
  );
};
/* ---------- gudang ---------- */
export const Gudang: React.FC<P> = ({ f, s, pr }) => (
  <Di pr={pr} di={[0.55, -5.1, 0]} tinggi={1.75} set="gudang" naik={Math.abs(getar(f, s.f0 + 14, 0.2, 0.35, 0.1))}>
    <Tn f={f} p={{ mood: [[0, "kaget"], [s.f0 + 30, "gembira"]], lihat: kf(f, [[s.f0, -0.9], [s.f0 + 20, 0.9], [s.f0 + 36, 0]]), lihatY: -0.7, kiri: [-230, -90 + Math.sin(f * 0.3) * 14], kanan: [230, -90 - Math.sin(f * 0.3) * 14] }} />
  </Di>
);
const Dus: React.FC<{ pr: Pr; di: V3; u?: number }> = ({ pr, di, u = 0.62 }) => <Kotak3 pr={pr} di={di} u={[u, u, u * 0.8]} r={0.06} w={["#C08F52", "#DDB27A", "#A3743C"]} pita={[[0.42, 0.56, "#E9D9B0"]]} />;
export const Ban: React.FC<P> = ({ f, s, pr }) => {
  const y = -3.4 + (f - s.f0) * 0.095;
  const L = Array.from({ length: 5 }, (_, i) => y + 1.7 + i * 1.35).reverse();
  return (
    <>
      {L.map((q, i) => <Dus key={i} pr={pr} di={[-1.1, q, 0.72]} />)}
      <Di pr={pr} di={[-1.1, y, 0.72]} tinggi={1.25} set="gudang" putar={Math.sin(f * 0.4) * 2.5} bayang={0.6}>
        <Tn f={f} p={{ mood: [[0, "gembira"], [s.f0 + 30, "kaget"]], lihat: 0.7, kiri: [-190, 60], kanan: [225, -110 + Math.sin(f * 0.5) * 26] }} />
        <g transform="translate(16 -330) rotate(-5)"><rect x={-88} y={-30} width={176} height={60} rx={8} fill="#fff" stroke={K} strokeWidth={6} /><Tx y={17} s={44} w="#D81828">KIRIM</Tx></g>
      </Di>
      <Dus pr={pr} di={[-1.1, y - 1.3, 0.72]} u={0.7} />
    </>
  );
};
/** gudang pusat distribusi + rumah di depan jalan (blender/set_kota.py; letak rumah dari blender/gedung.py) */
const putarT = ([x, y, s, rz, z0]: number[], a: number, b: number, z: number): V3 => [x + (a * Math.cos(rz) - b * Math.sin(rz)) * s, y + (a * Math.sin(rz) + b * Math.cos(rz)) * s, z0 + z * s];
const kotakT = (g: number[], a: number, b: number, z0: number, z1: number) => [z0, z1].flatMap((z) => [putarT(g, -a, -b, z), putarT(g, a, -b, z), putarT(g, a, b, z), putarT(g, -a, b, z)]);
export const DEPAN: Penghalang[] = [
  { pusat: [-4.6, -6.35, 0], badan: [kotakT([-4.6, -6.35, 1, 0, 0], 1.3, 0.8, 0, 0.89)] }, ...[[-3.9, -2.75], [0.35, -2.75], [4.6, -2.75], [0.35, -6.2]].map(([x, y]): Penghalang => ({ pusat: [x, y, 0], badan: [kotakT([x, y, 1, 0, 0], 0.62, 0.5, 0, 0.62)] })),
  ...gedung.map((g): Penghalang => ({ pusat: [g[0], g[1], 0], badan: [kotakT(g, 0.4, 0.35, 0, 0.55), [...[-0.47, 0.47].flatMap((b) => [putarT(g, -0.5, b, 0.55), putarT(g, 0.5, b, 0.55)]), putarT(g, -0.5, 0, 0.97), putarT(g, 0.5, 0, 0.97)]] })),
];
export const TrukJalan: React.FC<P> = ({ f, s, pr }) => {
  const maju = (t: number) => Math.max(0, f - s.f0 - t) * 0.078;
  const T: V3[] = [0, 17, 34].map((t, i): V3 => { const j = maju(t) + (i === 0 ? 0.9 : 0); return [Math.min(-4.4 + j, [0.75, -0.7, -2.15][i]), -4.62, 0.07]; });
  const p = pr([T[0][0] - 0.15, T[0][1], 0.66]);
  return (
    <>
      {[...T].sort((x, y) => x[0] - y[0]).map((t, i) => <Halang key={i} pr={pr} di={t} id={`hl${i}`} daftar={DEPAN}><Truk pr={pr} di={t} r={0} s={1.15} /></Halang>)}
      {p ? <Di pr={pr} di={[T[0][0] - 0.15, T[0][1], 0.66]} tinggi={0.62} set="kota" bayang={0} putar={-6 + Math.sin(f * 0.6) * 3}><Tn f={f} p={{ mood: [[0, "gembira"]], lihat: 0.9, kiri: [-215, -120], kanan: [225, -130 + Math.sin(f * 0.5) * 30] }} /></Di> : null}
      {Sim}
    </>
  );
};
const BRG: [string, string, number, number][] = [["Mi instan", "#FFCB1F", 0.18, 0], ["Kopi", "#C8743A", 0.55, 14], ["Sabun", "#F07AA0", 0.32, 26], ["Air mineral", "#4FB3F0", 0.12, 38]];
export const Data: React.FC<P> = ({ f, s, pr }) => {
  const isi = m("data") + 78;
  return (
    <>
      <Tempel3 pr={pr} o={[-2.4, 20.05, 7.58]} a={[2.4, 20.05, 7.58]} b={[-2.4, 20.05, 4.42]} w={1000} h={658}>
        <rect width={1000} height={658} rx={18} fill="#0B1F42" /><rect width={1000} height={92} rx={18} fill="#0A66B2" /><rect y={70} width={1000} height={22} fill="#0A66B2" />
        <Tx x={34} y={62} s={46} w="#fff" a="start">PANTAUAN STOK TOKO</Tx><rect x={760} y={22} width={212} height={50} rx={25} fill="#FFD23F" /><Tx x={866} y={58} s={30}>ILUSTRASI</Tx>
        {BRG.map(([n, w, q, t], i) => {
          const y = 128 + i * 128; const masuk = naik(f, s.f0 + 6 + i * 5, 14, lepas); const v = Math.max(0.03, kf(f, [[s.f0 + 20 + t, 0.5 + q * 0.6], [isi - 14, q], [isi + i * 7, q], [isi + 24 + i * 7, 0.92]])) * masuk; const tipis = v < 0.28;
          return <g key={n} transform={`translate(34 ${y})`} opacity={masuk}><Tx x={0} y={42} s={38} w="#DCEBFF" a="start">{n}</Tx><rect x={250} y={4} width={470} height={52} rx={14} fill="#1B3868" /><rect x={250} y={4} width={470 * v} height={52} rx={14} fill={tipis ? "#FF4D5C" : w} /><rect x={744} y={2} width={188} height={56} rx={16} fill={tipis ? (f % 14 < 7 ? "#FF4D5C" : "#8E1F2C") : "#1F8A5B"} /><Tx x={838} y={42} s={30} w="#fff">{tipis ? "ISI LAGI" : "AMAN"}</Tx></g>;
        })}
      </Tempel3>
      <Kotak3 pr={pr} di={[0.8, 16.1, 0]} u={[1.15, 0.9, 1.0]} r={0.05} w={["#C08F52", "#DDB27A", "#A3743C"]} pita={[[0.42, 0.52, "#E9D9B0"]]} /><Kotak3 pr={pr} di={[0.8, 16.1, 1.0]} u={[1.0, 0.8, 0.95]} r={-0.06} w={["#B98446", "#D3A86E", "#9A6C36"]} pita={[[0.42, 0.52, "#E9D9B0"]]} />
      <Di pr={pr} di={[0.8, 16.0, 1.96]} tinggi={1.3} set="gudang" bayang={0.4} naik={Math.abs(getar(f, isi + 20, 0.16, 0.35, 0.08))}>
        <Tn f={f} p={{ mood: [[0, "pikir"], [s.f0 + 52, "cemas"], [isi + 8, "gembira"]], lihat: -0.7, lihatY: -0.8, kiri: f > isi ? [-210, -120] : [-235, -70 + Math.sin(f * 0.2) * 14], kanan: f > isi ? [210, -120] : [150, 90] }} />
        <g transform="translate(-6 -262)"><path d="M-176 0Q-176 -160 0 -160T176 0" stroke="#1E2B46" strokeWidth={16} fill="none" /><rect x={-196} y={-26} width={40} height={78} rx={18} fill="#D81828" /><rect x={156} y={-26} width={40} height={78} rx={18} fill="#D81828" /><path d="M-176 48Q-160 104 -84 100" stroke="#1E2B46" strokeWidth={9} fill="none" /><circle cx={-80} cy={100} r={13} fill="#1E2B46" /></g>
      </Di>
    </>
  );
};
void a; void Hantam; void bola;
