import React from "react";
import { useCurrentFrame } from "remotion";
import { EsTeh, Nota, Ponsel, Sutil, Uang } from "./benda";
import { Desa, KANAN, KIRI } from "./Desa";
import { posePelanggan, poseKamu, poseTetangga, poseEs } from "./Kartu";
import { Bentuk, INK, muka, Orang, Pose } from "./Orang";
import { Bayangan, Berdiri, Kamera } from "./Panggung";
import { moodPada, Tanya } from "./Tanya";
import { BOCAH, IBU, KAKEK, KAMU, MAS, TETANGGA, TUKANG_ES } from "./tokoh";
import { getar, kf, lepas, mantul } from "./waktu";

export const DURASI = 450;
const tegak = (r: number, isi: React.ReactNode) => <g transform={`translate(8 0) rotate(${-r})`}>{isi}</g>;
const ES_X = 880;

const Tokoh: React.FC<{ b: Bentuk; f: number; p: Pose; x: number; z: number; y?: number; s?: number; geser?: number }> = ({ b, f, p, x, z, y = 0, s = 1, geser = 0 }) => (
  <>
    <Bayangan x={x} y={0} z={z} w={270 * s} tinggi={p.lompat ?? 0} />
    <Berdiri x={x} y={y} z={z} skala={s}>
      <Orang b={b} f={f} p={p} geser={geser} />
    </Berdiri>
  </>
);

