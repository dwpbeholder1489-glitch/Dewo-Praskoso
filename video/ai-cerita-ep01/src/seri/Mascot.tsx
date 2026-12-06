import React from "react";
import { useCurrentFrame } from "remotion";
import { GARIS, warna } from "./tema";

/**
 * Tiga karakter seri, digambar dari bentuk SVG sederhana (buatan sendiri, bukan logo pihak lain):
 * - Lyra   : kepala putih, rambut bob hijau, tunas daun di kepala (narator).
 * - Claude : "mochi" jingga dengan wajah krem. SENGAJA tanpa logo/simbol perusahaan mana pun.
 * - Dewo   : chibi hoodie hitam, rambut berantakan.
 * Wajah berlapis (mata, alis, mulut) sehingga ekspresi bisa diganti per frame.
 */
export type Jenis = "lyra" | "claude" | "dewo";
export type Ekspresi =
  | "normal"
  | "senang"
  | "heran"
  | "sarkas"
  | "kesal"
  | "panik"
  | "empati"
  | "teriak"
  | "pingsan"
  | "fokus"
  | "licik"
  | "lelah"
  | "merenung"
  | "curiga";

type Mata = "bulat" | "senang" | "setengah" | "besar" | "x" | "tutup" | "sipit" | "lembut";
type Alis = "none" | "naik" | "marah" | "sedih" | "licik" | "datar";
type Mulut = "senyum" | "lebar" | "datar" | "o" | "teriak" | "smirk" | "sedih" | "meringis" | "lidah" | "tipis";

const PETA: Record<Ekspresi, { mata: Mata; alis: Alis; mulut: Mulut; keringat?: boolean }> = {
  normal: { mata: "bulat", alis: "none", mulut: "senyum" },
  senang: { mata: "senang", alis: "none", mulut: "lebar" },
  heran: { mata: "besar", alis: "naik", mulut: "o" },
  sarkas: { mata: "setengah", alis: "datar", mulut: "smirk" },
  kesal: { mata: "bulat", alis: "marah", mulut: "meringis" },
  panik: { mata: "besar", alis: "sedih", mulut: "teriak", keringat: true },
  empati: { mata: "lembut", alis: "sedih", mulut: "tipis" },
  teriak: { mata: "tutup", alis: "marah", mulut: "teriak" },
  pingsan: { mata: "x", alis: "none", mulut: "lidah" },
  fokus: { mata: "sipit", alis: "datar", mulut: "datar" },
  licik: { mata: "sipit", alis: "licik", mulut: "smirk" },
  lelah: { mata: "setengah", alis: "sedih", mulut: "datar", keringat: true },
  merenung: { mata: "lembut", alis: "datar", mulut: "datar" },
  curiga: { mata: "sipit", alis: "naik", mulut: "datar" },
};

