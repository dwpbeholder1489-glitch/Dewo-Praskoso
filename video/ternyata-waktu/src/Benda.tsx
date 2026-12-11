import React from "react";
import { FONT, w } from "./tema";

const C = w.charcoal;
const G = 6; // garis benda

/** Kalender sobek (latar depan). Titik = pojok kiri atas. */
export const Kalender: React.FC<{ x: number; y: number; s?: number; hari: string; sub?: string; malam?: boolean; lingkar?: boolean; sobek?: number }> = ({ x, y, s = 1, hari, sub, malam, lingkar, sobek = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-4)`}>
    <rect x={8} y={10} width={300} height={300} rx={18} fill="rgba(0,0,0,.12)" />
    <rect x={0} y={0} width={300} height={300} rx={18} fill={malam ? "#E8ECF7" : w.putih} stroke={C} strokeWidth={G} />
    <rect x={0} y={0} width={300} height={78} rx={18} fill={w.merah} stroke={C} strokeWidth={G} />
    <rect x={3} y={50} width={294} height={28} fill={w.merah} />
    <line x1={0} y1={78} x2={300} y2={78} stroke={C} strokeWidth={G} />
    {[70, 150, 230].map((k) => (
      <rect key={k} x={k - 7} y={-18} width={14} height={36} rx={7} fill={w.abuTua} stroke={C} strokeWidth={4} />
    ))}
    <text x={150} y={56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={w.putih} letterSpacing={4}>
      HARI INI
    </text>
    <text x={150} y={hari.length > 7 ? 172 : 180} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={hari.length > 7 ? 54 : 70} fill={C}>
      {hari}
    </text>
    {sub ? (
      <text x={150} y={250} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={malam ? "#334155" : "#57534E"}>
        {sub}
      </text>
    ) : null}
    {lingkar ? <ellipse cx={150} cy={160} rx={135} ry={66} fill="none" stroke={w.merah} strokeWidth={9} transform="rotate(-6 150 160)" /> : null}
    {sobek > 0 ? (
      <g transform={`translate(0 ${78}) rotate(${-sobek * 40} 300 0) translate(${sobek * 60} ${sobek * 120})`} opacity={1 - sobek}>
        <rect x={0} y={0} width={300} height={222} fill={w.putih} stroke={C} strokeWidth={G} />
      </g>
    ) : null}
  </g>
);

export const Meja: React.FC<{ x: number; y: number; lebar?: number; tinggi?: number }> = ({ x, y, lebar = 520, tinggi = 250 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={20} y={20} width={22} height={tinggi} fill={w.kayuTua} stroke={C} strokeWidth={G} />
    <rect x={lebar - 42} y={20} width={22} height={tinggi} fill={w.kayuTua} stroke={C} strokeWidth={G} />
    <rect x={0} y={0} width={lebar} height={30} rx={8} fill={w.kayu} stroke={C} strokeWidth={G} />
  </g>
);

/** Laptop tampak samping (menghadap kiri: layar di kanan). Titik = tengah alas. */
export const Laptop: React.FC<{ x: number; y: number; s?: number; layar?: string; teks?: string; hadap?: 1 | -1 }> = ({ x, y, s = 1, layar = "#CBD5E1", teks, hadap = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * hadap} ${s})`}>
    <rect x={-110} y={-14} width={220} height={14} rx={5} fill="#94A3B8" stroke={C} strokeWidth={G} />
    <g transform="translate(100 -14) rotate(-14)">
      <rect x={-12} y={-150} width={18} height={150} rx={6} fill="#64748B" stroke={C} strokeWidth={G} />
    </g>
    {teks ? null : null}
    <g transform="translate(100 -14) rotate(-14)"><rect x={-16} y={-146} width={6} height={140} fill={layar} /></g>
  </g>
);

