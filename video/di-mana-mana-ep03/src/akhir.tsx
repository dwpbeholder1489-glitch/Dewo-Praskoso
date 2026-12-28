import React from "react";
import { Asap, GarisPusat, Hantam, KilatLayar } from "./fx";
import { Di } from "./gaya3d";
import { V3 } from "./jalur";
import { BARIS, m, TUTUP } from "./naskah";
import { Halang } from "./halang";
import { DEPAN } from "./isi";
import { Cap, Label, layar, Or, P, pop, Tn, Truk } from "./pemain";
import TITIK from "./titik.json";
import { BOCAH, IBU, MAS, PAK } from "./tokoh";
import { getar, kf, lepas, naik } from "./waktu";

const K = "#10143A";
const Tx: React.FC<{ x?: number; y?: number; s: number; w?: string; a?: "start" | "middle" | "end"; tepi?: number; children: React.ReactNode }> = ({ x = 0, y = 0, s, w = K, a = "middle", tepi = 0, children }) => <text x={x} y={y} fontFamily="Jakarta" fontWeight={800} fontSize={s} textAnchor={a} fill={w} stroke={tepi ? K : undefined} strokeWidth={tepi || undefined} strokeLinejoin="round" paintOrder="stroke" letterSpacing={-s * 0.03}>{children}</text>;
/** kapan sebuah kata diucapkan (perkiraan menurut panjang kalimat) */
export const kata = (id: string, k: string) => { const b = BARIS.find((x) => x.id === id)!; const t = b.teks.replace(/\*/g, ""); return Math.round(b.mulai + (t.indexOf(k) / t.length) * (b.akhir - b.mulai - 13)); };

