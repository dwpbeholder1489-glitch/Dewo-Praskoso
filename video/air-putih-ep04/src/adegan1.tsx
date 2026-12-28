import React from "react";
import { Bd, Gb } from "./benda";
import { Asap, GarisPusat, Hantam, KilatLayar, Konfeti, Sinar } from "./fx";
import { Di, Pr } from "./gaya3d";
import { V3 } from "./jalur";
import { BARIS, m } from "./naskah";
import { Cap, Label, layar, Or, P, pop, Tn } from "./pemain";
import { BOCAH, IBU, KAKEK, MAS } from "./tokoh";
import { getar, kf, lepas, naik } from "./waktu";

export const K = "#10143A";
export const Tx: React.FC<{ x?: number; y?: number; s: number; w?: string; a?: "start" | "middle" | "end"; tepi?: number; children: React.ReactNode }> = ({ x = 0, y = 0, s, w = K, a = "middle", tepi = 0, children }) => <text x={x} y={y} fontFamily="Jakarta" fontWeight={800} fontSize={s} textAnchor={a} fill={w} stroke={tepi ? K : undefined} strokeWidth={tepi || undefined} strokeLinejoin="round" paintOrder="stroke" letterSpacing={-s * 0.03}>{children}</text>;
/** kapan sebuah kata diucapkan (perkiraan menurut panjang kalimat) */
export const kata = (id: string, k: string) => { const b = BARIS.find((x) => x.id === id)!; const t = b.teks.replace(/\*/g, ""); const i = t.indexOf(k); if (i < 0) throw new Error(`${id}: ${k}`); return Math.round(b.mulai + (i / t.length) * (b.akhir - b.mulai - 9)); };
/** hanya bagian di ATAS garis a–b (mis. tepi meja kasir) yang terlihat: tokoh berdiri di belakangnya */
export const DiBalik: React.FC<{ pr: Pr; a: V3; b: V3; id: string; children: React.ReactNode }> = ({ pr, a, b, id, children }) => {
  const [p, q] = [pr(a), pr(b)]; if (!p || !q) return null;
  const g = (q[1] - p[1]) / (q[0] - p[0] || 1); const y = (x: number) => p[1] + g * (x - p[0]);
  return <g><clipPath id={id}><path d={`M-600 -900H1700V${y(1700)}L-600 ${y(-600)}Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>;
};
export const Keringat: React.FC<{ f: number; x: number; y: number; n?: number }> = ({ f, x, y, n = 3 }) => <g>{Array.from({ length: n }, (_, i) => { const t = ((f + i * 9) % 26) / 26; return <path key={i} transform={`translate(${x + (i - (n - 1) / 2) * 70 + (i - 1) * t * 40} ${y - Math.sin(t * Math.PI) * 60 + t * 90}) scale(${1 - t * 0.4})`} d="M0 -26Q20 4 0 14Q-20 4 0 -26Z" fill="#8FDCFF" stroke="#2C86C4" strokeWidth={5} />; })}</g>;
const Q: React.FC<P & { di: V3; h?: number; id: string; n?: string }> = () => null; void Q;

/* ---------- 1. gelas di meja ---------- */
const GELAS: V3 = [0.12, -1.5, 0.545];
export const Meja: React.FC<P> = ({ f, pr }) => {
  const t = m("eh"); const g = getar(f, 6, 7, 0.8, 0.09) + getar(f, t - 6, 9); const nong = pop(f, t - 8, 10);
  const p = pr([GELAS[0], GELAS[1], 0.95]);
  return (
    <>
      {nong > 0 ? <Di pr={pr} di={[-0.34, -1.62, 0.545]} tinggi={0.95 * nong} set="ruang" naik={Math.max(0, 0.22 * Math.sin(naik(f, t - 8, 14, (x) => x) * Math.PI))}>
        <Tn f={f} p={{ mood: [[0, "kaget"], [t + 26, "pikir"], [m("pernah") + 24, "senang"]], lihat: f < m("pernah") ? 0.9 : kf(f, [[m("pernah"), 0.9], [m("pernah") + 10, 0]]), lihatY: 0.2, kiri: [-225, 70], kanan: f < m("pernah") ? [235, 20] : [225, -60 + Math.sin(f * 0.35) * 26], seru: f < t + 22 ? 1 : 0, gepeng: getar(f, t + 6, 0.16) }} />
      </Di> : null}
      <Bd pr={pr} di={GELAS} n="gelas" h={0.33} rot={g * 0.5} s={1 + getar(f, 3, 0.06)} />
      {p && f < t ? <g opacity={0.9}>{[0, 1, 2].map((i) => { const u = ((f + i * 14) % 42) / 42; return <path key={i} transform={`translate(${p[0] + 150 + i * 46} ${p[1] - 90 + i * 60}) rotate(${u * 90}) scale(${Math.sin(u * Math.PI) * 1.3})`} d="M0 -34L8 -8L34 0L8 8L0 34L-8 8L-34 0L-8 -8Z" fill="#fff" />; })}</g> : null}
      {f < 30 ? <rect width={1080} height={1920} fill="#0B0D22" opacity={1 - naik(f, 0, 9)} /> : null}
    </>
  );
};
export const Gratis: React.FC<P> = ({ f, s, pr }) => {
  const b = kata("bisnis", "bisnis besar"), g = kata("gratis", "gratis"), n = pop(f, b); const p = pr([0.42, -1.5, 1.15]);
  const kota = [0.5, 0.8, 0.62, 1, 0.74, 0.9];
  return (
    <>
      {n > 0 && f < g - 4 && p ? <g transform={`translate(${p[0]} ${p[1] + 40}) scale(${n * 0.95})`}>
        <path d="M-300 24Q-330 -60 -250 -90Q-250 -190 -140 -190Q-90 -300 50 -270Q170 -330 230 -220Q330 -200 310 -100Q360 -20 280 30Q0 70 -300 24Z" fill="#fff" stroke={K} strokeWidth={12} />
        {kota.map((h, i) => { const q = pop(f, b + 6 + i * 4); return <g key={i} transform={`translate(${-210 + i * 84} 10) scale(1 ${q})`}><rect x={-36} y={-230 * h} width={72} height={230 * h} rx={6} fill={["#2E8FD8", "#FFB02E", "#E4572E", "#1B8A5A", "#7A5BD0", "#D83A6B"][i]} stroke={K} strokeWidth={6} />{Array.from({ length: Math.floor(h * 5) }, (_, j) => <path key={j} d={`M-20 ${-28 - j * 38}h14m12 0h14`} stroke="#FFF3B8" strokeWidth={14} />)}</g>; })}
        <circle cx={-330} cy={110} r={20} fill="#fff" stroke={K} strokeWidth={9} /><circle cx={-372} cy={156} r={11} fill="#fff" stroke={K} strokeWidth={8} />
      </g> : null}
      <Di pr={pr} di={[-0.42, -1.6, 0.545]} tinggi={1.0} set="ruang">
        <Tn f={f} p={{ mood: [[0, "pikir"], [b, "gembira"], [m("gratis") + 6, "pikir"], [g - 2, "kaget"]], lihat: f > m("gratis") && f < g ? 0.8 : 0.4, lihatY: f < m("gratis") ? -0.7 : 0.3, kiri: f > g ? [-245, -120] : [-215, 80], kanan: f > g ? [245, -120] : [222, 20 + Math.sin(f * 0.2) * 14] }} />
      </Di>
      <Bd pr={pr} di={[0.32, -1.5, 0.545]} n="gelas" h={0.33} s={1 + getar(f, g, 0.12)} rot={getar(f, g, 7)} />
      {f >= g ? <Cap pr={pr} di={[0.36, -1.5, 1.16]} f={f} t={g} teks="Rp0" warna="#8CFFB0" s={1.7} /> : null}
      <KilatLayar l={f - s.f0} kuat={0.35} />
    </>
  );
};
export const Emas: React.FC<P> = ({ f, s, pr }) => {
  const t = kata("emas", "emas"); const e = f >= t - 3; const p = pr([0.12, -1.5, 0.72]);
  return (
    <>
      {e && p ? <g opacity={naik(f, t - 3, 6)}><Sinar f={f} x={p[0]} y={p[1]} a="#FFD23F" b="#FFD23F00" n={16} op={0.55} laju={1.4} /></g> : null}
      <Di pr={pr} di={[-0.36, -1.6, 0.545]} tinggi={1.0} set="ruang"><Tn f={f} p={{ mood: [[0, "datar"], [t - 2, "kaget"]], lihat: 0.9, lihatY: 0.3, kanan: [225, 30], kiri: e ? [-235, -100] : [-215, 90], seru: e ? 1 : 0 }} /></Di>
      <Bd pr={pr} di={[0.16, -1.5, 0.545]} n="gelas" h={0.36} s={1 + getar(f, t, 0.18)} saring={e ? "sepia(1) saturate(5) hue-rotate(-8deg) brightness(1.12)" : undefined} />
      {e && p ? <Hantam l={f - t} x={p[0]} y={p[1]} s={1.3} warna="#FFE27A" tepi="#F2A81D" /> : null}
      {e ? <Cap pr={pr} di={[0.36, -1.5, 1.08]} f={f} t={t + 8} teks="BUKAN!" warna="#FF6B5E" s={1.35} /> : null}
      <KilatLayar l={f - s.f0} kuat={0.25} />
    </>
  );
};
/* ---------- 2. kios ---------- */
const KASIR: [V3, V3] = [[-1.8, -0.43, 1.14], [1.8, -0.43, 1.14]];
const Penjual: React.FC<P & { p: React.ComponentProps<typeof Tn>["p"]; x?: number; naikT?: number }> = ({ f, pr, p, x = 0, naikT = 0 }) => (
  <DiBalik pr={pr} a={KASIR[0]} b={KASIR[1]} id="kasir"><Di pr={pr} di={[x, 0.45, 0.26]} tinggi={1.95} set="kios" naik={naikT} bayang={0}><Tn f={f} p={p} /></Di></DiBalik>
);
export const Coba: React.FC<P> = (q) => {
  const { f, s, pr } = q; const t = s.f0 + 16; const j = m("jual"); const h = 0.9 * Math.sin(naik(f, t, 16, (x) => x) * Math.PI);
  return (
    <>
      {f >= t ? <Penjual {...q} naikT={h - (f < t + 8 ? 1.6 * (1 - naik(f, t, 8)) : 0)} p={{ mood: [[0, "gembira"], [j - 4, "senang"]], lihat: 0, kiri: f > j ? [-240, -150 + Math.sin(f * 0.5) * 40] : [-220, 60], kanan: f > j ? [240, -150 - Math.sin(f * 0.5) * 40] : [220, 60], gepeng: getar(f, t + 16, 0.15) }} /> : null}
      {[-1.5, 1.5].map((x, i) => { const p = pr([x, -0.9, 2.2]); return p ? <Asap key={i} l={f - s.f0 - 2 - i * 3} x={p[0]} y={p[1]} s={1.5} /> : null; })}
      <Konfeti l={f - j} n={70} y={1150} kuat={0.9} benih="kios" />
      <Bd pr={pr} di={[-0.75, -0.3, 1.14]} n="gelas" h={0.32} rot={getar(f, j + 20, 6)} />
      <Label y={1800} teks="Harga di video ini hanya ilustrasi" s={26} /><KilatLayar l={f - s.f0} kuat={0.6} />
    </>
  );
};
export const Ribu: React.FC<P> = (q) => {
  const { f, pr } = q; const r = m("ribu");
  return (
    <>
      <Penjual {...q} x={0.45} p={{ mood: [[0, "senang"], [r - 2, "gembira"]], lihat: -0.7, kiri: f >= r ? [-240, -80] : [-215, 60], kanan: [215, 60] }} />
      <Bd pr={pr} di={[-0.35, -0.3, 1.14]} n="gelas" h={0.32} />
      <Di pr={pr} di={[-1.15, -1.45, 0.14]} tinggi={1.72} set="kios"><Or b={MAS} f={f} suara="P" p={{ mood: [[0, "senang"], [r + 8, "curiga"]], lihat: 0.9, kanan: { x: 120, y: 10, bentuk: "tunjuk", arah: -20 } }} /></Di>
      {f >= r ? <Cap pr={pr} di={[0.45, 0.45, 2.5]} f={f} t={r} teks="Rp5.000" warna="#FFD23F" s={1.5} /> : null}
    </>
  );
};
export const Hah: React.FC<P> = ({ f, s, pr }) => {
  const h = m("hah"); return (
    <>
      <GarisPusat f={f} x={540} y={880} kuat={0.85} dalam={440} />
      <Di pr={pr} di={[-0.95, -1.45, 0.14]} tinggi={1.72} set="kios"><Or b={MAS} f={f} suara="P" p={{ mood: [[0, "curiga"], [h - 1, "kaget"]], lihat: 0.2, tengok: getar(f, h, 16), kiri: { x: -150, y: -30, bentuk: "buka" }, kanan: { x: 150, y: -30, bentuk: "buka" }, gepeng: getar(f, h, -0.2) }} /></Di>
      <KilatLayar l={f - s.f0} kuat={0.8} />
    </>
  );
};
const Sertifikat: React.FC = () => <g><rect x={-190} y={-140} width={380} height={280} rx={10} fill="#FFF8E3" stroke={K} strokeWidth={9} /><rect x={-168} y={-118} width={336} height={236} fill="none" stroke="#D9A441" strokeWidth={9} /><Tx y={-62} s={40} w="#8A5A1E">SERTIFIKAT</Tx><Tx y={-22} s={29}>KEASLIAN AIR</Tx><Tx y={62} s={86} w="#0E6BB8">H₂O</Tx><circle cx={128} cy={78} r={36} fill="#E0342B" stroke={K} strokeWidth={6} /><path d="M112 78l12 13l22 -25" stroke="#fff" strokeWidth={9} fill="none" /></g>;
export const Iya: React.FC<P> = (q) => {
  const { f, pr } = q; const t = kata("iya", "sertifikat"); const z = pop(f, t - 5, 12); const p = pr([0.35, 0.2, 1.32]);
  return (
    <>
      <Penjual {...q} x={0.35} p={{ mood: [[0, "datar"], [t - 6, "gembira"], [t + 50, "senang"]], lihat: f < t ? -0.5 : 0, kiri: z > 0 ? [-190, 20] : [-215, 60], kanan: z > 0 ? [190, 20] : [215, 60] }} />
      <Bd pr={pr} di={[-0.5, -0.3, 1.14]} n="gelas" h={0.32} />
      {z > 0 && p ? <g transform={`translate(${p[0]} ${p[1]}) scale(${z * 1.18}) rotate(${-4 + getar(f, t + 4, 10)})`}><Sertifikat />{[0, 1, 2, 3].map((i) => { const u = ((f * 1.3 + i * 11) % 36) / 36; return <path key={i} transform={`translate(${[-200, 190, 170, -170][i]} ${[-140, -120, 130, 120][i]}) scale(${Math.sin(u * Math.PI)}) rotate(${u * 80})`} d="M0 -46L10 -10L46 0L10 10L0 46L-10 10L-46 0L-10 -10Z" fill="#FFE27A" />; })}</g> : null}
    </>
  );
};
export const Krisis: React.FC<P> = ({ f, s, pr }) => {
  const h = m("krisis"), g = kata("krisis", "krisis"); const lari = kf(f, [[s.f0, -0.6], [h + 10, 5.2]], (x) => x); const gl = kf(f, [[h - 10, -4.5], [s.f1, 4.8]], (x) => x);
  const pg = pr([gl, -2.6, 0.38 + Math.abs(Math.sin(f * 0.16)) * 0.35]); const u = naik(f, g - 6, 26); const q = pop(f, g - 14); const p = pr([1.75, -0.6, 2.6]);
  return (
    <>
      {f < h + 10 ? <Di pr={pr} di={[lari, -2.3, 0.14]} tinggi={1.72} set="kios" naik={Math.abs(Math.sin(f * 0.5)) * 0.08}><Or b={MAS} f={f} p={{ mood: [[0, "kaget"]], lihat: 1, condong: 12, langkah: f * 0.55, kiri: { x: -90, y: 40 }, kanan: { x: 110, y: 30 } }} /></Di> : null}
      <Di pr={pr} di={[0.1, -1.55, 0.14]} tinggi={1.6} set="kios"><Tn f={f} p={{ mood: [[0, "kaget"], [h - 4, "cemas"], [g, "datar"]], lihat: f < h ? 0.9 : kf(f, [[h, 0.9], [h + 16, 0]]), kiri: [-190, 125], kanan: [190, 125], rambut: f > h ? -28 + Math.sin(f * 0.1) * 5 : 0, gepeng: 0.1 * naik(f, h, 20) }} /></Di>
      {pg ? <g transform={`translate(${pg[0]} ${pg[1]}) rotate(${gl * 160}) scale(${pg[2] / 260})`} stroke="#8A5F2C" strokeWidth={9} fill="none"><circle r={72} />{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} rx={72} ry={24 + i * 7} transform={`rotate(${i * 31})`} />)}</g> : null}
      {q > 0 && p ? <g transform={`translate(${Math.min(850, p[0])} ${p[1] - 60}) scale(${q * 0.95}) rotate(4)`}><rect x={-190} y={-150} width={380} height={300} rx={24} fill="#fff" stroke={K} strokeWidth={11} /><Tx y={-92} s={38}>PENJUALAN</Tx><path d="M-150 -60V112H156" stroke={K} strokeWidth={8} fill="none" /><path d="M-140 -40L-80 -10L-30 -30L30 50L70 30L130 100" stroke="#E0342B" strokeWidth={16} fill="none" strokeLinejoin="round" strokeDasharray={420} strokeDashoffset={420 * (1 - u)} />{u > 0.95 ? <path d="M142 112L96 104L130 66Z" fill="#E0342B" /> : null}</g> : null}
      <Label y={1800} teks="Angka simulasi" s={26} />
    </>
  );
};
/* ---------- 3. kapan orang mau membayar ---------- */
export const Rumah: React.FC<P> = ({ f, pr }) => {
  const t = kata("rumah", "di rumahnya"); return (
    <>
      <Di pr={pr} di={[-1.7, 0.9, 0.0]} tinggi={1.62} set="ruang"><Or b={IBU} f={f} p={{ mood: [[0, "senang"], [m("rumah") + 20, "gembira"]], lihat: 0.5, lihatY: 0.3, kanan: { x: 92, y: 50 + Math.sin(f * 0.12) * 10, bentuk: "genggam", benda: <g transform="translate(0 40)"><Gb n="gelas" h={104} /></g>, bendaDepan: true } }} /></Di>
      <Di pr={pr} di={[-0.35, -0.2, 0]} tinggi={1.45} set="ruang" naik={0.9 * (1 - naik(f, m("tunggu") - 8, 9))}><Tn f={f} p={{ mood: [[0, "kaget"], [m("rumah"), "pikir"]], lihat: f < m("rumah") ? 0 : -0.7, kiri: f < m("rumah") + 6 ? [-225, -140] : [-240, 0], kanan: [220, 60], seru: f < m("rumah") ? 1 : 0, gepeng: getar(f, m("tunggu") + 1, 0.2) }} /></Di>
      <Cap pr={pr} di={[-1.7, 0.9, 1.95]} f={f} t={t} teks="GRATIS" warna="#8CFFB0" s={1.3} />
    </>
  );
};
export const Halte: React.FC<P> = ({ f, pr }) => (
  <>
    <Di pr={pr} di={[-9.9, -0.35, 0.14]} tinggi={1.62} set="terik"><Or b={KAKEK} f={f} p={{ mood: [[0, "lelah"]], lihat: 0.3, kanan: { x: 84, y: 6 + Math.sin(f * 0.6) * 20, bentuk: "genggam", benda: <path d="M-8 30V0Q-80 -30 -50 -86Q0 -120 50 -86Q80 -30 8 0V30Z" fill="#E8B04A" stroke={K} strokeWidth={6} /> } }} /></Di>
    <Di pr={pr} di={[-8.25, -0.7, 0.14]} tinggi={1.55} set="terik"><Tn f={f} p={{ mood: [[0, "cemas"]], lihat: Math.sin(f * 0.12) * 0.7, lihatY: -0.4, kiri: [-200, 110], kanan: [150, -190 + Math.sin(f * 0.4) * 14], rambut: -14 + Math.sin(f * 0.2) * 8 }} /><g transform="translate(0 -470)"><Keringat f={f} x={0} y={0} /></g></Di>
    <Panas f={f} />
  </>
);
export const Panas: React.FC<{ f: number }> = ({ f }) => <g opacity={0.5}>{[0, 1, 2, 3].map((i) => { const y = 1650 - ((f * 5 + i * 170) % 680); return <path key={i} d={`M${-40} ${y}${Array.from({ length: 12 }, (_, j) => `q25 ${j % 2 ? 22 : -22} 50 0t50 0`).join("")}`} stroke="#FFF3C8" strokeWidth={5} fill="none" opacity={0.5 * Math.sin(((1650 - y) / 680) * Math.PI)} />; })}</g>;
export const Kerja: React.FC<P> = ({ f, pr }) => (
  <>
    <Di pr={pr} di={[-0.75, -0.9, 0.14]} tinggi={1.75} set="terik"><Or b={{ ...MAS, baju: "#F08A24", bajuT: "#C4661A", bajuK: "#FFB05C" }} f={f} p={{ mood: [[0, "lelah"]], lihat: 0.4, naik: -8, kanan: { x: 118, y: 30 + Math.sin(f * 0.5) * 60, bentuk: "genggam", benda: <g><path d="M0 70V-150" stroke="#8A5A2E" strokeWidth={15} /><path d="M-34 -150H34L26 -230Q0 -246 -26 -230Z" fill="#AEB6C2" stroke={K} strokeWidth={7} /></g> } }} /><g transform="translate(0 -500)"><path d="M-104 24Q-104 -72 0 -78Q104 -72 104 24Z" fill="#FFD23F" stroke={K} strokeWidth={8} /><path d="M-124 20H124V40H-124Z" fill="#F2A81D" stroke={K} strokeWidth={8} /></g></Di>
    <Di pr={pr} di={[0.85, -1.2, 0.14]} tinggi={1.4} set="terik"><Tn f={f} p={{ mood: [[0, "cemas"]], lihat: -0.4, kiri: [-120, -215], kanan: [120, -215] }} /><g transform="translate(0 -560)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-130 + (i % 2) * 12} y={-i * 52} width={250} height={48} rx={6} fill="#C25A40" stroke={K} strokeWidth={6} transform={`rotate(${Math.sin(f * 0.3) * (i + 1) * 0.7})`} />)}</g><Keringat f={f} x={0} y={-420} /></Di>
    <Panas f={f} />
  </>
);
export const Pergi: React.FC<P> = ({ f, s, pr }) => {
  const l = f - s.f0; const x = kf(l, [[0, 8.0], [s.f1 - s.f0, 10.9]], (q) => q); return (
    <>
      <Di pr={pr} di={[x + 1.5, -0.5, 0.14]} tinggi={1.25} set="terik" naik={Math.abs(Math.sin(f * 0.4)) * 0.07}><Or b={BOCAH} f={f} p={{ mood: [[0, "cemas"]], lihat: 0.8, langkah: f * 0.4 }} /></Di>
      <Di pr={pr} di={[x, -1.3, 0.14]} tinggi={1.6} set="terik" naik={Math.abs(Math.sin(f * 0.42)) * 0.09}><g transform="translate(-190 -60)"><rect x={-90} y={-170} width={150} height={200} rx={20} fill="#C4472E" stroke={K} strokeWidth={8} /><path d="M-50 -170V-270H16V-170" stroke={K} strokeWidth={9} fill="none" /><path d="M-90 -110H60M-90 -40H60" stroke="#8E2F1E" strokeWidth={10} /><circle cx={-64} cy={40} r={14} fill={K} /><circle cx={34} cy={40} r={14} fill={K} /></g><Tn f={f} p={{ mood: [[0, "cemas"]], lihat: 0.9, langkah: f * 0.42, kiri: [-190, -20], kanan: [225, 30 + Math.sin(f * 0.42) * 40], miring: 6 }} /></Di>
      <Panas f={f} />
    </>
  );
};
export const Haus: React.FC<P> = ({ f, s, pr }) => {
  const t = kata("haus", "tiba-tiba"), a = kata("haus", "nggak punya"); const l = naik(f, a - 4, 40); const p = pr([-7.9, -1.2, 0.3]);
  return (
    <>
      {p ? <g opacity={0.85}><ellipse cx={0} cy={0} rx={0} ry={0} /></g> : null}
      <Di pr={pr} di={[-9, -1.0, 0.14]} tinggi={1.6} set="terik"><g transform={`scale(${1 + l * 0.16} ${1 - l * 0.38})`}><Tn f={f} p={{ mood: [[0, "datar"], [t, "kaget"], [a, "cemas"]], lihat: 0, lihatY: f > a ? -0.8 : 0, kiri: f < a ? [-70, -200] : [-225, 120], kanan: f < a ? [70, -200] : [225, 120], rambut: f > a ? -40 : Math.sin(f * 0.5) * 12, gepeng: getar(f, t, 0.15) }} /></g><g transform="translate(0 -430)"><Keringat f={f} x={0} y={0} n={5} /></g></Di>
      {f >= t && f < a ? <GarisPusat f={f} x={540} y={900} kuat={0.6} warna="#FFE27A" dalam={470} /> : null}
      {f >= a ? <Cap pr={pr} di={[-9, -1.0, 1.75]} f={f} t={a + 12} teks="AIR…" warna="#8FDCFF" s={1.5} /> : null}
      <Panas f={f} /><KilatLayar l={f - s.f0} kuat={0.4} />
    </>
  );
};
/* ---------- 4. studio: kapan & di mana, gelas → botol ---------- */
const ATAS = 0.62;
export const Nah: React.FC<P> = ({ f, s, pr }) => {
  const n = m("nah"), b = kata("nah", "bukan"), t = m("masalah"); const p = pr([0, 0, 1.5]); const x = pop(f, b, 9);
  return (
    <>
      {p ? <Sinar f={f} x={p[0]} y={p[1]} a="#8FDCFF" b="#8FDCFF00" n={18} op={0.22} laju={0.6} /> : null}
      <Bd pr={pr} di={[0.1, 0.1, ATAS]} n="gelas" h={1.75} s={(1 - naik(f, t - 2, 12)) * (1 + getar(f, s.f0 + 6, 0.12))} rot={getar(f, b, 6)} />
      {x > 0 && f < t + 4 && p ? <g transform={`translate(${p[0] + 20} ${p[1]}) scale(${x * (1 - naik(f, t - 2, 8))})`}><path d="M-190 -190L190 190M190 -190L-190 190" stroke="#fff" strokeWidth={86} strokeLinecap="round" /><path d="M-190 -190L190 190M190 -190L-190 190" stroke="#E0202F" strokeWidth={56} strokeLinecap="round" /></g> : null}
      <Di pr={pr} di={[-0.95, -1.15, 0.26]} tinggi={1.6} set="studio" naik={Math.max(0, 0.5 * Math.sin(naik(f, n - 4, 14, (q) => q) * Math.PI))}><Tn f={f} p={{ mood: [[0, "gembira"], [b, "datar"], [t - 4, "pikir"]], lihat: f > t ? 0 : 0.6, seru: f < b ? 1 : 0, kiri: f < b ? [-235, -160] : [-215, 80], kanan: f > t ? [120, -30] : [240, -70], gepeng: getar(f, n + 10, 0.16) }} /></Di>
      <KilatLayar l={f - s.f0} kuat={0.5} />
    </>
  );
};
export const Kapan: React.FC<P> = ({ f, pr }) => {
  const a = m("kapan"), b = kata("kapan", "di mana"); const [p, q] = [pop(f, a, 10), pop(f, b, 10)];
  return (
    <>
      <g transform={`translate(300 ${900 + Math.sin(f * 0.1) * 12}) scale(${p}) rotate(${-7 + getar(f, a + 6, 9)})`}><circle r={190} fill="#fff" stroke={K} strokeWidth={16} /><circle r={160} fill="#FFE9A8" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -146V-122" stroke={K} strokeWidth={9} transform={`rotate(${i * 30})`} />)}<path d="M0 0V-84" stroke={K} strokeWidth={18} strokeLinecap="round" transform={`rotate(${f * 2})`} /><path d="M0 0V-118" stroke="#E0342B" strokeWidth={11} strokeLinecap="round" transform={`rotate(${f * 24})`} /><circle r={15} fill={K} /></g>
      <g transform={`translate(790 ${900 + Math.sin(f * 0.1 + 2) * 12}) scale(${q}) rotate(${6 + getar(f, b + 6, 9)})`}><path d="M0 230C-60 120 -160 60 -160 -50A160 160 0 0 1 160 -50C160 60 60 120 0 230Z" fill="#E0342B" stroke={K} strokeWidth={16} /><circle cy={-50} r={68} fill="#fff" stroke={K} strokeWidth={10} /></g>
      <Di pr={pr} di={[0, -0.7, ATAS]} tinggi={1.55} set="studio"><Tn f={f} p={{ mood: [[0, "gembira"]], lihat: f < b ? -0.7 : 0.7, lihatY: -0.6, kiri: [-240, f < b ? -170 : 30], kanan: [240, f < b ? 30 : -170], gepeng: getar(f, b, 0.1) }} /></Di>
    </>
  );
};
export const Kemas: React.FC<P> = ({ f, s, pr }) => {
  const b = m("bayang"), t = kata("kemas", "membuat"), d = kata("kemas", "dipercaya"), z = kata("kemas", "praktis"); const p = pr([0, 0, 1.6]); const mati = f >= b + 4 && f < b + 26;
  return (
    <>
      {p ? <Sinar f={f} x={p[0]} y={p[1]} a="#fff" b="#ffffff00" n={20} op={f > t ? 0.22 : 0} laju={0.8} /> : null}
      <Bd pr={pr} di={[0.2, 0.1, ATAS]} n="gelas" h={1.7} s={f < t ? 1 + getar(f, s.f0 + 4, 0.1) : 1 - naik(f, t, 6)} rot={f < t ? getar(f, t - 16, 12, 1.2, 0.02) : 0} />
      {f >= t + 3 ? <Bd pr={pr} di={[0.2, 0.1, ATAS]} n="polos" h={2.35} s={pop(f, t + 3, 12)} putar={0.5 + (f - t) / 46} naik={0.12 + Math.sin(f * 0.12) * 0.05} /> : null}
      {p ? <Hantam l={f - t - 2} x={p[0]} y={p[1]} s={1.7} warna="#BFEFFF" tepi="#2E8FD8" /> : null}
      <Di pr={pr} di={[-0.92, -1.15, 0.26]} tinggi={1.45} set="studio"><Tn f={f} p={{ mood: [[0, "pikir"], [t + 2, "kaget"], [t + 30, "gembira"]], lihat: 0.7, lihatY: -0.3, kiri: [-215, 60], kanan: f > t ? [245, -110] : [180, -60] }} /></Di>
      <Cap pr={pr} di={[0.95, 0, 2.75]} f={f} t={d} teks="DIPERCAYA" warna="#8CFFB0" s={1.15} /><Cap pr={pr} di={[1.0, 0, 1.75]} f={f} t={z} teks="PRAKTIS" warna="#FFD23F" s={1.2} />
      {mati ? <rect width={1080} height={1920} fill="#0B0D22" opacity={0.45 * Math.sin(naik(f, b + 4, 22, (q) => q) * Math.PI)} /> : null}<KilatLayar l={f - t - 2} kuat={0.8} />
    </>
  );
};
export { lepas, layar };
