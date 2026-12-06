import React, { createContext, useContext } from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import GERAK from "./gerak.json";
import { bukaan } from "./jadwal";

type Info = { n: number; ulang: boolean; mulut: string[]; kaki: number; layar: boolean; sudut?: number[][][] };
const KLIP = GERAK as unknown as Record<string, Info>;

/** Frame absolut awal adegan (untuk lip sync dari jadwal global). */
export const AwalAdegan = createContext(0);

export type Wajah = "normal" | "ceria" | "alarm" | "kaget" | "sedih" | "ketik" | "datar";

const FPS_GERAK = 12;

/**
 * Tokoh 3D beranimasi. x,y = titik kaki di layar; tinggi = tinggi gambar (tokoh ±76% dari itu).
 * mulai = frame lokal awal animasi; kecepatan < 1 = gerak lambat; tahan = paksa frame tertentu.
 * Mulut Lyra/Dewo dipilih dari selubung suara (tutup/buka/lebar). Wajah Kode digambar 2D di atas layar kepalanya.
 */
export const Aktor: React.FC<{
  klip: string;
  x: number;
  y: number;
  tinggi: number;
  balik?: boolean;
  mulai?: number;
  kecepatan?: number;
  tahan?: number;
  diam?: boolean;
  wajah?: Wajah;
  putar?: number;
  angkat?: number;
  bayangan?: boolean;
  opacity?: number;
}> = ({ klip, x, y, tinggi, balik, mulai = 0, kecepatan = 1, tahan, diam, wajah = "normal", putar = 0, angkat = 0, bayangan = true, opacity = 1 }) => {
  const fl = useCurrentFrame();
  const awal = useContext(AwalAdegan);
  const info = KLIP[klip];
  if (!info) throw new Error(`klip ${klip} belum dirender`);
  const tokoh = klip.split("_")[0];
  let i = tahan ?? Math.floor((Math.max(0, fl - mulai) * FPS_GERAK * kecepatan) / 30);
  i = info.ulang ? i % info.n : Math.min(i, info.n - 1);
  const b = diam ? 0 : bukaan(tokoh, fl + awal);
  let m = info.mulut[0];
  if (info.mulut.length === 3) m = b > 0.55 ? "lebar" : b > 0.16 ? "buka" : "tutup";
  const src = staticFile(`3d/gerak/${klip}/${m}/${String(i + 1).padStart(4, "0")}.webp`);
  const lebar = tinggi * 0.8;
  const kiri = x - lebar / 2;
  const atas = y - tinggi * info.kaki - angkat;
  const lb = tinggi * 0.33 * Math.max(0.5, 1 - angkat / tinggi);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity }}>
      {bayangan && (
        <div
          style={{
            position: "absolute",
            left: x - lb / 2,
            top: y - lb * 0.08,
            width: lb,
            height: lb * 0.16,
            borderRadius: "50%",
            background: "radial-gradient(closest-side, rgba(20,35,50,0.3), rgba(20,35,50,0))",
          }}
        />
      )}
      <div style={{ position: "absolute", left: kiri, top: atas, width: lebar, height: tinggi, transform: `rotate(${putar}deg)`, transformOrigin: `50% ${info.kaki * 100}%` }}>
        <Img
          src={src}
          style={{
            width: "100%",
            height: "100%",
            transform: balik ? "scaleX(-1)" : undefined,
            // Mas Dewo = siluet hitam: aura hijau tipis agar bentuknya terbaca, juga di latar gelap
            filter: klip.startsWith("dewo") ? "drop-shadow(0 0 3px rgba(34,197,94,0.9)) drop-shadow(0 0 16px rgba(34,197,94,0.45))" : undefined,
          }}
        />
        {info.sudut && <WajahKode q={info.sudut[i]} w={lebar} h={tinggi} balik={!!balik} wajah={wajah} buka={b} f={fl} />}
      </div>
    </div>
  );
};

