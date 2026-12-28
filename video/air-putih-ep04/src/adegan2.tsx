import React from "react";
import { DiBalik, K, kata, Keringat, Tx } from "./adegan1";
import { Bd, Gb, NamaBenda } from "./benda";
import { Asap, GarisPusat, Hantam, KilatLayar, Konfeti, Sinar } from "./fx";
import { Di, Pr } from "./gaya3d";
import { V3 } from "./jalur";
import { BARIS, m, TUTUP } from "./naskah";
import gedung from "./gedung.json";
import { Halang, rumahJadi } from "./halang";
import { Cap, Label, layar, Or, P, pop, Tn, Truk } from "./pemain";
import { BOCAH, IBU, JUNA, KAKEK, MAS } from "./tokoh";
import { getar, kf, lepas, naik } from "./waktu";

const ATAS = 0.62, R = 4.2, RAD = Math.PI / 180;
/** titik di jalan melingkar (derajat; 270 = depan kamera) */
const jalan = (d: number, z = 0.06, r = R): V3 => [r * Math.cos(d * RAD), r * Math.sin(d * RAD), z];
type Benda = { y: number; g: React.ReactNode };
const Urut: React.FC<{ b: Benda[] }> = ({ b }) => <>{[...b].sort((p, q) => q.y - p.y).map((x, i) => <React.Fragment key={i}>{x.g}</React.Fragment>)}</>;
const tugu = (pr: Pr, f: number, n: NamaBenda = "botol", s = 1, h = 2.9): Benda => ({ y: 0, g: <Bd pr={pr} di={[0, 0, 0.44]} n={n} h={h} s={s} putar={f / 110} /> });
/** iringan truk & galon mengelilingi kota */
const GEDUNG = gedung.map(rumahJadi);
const iring = (pr: Pr, f: number, o: { truk?: number; galon?: number; mulai?: number; laju?: number; h?: number }): Benda[] => {
  const { truk = 0, galon = 0, mulai = 200, laju = 1.6, h = 0.5 } = o; const N = truk + galon; const F = 360 / Math.max(1, N);
  return Array.from({ length: N }, (_, i) => { const d = mulai + f * laju - i * F; const p = jalan(d); const isTruk = i < truk; return { y: p[1], g: <Halang pr={pr} di={p} id={`hl${i}`} daftar={GEDUNG}>{isTruk ? <Truk pr={pr} di={p} r={d * RAD + Math.PI / 2} s={1.05} /> : <Bd pr={pr} di={p} n="galon" h={h} putar={d / 90} naik={Math.abs(Math.sin(f * 0.22 + i)) * 0.13} rot={Math.sin(f * 0.22 + i) * 7} />}</Halang> }; });
};
/* ---------- kota: tersedia di mana-mana ---------- */
const TEMPAT: [V3, string, string][] = [[[-3.3, -5.4, 1.5], "WARUNG", "#FFD23F"], [[3.3, -5.4, 1.5], "TOKO", "#8CFFB0"], [[5.64, -2.5, 1.7], "SUPERMARKET", "#FFB08A"], [[-5.25, 2.4, 1.6], "REST AREA", "#8FDCFF"]];
export const Sedia: React.FC<P> = ({ f, s, pr }) => {
  const t = [kata("sedia", "warung"), kata("sedia", "toko"), kata("sedia", "supermarket"), kata("sedia", "perjalanan")];
  return (
    <>
      <Urut b={iring(pr, f, { truk: 4, laju: 1.3, mulai: 190 })} />
      {TEMPAT.map(([d, w, c], i) => { const l = f - t[i]; if (l < -6) return null; return <g key={i}><Bd pr={pr} di={[d[0] + 0.95, d[1] - 0.45, 0.05]} n="polos" h={1.0} naik={3 * (1 - naik(f, t[i] - 6, 9, (q) => q * q)) + Math.abs(getar(f, t[i] + 3, 0.3, 0.45, 0.14))} putar={0.5 + f / 60} /><Cap pr={pr} di={d} f={f} t={t[i] + 2} teks={w} warna={c} s={1.05} /></g>; })}
      <Di pr={layar(200, 1790, 300)} di={[0, 0, 0]} tinggi={1.25} set="kota5"><Tn f={f} p={{ mood: [[0, "gembira"]], lihat: 0.7, lihatY: -0.7, kiri: [-215, 60], kanan: [235, -130 + Math.sin(f * 0.25) * 16] }} /></Di>
      <KilatLayar l={f - s.f0} kuat={0.5} />
    </>
  );
};
export const Beda: React.FC<P> = ({ f, s, pr }) => {
  const t = s.f0 + 18; const p = pr([0, 0, 0.6]); return (
    <>
      <Urut b={[...iring(pr, f, { truk: 5, laju: 2 }), ...(f > t - 7 ? [{ y: 0, g: <Bd pr={pr} di={[0, 0, 0.44]} n="polos" h={2.9} putar={0.5 + f / 70} naik={7 * (1 - naik(f, t - 7, 8, (q) => q * q))} sy={1 + getar(f, t + 1, -0.16)} /> }] : [])]} />
      {p ? <><Asap l={f - t - 1} x={p[0] - 170} y={p[1]} s={1.8} /><Asap l={f - t - 1} x={p[0] + 170} y={p[1]} s={1.8} /></> : null}
      <Konfeti l={f - t - 4} n={80} y={1000} benih="beda" />
    </>
  );
};
/* ---------- siapa orangnya ---------- */
const Siluet: React.FC<{ tanya: number; dasi?: boolean }> = ({ tanya, dasi }) => <g><path d="M-150 0V-250Q-150 -330 -60 -340L-42 -372Q-84 -400 -84 -460Q-84 -548 0 -548Q84 -548 84 -460Q84 -400 42 -372L60 -340Q150 -330 150 -250V0Z" fill="#1A1430" stroke="#FFE3A8" strokeWidth={6} />{dasi ? <path d="M-26 -336L0 -300L26 -336M0 -300L-16 -190L0 -168L16 -190Z" fill="#3A2F5C" stroke="#FFE3A8" strokeWidth={4} /> : null}{tanya > 0 ? <g transform={`translate(0 -430) scale(${tanya})`}><Tx s={130} w="#FFD23F" tepi={14}>?</Tx></g> : null}</g>;
export const Siapa: React.FC<P> = ({ f, s, pr }) => {
  const t = m("siapa"), b = kata("siapa", "bisnis besar"); const p = pr([0, 0, 2.4]);
  return (
    <>
      {p ? <g opacity={0.35 * naik(f, t, 10)}><path d={`M${p[0] - 60} -60H${p[0] + 60}L${p[0] + 330} ${p[1] + 460}H${p[0] - 330}Z`} fill="#FFF1C8" /></g> : null}
      <Di pr={pr} di={[0, 0, 1.5]} tinggi={2.2 * pop(f, t - 2)} set="museum0"><Siluet tanya={1 + getar(f, b, 0.3)} dasi /></Di>
      <Di pr={pr} di={[-1.75, -3.6, 0]} tinggi={1.7} set="museum0"><Tn f={f} p={{ mood: [[0, "pikir"], [b, "kaget"]], lihat: 0.7, lihatY: -0.7, kiri: [-215, 80], kanan: [130, -40] }} /></Di>
      <KilatLayar l={f - s.f0} kuat={0.3} />
    </>
  );
};
/* ---------- 1973 ---------- */
export const Tahun: React.FC<P> = ({ f, s, pr }) => {
  const t = kata("tahun", "1973"); const w = naik(f, s.f0, 26, (q) => q); const p = pr([0, 2.8, 2.75]); const th = Math.round(kf(f, [[s.f0, 2026], [s.f0 + 24, 1973]], (q) => q));
  return (
    <>
      <Di pr={pr} di={[-0.55, -1.25, 0.98]} tinggi={0.85} set="lama"><Tn f={f} p={{ mood: [[0, "kaget"], [m("tahun") + 10, "gembira"]], lihat: 0.6, lihatY: -0.7, kiri: [-220, -60], kanan: [235, -150], rambut: f < s.f0 + 26 ? Math.sin(f) * 26 : 6 }} /></Di>
      {w < 1 ? <g><rect width={1080} height={1920} fill="#2A1238" opacity={0.86 * (1 - w * w)} />{Array.from({ length: 16 }, (_, i) => { const u = ((i / 16 + (f - s.f0) * 0.045) % 1); return <ellipse key={i} cx={540} cy={880} rx={1300 * u * u} ry={1500 * u * u} fill="none" stroke={i % 2 ? "#FFB02E" : "#E4572E"} strokeWidth={10 + 60 * u} opacity={0.75 * (1 - w)} transform={`rotate(${i * 9 + f * 3} 540 880)`} />; })}<g transform="translate(540 940) rotate(-4)"><Tx s={300} w="#FFD23F" tepi={40}>{String(th)}</Tx></g></g> : null}
      {f >= t && p ? <><GarisPusat f={f} x={p[0]} y={p[1]} kuat={0.8 * (1 - naik(f, t + 16, 14))} warna="#FFE27A" dalam={430} /><Hantam l={f - t} x={p[0]} y={p[1]} s={1.5} /></> : null}
      <Label y={1800} teks="1973: perusahaan berdiri" s={30} />
    </>
  );
};
export const Tirto: React.FC<P> = ({ f, pr }) => {
  const t = kata("tirto", "Tirto"); return (
    <>
      <DiBalik pr={pr} a={[-1.7, -1.8, 0.98]} b={[1.7, -1.8, 0.98]} id="meja7"><Di pr={pr} di={[0.05, 0.1, 0]} tinggi={1.95} set="lama" bayang={0}><Siluet tanya={0} dasi /></Di></DiBalik>
      <Di pr={pr} di={[-0.92, -1.25, 0.98]} tinggi={0.85} set="lama"><Tn f={f} p={{ mood: [[0, "senang"]], lihat: 0.7, lihatY: -0.3, kiri: [-215, 80], kanan: [240, -80] }} /></Di>
      <Label y={1800} teks="Siluet umum, bukan potret asli" s={26} />
      {f >= t ? <Cap pr={pr} di={[0.75, 0.1, 2.05]} f={f} t={t + 4} teks="PENDIRI" warna="#FFD23F" s={1.05} /> : null}
    </>
  );
};
export const Dirikan: React.FC<P> = ({ f, pr }) => {
  const k = kata("dirikan", "kemasan"), a = kata("dirikan", "kemudian"); const g = 1 + (f - a > 0 ? (f - a) / 170 : 0); const p = pr([0, -1.4, 1.3]);
  return (
    <>
      <DiBalik pr={pr} a={[-1.7, -1.8, 0.98]} b={[1.7, -1.8, 0.98]} id="meja8"><Di pr={pr} di={[0.75, 0.0, 0]} tinggi={1.95} set="lama" bayang={0}><Siluet tanya={0} dasi /></Di></DiBalik>
      {p && f >= k - 6 ? <g transform={`translate(${p[0]} ${p[1] + 170}) scale(${pop(f, k - 6) * g * 0.95})`}>
        <g filter="url(#b-lama)"><path d="M-200 30Q-190 -160 -150 -330Q-60 -470 30 -400Q150 -430 160 -280Q210 -140 200 30Q90 70 0 40Q-90 70 -200 30Z" fill="#F4EBD6" /><path d="M-150 -330Q-120 -120 -140 40M30 -400Q-20 -200 10 40M160 -280Q100 -120 130 40" stroke="#CDBB97" strokeWidth={9} fill="none" /></g>
        <Tx y={-130} s={190} w="#E4572E" tepi={24}>?</Tx>
      </g> : null}
      <Di pr={pr} di={[-0.78, -1.25, 0.98]} tinggi={0.85} set="lama"><Tn f={f} p={{ mood: [[0, "senang"], [a, "pikir"], [a + 34, "gembira"]], lihat: 0.7, kiri: [-215, 80], kanan: f > a + 30 ? [250, -60] : [220, 40], miring: f > a + 30 ? 5 : 0 }} /></Di>
      <Label y={1800} teks="1973: perusahaan berdiri" s={30} />
    </>
  );
};
/* ---------- pengungkapan ---------- */
const Tirai: React.FC<{ buka: number; f: number }> = ({ buka, f }) => <g>{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * buka * 780} 0) scale(${k} 1)`}>{Array.from({ length: 9 }, (_, i) => { const x = i * 74; const g = Math.sin(f * 0.25 + i) * 8 * (0.3 + buka); return <path key={i} d={`M${x} -20H${x + 78}Q${x + 60 + g} 900 ${x + 78} 1960H${x}Q${x - 18 + g} 900 ${x} -20Z`} fill={i % 2 ? "#8E1420" : "#C4202E"} />; })}<path d="M0 -20V1960" stroke="#E2B04A" strokeWidth={14} /></g>)}</g>;
export const Aqua: React.FC<P> = ({ f, s, pr }) => {
  const t = m("aqua"); const b = naik(f, t - 7, 13, lepas); const p = pr([0, 0, 2.9]);
  return (
    <>
      {p ? <Sinar f={f} x={p[0]} y={p[1]} a="#FFE9A8" b="#FFE9A800" n={20} op={0.45} laju={1.1} /> : null}
      <Bd pr={pr} di={[0, 0, 1.5]} n="klasik" h={2.85} putar={f < t + 6 ? 0 : 0} s={1 + getar(f, t, 0.12)} />
      {p ? <Hantam l={f - t} x={p[0]} y={p[1] + 80} s={2.1} warna="#FFE27A" tepi="#2E8FD8" /> : null}
      <Tirai buka={b} f={f} /><Konfeti l={f - t} n={120} y={1200} kuat={1.2} benih="aqua" />
      {f < t - 6 ? <g transform={`translate(540 1010) scale(${1 + 0.06 * Math.sin(f * 0.9)})`}><Tx s={330} w="#FFD23F" tepi={40}>?</Tx></g> : null}
      <Label y={1800} teks="1974: botol kaca pertama" s={30} />
      <KilatLayar l={f - t} kuat={0.9} /><KilatLayar l={f - s.f0} kuat={0.3} />
    </>
  );
};
export const Sejarah: React.FC<P> = ({ f, pr }) => {
  const t = m("sejarah"), h = m("selama"); const W: [typeof IBU, number, number][] = [[IBU, -2.3, -4.4], [MAS, 2.4, -4.6], [BOCAH, 1.5, -5.4], [KAKEK, -1.35, -5.2]];
  return (
    <>
      <Bd pr={pr} di={[0, 0, 1.5]} n="klasik" h={2.85} />
      {W.map(([b, x, y], i) => <Di key={i} pr={pr} di={[x, y, 0]} tinggi={b === BOCAH ? 1.2 : 1.7} set="museum0" naik={Math.abs(Math.sin(f * 0.3 + i)) * 0.05 * naik(f, t, 10)}><Or b={b} f={f} p={{ mood: [[0, "kaget"], [t, "gembira"]], lihat: x > 0 ? -0.7 : 0.7, lihatY: -0.8, kiri: { x: -100, y: f > t ? -120 : 80, bentuk: "buka" }, kanan: { x: 100, y: f > t ? -120 : 80, bentuk: "buka" } }} /></Di>)}
      <Di pr={pr} di={[0.15, -6.6, 0]} tinggi={1.55} set="museum0"><Tn f={f} p={{ mood: [[0, "kaget"], [t, "gembira"]], lihat: f < h + 30 ? 0 : 0.2, lihatY: f < t ? 0 : -0.6, kiri: f < t ? [-120, -230] : [-225, 60], kanan: f < t ? [120, -230] : [225, 60] }} /></Di>
      {[0.1, 0.35, 0.62, 0.85].map((q, i) => <KilatLayar key={i} l={f - Math.round(t + q * 70)} kuat={0.5} />)}
    </>
  );
};
/* ---------- tidak sesederhana itu ---------- */
export const Sulit: React.FC<P> = ({ f, s, pr }) => {
  const t = [kata("sulit", "mengambil"), kata("sulit", "memasukkannya"), kata("sulit", "menjualnya")], n = m("sulit"); const p = [260, 540, 820];
  const jatuh = f > t[2] + 26; const isi = [
    <g key={0}><path d="M-80 -60H80L62 80H-62Z" fill="#2F6FD0" stroke={K} strokeWidth={10} /><ellipse cy={-60} rx={80} ry={22} fill="#8FDCFF" stroke={K} strokeWidth={9} /><path d="M-80 -60Q0 -190 80 -60" stroke={K} strokeWidth={10} fill="none" /></g>,
    <g key={1} transform="translate(0 100)"><Gb n="botol" h={260} /></g>,
    <g key={2}><circle r={86} fill="#FFD23F" stroke={K} strokeWidth={10} /><Tx y={32} s={92}>Rp</Tx></g>];
  return (
    <>
      <Di pr={pr} di={[0, -0.6, ATAS]} tinggi={1.55} set="studio2"><Tn f={f} p={{ mood: [[0, "pikir"], [n + 20, "senang"], [t[2] + 26, "datar"]], lihat: f < t[0] ? 0 : f < t[1] ? -0.7 : f < t[2] ? 0 : 0.7, lihatY: f > t[0] ? -0.7 : 0, kiri: f < t[0] ? [-215, 60] : [-240, -140], kanan: f < t[0] ? [130, -60] : [240, -140] }} /></Di>
      {isi.map((g, i) => { const q = pop(f, t[i], 12); const y = 800 + (jatuh ? Math.pow(Math.max(0, f - t[2] - 26 - i * 4), 2) * 2.4 : Math.sin(f * 0.12 + i * 2) * 14); return q > 0 && y < 2100 ? <g key={i} transform={`translate(${p[i]} ${y}) scale(${q * 1.12}) rotate(${jatuh ? (f - t[2] - 26) * (i - 1.4) * 5 : Math.sin(f * 0.09 + i) * 4})`}><circle r={136} fill="#fff" opacity={0.92} stroke={K} strokeWidth={11} />{g}<g transform="translate(-104 -112)"><circle r={36} fill="#E0342B" stroke={K} strokeWidth={8} /><Tx y={17} s={48} w="#fff">{i + 1}</Tx></g></g> : null; })}
      {!jatuh ? [0, 1].map((i) => { const q = naik(f, t[i + 1] - 8, 10); return q > 0 ? <path key={i} d={`M${p[i] + 142} 800h${q * 0 + 0.1}l0 0`} /> : null; }) : null}
      <KilatLayar l={f - s.f0} kuat={0.35} />
    </>
  );
};
export const Sumber: React.FC<P> = ({ f, s, pr }) => (
  <>
    {Array.from({ length: 26 }, (_, i) => { const u = ((f * 0.03 + i * 0.37) % 1); const p = pr([((i * 0.73) % 2.4) - 1.2, 4.2, 6 * (1 - u * u)]); return p ? <ellipse key={i} cx={p[0]} cy={p[1]} rx={3.5} ry={20 + u * 30} fill="#fff" opacity={0.65} /> : null; })}
    {[-1, 0, 1].map((i) => { const p = pr([i * 1.1, 3.9, 0]); return p ? <Asap key={i} l={(f + i * 5) % 16} x={p[0]} y={p[1]} s={0.9} warna="#F4FCFF" teduh="#C9ECF8" /> : null; })}
    <Di pr={pr} di={[-1.45, -1.7, 0.42]} tinggi={1.4} set="sumber"><Tn f={f} p={{ mood: [[0, "gembira"]], lihat: 0.6, lihatY: -0.4, kiri: [-215, 60], kanan: [240, -130] }} /></Di>
    <Cap pr={pr} di={[1.5, 1, 3.2]} f={f} t={s.f0 + 12} teks="SUMBER AIR" warna="#8FDCFF" s={1.25} /><KilatLayar l={f - s.f0} kuat={0.5} />
  </>
);
const Langkah: React.FC<{ i: number; f: number; t: number; teks: string }> = ({ i, f, t, teks }) => { const q = pop(f, t); return q > 0 ? <g transform={`translate(540 ${1530 + i * 104}) scale(${q}) rotate(${i % 2 ? 1.5 : -1.5})`}><rect x={-360} y={-46} width={720} height={88} rx={24} fill={K} /><rect x={-353} y={-40} width={706} height={74} rx={19} fill={["#FFD23F", "#8FDCFF", "#8CFFB0"][i]} /><Tx y={19} s={50}>{teks}</Tx></g> : null; };
export const Proses: React.FC<P> = ({ f, s, pr }) => (
  <>
    {Array.from({ length: 7 }, (_, i) => { const y = 14 - ((f * 0.13 + i * 3.2) % 22.4); return { y, g: <Bd pr={pr} di={[0, y, 0.86]} n="botol" h={1.05} putar={0.5 + f / 50 + i * 0.2} bayang={0.3} /> }; }).sort((a, b) => b.y - a.y).map((x, i) => <React.Fragment key={i}>{x.y > -8 ? x.g : null}</React.Fragment>)}
    <Di pr={pr} di={[1.75, -1.6, 0]} tinggi={1.6} set="pabrik"><Tn f={f} p={{ mood: [[0, "kaget"], [m("proses") + 34, "senang"]], lihat: -0.8, kiri: [-240, -30], kanan: [215, 60] }} /><g transform="translate(0 -500)"><path d="M-104 24Q-104 -72 0 -78Q104 -72 104 24Z" fill="#fff" stroke={K} strokeWidth={8} /><path d="M-124 20H124V40H-124Z" fill="#CFE6F2" stroke={K} strokeWidth={8} /></g></Di>
    <Langkah i={0} f={f} t={kata("proses", "proses")} teks="PROSES PRODUKSI" /><Langkah i={1} f={f} t={kata("proses", "standar")} teks="STANDAR KUALITAS" /><KilatLayar l={f - s.f0} kuat={0.5} />
  </>
);
export const Kirim: React.FC<P> = ({ f, s, pr }) => (
  <>
    <Di pr={pr} di={[0.62, -2.9, 0]} tinggi={1.6} set="gudang4"><g transform="translate(0 -150)"><g transform="translate(0 -120)"><Keringat f={f} x={0} y={-160} /></g></g><Tn f={f} p={{ mood: [[0, "cemas"]], lihat: -0.4, langkah: f * 0.4, kiri: [-120, -90], kanan: [120, -90], miring: Math.sin(f * 0.4) * 4 }} /><g transform="translate(0 -40)"><Gb n="galon" h={330} putar={0} /></g></Di>
    <Langkah i={0} f={f} t={kata("kirim", "kemasan")} teks="KEMASAN" /><Langkah i={1} f={f} t={kata("kirim", "transportasi")} teks="TRANSPORTASI" /><Langkah i={2} f={f} t={kata("kirim", "distribusi")} teks="DISTRIBUSI" /><KilatLayar l={f - s.f0} kuat={0.5} />
  </>
);
export const Sederhana: React.FC<P> = ({ f, s, pr }) => (
  <>
    <Bd pr={pr} di={[0.3, 0, ATAS]} n="gelas" h={1.35} s={1 + getar(f, s.f0 + 4, 0.12)} />
    <Di pr={pr} di={[-0.62, -0.75, 0.3]} tinggi={1.35} set="studio"><Tn f={f} p={{ mood: [[0, "datar"]], lihat: 0.8, kiri: [-215, 80], kanan: [235, 10] }} /></Di><KilatLayar l={f - s.f0} kuat={0.3} />
  </>
);
const TITIK: [V3, string, string][] = [[[-0.3, 6.0, 1.2], "SUMBER", "#8FDCFF"], [[-5.25, 2.4, 1.4], "PABRIK", "#fff"], [[-5.73, -2.5, 1.5], "DISTRIBUTOR", "#FFD23F"], [[-3.3, -5.3, 1.5], "WARUNG", "#FFB08A"], [[3.3, -5.3, 1.5], "TOKO", "#8CFFB0"], [[5.25, 2.4, 2.2], "KAMU", "#FF8FB0"]];
export const Sistem: React.FC<P> = ({ f, s, pr }) => {
  const L = m("lain"); return (
    <>
      <Urut b={[...iring(pr, f, { truk: 6, laju: 1.8 }), tugu(pr, f)]} />
      {TITIK.slice(1).map(([b], i) => { const [p, q] = [pr(TITIK[i][0]), pr(b)]; const u = naik(f, s.f0 + 14 + i * 9, 10); if (!p || !q || u <= 0) return null; const cx = (p[0] + q[0]) / 2, cy = Math.min(p[1], q[1]) - 120; return <g key={i} fill="none" strokeLinecap="round"><path d={`M${p[0]} ${p[1]}Q${cx} ${cy} ${q[0]} ${q[1]}`} stroke={K} strokeWidth={20} pathLength={1} strokeDasharray={`${u} 2`} /><path d={`M${p[0]} ${p[1]}Q${cx} ${cy} ${q[0]} ${q[1]}`} stroke="#FFD23F" strokeWidth={10} strokeDasharray="26 22" strokeDashoffset={-f * 4} opacity={u > 0.98 ? 1 : 0} /></g>; })}
      {TITIK.map(([d, w, c], i) => <Cap key={i} pr={pr} di={d} f={f} t={s.f0 + 10 + i * 9} teks={w} warna={c} s={0.78} />)}
      <Di pr={layar(860, 1800, 320)} di={[0, 0, 0]} tinggi={1.3} set="kota5"><Tn f={f} p={{ mood: [[0, "kaget"], [L, "datar"]], lihat: f > L ? 0 : -0.6, lihatY: f > L ? 0 : -0.7, kiri: f > L ? [-200, 100] : [-235, -120], kanan: f > L ? [235, -40] : [215, 60], gepeng: getar(f, L, 0.12) }} /></Di>
      <KilatLayar l={f - s.f0} kuat={0.4} />
    </>
  );
};
/* ---------- galon ---------- */
export const Galon: React.FC<P> = ({ f, s, pr }) => {
  const g = kata("galon", "galon"), t = m("galon"); const j = g - 6; const p = pr([0.1, 0, 1.0]); const L = f >= g - 6;
  return (
    <>
      {p && f > g ? <Sinar f={f} x={p[0]} y={p[1] - 260} a="#fff" b="#ffffff00" n={18} op={0.25} laju={0.9} /> : null}
      {f < g + 4 ? <Bd pr={pr} di={[0.15, 0, ATAS]} n="botol" h={1.5} putar={0.5 + f / 60} sy={L ? 1 - naik(f, g - 1, 3) * 0.9 : 1 + getar(f, s.f0 + 6, 0.12)} /> : null}
      {L ? <Bd pr={pr} di={[0.12, 0, ATAS]} n="galon" h={2.75} naik={6 * (1 - naik(f, j, 8, (q) => q * q))} sy={1 + getar(f, g + 2, -0.14)} putar={f > g + 26 ? (f - g - 26) / 60 : 0} /> : null}
      {p ? <><Asap l={f - g - 1} x={p[0] - 240} y={p[1] + 90} s={2} /><Asap l={f - g - 1} x={p[0] + 240} y={p[1] + 90} s={2} /></> : null}
      <Di pr={pr} di={[-1.15, -1.25, 0.26]} tinggi={1.45} set="studio" naik={Math.abs(getar(f, g + 1, 0.5, 0.35, 0.09))}><Tn f={f} p={{ mood: [[0, "senang"], [t, "gembira"], [g - 2, "kaget"], [g + 34, "gembira"]], lihat: 0.7, lihatY: f > g ? -0.7 : 0, kiri: f > g ? [-235, -130] : [-215, 70], kanan: f > g ? [235, -130] : [235, -20], gepeng: getar(f, g + 1, 0.18) }} /></Di>
      {f >= t ? <Cap pr={pr} di={[0.95, -0.2, 3.65]} f={f} t={kata("galon", "1983")} teks="1983" warna="#FFD23F" s={1.6} /> : null}
      <KilatLayar l={f - g - 1} kuat={0.6} /><KilatLayar l={f - s.f0} kuat={0.3} />
    </>
  );
};
const Panah: React.FC<{ pr: Pr; f: number; op: number }> = ({ pr, f, op }) => <g opacity={op}>{[0, 1, 2, 3].map((i) => { const d0 = i * 90 + f * 1.6; const t = Array.from({ length: 13 }, (_, k) => pr(jalan(d0 + k * 5, 0.62, 3.15))).filter(Boolean) as [number, number, number][]; const u = t.length - 1; if (u < 6) return null; const a = Math.atan2(t[u][1] - t[u - 1][1], t[u][0] - t[u - 1][0]) / RAD; const g = `M${t.map((q) => `${q[0]} ${q[1]}`).join("L")}`; return <g key={i}><path d={g} stroke={K} strokeWidth={40} fill="none" strokeLinecap="round" /><path d={g} stroke="#8CFFB0" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-26 -50L52 0L-26 50Z" fill="#8CFFB0" stroke={K} strokeWidth={10} strokeLinejoin="round" transform={`translate(${t[u][0]} ${t[u][1]}) rotate(${a}) scale(1.05)`} /></g>; })}</g>;
export const Ulang: React.FC<P> = ({ f, s, pr }) => {
  const u = kata("ulang", "berulang"), j = kata("jaring", "jaringan"); const n = Math.max(1, Math.min(9, 1 + Math.floor((f - u) / 9)));
  const p = pr([0, 0, 3.4]);
  return (
    <>
      <Urut b={[...iring(pr, f, { truk: 2, galon: 8, laju: 1.9, h: 0.85 }), tugu(pr, f, "galon", 1 + getar(f, s.f0 + 4, 0.1), 2.5)]} />
      <Panah pr={pr} f={f} op={naik(f, u - 6, 10)} />
      {f >= u && p ? <g transform={`translate(${p[0] + 250} ${p[1] - 30}) scale(${pop(f, u) * (1 + 0.12 * Math.max(0, 1 - ((f - u) % 9) / 5) * (n < 9 ? 1 : 0))}) rotate(7)`}><circle r={118} fill="#FFD23F" stroke={K} strokeWidth={14} /><Tx y={38} s={112}>{`×${n}`}</Tx></g> : null}
      {f >= j ? <><Cap pr={pr} di={[-5.73, -2.5, 1.5]} f={f} t={j} teks="DISTRIBUTOR" warna="#FFD23F" s={0.95} /><Cap pr={pr} di={[3.6, -5.2, 1.4]} f={f} t={j + 10} teks="RUMAH" warna="#FF8FB0" s={0.95} /></> : null}
      <KilatLayar l={f - s.f0} kuat={0.4} />
    </>
  );
};
export const Biasa: React.FC<P> = ({ f, pr }) => {
  const h = kata("biasa", "kebiasaan"), hari = ["SEN", "SEL", "RAB", "KAM", "JUM", "SAB", "MIN"]; const q = pop(f, h - 6);
  return (
    <>
      <Urut b={[...iring(pr, f, { truk: 3, galon: 7, laju: 2.3, h: 0.85 }), tugu(pr, f, "galon", 1, 2.5)]} />
      {q > 0 ? <g transform={`translate(540 1560) scale(${q}) rotate(-2)`}><rect x={-480} y={-120} width={960} height={250} rx={34} fill="#fff" stroke={K} strokeWidth={13} />{hari.map((w, i) => { const c = pop(f, h + 6 + i * 8, 8); return <g key={i} transform={`translate(${-402 + i * 134} 0)`}><Tx y={-52} s={42}>{w}</Tx><rect x={-52} y={-28} width={104} height={126} rx={18} fill="#DDF1FC" />{c > 0 ? <g transform={`translate(0 86) scale(${c})`}><Gb n="galon" h={108} /></g> : null}</g>; })}</g> : null}
      <Di pr={layar(540, 1430, 300)} di={[0, 0, 0]} tinggi={1.1 * pop(f, h - 2)} set="kota5"><Tn f={f} p={{ mood: [[0, "gembira"]], lihat: Math.sin(f * 0.13) * 0.6, lihatY: 0.4, kiri: [-225, -40], kanan: [225, -40] }} /></Di>
    </>
  );
};
/* ---------- pelajaran ---------- */
export const Ajar: React.FC<P> = ({ f, s, pr }) => {
  const t = m("ajar"); const p = pr([0.1, 0.6, 2.05]); const q = pop(f, s.f0 + 4); return (
    <>
      {p && q > 0 ? <g transform={`translate(${p[0]} ${p[1]}) scale(${q})`}><circle r={150} fill="#FFE27A" opacity={0.35 + 0.1 * Math.sin(f * 0.3)} /><path d="M-70 60Q-120 0 -96 -66Q-60 -140 0 -140Q60 -140 96 -66Q120 0 70 60Z" fill="#FFD23F" stroke={K} strokeWidth={12} /><path d="M-52 66H52V120Q0 150 -52 120Z" fill="#AEB6C2" stroke={K} strokeWidth={12} /><path d="M-52 92H52" stroke={K} strokeWidth={8} /><path d="M-30 50L-36 -20L0 14L36 -20L30 50" stroke={K} strokeWidth={8} fill="none" /></g> : null}
      <Di pr={pr} di={[-0.1, -2.2, 0]} tinggi={1.2} set="ruang"><Tn f={f} p={{ mood: [[0, "senang"], [t + 16, "gembira"]], lihat: 0, lihatY: f < t + 10 ? -0.8 : 0, kiri: [-225, 50], kanan: [150, -210], gepeng: getar(f, s.f0 + 8, 0.12) }} /></Di>
      <KilatLayar l={f - s.f0} kuat={0.35} />
    </>
  );
};
const ANEH: React.ReactNode[] = [
  <g key={0}><rect x={-80} y={-60} width={160} height={130} rx={24} fill="#C3A6E0" stroke={K} strokeWidth={9} /><circle cx={-34} cy={-4} r={20} fill="#fff" stroke={K} strokeWidth={7} /><circle cx={34} cy={-4} r={20} fill="#fff" stroke={K} strokeWidth={7} /><path d="M-40 40H40M0 -60V-104" stroke={K} strokeWidth={9} /><circle cy={-114} r={15} fill="#E0342B" stroke={K} strokeWidth={6} /></g>,
  <g key={1}><path d="M-110 20H110L78 70H-78Z" fill="#8CC8E8" stroke={K} strokeWidth={9} /><path d="M-56 20Q-50 -80 0 -80Q50 -80 56 20Z" fill="#DDF3FF" stroke={K} strokeWidth={9} /><path d="M-60 70L-90 118M60 70L90 118M0 70V124" stroke="#FFD23F" strokeWidth={12} /></g>,
  <g key={2}><path d="M0 -120Q60 -60 50 50H-50Q-60 -60 0 -120Z" fill="#FFF8E3" stroke={K} strokeWidth={9} /><path d="M-50 10L-96 66L-46 50M50 10L96 66L46 50" fill="#E4572E" stroke={K} strokeWidth={9} /><circle cy={-34} r={22} fill="#8FDCFF" stroke={K} strokeWidth={8} /><path d="M-26 54Q0 140 26 54" fill="#FFB02E" stroke={K} strokeWidth={7} /></g>];
export const Peluang: React.FC<P> = ({ f, s, pr }) => {
  const b = kata("peluang", "belum pernah"); return (
    <>
      {ANEH.map((g, i) => { const q = pop(f, m("peluang") + 10 + i * 13); const x = pop(f, b + 10 + i * 7, 8); return q > 0 ? <g key={i} transform={`translate(${[230, 540, 850][i]} ${[880, 780, 880][i] + Math.sin(f * 0.11 + i * 2) * 20}) scale(${q * 1.35}) rotate(${Math.sin(f * 0.08 + i) * 8})`}>{g}{x > 0 ? <g transform={`scale(${x})`}><path d="M-92 -92L92 92M92 -92L-92 92" stroke="#fff" strokeWidth={42} strokeLinecap="round" /><path d="M-92 -92L92 92M92 -92L-92 92" stroke="#E0202F" strokeWidth={26} strokeLinecap="round" /></g> : null}</g> : null; })}
      <Di pr={pr} di={[0, -0.6, ATAS]} tinggi={1.6} set="studio2"><Tn f={f} p={{ mood: [[0, "gembira"], [b, "datar"]], lihat: Math.sin(f * 0.09) * 0.7, lihatY: -0.8, kiri: f < b ? [-235, -150] : [-200, 100], kanan: f < b ? [235, -150] : [200, 100] }} /></Di><KilatLayar l={f - s.f0} kuat={0.35} />
    </>
  );
};
export const Butuh: React.FC<P> = ({ f, s, pr }) => {
  const t = kata("butuh", "sudah"); const p = pr([0.16, -1.5, 0.75]); return (
    <>
      {p ? <Sinar f={f} x={p[0]} y={p[1]} a="#FFE27A" b="#FFE27A00" n={18} op={0.2 * naik(f, t, 14)} laju={0.8} /> : null}
      <Di pr={pr} di={[-0.27, -1.62, 0.545]} tinggi={0.72} set="ruang"><Tn f={f} p={{ mood: [[0, "senang"], [t, "gembira"]], lihat: 0.8, lihatY: 0.2, kiri: [-215, 80], kanan: [240, 0] }} /></Di>
      <Bd pr={pr} di={[0.16, -1.5, 0.545]} n="gelas" h={0.35} s={1 + getar(f, t, 0.14)} /><KilatLayar l={f - s.f0} kuat={0.3} />
    </>
  );
};
export const Mudah: React.FC<P> = ({ f, s, pr }) => {
  const t = [kata("mudah", "lebih mudah"), kata("mudah", "lebih dipercaya"), kata("mudah", "tempat yang")]; const W = [["1", "MUDAH DIDAPAT", "#FFD23F"], ["2", "DIPERCAYA", "#8CFFB0"], ["3", "TEMPAT TEPAT", "#8FDCFF"]];
  return (
    <>
      <Urut b={[...iring(pr, f, { truk: 4, galon: 4, laju: 1.8, h: 0.75 }), tugu(pr, f)]} />
      {W.map(([n, w, c], i) => { const q = naik(f, t[i], 9, lepas); return f >= t[i] ? <g key={i} transform={`translate(${540 + (1 - q) * (i % 2 ? 900 : -900)} ${1360 + i * 142}) rotate(${i % 2 ? 1.5 : -1.5}) scale(${1 + getar(f, t[i] + 8, 0.07)})`}><rect x={-440} y={-62} width={880} height={122} rx={30} fill={K} /><rect x={-430} y={-52} width={860} height={102} rx={23} fill={c} /><circle cx={-366} r={42} fill={K} /><Tx x={-366} y={20} s={56} w="#fff">{n}</Tx><Tx x={36} y={24} s={70}>{w}</Tx></g> : null; })}
      <KilatLayar l={f - s.f0} kuat={0.4} />
    </>
  );
};
/* ---------- penjual air hujan ---------- */
export const Hujan: React.FC<{ f: number; kuat?: number }> = ({ f, kuat = 1 }) => <g opacity={0.6 * kuat}>{Array.from({ length: 90 }, (_, i) => { const l = 34 + (i % 5) * 9; const y = ((i * 397.3 + f * l) % 2100) - 100; const x = ((i * 173.9) % 1240) - 60 - y * 0.06; return <path key={i} d={`M${x} ${y}l${-l * 0.12} ${l * 2}`} stroke="#DCEBFF" strokeWidth={1.8 + (i % 3)} strokeLinecap="round" />; })}{Array.from({ length: 16 }, (_, i) => { const u = ((f + i * 5) % 14) / 14; const g = Math.floor((f + i * 5) / 14); const x = ((g * 311 + i * 137) % 1080); const y = 1480 + ((g * 97 + i * 53) % 400); return <ellipse key={`p${i}`} cx={x} cy={y} rx={40 * u} ry={11 * u} fill="none" stroke="#DCEBFF" strokeWidth={4 * (1 - u)} />; })}</g>;
const Ember: React.FC<{ f: number; bocor?: boolean }> = ({ f, bocor }) => <g><path d="M-90 0H90L70 150H-70Z" fill="#2F6FD0" stroke={K} strokeWidth={9} /><ellipse rx={90} ry={24} fill="#BFE6FF" stroke={K} strokeWidth={8} /><path d="M-90 0Q0 -150 90 0" stroke={K} strokeWidth={9} fill="none" />{bocor ? <><circle cx={-20} cy={96} r={11} fill={K} /><circle cx={34} cy={70} r={9} fill={K} />{[[-20, 96], [34, 70]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q${-60 + i * 130} 10 ${-90 + i * 190} ${190 + Math.sin(f * 0.6 + i) * 16}`} stroke="#8FDCFF" strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="30 12" strokeDashoffset={-f * 11} />)}</> : null}</g>;
const Juna: React.FC<{ f: number; pr: Pr; di: V3; mood: [number, "gembira" | "senang" | "kaget" | "cemas"][]; bocor?: boolean; papan?: number; suara?: "H"; tegun?: boolean }> = ({ f, pr, di, mood, bocor, papan = 0, suara, tegun }) => (
  <Di pr={pr} di={di} tinggi={1.72} set="hujan" naik={tegun ? 0 : Math.abs(Math.sin(f * 0.2)) * 0.03}>
    <Or b={JUNA} f={f} suara={suara} p={{ mood, lihat: -0.4, kiri: { x: -104, y: 60, bentuk: "genggam" }, kanan: { x: 108, y: papan ? -70 : 60, bentuk: "genggam" } }} />
    <g transform="translate(-120 -240)"><Ember f={f} bocor={bocor} /></g>
    {papan > 0 ? <g transform={`translate(170 -420) scale(${papan}) rotate(5)`}><path d="M0 0V170" stroke="#6B4228" strokeWidth={16} /><rect x={-150} y={-150} width={300} height={170} rx={14} fill="#FFF3D6" stroke={K} strokeWidth={9} /><Tx y={-84} s={58} w="#0E6BB8">AIR HUJAN</Tx><Tx y={-20} s={50} w="#E0342B">FRESH!</Tx></g> : null}
  </Di>
);
export const AirHujan: React.FC<P> = ({ f, s, pr }) => (
  <>
    <Juna f={f} pr={pr} di={[0.75, -1.5, 0.14]} mood={[[0, "gembira"]]} papan={pop(f, m("hujan") + 14)} suara="H" />
    <Di pr={pr} di={[-0.75, -1.3, 0.14]} tinggi={1.55} set="hujan"><Tn f={f} p={{ mood: [[0, "datar"], [m("hujan") + 36, "pikir"]], lihat: 0.8, kiri: [-205, 95], kanan: [205, 95] }} /></Di>
    <Hujan f={f} kuat={0.35 + 0.4 * naik(f, s.f0, 60)} /><KilatLayar l={f - s.f0} kuat={0.7} />
  </>
);
export const Langit: React.FC<P> = ({ f, pr }) => {
  const b = kata("langit", "datang dari"); const j = b + 14; const z = 6 * (1 - naik(f, j, 10, (q) => q * q)); const x = 1.0;
  return (
    <>
      <Juna f={f} pr={pr} di={[0.95, -1.3, 0.14]} mood={[[0, "senang"], [b, "gembira"]]} />
      <Di pr={pr} di={[-0.62, -1.5, 0.14]} tinggi={1.6} set="hujan"><Tn f={f} p={{ mood: [[0, "senang"], [b, "datar"]], lihat: f < b ? 0.7 : 0.1, lihatY: f > b ? -1 : 0, kiri: [-205, 95], kanan: f > b ? [200, -230] : [235, -20] }} /></Di>
      {f >= j ? <Di pr={pr} di={[0.15, -2.1, 0.14]} tinggi={1.3} set="hujan" naik={z + Math.abs(getar(f, j + 10, 0.4, 0.4, 0.12))} putar={f < j + 10 ? 180 : 0}><Or b={BOCAH} f={f} p={{ mood: [[0, "kaget"], [j + 22, "senang"]], kiri: { x: -120, y: -110, bentuk: "buka" }, kanan: { x: 120, y: -110, bentuk: "buka" } }} /></Di> : null}
      {(() => { const p = pr([0.15, -2.1, 0.14]); return p ? <Asap l={f - j - 10} x={p[0]} y={p[1]} s={1.7} warna="#DCEBFF" teduh="#9FB8D8" /> : null; })()}
      <Hujan f={f} /><g opacity={0} >{x}</g>
    </>
  );
};
export const HENTI = m("siap") + 70;
export const Siap: React.FC<P> = ({ f: f0, pr }) => {
  const f = Math.min(f0, HENTI); const o = kata("siap", "operasionalnya"); const h = f0 - HENTI;
  return (
    <>
      <g style={h > 0 ? { filter: "saturate(.55)" } : undefined}>
        <Juna f={f} pr={pr} di={[0.85, -1.5, 0.14]} mood={[[0, "gembira"], [o, "kaget"]]} bocor={f >= o - 8} papan={1} tegun={f > o} />
        <Di pr={pr} di={[-0.65, -1.6, 0.14]} tinggi={1.6} set="hujan"><Tn f={f} p={{ mood: [[0, "kaget"], [m("siap") + 26, "datar"]], lihat: 0.7, lihatY: 0.3, kiri: f < o ? [-90, -240] : [-205, 95], kanan: f < o ? [90, -240] : [150, -150], rambut: f < o ? 0 : -18 }} /></Di>
        <Hujan f={f} />
      </g>
      {f >= o ? <Cap pr={pr} di={[0.45, -1.5, 0.98]} f={f} t={o} teks="BOCOR" warna="#FF6B5E" s={0.95} /> : null}
      <KilatLayar l={h} kuat={0.9} />{h > 0 ? <rect x={14} y={14} width={1052} height={1892} fill="none" stroke="#fff" strokeWidth={30} /> : null}
    </>
  );
};
export const Penutup: React.FC<{ l: number }> = ({ l }) => {
  const q = naik(l, 6, 12, lepas); const b = pop(l, 16);
  return (
    <g><rect width={1080} height={1920} fill="#0B0D22" opacity={0.74 * naik(l, 0, 8)} />
      <g transform={`translate(540 ${760 - (1 - q) * 500}) rotate(-4)`}><rect x={-430} y={-170} width={860} height={420} rx={56} fill={K} /><rect x={-414} y={-154} width={828} height={388} rx={44} fill="#2E8FD8" /><Tx y={20} s={170} w="#fff" tepi={30}>LHO,</Tx><Tx y={176} s={150} w="#FFD23F" tepi={28}>KOK GITU?</Tx></g>
      {b > 0 ? <g transform={`translate(540 1130) scale(${b})`}><Tx s={54} w="#fff">Kamu lebih sering beli</Tx><Tx y={70} s={54} w="#fff">botol atau galon?</Tx></g> : null}
    </g>
  );
};
void BARIS; void TUTUP; void GarisPusat; void Hantam;
