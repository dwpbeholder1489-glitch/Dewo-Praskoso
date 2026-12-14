import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, warna } from "./tema";

/**
 * Karakter kartun 2D datar seri TOKO SUBUR.
 * - peran "pemilik"/"karyawan" memakai celemek hijau bertulisan TOKO SUBUR.
 * - Berkedip otomatis, bisa mengangguk, dan menunjuk (lengan kanan karakter).
 * Koordinat gambar 400 × 900; ukuran di layar diatur lewat `tinggi`.
 */
export type KarakterProps = {
  peran?: "pemilik" | "karyawan" | "pelanggan" | "pedagang";
  rambut?: "pendek" | "jilbab" | "panjang";
  kulit?: string;
  baju?: string;
  celana?: string;
  tinggi?: number;
  /** 1 = menghadap kanan, -1 = dicerminkan. */
  arah?: 1 | -1;
  /** Frame (relatif sequence) mulai menunjuk; null = tidak menunjuk. */
  tunjukMulai?: number | null;
  /** Sudut lengan saat menunjuk (derajat, 0 = lurus ke samping, negatif = ke atas). */
  sudutTunjuk?: number;
  /** Frame mulai mengangguk (2 kali); null = tidak. */
  anggukMulai?: number | null;
  /** Geser jadwal kedip agar dua karakter tidak berkedip bersamaan. */
  kedipGeser?: number;
  senyum?: "lebar" | "kecil" | "datar";
  /** Benda yang dipegang tangan kiri (mis. bungkus mi), digambar di koordinat tangan. */
  pegang?: React.ReactNode;
  style?: React.CSSProperties;
};

const KULIT = "#E0A77A";
const GARIS = "#1D2B27";

