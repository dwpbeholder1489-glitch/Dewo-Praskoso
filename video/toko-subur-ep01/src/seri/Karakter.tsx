import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { W, FONT } from "./tema";

// Karakter kartun 2D datar. Gerak sederhana: berkedip, mengangguk, menunjuk, melambai, memegang.
export type Pose = "diam" | "menunjuk" | "melambai" | "memegang";

export type KarakterProps = {
  tinggi?: number; // tinggi tampil (px)
  pose?: Pose;
  mengangguk?: boolean;
  menghadap?: "kanan" | "kiri";
  mulai?: number; // frame mulai gerakan pose (untuk transisi lengan)
  style?: React.CSSProperties;
  children?: React.ReactNode; // benda yang dipegang (tangan kanan)
};

type Gaya = {
  baju: string;
  celana: string;
  rambut: "pendek" | "kerudung";
  kerudung?: string;
  celemek?: boolean;
};

const kedip = (f: number, seed: number) => {
  const t = (f + seed) % 96;
  return t > 90 ? 0.1 : 1;
};

const Badan: React.FC<KarakterProps & { gaya: Gaya; seed: number }> = ({
  tinggi = 600,
  pose = "diam",
  mengangguk = false,
  menghadap = "kanan",
  mulai = 0,
  style,
  children,
  gaya,
  seed,
}) => {
  const f = useCurrentFrame();
  const angguk = mengangguk ? Math.max(0, Math.sin((f - mulai) / 5)) * 9 : 0;
  const naik = interpolate(f, [mulai, mulai + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // sudut lengan kanan (dari bahu), 0 = lurus ke bawah
  const target = pose === "menunjuk" ? -80 : pose === "melambai" ? -150 + Math.sin(f / 4) * 18 : pose === "memegang" ? -45 : 0;
  const lengan = target * naik;
  const napas = Math.sin((f + seed) / 18) * 2;
  const k = kedip(f, seed);
  return (
    <svg
      width={(tinggi * 300) / 600}
      height={tinggi}
      viewBox="0 0 300 600"
      style={{ overflow: "visible", transform: menghadap === "kiri" ? "scaleX(-1)" : undefined, ...style }}
    >
      {/* bayangan */}
      <ellipse cx={150} cy={590} rx={90} ry={12} fill="rgba(0,0,0,.12)" />
      {/* kaki */}
      <rect x={112} y={420} width={32} height={165} rx={14} fill={gaya.celana} />
      <rect x={156} y={420} width={32} height={165} rx={14} fill={gaya.celana} />
      <rect x={102} y={570} width={46} height={20} rx={10} fill="#2B2B2B" />
      <rect x={152} y={570} width={46} height={20} rx={10} fill="#2B2B2B" />
      <g transform={`translate(0 ${napas})`}>
        {/* lengan kiri */}
        <rect x={74} y={250} width={30} height={150} rx={15} fill={gaya.baju} />
        <circle cx={89} cy={400} r={17} fill={W.kulit} />
        {/* badan */}
        <rect x={90} y={230} width={120} height={210} rx={40} fill={gaya.baju} />
        {gaya.celemek ? (
          <g>
            <path d="M108 268 h84 v170 a14 14 0 0 1 -14 14 h-56 a14 14 0 0 1 -14 -14z" fill={W.hijau} />
            <path d="M120 268 L150 238 L180 268" stroke={W.hijau} strokeWidth={8} fill="none" />
            <g transform={menghadap === "kiri" ? "translate(300 0) scale(-1 1)" : undefined}>
            <text x={150} y={330} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#fff">
              TOKO
            </text>
            <text x={150} y={354} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill="#fff">
              SUBUR
            </text>
            </g>
            <path d="M138 372 q12 -18 24 0 q-12 18 -24 0z" fill={W.kuning} />
          </g>
        ) : null}
        {/* lengan kanan (berputar dari bahu) */}
        <g transform={`rotate(${lengan} 200 262)`}>
          <rect x={196} y={250} width={30} height={150} rx={15} fill={gaya.baju} />
          <circle cx={211} cy={400} r={17} fill={W.kulit} />
          {pose === "menunjuk" ? <rect x={206} y={408} width={10} height={26} rx={5} fill={W.kulit} /> : null}
          {children ? <g transform="translate(211 410)">{children}</g> : null}
        </g>
        {/* kepala */}
        <g transform={`rotate(${angguk} 150 225)`}>
          <rect x={136} y={196} width={28} height={36} rx={10} fill={W.kulit} />
          {gaya.rambut === "kerudung" ? (
            <path d="M80 150 a70 75 0 0 1 140 0 v40 q0 55 -70 70 q-70 -15 -70 -70z" fill={gaya.kerudung} />
          ) : null}
          <circle cx={150} cy={145} r={62} fill={W.kulit} />
          {gaya.rambut === "pendek" ? (
            <path d="M88 140 a62 62 0 0 1 124 0 q-20 -30 -62 -28 q-42 -2 -62 28z" fill={W.rambut} />
          ) : (
            <path d="M84 150 a66 70 0 0 1 132 0 q-8 -48 -66 -52 q-58 4 -66 52z" fill={gaya.kerudung} />
          )}
          {/* mata berkedip */}
          <ellipse cx={128} cy={148} rx={7} ry={9 * k} fill={W.teks} />
          <ellipse cx={172} cy={148} rx={7} ry={9 * k} fill={W.teks} />
          <circle cx={116} cy={170} r={9} fill="#F4A3A3" opacity={0.5} />
          <circle cx={184} cy={170} r={9} fill="#F4A3A3" opacity={0.5} />
          <path d="M134 174 q16 14 32 0" stroke={W.teks} strokeWidth={5} strokeLinecap="round" fill="none" />
        </g>
      </g>
    </svg>
  );
};

// Pelanggan: kemeja biru, kerudung
export const Pelanggan: React.FC<KarakterProps> = (p) => (
  <Badan {...p} seed={13} gaya={{ baju: W.biru, celana: "#4A5568", rambut: "kerudung", kerudung: "#E07A5F" }} />
);

// Pemilik warung TOKO SUBUR: celemek hijau berlogo
export const PemilikWarung: React.FC<KarakterProps> = (p) => (
  <Badan {...p} seed={47} gaya={{ baju: "#F5F5F5", celana: "#37474F", rambut: "pendek", celemek: true }} />
);

// Pedagang (pembeli grosir): kaus oranye
export const Pedagang: React.FC<KarakterProps> = (p) => (
  <Badan {...p} seed={71} gaya={{ baju: W.oranye, celana: "#5D4037", rambut: "pendek" }} />
);
