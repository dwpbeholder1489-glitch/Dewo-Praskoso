import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { BolaBakso } from "./Warung";
import { moodPada, Tanya } from "./Tanya";
import { kf, W } from "./waktu";

const F = 620;
const KEDALAMAN = 5200;
const LABEL = ["Rp5.000", "Rp8.000", "Rp11.000", "Rp15.000", "Rp20.000", "naik lagi", "inflasi", "daya beli"];

const gelombang = (r: number, fase: number) => {
  const n = 40;
  const t = [...Array(n)].map((_, i) => {
    const a = (i / n) * Math.PI * 1.55 + fase;
    const q = r + Math.sin(i * 0.95) * r * 0.045;
    return `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`;
  });
  return "M" + t.join("L");
};

/** Lorong di dalam mangkuk: mi, bakso, dan label harga melesat ke arah kamera. */
export const Lorong: React.FC = () => {
  const f = useCurrentFrame();
  const t = f - W.lorong;
  const maju = t * 62 + Math.max(0, t) ** 2 * 0.35;
  const cx = 540 + Math.sin(t * 0.06) * 46;
  const cy = 940 + Math.cos(t * 0.05) * 40;
  const benda = [...Array(46)].map((_, i) => {
    const z = KEDALAMAN - ((random(`z${i}`) * KEDALAMAN + maju) % KEDALAMAN) + 90;
    return { i, z, jenis: i < 11 ? "mi" : i < 32 ? "label" : "bakso" };
  });
  benda.sort((a, b) => b.z - a.z);
  const putar = t * 1.3;
  const tx = 540 + kf(t, [[-4, 0], [14, 150], [38, -150], [62, 60], [80, 0]]);
  const ty = kf(t, [[-4, 1150], [16, 1120], [40, 1050], [64, 1130], [82, 1010]]);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(75% 55% at 50% 49%, #FFE3AE 0%, #C9703F 13%, #5C2B4B 42%, #2A1B3D 78%, #1B1230 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {[...Array(36)].map((_, i) => {
          const a = random(`g${i}`) * Math.PI * 2;
          const q = ((random(`h${i}`) * 1200 + t * 46) % 1200) + 90;
          const l = q * 0.32;
          return (
            <line key={i} x1={cx + Math.cos(a) * q} y1={cy + Math.sin(a) * q} x2={cx + Math.cos(a) * (q + l)} y2={cy + Math.sin(a) * (q + l)} stroke="#FFD9A8" strokeWidth={1 + q / 340} opacity={0.4} strokeLinecap="round" />
          );
        })}
        {benda.map(({ i, z, jenis }) => {
          const s = F / z;
          const kabut = Math.min(1, (KEDALAMAN - z) / 1500) * Math.min(1, (z - 90) / 160);
          if (jenis === "mi")
            return (
              <g key={i} transform={`translate(${cx} ${cy}) scale(${s}) rotate(${putar + i * 67})`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={kabut}>
                <path d={gelombang(760, i)} stroke="#B87420" strokeWidth={62} transform="translate(10 16)" />
                <path d={gelombang(760, i)} stroke={i % 3 ? "#F6C65B" : "#FFE09A"} strokeWidth={56} />
                <path d={gelombang(748, i)} stroke="#FFF1C4" strokeWidth={13} opacity={0.8} />
              </g>
            );
          const a = random(`a${i}`) * Math.PI * 2 + t * 0.006;
          const r = 560 + random(`r${i}`) * 520;
          const x = cx + Math.cos(a) * r * s;
          const y = cy + Math.sin(a) * r * 1.25 * s;
          if (jenis === "bakso")
            return (
              <g key={i} opacity={kabut} transform={`translate(${x} ${y}) scale(${s})`}>
                <BolaBakso x={0} y={0} r={80 + random(`b${i}`) * 50} />
              </g>
            );
          const teks = LABEL[i % LABEL.length];
          const lebar = teks.length * 50 + 100;
          return (
            <g key={i} opacity={kabut} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + (Math.cos(a) < 0 ? 180 : 0)}) scale(${s})`}>
              <rect x={-lebar / 2 + 7} y={-62} width={lebar} height={136} rx={26} fill="#1B1230" opacity={0.5} />
              <rect x={-lebar / 2} y={-68} width={lebar} height={136} rx={26} fill={i % 3 ? "#FFF4E0" : "#F2543D"} />
              <circle cx={-lebar / 2 + 34} r={12} fill="#2A1B3D" />
              <text textAnchor="middle" x={16} y={30} fontFamily="Jakarta" fontWeight={800} fontSize={86} letterSpacing={-3} fill={i % 3 ? "#3B2438" : "#fff"}>
                {teks}
              </text>
            </g>
          );
        })}
      </svg>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(27,18,48,.88) 0%, rgba(27,18,48,.7) 20%, transparent 32%)" }} />
      <div style={{ position: "absolute", left: tx, top: ty, width: 0, height: 0, transform: `rotate(${kf(t, [[-4, -200], [20, 18], [42, -22], [64, 14], [82, 0]])}deg) scale(${kf(t, [[-4, 0.2], [16, 0.86], [60, 0.8], [82, 0.5]])}) translateY(200px)` }}>
        <Tanya
          f={f}
          p={{
            wajah: moodPada(t, [[0, "kaget"], [30, "gembira"], [66, "kaget"]]),
            lihat: Math.sin(t * 0.09) * 0.8,
            lihatY: -0.4,
            rambut: Math.sin(t * 0.42) * 20,
            kaki: 1,
            miring: 0,
            kiri: [-222, -80 + Math.sin(t * 0.5) * 46],
            kanan: [222, -80 + Math.cos(t * 0.46) * 46],
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
