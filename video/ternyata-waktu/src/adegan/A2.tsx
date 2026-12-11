import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HP, Kontroler } from "../Benda";
import { Lapis, Panggung } from "../Panggung";
import { Stickman } from "../rig/Stickman";
import { FONT, w } from "../tema";
import { Label, Stempel } from "../Teks";
import { kf, maju, pose, tahan2 } from "../util";

const C = w.charcoal;
const T: React.FC<{ x: number; y: number; s?: number; b?: number; c?: string; a?: "start" | "middle" | "end"; children: React.ReactNode }> = ({ x, y, s = 40, b = 800, c = C, a = "middle", children }) => (
  <text x={x} y={y} fontFamily={FONT} fontWeight={b} fontSize={s} fill={c} textAnchor={a}>
    {children}
  </text>
);

const Coret: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`} opacity={t > 0 ? 1 : 0}>
    <line x1={-60} y1={-60} x2={-60 + 120 * Math.min(1, t * 2)} y2={-60 + 120 * Math.min(1, t * 2)} stroke={w.merah} strokeWidth={14} strokeLinecap="round" />
    {t > 0.5 ? <line x1={60} y1={-60} x2={60 - 120 * (t - 0.5) * 2} y2={-60 + 120 * (t - 0.5) * 2} stroke={w.merah} strokeWidth={14} strokeLinecap="round" /> : null}
  </g>
);

/** Papan rencana di dinding. Isi berganti per beat. */
const Papan: React.FC<{ f: number }> = ({ f }) => {
  const fase = f < 150 ? 0 : f < 300 ? 1 : f < 450 ? 2 : 3;
  return (
    <g>
      <rect x={110} y={400} width={860} height={680} rx={22} fill={w.putih} stroke={C} strokeWidth={8} />
      <rect x={110} y={400} width={860} height={90} rx={22} fill={w.hijau} stroke={C} strokeWidth={8} />
      <rect x={114} y={460} width={852} height={30} fill={w.hijau} />
      <T x={540} y={462} s={50} b={900} c={w.putih}>RENCANA</T>
      {fase === 0 ? (
        <g>
          {["JUM", "SAB", "MIN", "SEN"].map((d, i) => (
            <g key={d}>
              <circle cx={220 + i * 213} cy={760} r={26} fill={i === 3 ? w.merah : w.hijau} stroke={C} strokeWidth={5} />
              <T x={220 + i * 213} y={850} s={40}>{d}</T>
            </g>
          ))}
          <path d={`M 220 700 C 400 640, 640 640, ${220 + 639 * maju(f, 10, 70)} 700`} stroke={w.hijau} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="1 0" />
          <T x={540} y={620} s={44} b={700} c="#57534E">dikerjain santai, beres ✓</T>
          <T x={540} y={960} s={34} b={600} c="#78716C">(semuanya mulus)</T>
        </g>
      ) : null}
      {fase === 1 ? (
        <g>
          <T x={200} y={640} s={40} a="start">Estimasi</T>
          <rect x={200} y={660} width={220 * maju(f, 160, 185)} height={70} rx={12} fill={w.hijau} stroke={C} strokeWidth={5} />
          <T x={200} y={830} s={40} a="start">Kenyataan</T>
          <rect x={200} y={850} width={680 * maju(f, 200, 250)} height={70} rx={12} fill={w.ungu} stroke={C} strokeWidth={5} />
          <T x={540} y={1030} s={32} b={600} c="#78716C">Ilustrasi · tanpa angka asli</T>
        </g>
      ) : null}
      {fase === 2 ? (
        <g>
          <T x={540} y={580} s={42} b={800}>Gangguan:</T>
          <g transform="translate(330 790)">
            <HP s={2.4} nyala />
            <circle cx={40} cy={-80} r={22} fill={w.merah} stroke={C} strokeWidth={4} />
          </g>
          <g transform="translate(750 790)">
            <Kontroler s={2.2} />
          </g>
          <Coret x={330} y={790} t={maju(f, 320, 340)} />
          <Coret x={750} y={790} t={maju(f, 380, 400)} />
          <T x={330} y={960} s={34} b={700}>notif</T>
          <T x={750} y={960} s={34} b={700}>ajak mabar</T>
        </g>
      ) : null}
      {fase === 3 ? (
        <g>
          <Stickman x={330} y={870} s={0.95} p={pose({ ra1: -30, ra2: -110, la1: 20, la2: -10 })} ekspresi="senyum" ideal />
          {["Bangun pagi", "Nyicil tugas", "Nggak main HP"].map((t, i) => (
            <g key={t}>
              <rect x={520} y={600 + i * 120} width={56} height={56} rx={10} fill={w.putih} stroke={C} strokeWidth={5} />
              {f > 480 + i * 22 ? <path d={`M 532 ${628 + i * 120} l 12 14 l 24 -30`} stroke={w.hijau} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
              <T x={600} y={642 + i * 120} s={40} b={700} a="start">{t}</T>
            </g>
          ))}
          <T x={540} y={1030} s={36} b={800} c={w.hijau}>Diri lo besok</T>
        </g>
      ) : null}
    </g>
  );
};

export const A2: React.FC = () => {
  const f = useCurrentFrame();
  const fc = tahan2(f);
  if (f >= 600) {
    // split reaction: kiri diri ideal (rencana), kanan diri asli. Rack focus ke kanan di "beda tanggal".
    const rack = maju(f, 640, 656);
    const tag = f >= 652 ? "BESOK" : "HARI INI";
    return (
      <AbsoluteFill>
        <Panggung kam={{ x: 540, y: 960, z: 1 }} latar={w.krem}>
          <Lapis d={1} fokus={1 - rack}>
            <rect x={0} y={0} width={540} height={1920} fill="#FEF9C3" />
            <Stickman x={270} y={1080} s={1.1} p={pose({ ra1: -30, ra2: -110 })} ekspresi="senyum" ideal />
          </Lapis>
          <Lapis d={1} fokus={0.35 + rack * 0.65}>
            <rect x={540} y={0} width={540} height={1920} fill={w.dinding} />
            <rect x={570} y={1080} width={480} height={90} rx={30} fill="#E58E6B" stroke={C} strokeWidth={6} />
            <Stickman x={700} y={1060} s={0.95} p={pose({ root: 84, la1: 30, la2: 20, ra1: -20, ra2: -100, ll1: -10, rl1: 6, rl2: 10, head: -6 })} tampak="samping" ekspresi="malas" kedip={fc % 60 > 44} />
          </Lapis>
          <line x1={540} y1={0} x2={540} y2={1920} stroke={C} strokeWidth={8} />
        </Panggung>
        <div style={{ position: "absolute", left: 110, top: 520, fontFamily: FONT, fontWeight: 900, fontSize: 44, color: C, opacity: 0.4 + 0.6 * (1 - rack) }}>RENCANA</div>
        <div style={{ position: "absolute", left: 640, top: 520, fontFamily: FONT, fontWeight: 900, fontSize: 44, color: w.putih, background: f >= 652 ? w.ungu : C, padding: "6px 20px", borderRadius: 14, transform: `scale(${f >= 652 ? 1 + 0.15 * Math.max(0, 1 - (f - 652) / 8) : 1})` }}>{tag}</div>
        <div style={{ position: "absolute", left: 600, top: 620, fontFamily: FONT, fontWeight: 700, fontSize: 32, color: "#57534E", opacity: rack }}>orangnya masih sama</div>
      </AbsoluteFill>
    );
  }
  const kam = f < 450 ? { x: 540, y: kf(f, [[0, 900], [450, 860]]), z: kf(f, [[0, 1.0], [450, 1.06]]) } : { x: kf(f, [[450, 540], [520, 500]]), y: kf(f, [[450, 860], [520, 760]]), z: kf(f, [[450, 1.06], [520, 1.5]]) };
  const oleng = Math.sin(fc / 20) * 2;
  return (
    <AbsoluteFill>
      <Panggung kam={kam} latar={w.dinding}>
        <Lapis d={0.8}>
          <rect x={-600} y={1300} width={2400} height={1000} fill={w.lantai} />
          <line x1={-600} y1={1300} x2={1800} y2={1300} stroke={C} strokeWidth={6} />
        </Lapis>
        <Lapis d={1}>
          <Papan f={f} />
        </Lapis>
        <Lapis d={1.35} fokus={f >= 450 ? 0.4 : 1}>
          {/* over-the-shoulder: punggung pelajar di latar depan */}
          <Stickman x={170} y={1760} s={1.45} p={pose({ head: oleng, la1: 10, ra1: -10 })} tampak="belakang" />
        </Lapis>
      </Panggung>
      <Stempel f={f} mulai={81} sampai={300} teks="PLANNING FALLACY" y={240} ukuran={76} warna={w.putih} latar={w.ungu} putar={-3} />
      {f >= 110 && f < 300 ? <Label teks="meremehkan waktu yang dibutuhkan" x={170} y={340} /> : null}
    </AbsoluteFill>
  );
};