/** Wajah layar Kode (SVG 200×150) dipetakan ke 3 sudut layar (afin). */
const WajahKode: React.FC<{ q: number[][]; w: number; h: number; balik: boolean; wajah: Wajah; buka: number; f: number }> = ({ q, w, h, balik, wajah, buka, f }) => {
  let pts = q.map(([u, v]) => [u * w, v * h]);
  if (balik) {
    pts = pts.map(([u, v]) => [w - u, v]);
    pts = [pts[1], pts[0], pts[3], pts[2]];
  }
  const [p0, p1, , p3] = pts;
  const W0 = 200;
  const H0 = 150;
  const mat = `matrix(${(p1[0] - p0[0]) / W0},${(p1[1] - p0[1]) / W0},${(p3[0] - p0[0]) / H0},${(p3[1] - p0[1]) / H0},${p0[0]},${p0[1]})`;
  const merah = wajah === "alarm";
  const c = merah ? "#FF4D4D" : "#FFA23A";
  const kedip = f % 96 >= 90 && wajah !== "alarm" && wajah !== "kaget";
  return (
    <svg width={W0} height={H0} viewBox={`0 0 ${W0} ${H0}`} style={{ position: "absolute", left: 0, top: 0, transform: mat, transformOrigin: "0 0", overflow: "visible", filter: `drop-shadow(0 0 6px ${c})` }}>
      <g fill={c} stroke={c} strokeLinecap="round" strokeLinejoin="round">
        <Mata wajah={wajah} kedip={kedip} />
        <Mulut wajah={wajah} buka={buka} />
      </g>
    </svg>
  );
};

const Mata: React.FC<{ wajah: Wajah; kedip: boolean }> = ({ wajah, kedip }) => {
  if (kedip) {
    return (
      <>
        <rect x={50} y={58} width={30} height={7} rx={3} stroke="none" />
        <rect x={120} y={58} width={30} height={7} rx={3} stroke="none" />
      </>
    );
  }
  switch (wajah) {
    case "ceria":
      return (
        <>
          <path d="M48 66 Q65 36 82 66" fill="none" strokeWidth={10} />
          <path d="M118 66 Q135 36 152 66" fill="none" strokeWidth={10} />
        </>
      );
    case "alarm":
    case "kaget":
      return (
        <>
          <circle cx={65} cy={56} r={19} stroke="none" />
          <circle cx={135} cy={56} r={19} stroke="none" />
          <circle cx={65} cy={56} r={7} fill="#111" stroke="none" />
          <circle cx={135} cy={56} r={7} fill="#111" stroke="none" />
        </>
      );
    case "sedih":
      return (
        <>
          <path d="M48 52 L80 62" fill="none" strokeWidth={10} />
          <path d="M152 52 L120 62" fill="none" strokeWidth={10} />
        </>
      );
    case "ketik":
      return (
        <>
          <rect x={54} y={58} width={22} height={20} rx={6} stroke="none" />
          <rect x={124} y={58} width={22} height={20} rx={6} stroke="none" />
        </>
      );
    case "datar":
      return (
        <>
          <rect x={50} y={52} width={30} height={10} rx={4} stroke="none" />
          <rect x={120} y={52} width={30} height={10} rx={4} stroke="none" />
        </>
      );
    default:
      return (
        <>
          <rect x={54} y={34} width={22} height={46} rx={8} stroke="none" />
          <rect x={124} y={34} width={22} height={46} rx={8} stroke="none" />
        </>
      );
  }
};

const Mulut: React.FC<{ wajah: Wajah; buka: number }> = ({ wajah, buka }) => {
  if (buka > 0.12) {
    const h = 8 + 34 * buka;
    return <rect x={100 - 26 - 8 * buka} y={102 - h / 2 + 4} width={52 + 16 * buka} height={h} rx={Math.min(16, h / 2)} stroke="none" />;
  }
  switch (wajah) {
    case "ceria":
      return <path d="M66 96 Q100 132 134 96 Z" stroke="none" />;
    case "alarm":
      return <path d="M66 108 L80 98 L93 108 L107 98 L120 108 L134 98" fill="none" strokeWidth={8} />;
    case "kaget":
      return <ellipse cx={100} cy={108} rx={14} ry={17} stroke="none" />;
    case "sedih":
      return <path d="M70 116 Q100 92 130 116" fill="none" strokeWidth={9} />;
    case "datar":
      return <path d="M76 106 L124 106" fill="none" strokeWidth={9} />;
    default:
      return <path d="M70 98 Q100 122 130 98" fill="none" strokeWidth={9} />;
  }
};
