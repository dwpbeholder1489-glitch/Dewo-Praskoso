import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Jam, Kontroler } from "../Benda";
import { Lapis, Panggung } from "../Panggung";
import { Monster } from "../rig/Monster";
import { Stickman } from "../rig/Stickman";
import { FONT, w } from "../tema";
import { Stempel } from "../Teks";
import { kf, maju, pose, tahan2 } from "../util";
import { Dinding, KalenderTetap, MugMeja, Perabot } from "./Kamar";

const Chip: React.FC<{ judul: string; isi: string; y: number; o: number; warna: string }> = ({ judul, isi, y, o, warna }) => (
  <div style={{ position: "absolute", left: 440, top: y, width: 520, opacity: o, transform: `translateX(${(1 - o) * 40}px)`, fontFamily: FONT, background: w.putih, border: `5px solid ${w.charcoal}`, borderRadius: 22, padding: "14px 22px", borderLeft: `22px solid ${warna}` }}>
    <div style={{ fontWeight: 900, fontSize: 40, color: w.charcoal }}>{judul}</div>
    <div style={{ fontWeight: 600, fontSize: 30, color: "#57534E" }}>{isi}</div>
  </div>
);

export const A3: React.FC = () => {
  const f = useCurrentFrame();
  const fc = tahan2(f);
  const jam = f >= 260 && f < 440;
  const raih = maju(f, 120, 150);
  const kam = f < 200 ? { x: kf(f, [[0, 1560], [170, 640]]), y: 1080, z: 1.35 } : { x: 600, y: 1070, z: kf(f, [[200, 1.35], [660, 1.45]]) };
  const tenggelam = maju(f, 213, 230) * 18;
  const pegang = raih > 0.95;
  const k = Math.floor(fc / 4) % 2;
  const p = pegang
    ? pose({ lean: tenggelam ? -14 : 8, ll1: -86, ll2: 86, rl1: -80, rl2: 80, la1: -58, la2: -64 + k * 6, ra1: -50, ra2: -70 - k * 6, head: 6 })
    : pose({ lean: -10 + raih * 30, ll1: -86, ll2: 86, rl1: -80, rl2: 80, la1: 20, la2: -10, ra1: 10 - raih * 80, ra2: -10 - raih * 20, head: -raih * 6 });
  return (
    <AbsoluteFill>
      <Panggung kam={jam ? { x: 540, y: 960, z: 1 } : kam} latar={w.krem}>
        {jam ? (
          <Lapis d={1}>
            <rect x={-100} y={-100} width={1300} height={2200} fill={w.dinding} />
            <Jam x={540} y={980} r={330} menit={(f - 260) * 14} jam={9} bunyi={((f - 260) % 30) / 30 < 0.15 ? 0.6 : 0} />
          </Lapis>
        ) : (
          <>
            <Lapis d={0.85}>
              <Dinding />
            </Lapis>
            <Lapis d={1}>
              <Perabot tv={pegang} f={f} />
              <MugMeja f={f} uap={0} />
              {/* tugas berat di atas laptop */}
              <g transform="translate(1600 900)">
                <path d="M -80 0 L 80 0 L 60 -110 L -60 -110 Z" fill={w.charcoal} />
                <circle cx={0} cy={-128} r={22} fill="none" stroke={w.charcoal} strokeWidth={10} />
                <text x={0} y={-36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={w.putih}>TUGAS</text>
              </g>
              {!pegang ? <g transform="translate(720 1110)"><Kontroler s={1} /></g> : null}
              <Stickman x={470} y={1170 + tenggelam} p={p} tampak="samping" ekspresi={f >= 213 && f < 260 ? "lega" : pegang ? "fokus" : "santai"} tanganKanan={pegang ? <Kontroler s={0.9} /> : undefined} />
            </Lapis>
            <Lapis d={1.25}>
              {f >= 470 ? <Monster x={kf(f, [[470, -150], [500, 110]])} y={1240} r={52} squash={Math.sin(f / 6) * 0.5} langkah={f / 3} mataKe={1} /> : null}
            </Lapis>
          </>
        )}
        <Lapis d={0}>
          <KalenderTetap hari="SABTU" sub={f >= 380 ? "1 hari lagi" : "2 hari lagi"} />
        </Lapis>
      </Panggung>
      {f < 213 ? (
        <>
          <Chip judul="ESTIMASI" isi="salah hitung waktu" y={300} o={maju(f, 4, 16)} warna={w.kuning} />
          <Chip judul="MENUNDA" isi="pilih yang nyaman dulu" y={460} o={maju(f, 70, 82)} warna={w.ungu} />
        </>
      ) : null}
      <Stempel f={f} mulai={213} sampai={262} teks="SOFA MENANG" y={560} ukuran={96} warna={w.putih} latar="#E58E6B" putar={-4} />
      {jam ? <Stempel f={f} mulai={278} sampai={440} teks="waktu tetep jalan" x={640} y={600} ukuran={64} warna={w.charcoal} /> : null}
    </AbsoluteFill>
  );
};