export const Karakter: React.FC<KarakterProps> = ({
  peran = "pemilik",
  rambut = "pendek",
  kulit = KULIT,
  baju,
  celana = "#2B3A36",
  tinggi = 900,
  arah = 1,
  tunjukMulai = null,
  sudutTunjuk = -25,
  anggukMulai = null,
  kedipGeser = 0,
  senyum = "lebar",
  pegang,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const celemek = peran === "pemilik" || peran === "karyawan";
  const warnaBaju = baju ?? (celemek ? "#F4F1EA" : peran === "pedagang" ? "#2F6FB0" : "#E8833A");

  // Kedip: tiap ~3,3 detik, 5 frame.
  const siklus = 100;
  const f = (frame + kedipGeser) % siklus;
  const mata = f < 5 ? interpolate(f, [0, 2, 5], [1, 0.08, 1]) : 1;

  // Angguk: dua kali dalam ±1 detik.
  let angguk = 0;
  if (anggukMulai !== null && frame >= anggukMulai) {
    const t = frame - anggukMulai;
    if (t < 32) angguk = Math.sin((t / 16) * Math.PI) * 7 * (1 - t / 40);
  }

  // Menunjuk: lengan naik dari menggantung (80°) ke sudut tunjuk.
  const p =
    tunjukMulai === null
      ? 0
      : spring({ frame: frame - tunjukMulai, fps, config: { damping: 14, mass: 0.7 } });
  const sudutLengan = interpolate(p, [0, 1], [78, sudutTunjuk]);
  // Napas halus supaya karakter tidak terasa beku.
  const napas = Math.sin(frame / 22) * 2.2;

  const lebar = (tinggi * 400) / 900;
  return (
    <svg
      width={lebar}
      height={tinggi}
      viewBox="0 0 400 900"
      style={{ overflow: "visible", transform: arah === -1 ? "scaleX(-1)" : undefined, ...style }}
    >
      {/* bayangan */}
      <ellipse cx={200} cy={880} rx={120} ry={16} fill="rgba(6,78,59,.18)" />
      {/* kaki */}
      <rect x={140} y={600} width={52} height={262} rx={22} fill={celana} />
      <rect x={208} y={600} width={52} height={262} rx={22} fill={celana} />
      <rect x={124} y={846} width={76} height={28} rx={14} fill={GARIS} />
      <rect x={202} y={846} width={76} height={28} rx={14} fill={GARIS} />

      <g transform={`translate(0 ${napas * 0.4})`}>
        {/* lengan kiri karakter (sisi kiri layar) menggantung, bisa memegang benda */}
        <g transform="rotate(8 118 330)">
          <rect x={92} y={318} width={50} height={210} rx={25} fill={warnaBaju} />
          <circle cx={117} cy={540} r={28} fill={kulit} />
          {pegang ? <g transform="translate(117 560)">{pegang}</g> : null}
        </g>

        {/* badan */}
        <path d="M120 330 Q120 300 160 292 L240 292 Q280 300 280 330 L292 620 Q200 646 108 620 Z" fill={warnaBaju} />
        {celemek ? (
          <g>
            <path d="M150 312 L250 312 L262 628 Q200 648 138 628 Z" fill={warna.hijau} />
            <path d="M150 312 Q200 262 250 312" stroke={warna.hijau} strokeWidth={10} fill="none" />
            <rect x={168} y={470} width={64} height={44} rx={8} fill="rgba(255,255,255,.14)" />
            {/* daun kecil = tanda TOKO SUBUR */}
            <path d="M200 356 q22 -26 40 -6 q-22 24 -40 6 z" fill={warna.kuning} />
            <text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} letterSpacing={1} fill="#FFFFFF">
              <tspan x={200} y={400}>TOKO</tspan>
              <tspan x={200} y={426}>SUBUR</tspan>
            </text>
          </g>
        ) : (
          <path d="M175 292 L200 330 L225 292" stroke="rgba(0,0,0,.12)" strokeWidth={8} fill="none" />
        )}

        {/* leher & kepala (mengangguk) */}
        <g transform={`rotate(${angguk} 200 290)`}>
          <rect x={182} y={250} width={36} height={52} rx={12} fill={kulit} />
          {rambut === "jilbab" ? (
            <path d="M112 186 Q112 70 200 66 Q288 70 288 186 L300 318 Q200 344 100 318 Z" fill={warna.hijauTua} />
          ) : null}
          <ellipse cx={200} cy={182} rx={82} ry={92} fill={kulit} />
          {rambut !== "jilbab" ? (
            <>
              <ellipse cx={120} cy={190} rx={14} ry={20} fill={kulit} />
              <ellipse cx={280} cy={190} rx={14} ry={20} fill={kulit} />
            </>
          ) : null}
          {rambut === "pendek" ? (
            <path d="M116 170 Q112 84 200 82 Q290 84 284 170 Q262 128 212 126 Q160 124 116 170 Z" fill="#2A1C14" />
          ) : null}
          {rambut === "panjang" ? (
            <path d="M110 230 Q96 84 200 80 Q304 84 290 230 L282 300 L262 200 Q250 130 200 128 Q150 130 138 200 L118 300 Z" fill="#2A1C14" />
          ) : null}
          {rambut === "jilbab" ? (
            <path d="M118 178 Q120 96 200 92 Q280 96 282 178 Q250 120 200 118 Q150 120 118 178 Z" fill={warna.hijauTua} />
          ) : null}
          {/* alis */}
          <path d="M150 156 q18 -10 36 0" stroke={GARIS} strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d="M214 156 q18 -10 36 0" stroke={GARIS} strokeWidth={6} strokeLinecap="round" fill="none" />
          {/* mata (berkedip) */}
          <g transform={`translate(0 186) scale(1 ${mata}) translate(0 -186)`}>
            <ellipse cx={168} cy={186} rx={10} ry={13} fill={GARIS} />
            <ellipse cx={232} cy={186} rx={10} ry={13} fill={GARIS} />
            <circle cx={171} cy={181} r={3.5} fill="#fff" />
            <circle cx={235} cy={181} r={3.5} fill="#fff" />
          </g>
          {/* pipi & mulut */}
          <circle cx={148} cy={222} r={13} fill="rgba(232,96,80,.25)" />
          <circle cx={252} cy={222} r={13} fill="rgba(232,96,80,.25)" />
          {senyum === "lebar" ? (
            <path d="M172 226 Q200 258 228 226 Z" fill="#8A2E2A" stroke={GARIS} strokeWidth={4} strokeLinejoin="round" />
          ) : senyum === "kecil" ? (
            <path d="M178 230 Q200 246 222 230" stroke={GARIS} strokeWidth={6} strokeLinecap="round" fill="none" />
          ) : (
            <path d="M182 234 L218 234" stroke={GARIS} strokeWidth={6} strokeLinecap="round" />
          )}
        </g>

        {/* lengan kanan karakter: menunjuk */}
        <g transform={`rotate(${sudutLengan} 270 330)`}>
          <rect x={250} y={306} width={190} height={48} rx={24} fill={warnaBaju} />
          <g transform="translate(450 330)">
            <circle cx={0} cy={0} r={27} fill={kulit} />
            <rect x={14} y={-9} width={50} height={18} rx={9} fill={kulit} />
          </g>
        </g>
      </g>
    </svg>
  );
};