/** Laptop tampak depan (layar menghadap kamera). Titik = tengah alas. */
export const LaptopDepan: React.FC<{ x: number; y: number; s?: number; layar?: string; baris?: number }> = ({ x, y, s = 1, layar = "#E2E8F0", baris = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={190} rx={14} fill="#475569" stroke={C} strokeWidth={G} />
    <rect x={-132} y={-184} width={264} height={160} rx={6} fill={layar} />
    {Array.from({ length: Math.floor(baris) }).map((_, i) => (
      <rect key={i} x={-112} y={-166 + i * 22} width={i % 3 === 2 ? 120 : 200} height={10} rx={5} fill="rgba(30,41,59,.55)" />
    ))}
    <path d="M -180 -10 L 180 -10 L 200 10 L -200 10 Z" fill="#94A3B8" stroke={C} strokeWidth={G} strokeLinejoin="round" />
  </g>
);

export const Mug: React.FC<{ x: number; y: number; s?: number; uap?: number; f?: number }> = ({ x, y, s = 1, uap = 0, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {uap > 0
      ? [-14, 10].map((k, i) => (
          <path key={i} d={`M ${k} -86 q 10 -16 0 -32 q -10 -16 0 -32`} stroke="#94A3B8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={uap * (0.5 + 0.5 * Math.sin(f / 9 + i * 2))} transform={`translate(${Math.sin(f / 13 + i) * 4} 0)`} />
        ))
      : null}
    <path d="M 38 -60 q 34 0 34 26 q 0 26 -34 26" stroke={C} strokeWidth={10} fill="none" />
    <rect x={-40} y={-80} width={80} height={80} rx={12} fill={w.putih} stroke={C} strokeWidth={G} />
    <rect x={-40} y={-56} width={80} height={14} fill={w.prasara} opacity={0} />
  </g>
);

export const Sofa: React.FC<{ x: number; y: number; s?: number; warna?: string }> = ({ x, y, s = 1, warna = "#E58E6B" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-210} width={520} height={130} rx={36} fill={warna} stroke={C} strokeWidth={G} />
    <rect x={-290} y={-110} width={580} height={90} rx={30} fill={warna} stroke={C} strokeWidth={G} />
    <rect x={-310} y={-160} width={70} height={150} rx={30} fill={warna} stroke={C} strokeWidth={G} />
    <rect x={240} y={-160} width={70} height={150} rx={30} fill={warna} stroke={C} strokeWidth={G} />
    <rect x={-250} y={-20} width={24} height={30} fill={C} />
    <rect x={226} y={-20} width={24} height={30} fill={C} />
  </g>
);

export const Pintu: React.FC<{ x: number; y: number; t?: number; lebar?: number; buka?: number; dalam?: string }> = ({ x, y, t = 420, lebar = 210, buka = 0, dalam = "#3B2A63" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-lebar / 2 - 14} y={-t - 14} width={lebar + 28} height={t + 14} fill={w.abuTua} stroke={C} strokeWidth={G} />
    <rect x={-lebar / 2} y={-t} width={lebar} height={t} fill={dalam} />
    <g transform={`translate(${-lebar / 2} 0) scale(${1 - buka * 0.82} 1)`}>
      <rect x={0} y={-t} width={lebar} height={t} fill="#B07A4F" stroke={C} strokeWidth={G} />
      <rect x={24} y={-t + 30} width={lebar - 48} height={t * 0.35} rx={6} fill="none" stroke={C} strokeWidth={4} opacity={0.5} />
      <circle cx={lebar - 28} cy={-t * 0.45} r={10} fill={w.kuning} stroke={C} strokeWidth={4} />
    </g>
  </g>
);

export const Jendela: React.FC<{ x: number; y: number; malam?: boolean }> = ({ x, y, malam }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={240} height={200} rx={10} fill={malam ? "#0F172A" : "#BFE3F5"} stroke={C} strokeWidth={G} />
    {malam ? <circle cx={170} cy={60} r={26} fill="#FDE68A" /> : <circle cx={60} cy={60} r={30} fill="#FDE68A" />}
    <line x1={120} y1={0} x2={120} y2={200} stroke={C} strokeWidth={G} />
    <line x1={0} y1={100} x2={240} y2={100} stroke={C} strokeWidth={G} />
  </g>
);

export const TV: React.FC<{ x: number; y: number; s?: number; nyala?: boolean; f?: number }> = ({ x, y, s = 1, nyala, f = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {nyala ? <ellipse cx={0} cy={-90} rx={260} ry={190} fill="#60A5FA" opacity={0.16 + 0.04 * Math.sin(f / 3)} /> : null}
    <rect x={-160} y={-190} width={320} height={190} rx={12} fill={C} />
    <rect x={-146} y={-176} width={292} height={162} rx={6} fill={nyala ? "#1D4ED8" : "#334155"} />
    {nyala ? (
      <g>
        {/* game fiktif: dua kotak & bintang sederhana */}
        <rect x={-100 + ((f * 3) % 60)} y={-80} width={40} height={40} rx={6} fill={w.kuning} />
        <rect x={50 - ((f * 2) % 40)} y={-120} width={36} height={36} rx={18} fill="#F472B6" />
        <rect x={-146} y={-40} width={292} height={26} fill="#22C55E" opacity={0.6} />
      </g>
    ) : null}
    <rect x={-70} y={0} width={140} height={60} fill={w.kayuTua} stroke={C} strokeWidth={G} />
  </g>
);

export const Kontroler: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-36} y={-16} width={72} height={34} rx={17} fill="#475569" stroke={C} strokeWidth={5} />
    <circle cx={-16} cy={0} r={5} fill={w.kuning} />
    <circle cx={18} cy={0} r={5} fill="#F472B6" />
  </g>
);

export const HP: React.FC<{ s?: number; nyala?: boolean }> = ({ s = 1, nyala }) => (
  <g transform={`scale(${s})`}>
    <rect x={-18} y={-34} width={36} height={64} rx={8} fill={C} />
    <rect x={-13} y={-28} width={26} height={50} rx={4} fill={nyala ? "#BFDBFE" : "#475569"} />
  </g>
);

export const Jam: React.FC<{ x: number; y: number; r?: number; menit: number; jam?: number; bunyi?: number }> = ({ x, y, r = 120, menit, jam, bunyi = 0 }) => {
  const am = (menit / 60) * 360;
  const ah = jam === undefined ? am / 12 : (jam / 12) * 360 + am / 12;
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(bunyi * 40) * bunyi * 4})`}>
      <circle r={r + 10} fill={C} />
      <circle r={r} fill={w.putih} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={0} y1={-r + 12} x2={0} y2={-r + (i % 3 ? 24 : 34)} stroke={C} strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke={C} strokeWidth={12} strokeLinecap="round" transform={`rotate(${ah})`} />
      <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke={w.ungu} strokeWidth={8} strokeLinecap="round" transform={`rotate(${am})`} />
      <circle r={12} fill={C} />
    </g>
  );
};

/** Rak toko. Titik = kiri bawah. kosong: indeks kolom yang kosong di baris bawah (stok menipis). */
export const Rak: React.FC<{ x: number; y: number; lebar?: number; tinggi?: number; tipis?: boolean }> = ({ x, y, lebar = 420, tinggi = 620, tipis }) => {
  const warna = ["#F97316", "#38BDF8", "#FACC15", "#A3E635", "#F472B6", "#FB7185"];
  const baris = 4;
  const kol = 5;
  const tb = (tinggi - 40) / baris;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={-tinggi} width={lebar} height={tinggi} fill="#E7DCCB" stroke={C} strokeWidth={G} />
      {Array.from({ length: baris }).map((_, b) => (
        <g key={b}>
          {Array.from({ length: kol }).map((__, k) => {
            if (tipis && b === baris - 1 && k > 0) return null;
            const bw = (lebar - 40) / kol - 10;
            return <rect key={k} x={24 + k * (bw + 10)} y={-tinggi + 20 + b * tb + tb * 0.25} width={bw} height={tb * 0.7} rx={6} fill={warna[(b * 2 + k) % warna.length]} stroke={C} strokeWidth={4} />;
          })}
          <rect x={0} y={-tinggi + 20 + (b + 1) * tb - 4} width={lebar} height={14} fill={w.kayu} stroke={C} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

/** Meja kasir dengan laci. Titik = tengah bawah. */
export const Kasir: React.FC<{ x: number; y: number; laci?: number }> = ({ x, y, laci = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-260} y={-300} width={520} height={300} rx={10} fill="#D9A066" stroke={C} strokeWidth={G} />
    <rect x={-240} y={-330} width={480} height={34} rx={8} fill={w.kayu} stroke={C} strokeWidth={G} />
    <g transform="translate(120 -330)">
      <rect x={-70} y={-110} width={140} height={110} rx={12} fill="#64748B" stroke={C} strokeWidth={G} />
      <rect x={-52} y={-94} width={104} height={40} rx={6} fill="#A7F3D0" />
    </g>
    <g transform={`translate(${-90} ${-230 + laci * 50})`}>
      <rect x={-110} y={0} width={220} height={70} rx={8} fill="#C08552" stroke={C} strokeWidth={G} />
      <rect x={-30} y={28} width={60} height={12} rx={6} fill={C} />
    </g>
  </g>
);

export const PintuGudang: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-460} width={300} height={460} fill="#94A3B8" stroke={C} strokeWidth={G} />
    {Array.from({ length: 9 }).map((_, i) => (
      <line key={i} x1={-150} y1={-430 + i * 48} x2={150} y2={-430 + i * 48} stroke={C} strokeWidth={4} opacity={0.5} />
    ))}
    <rect x={-80} y={-520} width={160} height={46} rx={8} fill={w.putih} stroke={C} strokeWidth={5} />
    <text x={0} y={-487} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={C}>
      GUDANG
    </text>
  </g>
);