/* ---------- akting: mata dulu, lalu kepala, lalu tangan; selalu ada ancang-ancang ---------- */
const kamu = (f: number): Pose => {
  const aduk = kf(f, [[0, 1], [52, 1], [60, 0]]);
  const e = f * 0.42;
  const ide = kf(f, [[66, 0], [78, 1]], mantul);
  const lemas = kf(f, [[236, 0], [252, 1]]);
  const kx = -96 + Math.cos(e) * 22 * aduk;
  const ky = 34 + Math.sin(e) * 9 * aduk;
  return {
    wajah: muka(f, [[0, "senang"], [54, "datar"], [70, "ide"], [196, "gembira"], [212, "kaget"], [246, "cemas"]]),
    lihat: kf(f, [[0, 0.2], [54, 0.2], [58, -0.5], [68, 0], [196, 0], [206, 0.95]]),
    lihatY: kf(f, [[0, 0.8], [52, 0.8], [58, -0.9], [70, 0]]),
    tengok: kf(f, [[0, 3], [54, 3], [64, 7], [76, -6], [206, -2], [220, 5]]) + Math.sin(e) * 1.6 * aduk + getar(f, 78, 4),
    gepeng: kf(f, [[60, 0], [67, 0.055], [74, -0.05], [84, 0]]) + kf(f, [[204, 0], [208, 0.04], [214, -0.04], [224, 0]]),
    goyang: Math.sin(e - 0.8) * 7 * aduk + getar(f, 74, 22, 0.6, 0.09) + getar(f, 212, 20, 0.6, 0.09),
    condong: Math.sin(e) * 1.3 * aduk + lemas * 3,
    kanan: {
      x: 88 + 36 * ide - 34 * lemas,
      y: 104 - 150 * ide + 156 * lemas + Math.sin(e + 1) * 3 * aduk,
      putar: kf(f, [[0, 80], [66, 80], [78, -85], [236, -85], [252, 60]]),
      bentuk: ide > 0.4 && lemas < 0.5 ? "tunjuk" : "rileks",
    },
    kiri: {
      x: kx - 26 * ide,
      y: ky + 8 * ide,
      putar: 120,
      bentuk: "genggam",
      benda: tegak(120, <g transform={`rotate(${206 + Math.cos(e) * 12 * aduk})`}><Sutil /></g>),
    },
  };
};
const tetangga = (f: number): Pose => {
  const nota = kf(f, [[124, 0], [134, 1], [158, 1], [165, 0]], lepas);
  const teh = kf(f, [[166, 0], [178, 1]], mantul);
  return {
    wajah: muka(f, [[0, "senang"], [92, "curiga"], [128, "hitung"], [164, "senang"], [172, "licik"], [214, "gembira"]]),
    lihat: kf(f, [[0, -0.2], [90, -0.2], [98, -1], [122, -1], [130, 0.4], [160, 0.4], [170, 0], [212, -0.2]]),
    lihatY: kf(f, [[122, 0], [130, 0.8], [146, 0.8], [150, -0.8], [158, -0.8], [166, 0]]),
    tengok: kf(f, [[90, 0], [104, -8], [122, -8], [134, 6], [160, 6], [174, -4]]) + getar(f, 178, 3),
    condong: kf(f, [[90, 0], [106, -7], [122, -7], [134, 0]]),
    gepeng: kf(f, [[158, 0], [166, 0.05], [174, -0.035], [184, 0]]),
    goyang: getar(f, 106, 9, 0.5, 0.09) + getar(f, 176, 13, 0.6, 0.09),
    kanan: {
      x: 92 - nota * 4 + teh * 40,
      y: 118 - nota * 34 - teh * 108,
      putar: kf(f, [[120, 80], [134, -70], [170, -70], [178, -90]]),
      bentuk: nota > 0.3 || teh > 0.1 ? "genggam" : "rileks",
      benda: teh > 0.1 ? tegak(-90, <EsTeh />) : nota > 0.15 ? tegak(-70, <g transform={`translate(0 -28) scale(${nota})`}><Nota /></g>) : null,
    },
    kiri: { x: -92 + nota * 34, y: 112 - nota * 96 + (nota > 0.9 ? Math.abs(Math.sin(f * 0.5)) * 7 : 0), putar: 75 - nota * 130, bentuk: nota > 0.5 ? "tunjuk" : "rileks" },
  };
};
const tukangEs = (f: number): Pose => {
  const hp = kf(f, [[336, 0], [350, 1]], lepas);
  const hitung = f < 332 ? Math.abs(Math.sin(f * 0.3)) : 0;
  return {
    wajah: muka(f, [[0, "datar"], [366, "licik"]], 26),
    lihat: kf(f, [[0, 0.35], [338, 0.35], [348, 0.5], [378, 0.5], [390, 0]]),
    lihatY: kf(f, [[0, 0.9], [328, 0.9], [334, -0.1], [340, 0.8], [378, 0.8], [390, 0]]),
    tengok: kf(f, [[0, 4], [328, 4], [336, -2], [350, 5], [380, 5], [394, -4]]),
    goyang: Math.sin(f * 0.07) * 3 + getar(f, 334, 8, 0.5, 0.08),
    kanan: {
      x: 80, y: 84 + Math.sin(hp * Math.PI) * 60, putar: -85, bentuk: "genggam",
      benda: tegak(-85, hp > 0.5 ? <g transform={`rotate(${getar(f, 350, 7, 1.6, 0.12)})`}><Ponsel /></g> : <Uang />),
    },
    kiri: { x: -62 + hitung * 26 * (1 - hp), y: 122 - hitung * 34 * (1 - hp), putar: 40 },
  };
};

const kamera = (f: number): Kamera => ({
  x: kf(f, [[0, KIRI - 20], [60, KIRI + 5], [84, KIRI + 15], [106, KANAN - 25], [160, KANAN - 15], [188, KANAN - 10], [210, 0], [268, 20], [294, ES_X + 10], [388, ES_X + 5], [398, ES_X + 5], [416, ES_X - 130], [450, ES_X - 130]]),
  y: kf(f, [[0, -385], [60, -400], [84, -405], [106, -385], [188, -395], [210, -400], [268, -400], [294, -330], [346, -345], [388, -425], [398, -425], [416, -330]]),
  z: 0,
  rx: kf(f, [[0, -8], [70, -4], [106, -6], [188, -4], [210, -12], [268, -9], [294, -6], [388, -2], [416, -5]]),
  ry: kf(f, [[0, -15], [66, 7], [84, 9], [106, -16], [188, 11], [210, 4], [268, -7], [294, -17], [388, 5], [398, 5], [416, -4], [450, 3]]),
  rz: kf(f, [[0, 1.5], [70, -1], [106, 1.5], [188, -1], [210, 0], [294, 1.2], [388, 0]]),
  jarak: kf(f, [[0, -560], [58, -640], [74, -735], [86, -715], [96, -330], [106, -600], [150, -720], [188, -730], [210, 60], [268, 0], [294, -560], [345, -640], [388, -1010], [398, -1010], [416, -330], [450, -370]]),
});