const S = { stroke: warna.tinta, strokeWidth: GARIS, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const Mata1: React.FC<{ x: number; y: number; jenis: Mata; kulit: string; kiri: boolean }> = ({ x, y, jenis, kulit, kiri }) => {
  const g = (c: React.ReactNode) => <g transform={`translate(${x},${y})`}>{c}</g>;
  switch (jenis) {
    case "bulat":
      return g(
        <>
          <ellipse rx={8} ry={11} fill={warna.tinta} />
          <circle cx={2.5} cy={-4} r={3} fill={warna.putih} />
        </>,
      );
    case "lembut":
      return g(
        <>
          <ellipse rx={7.5} ry={9.5} fill={warna.tinta} />
          <circle cx={2.5} cy={-3.5} r={3.4} fill={warna.putih} />
          <circle cx={-2.5} cy={3.5} r={1.6} fill={warna.putih} />
        </>,
      );
    case "senang":
      return g(<path d="M-10,3 Q0,-9 10,3" fill="none" {...S} />);
    case "setengah":
      return g(
        <>
          <ellipse rx={8.5} ry={10} fill={warna.tinta} />
          <rect x={-12} y={-13} width={24} height={13} fill={kulit} />
          <path d="M-11,0 L11,0" {...S} strokeWidth={4} />
        </>,
      );
    case "besar":
      return g(
        <>
          <circle r={13} fill={warna.putih} {...S} strokeWidth={4} />
          <circle cx={kiri ? 2 : -2} cy={1} r={5.5} fill={warna.tinta} />
        </>,
      );
    case "x":
      return g(<path d="M-8,-8 L8,8 M8,-8 L-8,8" {...S} strokeWidth={4.5} />);
    case "tutup":
      return g(<path d={kiri ? "M-9,-7 L7,0 L-9,7" : "M9,-7 L-7,0 L9,7"} fill="none" {...S} strokeWidth={4.5} />);
    case "sipit":
      return g(<ellipse rx={9} ry={3.6} fill={warna.tinta} />);
  }
};

const Alis1: React.FC<{ x: number; y: number; jenis: Alis; kiri: boolean }> = ({ x, y, jenis, kiri }) => {
  const s = kiri ? 1 : -1;
  const d: Record<Alis, string | null> = {
    none: null,
    naik: kiri ? "M-10,-6 Q0,-14 10,-8" : "M-10,-2 L10,-2",
    marah: `M${-10 * s},-7 L${10 * s},1`,
    sedih: `M${-10 * s},1 L${10 * s},-6`,
    licik: kiri ? "M-10,-1 L10,-4" : "M-10,-8 Q0,-12 10,-4",
    datar: "M-9,-2 L9,-2",
  };
  const p = d[jenis];
  if (!p) return null;
  return <path transform={`translate(${x},${y})`} d={p} fill="none" {...S} strokeWidth={4.5} />;
};

const Mulut1: React.FC<{ x: number; y: number; jenis: Mulut }> = ({ x, y, jenis }) => {
  const isi = (() => {
    switch (jenis) {
      case "senyum":
        return <path d="M-12,-2 Q0,10 12,-2" fill="none" {...S} />;
      case "tipis":
        return <path d="M-8,0 Q0,5 8,0" fill="none" {...S} strokeWidth={4} />;
      case "lebar":
        return (
          <>
            <path d="M-16,-4 Q0,24 16,-4 Z" fill="#7F1D1D" {...S} strokeWidth={4} />
            <path d="M-7,9 Q0,4 7,9 Q0,14 -7,9Z" fill={warna.pipi} />
          </>
        );
      case "datar":
        return <path d="M-9,0 L9,0" {...S} strokeWidth={4.5} />;
      case "o":
        return <ellipse rx={6.5} ry={8} fill="#7F1D1D" {...S} strokeWidth={4} />;
      case "teriak":
        return (
          <>
            <ellipse cy={6} rx={17} ry={19} fill="#7F1D1D" {...S} strokeWidth={4} />
            <ellipse cy={16} rx={9} ry={6} fill={warna.pipi} />
          </>
        );
      case "smirk":
        return <path d="M-10,2 Q2,4 12,-6" fill="none" {...S} />;
      case "sedih":
        return <path d="M-10,5 Q0,-5 10,5" fill="none" {...S} />;
      case "meringis":
        return (
          <>
            <rect x={-14} y={-6} width={28} height={13} rx={4} fill={warna.putih} {...S} strokeWidth={4} />
            <path d="M-5,-6 L-5,7 M5,-6 L5,7" {...S} strokeWidth={2.5} />
          </>
        );
      case "lidah":
        return (
          <>
            <path d="M-11,-2 Q0,6 11,-2" fill="none" {...S} />
            <path d="M2,2 Q4,16 10,12 Q12,6 10,0" fill={warna.pipi} {...S} strokeWidth={3} />
          </>
        );
    }
  })();
  return <g transform={`translate(${x},${y})`}>{isi}</g>;
};

/** Wajah: mata, alis, mulut, pipi. Mulut membuka-tutup bila `bicara`. */
const Wajah: React.FC<{
  cx: number;
  cy: number;
  jarak: number;
  kulit: string;
  ekspresi: Ekspresi;
  kedip: boolean;
  bicara: boolean;
  frame: number;
  seed: number;
}> = ({ cx, cy, jarak, kulit, ekspresi, kedip, bicara, frame, seed }) => {
  const e = PETA[ekspresi];
  const bolehKedip = ["bulat", "lembut", "besar", "sipit"].includes(e.mata);
  const berkedip = kedip && bolehKedip;
  // mulut bicara: buka-tutup ritmis tapi tidak seragam (deterministik)
  const buka = bicara && Math.sin(frame * 0.95 + seed) + 0.6 * Math.sin(frame * 0.41 + seed * 2) > 0.15;
  let mulut: Mulut = e.mulut;
  if (buka) mulut = e.mulut === "teriak" ? "teriak" : ["senyum", "lebar"].includes(e.mulut) ? "lebar" : "o";
  return (
    <g>
      <ellipse cx={cx - jarak - 12} cy={cy + 16} rx={10} ry={6} fill={warna.pipi} opacity={0.75} />
      <ellipse cx={cx + jarak + 12} cy={cy + 16} rx={10} ry={6} fill={warna.pipi} opacity={0.75} />
      {[true, false].map((kiri) => (
        <React.Fragment key={String(kiri)}>
          {berkedip ? (
            <path
              transform={`translate(${cx + (kiri ? -jarak : jarak)},${cy})`}
              d="M-8,1 Q0,4 8,1"
              fill="none"
              {...S}
              strokeWidth={4}
            />
          ) : (
            <Mata1 x={cx + (kiri ? -jarak : jarak)} y={cy} jenis={e.mata} kulit={kulit} kiri={kiri} />
          )}
          <Alis1 x={cx + (kiri ? -jarak : jarak)} y={cy - 20} jenis={e.alis} kiri={kiri} />
        </React.Fragment>
      ))}
      <Mulut1 x={cx} y={cy + 26} jenis={mulut} />
      {e.keringat && (
        <path
          d={`M${cx + jarak + 30},${cy - 30} q-7,12 0,16 q7,-4 0,-16Z`}
          fill="#93C5FD"
          stroke={warna.tinta}
          strokeWidth={3}
          transform={`translate(0,${(frame % 20) * 0.6})`}
        />
      )}
    </g>
  );
};

const Lengan: React.FC<{ x: number; y: number; sudut: number; warnaIsi: string; kiri: boolean }> = ({ x, y, sudut, warnaIsi, kiri }) => (
  <g transform={`translate(${x},${y}) rotate(${kiri ? sudut : -sudut})`}>
    <ellipse cx={0} cy={18} rx={11} ry={22} fill={warnaIsi} {...S} />
  </g>
);

export type MascotProps = {
  jenis: Jenis;
  ekspresi?: Ekspresi;
  bicara?: boolean;
  /** posisi kaki (px video) */
  x: number;
  y: number;
  skala?: number;
  miring?: number;
  /** >0 = gepeng (squash), <0 = memanjang (stretch) */
  squash?: number;
  balik?: boolean;
  /** sudut lengan (derajat, 0 = turun, 150 = ke atas) */
  lenganKiri?: number;
  lenganKanan?: number;
  seed?: number;
  opacity?: number;
  /** tanpa gerak napas (untuk freeze frame) */
  diam?: boolean;
};

/** Karakter seri. Titik acuan (x, y) = tengah bawah (kaki). Lebar dasar 300 px × skala. */
export const Mascot: React.FC<MascotProps> = ({
  jenis,
  ekspresi = "normal",
  bicara = false,
  x,
  y,
  skala = 1,
  miring = 0,
  squash = 0,
  balik = false,
  lenganKiri = 8,
  lenganKanan = 8,
  seed = 0,
  opacity = 1,
  diam = false,
}) => {
  const frame = useCurrentFrame();
  const napas = diam ? 0 : Math.sin(frame * 0.11 + seed) * 0.018;
  const kedip = !diam && (frame + seed * 13) % 104 < 4;
  const lebar = 300 * skala;
  const tinggi = 360 * skala;
  const sx = (1 + squash * 0.55 - napas * 0.5) * (balik ? -1 : 1);
  const sy = 1 - squash + napas;

  const badan = (() => {
    if (jenis === "lyra") {
      return (
        <>
          <Lengan x={-38} y={52} sudut={lenganKiri} warnaIsi={warna.hijau} kiri />
          <Lengan x={38} y={52} sudut={lenganKanan} warnaIsi={warna.hijau} kiri={false} />
          <rect x={-42} y={38} width={84} height={76} rx={34} fill={warna.hijau} {...S} />
          <path d="M-20,42 Q0,62 20,42" fill="none" stroke={warna.putih} strokeWidth={7} strokeLinecap="round" />
          <circle cx={0} cy={-22} r={64} fill={warna.putih} {...S} />
          <path
            d="M-62,-30 C-66,-94 66,-94 62,-30 C52,-46 32,-52 14,-46 C8,-58 -4,-58 -8,-47 C-30,-54 -50,-46 -62,-30 Z"
            fill={warna.hijau}
            {...S}
          />
          <path d="M-62,-32 C-72,0 -68,22 -54,34 C-58,12 -56,-10 -50,-30 Z" fill={warna.hijau} {...S} />
          <path d="M62,-32 C72,0 68,22 54,34 C58,12 56,-10 50,-30 Z" fill={warna.hijau} {...S} />
          <path d="M0,-84 Q5,-98 1,-110" fill="none" {...S} strokeWidth={4} />
          <ellipse cx={11} cy={-110} rx={12} ry={7} transform="rotate(-28 11 -110)" fill={warna.hijau} {...S} strokeWidth={4} />
          <Wajah cx={0} cy={-10} jarak={22} kulit={warna.putih} ekspresi={ekspresi} kedip={kedip} bicara={bicara} frame={frame} seed={seed} />
        </>
      );
    }
    if (jenis === "claude") {
      return (
        <>
          <ellipse cx={-30} cy={-86} rx={13} ry={11} fill={warna.jinggaTua} {...S} />
          <ellipse cx={30} cy={-86} rx={13} ry={11} fill={warna.jinggaTua} {...S} />
          <Lengan x={-62} y={30} sudut={lenganKiri} warnaIsi={warna.jingga} kiri />
          <Lengan x={62} y={30} sudut={lenganKanan} warnaIsi={warna.jingga} kiri={false} />
          <ellipse cx={-26} cy={110} rx={18} ry={9} fill={warna.jinggaTua} {...S} />
          <ellipse cx={26} cy={110} rx={18} ry={9} fill={warna.jinggaTua} {...S} />
          <path
            d="M-70,8 C-74,-60 -40,-90 0,-90 C40,-90 74,-60 70,8 C68,70 40,108 0,108 C-40,108 -68,70 -70,8 Z"
            fill={warna.jingga}
            {...S}
          />
          <ellipse cx={0} cy={-8} rx={50} ry={44} fill={warna.krem} />
          <Wajah cx={0} cy={-14} jarak={20} kulit={warna.krem} ekspresi={ekspresi} kedip={kedip} bicara={bicara} frame={frame} seed={seed} />
        </>
      );
    }
    return (
      <>
        <ellipse cx={0} cy={-16} rx={78} ry={76} fill={warna.hoodie} {...S} />
        <Lengan x={-44} y={52} sudut={lenganKiri} warnaIsi={warna.hoodie} kiri />
        <Lengan x={44} y={52} sudut={lenganKanan} warnaIsi={warna.hoodie} kiri={false} />
        <path d="M-56,112 C-58,62 -38,40 0,40 C38,40 58,62 56,112 Z" fill={warna.hoodie} {...S} />
        <path d="M-10,48 L-13,78 M10,48 L13,78" stroke={warna.putih} strokeWidth={4} strokeLinecap="round" />
        <path d="M-26,96 L26,96" stroke="#3A3B42" strokeWidth={4} strokeLinecap="round" />
        <circle cx={-60} cy={-10} r={12} fill={warna.kulit} {...S} strokeWidth={4} />
        <circle cx={60} cy={-10} r={12} fill={warna.kulit} {...S} strokeWidth={4} />
        <circle cx={0} cy={-18} r={60} fill={warna.kulit} {...S} />
        <path
          d="M-61,-22 C-70,-80 -30,-98 4,-92 C40,-98 72,-76 61,-22 C56,-40 46,-50 34,-52 L30,-36 L18,-54 L8,-38 L-6,-56 L-14,-38 L-28,-54 L-34,-36 C-44,-46 -56,-40 -61,-22 Z"
          fill={warna.rambut}
          {...S}
        />
        <Wajah cx={0} cy={-4} jarak={21} kulit={warna.kulit} ekspresi={ekspresi} kedip={kedip} bicara={bicara} frame={frame} seed={seed} />
      </>
    );
  })();

  return (
    <div
      style={{
        position: "absolute",
        left: x - lebar / 2,
        top: y - tinggi,
        width: lebar,
        height: tinggi,
        transformOrigin: "50% 100%",
        transform: `rotate(${miring}deg) scale(${sx}, ${sy})`,
        opacity,
      }}
    >
      <svg width={lebar} height={tinggi} viewBox="-100 -125 200 240" style={{ overflow: "visible" }}>
        <ellipse cx={0} cy={116} rx={62} ry={8} fill="rgba(17,19,24,.10)" />
        {badan}
      </svg>
    </div>
  );
};
