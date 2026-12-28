import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame } from "remotion";
import { Alien, Helm } from "./alien";
import { Bahan, Di, Pr } from "./gaya3d";
import { kam, proyeksi, Shot, shotPada, V3 } from "./jalur";
import { bicara, m } from "./naskah";
import { Mood, moodPada, PoseTanya, Tanya } from "./Tanya";
import { Gaya, Teks } from "./Teks";
import { getar, kf, lepas, mantul, naik } from "./waktu";

type PT = Partial<Omit<PoseTanya, "wajah">> & { mood: [number, Mood][] };
const T: React.FC<{ f: number; p: PT }> = ({ f, p }) => {
  const { mood, ...q } = p;
  const w = moodPada(f, mood);
  const b = bicara(f);
  return <Tanya f={f} p={{ wajah: { ...w, buka: Math.max(w.buka, b * 44), lebar: b > 0.1 ? Math.max(w.lebar, 20) : w.lebar }, kiri: [-215, 95], kanan: [215, 95], rambut: Math.sin(f * 0.17) * 6 + getar(f, mood.reduce((n, [t]) => (f >= t ? t : n), 0), 22), ...q }} />;
};
const pop = (f: number, t: number, n = 11) => (f < t ? 0 : naik(f, t, n, mantul));
/** stiker hitungan yang menempel di titik dunia */
const Cap: React.FC<{ pr: Pr; di: V3; f: number; t: number; teks: string; warna: string; s?: number }> = ({ pr, di, f, t, teks, warna, s = 1 }) => {
  const p = pr(di);
  const q = pop(f, t);
  if (!p || q <= 0) return null;
  const w = teks.length * 34 + 60;
  return (
    <g transform={`translate(${p[0]} ${p[1]}) scale(${q * s}) rotate(${-5 + getar(f, t + 6, 9)})`}>
      <path d="M-16 -8L0 26L16 -8Z" fill="#10143A" /><rect x={-w / 2 - 7} y={-93} width={w + 14} height={90} rx={24} fill="#10143A" /><rect x={-w / 2} y={-86} width={w} height={76} rx={18} fill={warna} />
      <text y={-29} fontFamily="Jakarta" fontWeight={800} fontSize={56} textAnchor="middle" fill={warna === "#D81828" ? "#fff" : "#10143A"}>{teks}</text>
    </g>
  );
};
type P = { f: number; s: Shot; pr: Pr };