/** Garis tepi digambar di lapis bawah supaya tidak menimpa huruf sebelahnya. */
const Judul: React.FC<{ warna: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ warna, style, children }) => (
  <div style={{ position: "relative", fontFamily: "Playfair", fontStyle: "italic", fontWeight: 600, whiteSpace: "nowrap", ...style }}>
    <div style={{ color: warna, WebkitTextStroke: `18px ${warna}`, strokeLinejoin: "round", translate: "0 4px" }}>{children}</div>
    <div style={{ position: "absolute", inset: 0, color: "#FFF9EE" }}>{children}</div>
  </div>
);

const Label: React.FC<{ f: number; a: number; z: number; atas: string; nama: string; warna: string }> = ({ f, a, z, atas, nama, warna }) => {
  if (f < a || f > z + 7) return null;
  const m = kf(f, [[a, 0], [a + 11, 1]], lepas);
  const k = kf(f, [[z, 0], [z + 7, 1]]);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 205, textAlign: "center", opacity: 1 - k, translate: `0 ${k * 40}px`, rotate: "-2deg" }}>
      <div style={{ display: "inline-block", overflow: "hidden", background: "#FFF9EE", borderRadius: 18, boxShadow: "0 9px 0 rgba(74,38,52,.28)", padding: "8px 30px 12px", clipPath: `inset(-20px ${(1 - m) * 100}% -20px 0)`, fontFamily: "Jakarta", fontWeight: 800, fontSize: 50, letterSpacing: "-.03em", color: INK }}>{atas}</div>
      <Judul warna={warna} style={{ marginTop: -4, fontSize: 132, lineHeight: 1.2 }}>
        {[...nama].map((h, i) => {
          const p = kf(f, [[a + 5 + i, 0], [a + 18 + i, 1]], mantul);
          return <span key={i} style={{ display: "inline-block", whiteSpace: "pre", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 70}px) rotate(${(1 - p) * 16}deg)` }}>{h}</span>;
        })}
      </Judul>
    </div>
  );
};

export const UjiGerak: React.FC = () => {
  const f = useCurrentFrame();
  const kam = kamera(f);
  const l = kamera(f - 1);
  const laju = Math.hypot(kam.x - l.x, kam.y - l.y) + Math.abs(kam.jarak - l.jarak) * 0.4;
  const blur = Math.min(11, Math.max(0, (laju - 34) * 0.2));
  const warga: [Bentuk, Pose, number, number, number, number][] = [
    [BOCAH, posePelanggan.bocah, 200, 270, 0.66, 0],
    [IBU, posePelanggan.ibu, 206, 245, 0.36, 1],
    [MAS, posePelanggan.mas, 214, 220, 0.42, 2],
  ];
  const lt = kf(f, [[396, -760], [416, 0]], lepas);
  const naikT = f < 396 ? 700 : f < 414 ? 420 * (1 - Math.pow((f - 396) / 18, 2)) : 0;
  return (
    <Desa
      f={f}
      kam={kam}
      blur={blur}
      wajanNaik={f < 54 ? 1 : 0}
      esTeh={[f > 84 ? 3 : 0, f > 172 ? 3 : 0]}
      penjual={
        <>
          <Tokoh b={KAMU} f={f} p={kamu(f)} x={KIRI + 40} y={-14} z={-120} />
          <Tokoh b={TETANGGA} f={f} p={tetangga(f)} x={KANAN - 30} y={-52} z={-120} geser={31} />
        </>
      }
      depan={
        <>
          <Label f={f} a={8} z={86} atas="penjual pertama" nama="Kamu" warna="#C93A2C" />
          <Label f={f} a={104} z={188} atas="penjual kedua" nama="Tetangga" warna="#1F7672" />
          <Label f={f} a={212} z={270} atas="ke mana pun yang gratis" nama="Pelanggan" warna="#8A5A73" />
          <Label f={f} a={294} z={394} atas="yang tidak ikut perang" nama="Tukang es" warna="#54447F" />
          <Label f={f} a={416} z={460} atas="narator" nama="Si Tanda Tanya" warna="#B8481A" />
        </>
      }
    >
      <Tokoh b={TUKANG_ES} f={f} p={tukangEs(f)} x={ES_X} z={60} s={0.98} geser={52} />
      {f > 184 && f < 300
        ? warga.map(([b, p, mulai, z, laju2, i]) => {
            const t = Math.max(0, f - mulai);
            const tiba = i === 0 ? 56 : 62;
            const jalan = t > 0 && t < tiba;
            const x = kf(f, [[mulai, KIRI + 60 - i * 110], [mulai + tiba, KANAN + 40 - i * 200]]);
            return <Tokoh key={i} b={b} f={f} x={x} z={z} s={0.92} geser={i * 17} p={{ ...p, lihat: 0.85, condong: jalan ? 6 - i : 0, langkah: jalan ? t * laju2 : undefined, goyang: Math.sin(t * laju2) * 7, tengok: Math.sin(t * laju2 + 1) * 2 }} />;
          })
        : null}
      {f >= 396 ? (
        <>
          <Bayangan x={ES_X - 290} y={0} z={330} w={330} tinggi={naikT} />
          <Berdiri x={ES_X - 290 + lt * 0.4} y={-naikT} z={330} skala={0.86} hadap={0.9}>
            <Tanya
              f={f}
              p={{
                wajah: moodPada(f, [[0, "gembira"], [428, "pikir"]]),
                kaki: kf(f, [[396, 1], [413, 1], [416, 0]]),
                gepeng: kf(f, [[411, -0.06], [416, 0.13], [422, -0.05], [430, 0]]),
                rambut: getar(f, 415, 24, 0.5, 0.08),
                lihat: kf(f, [[396, 0.1], [424, 0.1], [432, 0.75]]),
                miring: kf(f, [[424, 0], [436, 4]]),
                kiri: [kf(f, [[396, -200], [414, -200], [424, -186]]), kf(f, [[396, -110], [414, -110], [424, 122]], lepas)],
                kanan: [kf(f, [[396, 200], [418, 200], [432, 98]]), kf(f, [[396, -130], [418, -130], [432, 90]])],
              }}
            />
          </Berdiri>
        </>
      ) : null}
    </Desa>
  );
};

/** Gambar keluarga: semua tokoh di dunia yang sama, untuk mengecek ukuran dan siluet. */
export const Keluarga: React.FC = () => {
  const f = 20;
  const kam: Kamera = { x: 0, y: -330, z: 330, rx: -25, ry: 0, jarak: 330 };
  const br: [Bentuk, Pose, number, number][] = [
    [IBU, posePelanggan.ibu, -455, 90],
    [TUKANG_ES, poseEs, -205, 40],
    [KAKEK, posePelanggan.kakek, 60, 60],
    [MAS, posePelanggan.mas, 325, 60],
    [KAMU, poseKamu, -345, 800],
    [TETANGGA, poseTetangga, 135, 800],
    [BOCAH, posePelanggan.bocah, 365, 800],
  ];
  return (
    <Desa f={f} kam={kam} esTeh={[3, 3]} depan={
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center" }}>
        <Judul warna="#C93A2C" style={{ fontSize: 120, lineHeight: 1.12 }}>Perang yang tidak<br />ada pemenangnya</Judul>
      </div>
    }>
      {br.map(([b, p, x, z], i) => <Tokoh key={i} b={b} f={f + i * 9} p={p} x={x} z={z} s={0.95} geser={i * 7} />)}
      <Bayangan x={-105} y={0} z={820} w={260} />
      <Berdiri x={-105} y={0} z={820} skala={0.66}>
        <Tanya f={30} p={{ wajah: moodPada(30, [[0, "senang"]]), kiri: [-186, 110], kanan: [214, -96], rambut: 6, lihat: 0.2 }} />
      </Berdiri>
    </Desa>
  );
};
