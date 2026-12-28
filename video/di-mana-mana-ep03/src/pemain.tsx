import React from "react";
import { Pr, Di } from "./gaya3d";
import { Shot, V3 } from "./jalur";
import { bicara } from "./naskah";
import { Bentuk, Mood as MoodO, muka, Orang, Pose } from "./Orang";
import { Mood, moodPada, PoseTanya, Tanya } from "./Tanya";
import { getar, mantul, naik } from "./waktu";

export type PT = Partial<Omit<PoseTanya, "wajah">> & { mood: [number, Mood][] };
export const Tn: React.FC<{ f: number; p: PT }> = ({ f, p }) => {
  const { mood, ...q } = p;
  const w = moodPada(f, mood);
  const b = bicara(f);
  return <Tanya f={f} p={{ wajah: { ...w, buka: Math.max(w.buka, b * 44), lebar: b > 0.1 ? Math.max(w.lebar, 20) : w.lebar }, kiri: [-215, 95], kanan: [215, 95], rambut: Math.sin(f * 0.17) * 6 + getar(f, mood.reduce((n, [t]) => (f >= t ? t : n), 0), 22), ...q }} />;
};
export const pop = (f: number, t: number, n = 11) => (f < t ? 0 : naik(f, t, n, mantul));
/** stiker hitungan yang menempel di titik dunia */
export const Cap: React.FC<{ pr: Pr; di: V3; f: number; t: number; teks: string; warna: string; s?: number }> = ({ pr, di, f, t, teks, warna, s = 1 }) => {
  const p = pr(di);
  const q = pop(f, t);
  if (!p || q <= 0) return null;
  const w = teks.length * 34 + 60;
  const tepi = (w * s) / 2 + 48;
  const x = p[0] > -320 && p[0] < 1400 ? Math.max(tepi, Math.min(1080 - tepi, p[0])) : p[0]; // jangan terpotong tepi layar
  return (
    <g transform={`translate(${x} ${p[1]}) scale(${q * s}) rotate(${-5 + getar(f, t + 6, 9)})`}>
      <path d="M-16 -8L0 26L16 -8Z" fill="#10143A" /><rect x={-w / 2 - 7} y={-93} width={w + 14} height={90} rx={24} fill="#10143A" /><rect x={-w / 2} y={-86} width={w} height={76} rx={18} fill={warna} />
      <text y={-29} fontFamily="Jakarta" fontWeight={800} fontSize={56} textAnchor="middle" fill={warna === "#D81828" ? "#fff" : "#10143A"}>{teks}</text>
    </g>
  );
};
export type P = { f: number; s: Shot; pr: Pr };


