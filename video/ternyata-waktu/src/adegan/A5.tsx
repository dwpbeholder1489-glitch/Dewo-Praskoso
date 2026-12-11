import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HP } from "../Benda";
import { Lapis, Panggung } from "../Panggung";
import { Stickman } from "../rig/Stickman";
import { w } from "../tema";
import { Kartu, Label, Stempel } from "../Teks";
import { jalan, kf, maju, pop, pose, tahan2 } from "../util";
import { KARTU, LT, TITIK, TokoBelakang, TokoDepan, TokoTengah } from "./Toko";

const MUNCUL = [80, 140, 206, 296];
const C = w.charcoal;

export const A5: React.FC = () => {
  const f = useCurrentFrame();
  const fc = tahan2(f);
  if (f >= 585) {
    // "file pengembangan" tertutup empat kartu
    const g = f - 585;
    return (
      <AbsoluteFill style={{ background: w.krem }}>
        <Panggung kam={{ x: 540, y: 960, z: kf(g, [[0, 1], [165, 1.08]]) }}>
          <Lapis d={1}>
            <rect x={0} y={0} width={1080} height={1920} fill={w.krem} />
            <Kartu x={540} y={900} s={1.6} judul="Rencana maju" sub="pengembangan toko" ikon="maju" warna={w.hijau} />
            {KARTU.map((k, i) => {
              const m = 20 + i * 14;
              if (g < m) return null;
              const t = maju(g, m, m + 10);
              return <Kartu key={i} x={540 + (1 - t) * (i % 2 ? 700 : -700) + (i - 1.5) * 24} y={830 + i * 46} s={1.25} putar={(i - 1.5) * 4} judul={k.judul} sub={k.sub} ikon={k.ikon} />;
            })}
          </Lapis>
        </Panggung>
        <Stempel f={f} mulai={690} teks="DITUNDA LAGI" y={1180} ukuran={100} warna={w.putih} latar={w.merah} putar={-6} />
      </AbsoluteFill>
    );
  }
  // posisi pemilik & kamera mengikuti rute rak–kasir–HP
  const xP = kf(f, [
    [0, 1000], [70, 1000], [96, 1560], [126, 1560], [150, 1010], [200, 1010], [270, 1010], [290, 1560], [414, 1560],
    [450, TITIK.gudang + 160], [480, TITIK.gudang + 160], [512, 980], [540, 980], [570, 1560], [585, 1560],
  ]);
  const xP2 = kf(f - 1, [
    [0, 1000], [70, 1000], [96, 1560], [126, 1560], [150, 1010], [200, 1010], [270, 1010], [290, 1560], [414, 1560],
    [450, TITIK.gudang + 160], [480, TITIK.gudang + 160], [512, 980], [540, 980], [570, 1560], [585, 1560],
  ]);
  const v = xP - xP2;
  const gerak = Math.abs(v) > 0.5;
  const panik = f >= 414;
  const hp = f >= 206 && f < 270;
  const laci = maju(f, 150, 162) * (f < 200 ? 1 : 1 - maju(f, 200, 210));
  let p = gerak ? pose(jalan(fc, panik ? "panik" : "biasa")) : pose({ la1: 14, ra1: -14 });
  if (!gerak && f >= 96 && f < 126) p = pose({ ra1: -80, ra2: -20, head: 4 }); // cek rak
  if (!gerak && f >= 150 && f < 200) p = pose({ ra1: -50, ra2: -30, lean: 14, head: 10 }); // buka laci
  if (hp) p = pose({ ra1: -40, ra2: -120, head: 8 });
  if (!gerak && f >= 296 && f < 414) p = pose({ ra1: -70, ra2: -70, la1: 30, head: 6 });
  const kamX = f < 70 ? kf(f, [[0, 1150], [70, 1100]]) : Math.max(700, Math.min(1500, xP + (f >= 414 ? 0 : 80)));
  const kamZ = f < 70 ? kf(f, [[0, 0.72], [70, 0.8]]) : f < 312 ? 1.25 : f < 414 ? kf(f, [[312, 1.25], [340, 0.95]]) : 0.85;
  const kecil = maju(f, 312, 340);
  const ekspresi = panik ? "panik" : f >= 296 ? "bingung" : f >= 140 ? "datar" : "santai";
  return (
    <AbsoluteFill>
      <Panggung kam={{ x: kamX, y: f < 312 && f >= 70 ? 900 : 1020, z: kamZ }} latar="#EFE7D6">
        <TokoBelakang />
        <TokoTengah laci={laci} tipis>
          <Stickman x={xP} y={LT - 188} p={p} tampak={gerak ? "samping" : "depan"} balik={gerak && v < 0} apron ekspresi={ekspresi} keringat={panik ? 1 : 0} tanganKanan={hp ? <HP s={1.4} nyala /> : undefined} />
        </TokoTengah>
        <TokoDepan />
        {/* kartu masalah (koordinat layar) */}
        <Lapis d={0}>
          {KARTU.map((k, i) => {
            if (f < MUNCUL[i]) return null;
            const sc = pop(f, MUNCUL[i], 10);
            const besar = { x: 540 + (i % 2 ? 24 : -24), y: 330 + i * 150, s: 1.1 };
            const kc = { x: 210 + i * 210, y: 330, s: 0.42 };
            const x = besar.x + (kc.x - besar.x) * kecil;
            const y = besar.y + (kc.y - besar.y) * kecil;
            const s = (besar.s + (kc.s - besar.s) * kecil) * sc;
            return <Kartu key={i} x={x} y={y} s={s} putar={(i % 2 ? 2 : -2) * (1 - kecil)} judul={k.judul} sub={k.sub} ikon={k.ikon} />;
          })}
        </Lapis>
      </Panggung>
      {f < 70 ? <div style={{ position: "absolute", inset: 0, borderLeft: `${kf(f, [[0, 130], [18, 0]])}px solid #B07A4F`, borderRight: `${kf(f, [[0, 130], [18, 0]])}px solid #B07A4F` }} /> : null}
      {f >= 80 && f < 414 ? <Label teks="Konsep · toko fiktif" x={90} y={1290} /> : null}
      {panik ? <Stempel f={f} mulai={420} sampai={585} teks={"gudang → kasir → HP"} y={330} ukuran={64} warna={C} latar={w.putih} putar={-2} /> : null}
    </AbsoluteFill>
  );
};