const Jalan: React.FC<P> = ({ f, s, pr }) => {
  const q = (f - s.f0) / (s.f1 - s.f0);
  const l = f * 0.42;
  return (
    <Di pr={pr} di={[-3.55 + q * 3.25, -3.3, 0.15]} set="jalan" naik={Math.abs(Math.sin(l)) * 0.035} putar={Math.sin(l) * 2.4}>
      <T f={f} p={{ mood: [[0, "senang"], [m("eh") + 18, "pikir"]], langkah: l, lihat: kf(f, [[0, 0.7], [24, 0.7], [32, -0.5], [54, -0.5], [62, 0.8]]), lihatY: -0.3, kiri: [-205 + Math.sin(l) * 26, 95 + Math.cos(l) * 14], kanan: f > m("eh") + 20 ? [120, 92 + Math.sin(f * 0.3) * 5] : [205 + Math.sin(l) * 26, 95 - Math.cos(l) * 14] }} />
    </Di>
  );
};
const Naik: React.FC<P> = ({ f, s, pr }) => {
  const t = (n: number) => s.f0 + n;
  return (
    <>
      <Di pr={pr} di={[-0.35, -3.35, 0.15]} set="jalan" naik={getar(f, t(8), 0.12, 0.4, 0.2) > 0 ? getar(f, t(8), 0.12, 0.4, 0.2) : 0}>
        <T f={f} p={{ mood: [[0, "pikir"], [t(6), "kaget"]], lihat: kf(f, [[t(0), 0.8], [t(12), -0.9], [t(24), -0.9], [t(32), 0.9], [t(44), 0.9], [t(50), 0]]), lihatY: -0.8, kiri: f > t(10) && f < t(28) ? [-245, -20] : [-190, -140], kanan: f > t(28) ? [245, -60] : [190, 60] }} />
      </Di>
      <Cap pr={pr} di={[0, -0.6, 4.75]} f={f} t={t(5)} teks="SATU" warna="#FFD23F" />
      <Cap pr={pr} di={[-9.4, 20.5, 5.6]} f={f} t={t(22)} teks="DUA" warna="#fff" s={0.86} />
      <Cap pr={pr} di={[8.2, 14.6, 5.4]} f={f} t={t(32)} teks="TIGA" warna="#FFD23F" s={0.9} />
      <Cap pr={pr} di={[10.4, 41.6, 17.6]} f={f} t={t(43)} teks="LHO?!" warna="#D81828" s={0.95} />
    </>
  );
};
const Angkasa: React.FC<P> = ({ f, s, pr }) => {
  const a = pr([0, 0, 4.2]);
  const b = pr([0, 0, -1.6]);
  return (
    <>
      {a && b ? Array.from({ length: 5 }, (_, i) => { const q = ((f * 0.022 + i / 5) % 1); return <ellipse key={i} cx={a[0] + (b[0] - a[0]) * q} cy={a[1] + (b[1] - a[1]) * q} rx={(1.1 + 2.3 * q) * a[2]} ry={(0.28 + 0.5 * q) * a[2]} fill="none" stroke="#CFFFF0" strokeWidth={7} opacity={0.34 * Math.sin(q * Math.PI)} />; }) : null}
      <Di pr={pr} di={[0.95, -2.35, -0.28]} tinggi={0.95} set="angkasa" bayang={0}><Alien f={f} lambai={1} /></Di>
      <Di pr={pr} di={[-1.25 + (f - s.f0) * 0.006, -4.6, -3.0 + Math.sin(f * 0.06) * 0.16]} tinggi={1.75} set="angkasa" bayang={0} putar={-14 + Math.sin(f * 0.05) * 9}>
        <T f={f} p={{ mood: [[0, "kaget"]], lihat: 0.6, lihatY: -0.9, kaki: 1, kiri: [-220, -60 + Math.sin(f * 0.12) * 40], kanan: [230, -100 + Math.cos(f * 0.12) * 40] }} /><Helm />
      </Di>
    </>
  );
};
const Mars: React.FC<P> = ({ f, s, pr }) => {
  const n = 22;
  const l = (f - s.f0) / n;
  const q = l % 1;
  const y = -9.2 + ((f - s.f0) / (s.f1 - s.f0)) * 4.4;
  const h = Math.sin(q * Math.PI) * 0.62;
  const kaki: V3 = [0.55, y, 0.07];
  const tanah = pr([0.55, -9.2 + ((s.f0 + Math.floor(l) * n - s.f0) / (s.f1 - s.f0)) * 4.4, 0.07]);
  return (
    <>
      {tanah && l > 1 && q < 0.5 ? Array.from({ length: 7 }, (_, i) => <circle key={i} cx={tanah[0] + (i - 3) * (22 + q * 120)} cy={tanah[1] - Math.abs(3 - i) * -5 - q * 60} r={(16 + (i % 3) * 7) * (1 + q)} fill="#E89262" opacity={0.6 * (1 - q * 2)} />) : null}
      <Di pr={pr} di={kaki} naik={h} set="mars" putar={Math.sin(l * Math.PI) * 5}>
        <T f={f} p={{ mood: [[0, "senang"], [s.f0 + 44, "kaget"]], lihat: -0.55, lihatY: -0.5, kaki: Math.min(1, h * 2), gepeng: q < 0.12 || q > 0.92 ? 0.09 : -0.02, kiri: [-215, 40 - h * 210], kanan: [215, 40 - h * 210] }} /><Helm />
      </Di>
    </>
  );
};
const Kasir: React.FC<P> = ({ f, s, pr }) => {
  const t = s.f0 + 14;
  const n = pop(f, t);
  const b = pr([0.02, -0.55, 2.02]);
  return (
    <>
      <Di pr={pr} di={[0.16, -0.62, 0.3]} tinggi={1.62} set="mars" naik={(1 - naik(f, s.f0, 12, lepas)) * -1.4 + Math.abs(getar(f, s.f0 + 10, 0.06))} bayang={0.7}><Alien f={f} bicara={f > t && f < t + 46 ? Math.abs(Math.sin(f * 0.6)) : 0} /></Di>
      {b && n > 0 ? (
        <g transform={`translate(${b[0] - 40} ${b[1] - 60}) scale(${n}) rotate(${-3 + getar(f, t + 8, 5)})`}>
          <path d="M40 -10L96 66L104 -14Z" fill="#10143A" /><rect x={-372} y={-214} width={744} height={212} rx={52} fill="#10143A" /><path d="M50 -22L90 40L92 -24Z" fill="#fff" /><rect x={-362} y={-204} width={724} height={192} rx={44} fill="#fff" />
          <text y={-122} fontFamily="Jakarta" fontWeight={800} fontSize={62} textAnchor="middle" fill="#0A66B2">Selamat datang,</text><text y={-48} fontFamily="Jakarta" fontWeight={800} fontSize={62} textAnchor="middle" fill="#D81828">selamat belanja!</text>
        </g>
      ) : null}
      <Di pr={pr} di={[-0.72, -2.55, 0.1]} tinggi={1.12} set="mars" naik={Math.abs(getar(f, s.f0 + 12, 0.16, 0.35, 0.09))}>
        <T f={f} p={{ mood: [[0, "senang"], [s.f0 + 10, "kaget"], [s.f0 + 58, "datar"]], lihat: 0.85, lihatY: -0.5, kiri: [-185, 60], kanan: f > s.f0 + 10 && f < s.f0 + 56 ? [205, -120] : [190, 95] }} /><Helm />
      </Di>
    </>
  );
};
const ADEGAN: Record<string, React.FC<P>> = { jalan: Jalan, naik: Naik, angkasa: Angkasa, mars: Mars, kasir: Kasir };
const GAYA: Record<string, Gaya> = {
  eh: { y: 150 }, kenapa: { y: 130, keras: true, besar: 150 }, bumi: { y: 1440, keras: true, warna: "#8CFFD9", besar: 150 }, mars: { y: 200, keras: true, warna: "#FFD23F" }, kasir: { y: 1500, keras: true, besar: 230 },
};
export const Film: React.FC<{ suara?: boolean; musik?: boolean }> = ({ suara = true }) => {
  const f = useCurrentFrame();
  const s = shotPada(f);
  if (!s) return <AbsoluteFill style={{ background: "#0B0D22" }} />;
  const A = ADEGAN[s.nama];
  const pr = proyeksi(s, f);
  void kam;
  return (
    <AbsoluteFill style={{ background: "#0B0D22" }}>
      <Img src={staticFile(`latar/${String(f).padStart(5, "0")}.jpg`)} style={{ position: "absolute", width: 1080, height: 1920 }} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <Bahan />
        <A f={f} s={s} pr={pr} />
        <text x={540} y={1890} fontFamily="Jakarta" fontWeight={800} fontSize={24} fill="#fff" opacity={0.7} textAnchor="middle">Ilustrasi. Bukan iklan, tidak berafiliasi dengan Indomaret</text>
      </svg>
      <Teks f={f} gaya={GAYA} />
      {suara ? <Audio src={staticFile("audio/narasi.wav")} /> : null}
    </AbsoluteFill>
  );
};