/* ---------- peta ---------- */
const Lampu: React.FC<P & { dari: number; sampai: number; n0: number; n1: number }> = ({ f, pr, dari, sampai, n0, n1 }) => {
  const n = kf(f, [[dari, n0], [sampai, n1]], (x) => x);
  return (
    <g>
      {(TITIK as [number, number][]).slice(0, Math.ceil(n)).map(([x, y], i) => {
        const p = pr([x, y, 0.42]); if (!p || p[0] < -40 || p[0] > 1120) return null;
        const u = Math.min(1, Math.max(0, n - i) / 9); const baru = i >= n0; const r = Math.max(3.2, p[2] * 0.085) * (1 + (1 - u) * 2.4 * (baru ? 1 : 0)); const k = 0.82 + 0.18 * Math.sin(f * 0.2 + i);
        return <g key={i}><circle cx={p[0]} cy={p[1]} r={r * 2.6} fill={baru ? "#FFD23F" : "#FF9F4A"} opacity={0.2 * k} /><circle cx={p[0]} cy={p[1]} r={r} fill={baru ? "#FFF3B8" : "#FFC27A"} opacity={k} /></g>;
      })}
    </g>
  );
};
const SUMBER = "Sumber: Laporan Tahunan Indoritel 2025";
export const Peta: React.FC<P> = (q) => {
  const { f, s } = q; const t = kata("tambah", "sembilan"); const n = Math.round(kf(f, [[t - 4, 0], [t + 40, 944]], lepas)); const b = pop(f, t - 4);
  return (
    <>
      <Lampu {...q} dari={m("tambah") + 30} sampai={s.f1 - 30} n0={120} n1={250} />
      {b > 0 ? <g transform={`translate(540 ${470 + getar(f, t + 40, 14)}) scale(${b * (1 + getar(f, t + 40, 0.08))}) rotate(-3)`}><Tx s={330} w="#FFD23F" tepi={44}>{`+${n}`}</Tx><Tx y={122} s={92} w="#fff" tepi={26}>TOKO DI 2025</Tx></g> : null}
      <Label y={1808} teks={SUMBER} s={28} /><Label y={1758} teks="Titik lampu: ilustrasi, bukan lokasi asli" s={22} />
      <Di pr={layar(850, 1730, 300)} di={[0, 0, 0]} tinggi={1.35} set="peta">
        <Tn f={f} p={{ mood: [[0, "senang"], [t + 30, "kaget"]], lihat: -0.6, lihatY: -1, kiri: [-235, -90 + Math.sin(f * 0.2) * 12], kanan: [205, 92] }} />
      </Di>
    </>
  );
};
export const Total: React.FC<P> = (q) => {
  const { f, s } = q; const t = kata("total", "dua puluh"); const R = m("ribu") + 26; const naikN = kf(f, [[t - 20, 0], [t + 34, 24000]], lepas); const g = f >= R ? 1 + getar(f, R, 0.42, 0.7, 0.13) : 1;
  const teks = Math.round(naikN).toLocaleString("id-ID"); const b = pop(f, t - 20);
  return (
    <>
      <Lampu {...q} dari={s.f0} sampai={t + 40} n0={250} n1={422} />
      {f >= R ? <GarisPusat f={f} x={540} y={470} kuat={0.8 * (1 - naik(f, R + 20, 14))} warna="#FFD23F" dalam={520} /> : null}
      {b > 0 ? <g transform={`translate(540 ${450 + getar(f, t + 34, 12)}) scale(${b * g}) rotate(${-3 + getar(f, R, 7)})`}><Tx y={-222} s={74} w="#fff" tepi={22}>LEBIH DARI</Tx><Tx s={250} w={f >= R ? "#FF5A5F" : "#FFD23F"} tepi={44}>{teks}</Tx><Tx y={116} s={92} w="#fff" tepi={26}>TOKO</Tx></g> : null}
      <Label y={1808} teks={SUMBER} s={28} /><Label y={1758} teks="Titik lampu: ilustrasi, bukan lokasi asli" s={22} />
      <Di pr={layar(f >= R ? 540 : 850, 1730, f >= R ? 480 : 300)} di={[0, 0, 0]} tinggi={1.35} set="peta" naik={Math.abs(getar(f, R, 0.35, 0.35, 0.08))}>
        <Tn f={f} p={{ mood: [[0, "kaget"], [t + 30, "pikir"], [R - 2, "kaget"]], lihat: f >= R ? 0 : -0.6, lihatY: f >= R ? -0.4 : -1, seru: f >= R ? 1 : 0, gepeng: getar(f, R, -0.18), kiri: f >= R ? [-250, -150] : [-215, 90], kanan: f >= R ? [250, -150] : [150, 40] }} />
      </Di>
      <KilatLayar l={f - R} kuat={0.6} />
    </>
  );
};
/* ---------- isi kepala ---------- */
const PIKIR: [V3, string[]][] = [[[-2.5, 0.2, 4.7], ["Tadi kunci", "di mana, ya?"]], [[2.4, 0.8, 5.3], ["Ikan bisa", "haus nggak?"]], [[-2.6, 0.6, 1.5], ["Kayaknya", "kompor nyala"]], [[2.3, 0.05, 2.7], ["Kalau aku jadi", "tahu bulat?"]]];
export const Pikir: React.FC<P> = ({ f, s, pr }) => {
  const B = m("benar");
  return (
    <>
      {PIKIR.map(([d, t], i) => {
        const p = pr(d); const q = pop(f, s.f0 + 14 + i * 13); const x = pop(f, B + 6 + i * 8, 7); if (!p || q <= 0) return null;
        return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${q}) rotate(${Math.sin(f * 0.08 + i) * 3})`}>{t.map((w, n) => <Tx key={n} y={n * 48 - 6} s={43} w={x > 0 ? "#8C7FA8" : K}>{w}</Tx>)}{x > 0 ? <g transform={`scale(${x})`}><path d="M-92 -78L92 92M92 -78L-92 92" stroke="#fff" strokeWidth={46} strokeLinecap="round" /><path d="M-92 -78L92 92M92 -78L-92 92" stroke="#E0202F" strokeWidth={28} strokeLinecap="round" /></g> : null}</g>;
      })}
      <Di pr={pr} di={[0, -4.2, 0.3]} tinggi={1.9} set="pikir" naik={0.1 + Math.sin(f * 0.1) * 0.06}>
        <Tn f={f} p={{ mood: [[0, "senang"], [B - 4, "pikir"], [B + 34, "datar"]], lihat: kf(f, [[s.f0 + 14, -0.7], [s.f0 + 27, 0.7], [s.f0 + 40, -0.7], [s.f0 + 53, 0.7], [B, 0]]), lihatY: -0.4, kiri: f < B ? [-120, -70] : [-205, 95], kanan: f < B ? [215, 90] : [205, 95], rambut: f < B ? Math.sin(f * 0.5) * 16 : -24 }} />
      </Di>
    </>
  );
};
/* ---------- di dalam toko ---------- */
const Mi: React.FC = () => <g><path d="M-66 -84l12 -8l12 8l12 -8l12 8l12 -8l12 8l12 -8l12 8l12 -8l24 8V84l-12 8l-12 -8l-12 8l-12 -8l-12 8l-12 -8l-12 8l-12 -8l-12 8l-24 -8Z" fill="#FFCB1F" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M-62 -40H62V4H-62Z" fill="#D81828" /><Tx y={-6} s={46} w="#fff">MI</Tx><path d="M-40 30q10 -12 20 0t20 0t20 0t20 0M-40 48q10 -12 20 0t20 0t20 0t20 0" stroke="#C8743A" strokeWidth={8} fill="none" /></g>;
const Sabun: React.FC = () => <g><path d="M-14 -96h28v28h-28z" fill="#fff" stroke={K} strokeWidth={7} /><path d="M-40 -110h54v18h-54z" fill="#fff" stroke={K} strokeWidth={7} /><rect x={-52} y={-68} width={104} height={160} rx={26} fill="#F07AA0" stroke={K} strokeWidth={7} /><rect x={-40} y={-26} width={80} height={70} rx={10} fill="#fff" /><Tx y={18} s={26} w="#D13C6E">SABUN</Tx></g>;
const Kopi: React.FC<{ f: number }> = ({ f }) => <g><path d="M-54 -50H54L40 88H-40Z" fill="#8A5A36" stroke={K} strokeWidth={7} strokeLinejoin="round" /><rect x={-64} y={-74} width={128} height={26} rx={10} fill="#fff" stroke={K} strokeWidth={7} /><path d="M-48 -10H48L44 38H-44Z" fill="#FFF1DC" /><Tx y={26} s={32} w="#8A5A36">KOPI</Tx>{[-18, 14].map((x, i) => <path key={i} d={`M${x} -90q${10 + Math.sin(f * 0.2 + i) * 8} -18 0 -34t0 -34`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />)}</g>;
const Keranjang: React.FC = () => <g><path d="M-86 -18Q0 -130 86 -18" stroke="#1E2B46" strokeWidth={11} fill="none" /><path d="M-104 -20H104L84 84H-84Z" fill="#D81828" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M-92 14H92M-88 48H88M-50 -16L-42 82M0 -16V82M50 -16L42 82" stroke="#8E1F2C" strokeWidth={7} /></g>;
export const Lorong: React.FC<P> = ({ f, pr }) => {
  const t = [kata("jadi", "mi instan"), kata("jadi", "sabun"), kata("jadi", "kopi")];
  const k = pr([0.18, 3.0, 0.95]);
  const B = [<Mi key={0} />, <Sabun key={1} />, <Kopi key={2} f={f} />];
  return (
    <>
      <Di pr={pr} di={[0.3, 3.4, 0.3]} tinggi={1.32} set="dalam">
        <Tn f={f} p={{ mood: [[0, "senang"], [t[2] + 16, "pikir"]], lihat: f < t[1] ? -0.6 : f < t[2] ? 0.6 : 0, lihatY: -0.5, kiri: [-120, 100], kanan: [f > t[2] + 12 ? 235 : 120, f > t[2] + 12 ? -60 : 100] }} />
        <g transform="translate(-20 -96)"><Keranjang /></g>
      </Di>
      {k ? B.map((b, i) => { const q = naik(f, t[i], 13, (x) => x); if (f < t[i] - 1) return null; const x0 = [150, 930, 540][i]; const y0 = [1000, 900, 620][i]; const tunggu = f > t[i] + 13; const X = [330, 540, 750][i]; return <g key={i} transform={`translate(${x0 + (X - x0) * q} ${y0 + (780 - y0) * q - Math.sin(q * Math.PI) * 160 + (tunggu ? Math.sin(f * 0.15 + i * 2) * 14 : 0)}) rotate(${(1 - q) * 200 + Math.sin(f * 0.1 + i) * 6}) scale(${0.6 + q * 0.62 + getar(f, t[i] + 13, 0.16)})`}>{b}</g>; }) : null}
    </>
  );
};
export const Mudah: React.FC<P> = ({ f, s, pr }) => {
  const w: [typeof IBU, number, number, number][] = [[IBU, 3.6, -1.5, 0], [BOCAH, 4.6, -2.0, 9], [MAS, -5.4, -1.7, 4]];
  return (
    <>
      {w.map(([b, x, y, t], i) => { const q = kf(f, [[s.f0 + t, 0], [s.f0 + t + 58, 1]], (z) => z); const X = x + ((i === 2 ? -0.9 : 0.8) - x) * q; return <Di key={i} pr={pr} di={[X, y, 0.15]} tinggi={i === 1 ? 1.45 : 1.8} set="jalan" balik={x > 0} naik={Math.abs(Math.sin(f * 0.4 + i)) * 0.03}><Or b={b} f={f} p={{ mood: [[0, "gembira"]], langkah: f * 0.45 + i, lihat: 0.7, kiri: { x: -90 + Math.sin(f * 0.45) * 20, y: 110 }, kanan: { x: 90 + Math.sin(f * 0.45) * 20, y: 110 } }} /></Di>; })}
      <Di pr={pr} di={[-0.95, -4.1, 0.15]} tinggi={1.55} set="jalan" naik={Math.abs(getar(f, s.f0 + 10, 0.2, 0.35, 0.08))}>
        <Tn f={f} p={{ mood: [[0, "senang"], [s.f0 + 26, "gembira"]], lihat: 0.4, kiri: [-215, 80], kanan: [235, -90 + Math.sin(f * 0.25) * 16] }} />
      </Di>
    </>
  );
};
export const Praktis: React.FC<P> = ({ f, s, pr }) => {
  const t = [kata("praktis", "dekat"), kata("praktis", "pilihan"), kata("praktis", "praktis")];
  const y = kf(f, [[s.f0, 4.5], [s.f1, 2.75]]); const x = 0.45 + Math.sin(f * 0.09) * 0.16;
  const ikon = [<g key={0}><path d="M0 52C-12 14 -46 -2 -46 -38A46 46 0 0 1 46 -38C46 -2 12 14 0 52Z" fill="#D81828" /><circle cy={-38} r={20} fill="#fff" /></g>, <g key={1}>{[[-34, -34, "#FFCB1F"], [34, -34, "#0A66B2"], [-34, 34, "#F07AA0"], [34, 34, "#2E9C8A"]].map(([a, b, w]) => <rect key={`${a}${b}`} x={+a - 27} y={+b - 27} width={54} height={54} rx={13} fill={w as string} />)}</g>, <g key={2}><circle r={54} fill="#2E9C5B" /><path d="M-26 2L-6 24L30 -20" stroke="#fff" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>];
  return (
    <>
      <Di pr={pr} di={[x, y, 0.3]} tinggi={1.18} set="dalam" putar={Math.sin(f * 0.09 + 1.5) * 5}>
        <g transform="translate(0 -70)"><Tn f={f} p={{ mood: [[0, "gembira"]], lihat: Math.sin(f * 0.09) * 0.6, kaki: 0.7, kiri: [-215, -120 + Math.sin(f * 0.4) * 22], kanan: [215, -120 - Math.sin(f * 0.4) * 22] }} /></g>
        <path d="M-150 -150H150L118 -34H-118Z" fill="#C9D2DE" stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M-140 -112H140M-129 -74H129M-90 -148L-76 -36M-30 -148L-26 -36M30 -148L26 -36M90 -148L76 -36" stroke="#6C7A90" strokeWidth={7} /><path d="M-160 -152H160" stroke="#D81828" strokeWidth={18} strokeLinecap="round" /><circle cx={-92} cy={-12} r={16} fill={K} /><circle cx={92} cy={-12} r={16} fill={K} />
      </Di>
      {ikon.map((g, i) => { const q = pop(f, t[i] - 2); return q > 0 ? <g key={i} transform={`translate(${230 + i * 310} ${660 + Math.sin(f * 0.12 + i) * 8}) scale(${q * 1.25})`}><circle r={84} fill={K} /><circle r={76} fill="#fff" />{g}</g> : null; })}
    </>
  );
};
/* ---------- jaringan makin rapat: satu perjalanan melayani lebih banyak toko ---------- */
const JAL: [number, number][] = [[-4.4, -4.62], [-2, -4.62], [-2, -1.2], [0.35, -1.2], [2.6, -1.2], [2.6, -4.62], [4.6, -4.62]];
const PJ = JAL.slice(1).map((p, i) => Math.hypot(p[0] - JAL[i][0], p[1] - JAL[i][1])); const TOT = PJ.reduce((x, y) => x + y, 0);
const diJalan = (q: number): { p: V3; r: number } => { let d = Math.min(0.9999, Math.max(0, q)) * TOT; let i = 0; while (d > PJ[i]) d -= PJ[i++]; const [A, B] = [JAL[i], JAL[i + 1]]; const u = d / PJ[i]; return { p: [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, 0.07], r: Math.atan2(B[1] - A[1], B[0] - A[0]) }; };
export const Efisien: React.FC<P> = ({ f, s, pr }) => {
  const q = kf(f, [[s.f0 + 14, 0], [m("efisien") + 176, 1]], (x) => x); const { p, r } = diJalan(q);
  const henti: [number, V3][] = [[0.13, [-3.9, -3.0, 1.0]], [0.545, [0.35, -3.0, 1.0]], [0.985, [4.6, -3.0, 1.0]]];
  const n = henti.filter(([h]) => q >= h).length; const t0 = s.f0 + 14; const lama = m("efisien") + 176 - t0;
  const jalur = Array.from({ length: 90 }, (_, i) => i / 90).filter((k) => k < q);
  return (
    <>
      {jalur.map((k) => { const x = pr(diJalan(k).p); return x ? <ellipse key={k} cx={x[0]} cy={x[1]} rx={x[2] * 0.055} ry={x[2] * 0.03} fill="#FFD23F" /> : null; })}
      {henti.map(([h, d], i) => <Cap key={i} pr={pr} di={d} f={f} t={Math.round(t0 + h * lama)} teks={`TOKO ${i + 1}`} warna={["#fff", "#FFD23F", "#fff"][i]} s={0.8} />)}
      <Halang pr={pr} di={p} id="hlt" daftar={DEPAN}><Truk pr={pr} di={p} r={r} s={1.25} /></Halang>
      {n > 0 ? <g transform={`translate(540 1540) scale(${1 + getar(f, Math.round(t0 + henti[n - 1][0] * lama), 0.12)})`}><rect x={-330} y={-66} width={660} height={118} rx={30} fill={K} /><Tx y={16} s={56} w="#fff">{`1 perjalanan, ${n} toko`}</Tx></g> : null}
      <Label y={1800} teks="Kota simulasi: ilustrasi" s={26} />
      <Di pr={pr} di={[-1.6, -7.45, 0]} tinggi={1.5} set="kota"><Tn f={f} p={{ mood: [[0, "senang"], [m("efisien") + 150, "gembira"]], lihat: 0.6, lihatY: -0.5, kanan: [235, -50 + Math.sin(f * 0.2) * 14] }} /></Di>
    </>
  );
};
/* ---------- warung sebelah ---------- */
const Pak: React.FC<P & { id: string }> = ({ f, pr, id }) => {
  const g = pr([-9.3, -0.13, 1.23]); const h = pr([-5.3, -0.13, 1.23]); const G = m("galon"); const L = f >= G;
  return (
    <>
      <defs><clipPath id={id}>{g && h ? <path d={`M${g[0]} -200H${h[0]}V${h[1]}L${g[0]} ${g[1]}Z`} /> : null}</clipPath></defs>
      <g clipPath={`url(#${id})`}><Di pr={pr} di={[-7.25, 0.55, 0.42]} tinggi={2.02} set="warung" bayang={0}>
        <Or b={PAK} f={f} suara p={{ mood: [[0, "senang"], [m("warung") + 60, "kaget"], [G - 8, "datar"], [G + 44, "senang"]], lihat: L ? 0.3 : 0.6, tengok: Math.sin(f * 0.1) * 3, kiri: { x: -74, y: 96, bentuk: "rileks" }, kanan: L ? { x: 116, y: 26 + Math.sin(f * 0.24) * 8, bentuk: "buka", putar: 0 } : { x: 74, y: 96, bentuk: "rileks" } }} />
      </Di></g>
    </>
  );
};
export const Warung: React.FC<P> = (q) => {
  const { f, s, pr } = q; const t = kata("warung", "warung"); const u = kata("warung", "dua puluh");
  return (
    <>
      <Pak {...q} id="konter" />
      <Cap pr={pr} di={[-7.3, -0.6, 3.35]} f={f} t={t} teks="1 CABANG" warna="#FFD23F" s={0.95} />
      <Di pr={pr} di={[kf(f, [[s.f0, -3.0], [s.f0 + 50, -4.75]]), -3.9, 0.15]} tinggi={1.6} set="warung" naik={f < s.f0 + 50 ? Math.abs(Math.sin(f * 0.42)) * 0.04 : 0}>
        <Tn f={f} p={{ mood: [[0, "pikir"], [u, "gembira"]], langkah: f < s.f0 + 50 ? f * 0.42 : undefined, lihat: -0.8, kiri: f > t ? [-240, -40 + Math.sin(f * 0.22) * 12] : [-205, 92], kanan: f > u ? [230, -120 + Math.sin(f * 0.4) * 20] : [205, 92] }} />
      </Di>
    </>
  );
};
export const Galon: React.FC<P> = (q) => {
  const { f, pr } = q; const g = pr([-5.95, -0.75, 0.42]); const t = kata("galon", "beli galon");
  return (
    <>
      <Pak {...q} id="konter2" />
      {g && f >= t ? <g><circle cx={g[0]} cy={g[1]} r={150 * pop(f, t)} fill="none" stroke="#FFD23F" strokeWidth={14} strokeDasharray="44 24" transform={`rotate(${f * 1.5} ${g[0]} ${g[1]})`} /></g> : null}
    </>
  );
};
/* ---------- penutup: kepala kalkulator berasap ---------- */
const Kalkulator: React.FC<{ f: number; t: number }> = ({ f, t }) => {
  const TB = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", "0", ".", "="]; const l = f - t; const layarT = l < 18 ? "24.000" : l < 32 ? "÷ galon" : l < 46 ? "= ???" : "EROR";
  return (
    <g transform="translate(0 -262)">
      {[14, 9, 5].map((o) => <rect key={o} x={-168 + o} y={-186 + o * 0.6} width={336} height={356} rx={46} fill={o > 8 ? "#A5400F" : "#C95718"} />)}
      <rect x={-168} y={-186} width={336} height={356} rx={46} fill="#FB8C3F" /><rect x={-134} y={-156} width={268} height={128} rx={20} fill={K} /><rect x={-124} y={-146} width={248} height={108} rx={14} fill={l > 45 && f % 8 < 4 ? "#FF7A6B" : "#BFE8C4"} />
      {l < 46 ? <><ellipse cx={-84} cy={-112} rx={11} ry={14} fill={K} /><ellipse cx={-40} cy={-112} rx={11} ry={14} fill={K} /></> : <path d="M-96 -124l22 22M-74 -124l-22 22M-52 -124l22 22M-30 -124l-22 22" stroke={K} strokeWidth={8} strokeLinecap="round" />}
      <Tx x={112} y={-58} s={46} a="end">{layarT}</Tx>
      {TB.map((x, i) => { const tk = Math.floor(l / 3) % 16 === (i * 7) % 16 && l < 46; return <g key={i} transform={`translate(${-108 + (i % 4) * 72} ${8 + Math.floor(i / 4) * 40 + (tk ? 4 : 0)})`}><rect x={-30} y={-16} width={60} height={33} rx={10} fill={i % 4 === 3 ? "#D81828" : "#FFF1DC"} stroke="#A5400F" strokeWidth={4} /><Tx y={11} s={27} w={i % 4 === 3 ? "#fff" : K}>{x}</Tx></g>; })}
    </g>
  );
};
export const Fair: React.FC<P> = ({ f, s, pr }) => {
  const t = m("fair") + 32; const L = f - t; const p = pr([-3.4, -3.4, 0.15]); const jadi = L >= 0; const gt = jadi ? Math.sin(f * 2.1) * Math.min(5, L * 0.12) : 0;
  return (
    <>
      <Di pr={pr} di={[-3.4, -3.4, 0.15]} tinggi={1.5} set="warung" putar={gt}>
        {jadi ? <><path d="M-46 -90L-50 -16M46 -90L50 -16" stroke="#B8480F" strokeWidth={27} strokeLinecap="round" /><path d="M-90 0q-2 -42 33 -42t33 42zM24 0q-2 -42 33 -42t33 42z" fill="#2B2438" /><path d="M-164 -230Q-220 -190 -206 -130M164 -230Q220 -190 206 -130" stroke="#B8480F" strokeWidth={27} fill="none" strokeLinecap="round" /><circle cx={-206} cy={-122} r={26} fill="#FFDCB0" /><circle cx={206} cy={-122} r={26} fill="#FFDCB0" /><Kalkulator f={f} t={t} /></> : <Tn f={f} p={{ mood: [[0, "datar"], [m("fair") + 22, "pikir"]], lihat: kf(f, [[s.f0, -0.6], [m("fair") - 2, -0.6], [m("fair") + 5, 0]]), miring: getar(f, m("fair"), 5, 0.4, 0.09), lihatY: f > m("fair") && f < m("fair") + 14 ? 0.6 : 0 }} />}
      </Di>
      {p && L >= 0 && L < 16 ? <Hantam l={L} x={p[0]} y={p[1] - p[2] * 0.8} s={1.7} /> : null}
      {p && L > 26 ? Array.from({ length: 9 }, (_, i) => { const u = (((f - t - 26) * 0.024 + i / 9) % 1); const mulai = (L - 26) * 0.024 + i / 9 >= 1 || i === 0 || L > 40; return mulai ? <circle key={i} cx={p[0] + Math.sin(i * 2.3 + u * 4) * 60 * (0.6 + u)} cy={p[1] - p[2] * 1.28 - u * 430} r={(26 + u * 84)} fill={i % 2 ? "#D8D4E2" : "#B9B3C8"} opacity={0.72 * Math.sin(Math.min(1, u * 1.15) * Math.PI)} /> : null; }) : null}
      {p && L > 45 ? <Asap l={L - 45} x={p[0]} y={p[1] - p[2] * 1.2} s={1.1} /> : null}
    </>
  );
};
export const Penutup: React.FC<{ l: number }> = ({ l }) => {
  const q = naik(l, 6, 12, lepas); const b = pop(l, 16);
  return (
    <g><rect width={1080} height={1920} fill="#0B0D22" opacity={0.74 * naik(l, 0, 8)} />
      <g transform={`translate(540 ${760 - (1 - q) * 500}) rotate(-4)`}><rect x={-430} y={-170} width={860} height={420} rx={56} fill={K} /><rect x={-414} y={-154} width={828} height={388} rx={44} fill="#FB8C3F" /><Tx y={20} s={170} w="#fff" tepi={30}>LHO,</Tx><Tx y={176} s={150} w="#FFD23F" tepi={28}>KOK GITU?</Tx></g>
      {b > 0 ? <g transform={`translate(540 1130) scale(${b})`}><Tx s={54} w="#fff">Toko apa yang paling dekat</Tx><Tx y={70} s={54} w="#fff">dari rumahmu?</Tx></g> : null}
    </g>
  );
};
export { TUTUP };
