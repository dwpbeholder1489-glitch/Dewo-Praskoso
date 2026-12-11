import React from "react";
import { Kasir, PintuGudang, Rak } from "../Benda";
import { Lapis } from "../Panggung";
import { w } from "../tema";

/** Toko 2D: lantai y 1360. Gudang x 380 (belakang), kasir x 1080 (tengah), rak x 1560–1980. */
export const LT = 1360;
export const TITIK = { gudang: 380, kasir: 1080, rak: 1720 };

export const TokoBelakang: React.FC<{ gelap?: number }> = ({ gelap = 0 }) => (
  <Lapis d={0.8}>
    <rect x={-1200} y={-800} width={4800} height={LT + 800} fill="#EFE7D6" />
    <rect x={-1200} y={LT} width={4800} height={1600} fill="#D9CDB6" />
    <line x1={-1200} y1={LT} x2={3600} y2={LT} stroke={w.charcoal} strokeWidth={6} />
    <rect x={-1200} y={300} width={4800} height={40} fill={w.hijau} opacity={0.85} />
    <PintuGudang x={TITIK.gudang} y={LT} />
    <rect x={-1200} y={-800} width={4800} height={4000} fill="#000" opacity={gelap} />
  </Lapis>
);

export const TokoTengah: React.FC<{ laci?: number; tipis?: boolean; children?: React.ReactNode }> = ({ laci = 0, tipis, children }) => (
  <Lapis d={1}>
    <Rak x={1560} y={LT} lebar={420} tinggi={640} tipis={tipis} />
    <Kasir x={TITIK.kasir} y={LT} laci={laci} />
    {children}
  </Lapis>
);

/** Bibir rak di latar depan (bergerak lebih cepat = parallax). */
export const TokoDepan: React.FC = () => (
  <Lapis d={1.35}>
    <rect x={1900} y={1560} width={900} height={70} fill={w.kayu} stroke={w.charcoal} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={1930 + i * 150} y={1460} width={110} height={100} rx={10} fill={["#F97316", "#38BDF8", "#FACC15", "#F472B6"][i]} stroke={w.charcoal} strokeWidth={5} />
    ))}
    <rect x={-1400} y={1560} width={900} height={70} fill={w.kayu} stroke={w.charcoal} strokeWidth={6} />
  </Lapis>
);

export const KARTU = [
  { judul: "Stok mau habis", sub: "produk menipis", ikon: "stok" as const },
  { judul: "Piutang belum masuk", sub: "tagihan pelanggan", ikon: "piutang" as const },
  { judul: "Tagihan supplier", sub: "mendekati tempo", ikon: "supplier" as const },
  { judul: "Hampir kedaluwarsa", sub: "cek tanggal barang", ikon: "kedaluwarsa" as const },
];