export type PO = Partial<Omit<Pose, "wajah">> & { mood: [number, MoodO][] };
export const Or: React.FC<{ b: Bentuk; f: number; p: PO; suara?: boolean }> = ({ b, f, p, suara }) => {
  const { mood, ...q } = p;
  const w = muka(f, mood);
  return <Orang b={b} f={f} p={{ wajah: { ...w, buka: Math.max(w.buka, (suara ? bicara(f, "K") : 0) * 46) }, goyang: Math.sin(f * 0.21) * 4, ...q }} />;
};
/** papan kecil di layar (label ilustrasi, sumber) */
export const Label: React.FC<{ x?: number; y: number; teks: string; w?: string; s?: number }> = ({ x = 540, y, teks, w = "#fff", s = 30 }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-(teks.length * s * 0.31 + 24)} y={-s * 1.05} width={teks.length * s * 0.62 + 48} height={s * 1.6} rx={s * 0.5} fill="#10143A" opacity={0.78} /><text y={s * 0.12} fontFamily="Jakarta" fontWeight={800} fontSize={s} textAnchor="middle" fill={w}>{teks}</text></g>
);
/** proyeksi semu: tokoh ditaruh langsung di koordinat layar */
export const layar = (x: number, y: number, skala: number): Pr => ([a, b, c]) => [x + a * skala, y - (c + b * 0) * skala, skala];
type W4 = [V3, V3, V3, V3];
const Sisi: React.FC<{ pr: Pr; t: W4; isi: string; tepi?: string; paksa?: boolean }> = ({ pr, t, isi, tepi, paksa }) => {
  const q = t.map(pr);
  if (q.some((x) => !x)) return null;
  const p = q as [number, number, number][];
  const luas = p.reduce((n, a, i) => { const b = p[(i + 1) % 4]; return n + a[0] * b[1] - b[0] * a[1]; }, 0);
  return luas <= 0 && !paksa ? null : <path d={`M${p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join("L")}Z`} fill={isi} stroke={tepi ?? isi} strokeWidth={1.2} strokeLinejoin="round" />;
};
type Pita = [z0: number, z1: number, warna: string];
/** Kotak 3D di dunia Blender; (x,y,z) = tengah alas, `r` putaran, pita = garis warna di sisi. */
export const Kotak3: React.FC<{ pr: Pr; di: V3; u: V3; r?: number; w: [string, string, string]; pita?: Pita[] }> = ({ pr, di, u, r = 0, w, pita = [] }) => {
  const [c, s] = [Math.cos(r), Math.sin(r)];
  const g = (a: number, b: number, z: number): V3 => [di[0] + (a * c - b * s) * u[0] * 0.5, di[1], di[2] + z * u[2]].map((x, i) => (i === 0 ? di[0] + a * u[0] * 0.5 * c - b * u[1] * 0.5 * s : i === 1 ? di[1] + a * u[0] * 0.5 * s + b * u[1] * 0.5 * c : x)) as V3;
  const kel: [number, number, number, number][] = [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]];
  return (
    <g>
      {kel.map(([a, b, d, e], i) => (
        <g key={i}><Sisi pr={pr} t={[g(a, b, 1), g(d, e, 1), g(d, e, 0), g(a, b, 0)]} isi={i % 2 ? w[2] : w[0]} />{pita.map(([z0, z1, k], n) => <Sisi key={n} pr={pr} t={[g(a, b, z1), g(d, e, z1), g(d, e, z0), g(a, b, z0)]} isi={k} />)}</g>
      ))}
      <Sisi pr={pr} t={[g(-1, 1, 1), g(1, 1, 1), g(1, -1, 1), g(-1, -1, 1)]} isi={w[1]} />
    </g>
  );
};
/** Truk pengantar menghadap arah r (0 = ke kanan). */
export const Truk: React.FC<{ pr: Pr; di: V3; r: number; s?: number }> = ({ pr, di, r, s = 1 }) => {
  const [c, q] = [Math.cos(r), Math.sin(r)];
  const g = (a: number, b: number, z: number): V3 => [di[0] + (a * c - b * q) * s, di[1] + (a * q + b * c) * s, di[2] + z * s];
  const p0 = pr(di);
  if (!p0) return null;
  const bak = <Kotak3 pr={pr} di={g(-0.16, 0, 0.1)} u={[0.78 * s, 0.42 * s, 0.46 * s]} r={r} w={["#F4F1EA", "#FFFFFF", "#D9D4CB"]} pita={[[0.52, 0.72, "#0A66B2"], [0.72, 0.9, "#D81828"], [0.34, 0.52, "#FFCB1F"]]} />;
  const kepala = <><Kotak3 pr={pr} di={g(0.4, 0, 0.08)} u={[0.27 * s, 0.4 * s, 0.32 * s]} r={r} w={["#D81828", "#F04452", "#A8101E"]} pita={[[0.5, 0.86, "#1E2B46"]]} /></>;
  const roda = [[-0.4, -0.21], [-0.12, -0.21], [0.4, -0.2], [-0.4, 0.21], [0.4, 0.2]].map(([a, b], i) => { const w = pr(g(a, b, 0.075)); return w ? <circle key={i} cx={w[0]} cy={w[1]} r={0.082 * s * w[2]} fill="#1B1C24" stroke="#8C90A0" strokeWidth={0.02 * s * w[2]} /> : null; });
  const depanDekat = (pr(g(0.4, 0, 0)) ?? p0)[2] > (pr(g(-0.16, 0, 0)) ?? p0)[2];
  return <g><ellipse cx={p0[0]} cy={p0[1]} rx={0.62 * s * p0[2]} ry={0.2 * s * p0[2]} fill="#101522" opacity={0.35} filter="url(#kabur)" />{roda}{depanDekat ? <>{bak}{kepala}</> : <>{kepala}{bak}</>}</g>;
};
/** menempelkan gambar datar (kotak w×h satuan) ke bidang dunia: o = kiri atas, a = kanan atas, b = kiri bawah */
export const Tempel3: React.FC<{ pr: Pr; o: V3; a: V3; b: V3; w: number; h: number; children: React.ReactNode }> = ({ pr, o, a, b, w, h, children }) => {
  const [p, q, r] = [pr(o), pr(a), pr(b)];
  return p && q && r ? <g transform={`matrix(${(q[0] - p[0]) / w} ${(q[1] - p[1]) / w} ${(r[0] - p[0]) / h} ${(r[1] - p[1]) / h} ${p[0]} ${p[1]})`}>{children}</g> : null;
};
void Di;
