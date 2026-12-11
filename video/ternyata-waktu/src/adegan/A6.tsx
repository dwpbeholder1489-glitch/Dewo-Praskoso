import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Lapis, Panggung } from "../Panggung";
import { Stickman } from "../rig/Stickman";
import { FONT, w } from "../tema";
import { Kartu, Label, Stempel } from "../Teks";
import { jalan, kf, maju, pop, pose, tahan2 } from "../util";
import { KARTU, LT, TokoBelakang, TokoDepan, TokoTengah } from "./Toko";

const C = w.charcoal;

const Tombol: React.FC<{ f: number; mulai: number; teks: string; y: number }> = ({ f, mulai, teks, y }) => {
  if (f < mulai) return null;
  const s = pop(f, mulai, 12);
  const coret = maju(f, mulai + 18, mulai + 30);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: y, display: "flex", justifyContent: "center" }}>
      <div style={{ position: "relative", transform: `scale(${s})` }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 84, color: w.putih, background: "#64748B", border: `8px solid ${C}`, borderRadius: 999, padding: "22px 60px", boxShadow: `0 14px 0 ${C}`, opacity: 1 - coret * 0.45 }}>↻ {teks}</div>
        <svg width={700} height={220} style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", overflow: "visible" }}>
          <line x1={20} y1={200} x2={20 + 660 * coret} y2={200 - 180 * coret} stroke={w.merah} strokeWidth={22} strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

export const A6: React.FC = () => {
  const f = useCurrentFrame();
  const fc = tahan2(f);
  if (f >= 200 && f < 420) {
    // OTS: kartu disusun satu per satu (contoh prioritas, bukan layar aplikasi)
    const g = f - 200;
    return (
      <AbsoluteFill>
        <Panggung kam={{ x: 540, y: 960, z: kf(g, [[0, 1], [220, 1.05]]) }} latar="#EFE7D6">
          <Lapis d={0.9}>
            <rect x={-200} y={-200} width={1500} height={2400} fill="#EFE7D6" />
            <rect x={110} y={300} width={860} height={960} rx={26} fill={w.putih} stroke={C} strokeWidth={7} />
            <text x={540} y={390} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill={C}>Satu per satu</text>
            {KARTU.map((k, i) => {
              const m = i === 0 ? 0 : 40 + i * 40;
              if (g < m) return null;
              const done = (i === 0 && g >= 0) || (i === 1 && g >= 110);
              return (
                <g key={i} transform={`translate(0 ${(1 - pop(g, m, 10)) * 40})`} opacity={Math.min(1, (g - m) / 6 + 0.01)}>
                  <circle cx={190} cy={520 + i * 190} r={34} fill={done ? w.hijau : w.abu} stroke={C} strokeWidth={5} />
                  <text x={190} y={534 + i * 190} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill={done ? w.putih : C}>{i + 1}</text>
                  <Kartu x={600} y={520 + i * 190} s={0.8} judul={k.judul} sub={k.sub} ikon={k.ikon} warna={done ? w.hijau : w.ungu} centang={done ? 1 : 0} redup={i > 1 ? 0.6 : 0} />
                </g>
              );
            })}
          </Lapis>
          <Lapis d={1.35}>
            <Stickman x={150} y={1760} s={1.4} p={pose({ ra1: -40, ra2: -60, head: 4 })} tampak="belakang" apron />
          </Lapis>
        </Panggung>
        <Label teks="Contoh prioritas · konsep" x={140} y={250} />
        <Stempel f={f} mulai={200} sampai={262} teks="SATU DULU" y={1180} ukuran={90} warna={w.putih} latar={w.hijau} />
      </AbsoluteFill>
    );
  }
  // wide tenang (ulang rute toko, lebih lambat)
  const xP = kf(f, [[0, 1000], [150, 1560]]);
  const jalanAktif = f < 150;
  const ambil = maju(f, 168, 186);
  let p = jalanAktif ? pose(jalan(fc, "malas")) : pose({ ra1: -14 - ambil * 120, ra2: -20, la1: 14, head: -4 });
  if (f >= 420) p = pose({ la1: 14, ra1: -14, head: Math.sin(f / 30) * 2 });
  const kam = f < 420 ? { x: kf(f, [[0, 1150], [200, 1450]]), y: 1000, z: kf(f, [[0, 0.95], [200, 1.15]]) } : { x: 1450, y: 980, z: 1.2 };
  return (
    <AbsoluteFill>
      <Panggung kam={kam} latar="#EFE7D6">
        <TokoBelakang />
        <TokoTengah tipis>
          <Stickman x={xP} y={LT - 188} p={p} tampak={jalanAktif ? "samping" : "depan"} apron ekspresi={f >= 420 ? "lega" : "santai"} />
        </TokoTengah>
        <TokoDepan />
        <Lapis d={0}>
          {KARTU.map((k, i) => {
            const pilih = i === 0 && f >= 168;
            const y = pilih ? kf(f, [[168, 330], [186, 760]]) : 300 + i * 52;
            const x = pilih ? kf(f, [[168, 300], [186, 560]]) : 300 + i * 160;
            if (f >= 420 && i > 0) return null;
            return <Kartu key={i} x={x} y={f >= 420 ? 520 : y} s={pilih || f >= 420 ? 0.95 : 0.5} redup={pilih ? 0 : 1} judul={k.judul} sub={k.sub} ikon={k.ikon} warna={pilih && f >= 190 ? w.hijau : w.ungu} centang={pilih ? pop(f, 190, 10) : 0} />;
          })}
        </Lapis>
      </Panggung>
      <Stempel f={f} mulai={196} sampai={200} teks="SATU DULU" y={980} ukuran={100} warna={w.putih} latar={w.hijau} />
      <Tombol f={f} mulai={430} teks="RESTART" y={860} />
      {f >= 560 ? <Tombol f={f} mulai={600} teks="RESPAWN" y={1060} /> : null}
    </AbsoluteFill>
  );
};
