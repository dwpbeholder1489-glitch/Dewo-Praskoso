import React from "react";
import { AMAN, FONT, VIDEO, w } from "./tema";
import { maju, pop } from "./util";

export type Potongan = { dari: number; sampai: number; teks: string };

/**
 * Subtitle maks. 2 baris di area aman. Waktu dalam detik video.
 * *kata* = ungu muda (masalah), _kata_ = hijau muda (tindakan).
 */
export const Subtitle: React.FC<{ potongan: Potongan[]; t: number; atas?: boolean }> = ({ potongan, t, atas }) => {
  const a = potongan.find((p) => t >= p.dari && t < p.sampai);
  if (!a) return null;
  const masuk = Math.min(1, (t - a.dari) / 0.15);
  const bag = a.teks.split(/(\*[^*]+\*|_[^_]+_)/g);
  return (
    <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, ...(atas ? { top: AMAN.atas + 10 } : { bottom: AMAN.bawah + 10 }), display: "flex", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 54,
          fontWeight: 800,
          lineHeight: 1.22,
          textAlign: "center",
          color: w.putih,
          background: "rgba(43,45,49,.9)",
          borderRadius: 24,
          padding: "16px 28px 18px",
          maxWidth: VIDEO.width - AMAN.kiri - AMAN.kanan,
          opacity: masuk,
          transform: `translateY(${(1 - masuk) * 14}px)`,
          textWrap: "balance",
        }}
      >
        {bag.map((b, i) =>
          b.startsWith("*") ? (
            <span key={i} style={{ color: w.unguMuda }}>{b.slice(1, -1)}</span>
          ) : b.startsWith("_") ? (
            <span key={i} style={{ color: w.hijauMuda }}>{b.slice(1, -1)}</span>
          ) : (
            <React.Fragment key={i}>{b}</React.Fragment>
          ),
        )}
      </div>
    </div>
  );
};

/** Tipografi kinetik besar (koordinat layar). */
export const Stempel: React.FC<{ f: number; mulai: number; sampai?: number; teks: string; x?: number; y: number; ukuran?: number; warna?: string; latar?: string; putar?: number; garis?: string }> = ({ f, mulai, sampai = 1e9, teks, x = 540, y, ukuran = 110, warna = w.charcoal, latar, putar = -4, garis }) => {
  if (f < mulai || f >= sampai) return null;
  const s = pop(f, mulai, 10);
  const o = Math.min(1, (sampai - f) / 6);
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: VIDEO.width, display: "flex", justifyContent: "center", transform: `translateX(${x - 540}px)`, opacity: o }}>
      <div
        style={{
          fontFamily: FONT,
          fontWeight: 900,
          fontSize: ukuran,
          lineHeight: 1,
          color: warna,
          background: latar,
          padding: latar ? "14px 30px 18px" : 0,
          borderRadius: 22,
          transform: `scale(${s}) rotate(${putar}deg)`,
          letterSpacing: -1,
          WebkitTextStroke: garis ? `3px ${garis}` : undefined,
          whiteSpace: "pre",
          textAlign: "center",
          border: latar ? `6px solid ${w.charcoal}` : undefined,
        }}
      >
        {teks}
      </div>
    </div>
  );
};

/** Label kecil "Ilustrasi" / keterangan (koordinat layar, pojok). */
export const Label: React.FC<{ teks: string; x: number; y: number; o?: number; gelap?: boolean }> = ({ teks, x, y, o = 1, gelap }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: FONT, fontWeight: 700, fontSize: 26, color: gelap ? w.putih : w.charcoal, background: gelap ? "rgba(0,0,0,.45)" : "rgba(255,255,255,.85)", border: `3px solid ${gelap ? "rgba(255,255,255,.6)" : w.charcoal}`, borderRadius: 999, padding: "4px 16px", opacity: o }}>
    {teks}
  </div>
);

/** Gelembung bicara/pikiran (SVG, koordinat dunia). ekor = titik mulut/kepala. */
export const Gelembung: React.FC<{ x: number; y: number; teks: string; ekorX: number; ekorY: number; s?: number; pikir?: boolean; ukuran?: number }> = ({ x, y, teks, ekorX, ekorY, s = 1, pikir, ukuran = 52 }) => {
  const lebar = Math.max(200, teks.length * ukuran * 0.56 + 70);
  const tinggi = ukuran + 60;
  return (
    <g opacity={Math.min(1, s * 2)}>
      {pikir ? (
        [0.3, 0.55, 0.8].map((k, i) => <circle key={i} cx={ekorX + (x - ekorX) * k} cy={ekorY + (y + tinggi / 2 - ekorY) * k} r={8 + i * 6} fill={w.putih} stroke={w.charcoal} strokeWidth={5} />)
      ) : (
        <path d={`M ${x - 30} ${y + tinggi / 2 - 4} L ${ekorX} ${ekorY} L ${x + 24} ${y + tinggi / 2 - 4} Z`} fill={w.putih} stroke={w.charcoal} strokeWidth={6} strokeLinejoin="round" />
      )}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x={-lebar / 2} y={-tinggi / 2} width={lebar} height={tinggi} rx={pikir ? tinggi / 2 : 30} fill={w.putih} stroke={w.charcoal} strokeWidth={6} />
        <text x={0} y={ukuran * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={ukuran} fill={w.charcoal}>
          {teks}
        </text>
      </g>
      {pikir ? null : <path d={`M ${x - 26} ${y + tinggi / 2 - 3} L ${x + 20} ${y + tinggi / 2 - 3}`} stroke={w.putih} strokeWidth={8} />}
    </g>
  );
};

export type IkonNama = "stok" | "piutang" | "supplier" | "kedaluwarsa" | "maju";

const Ikon: React.FC<{ n: IkonNama }> = ({ n }) => {
  const c = w.charcoal;
  if (n === "stok")
    return (
      <g>
        <rect x={-30} y={-6} width={60} height={34} rx={4} fill="#D9A066" stroke={c} strokeWidth={4} />
        <rect x={-30} y={-26} width={60} height={14} rx={4} fill="none" stroke={c} strokeWidth={4} strokeDasharray="6 6" />
      </g>
    );
  if (n === "piutang")
    return (
      <g>
        <rect x={-30} y={-24} width={60} height={50} rx={6} fill={w.putih} stroke={c} strokeWidth={4} />
        <line x1={-18} y1={-8} x2={18} y2={-8} stroke={c} strokeWidth={4} />
        <line x1={-18} y1={6} x2={8} y2={6} stroke={c} strokeWidth={4} />
        <circle cx={22} cy={20} r={13} fill={w.kuning} stroke={c} strokeWidth={4} />
      </g>
    );
  if (n === "supplier")
    return (
      <g>
        <rect x={-34} y={-14} width={42} height={30} rx={4} fill="#60A5FA" stroke={c} strokeWidth={4} />
        <path d="M 8 -6 L 26 -6 L 34 6 L 34 16 L 8 16 Z" fill="#93C5FD" stroke={c} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={-20} cy={20} r={7} fill={c} />
        <circle cx={22} cy={20} r={7} fill={c} />
      </g>
    );
  if (n === "kedaluwarsa")
    return (
      <g>
        <rect x={-22} y={-28} width={44} height={56} rx={8} fill="#FDE68A" stroke={c} strokeWidth={4} />
        <circle cx={0} cy={2} r={14} fill={w.putih} stroke={c} strokeWidth={4} />
        <line x1={0} y1={2} x2={0} y2={-8} stroke={c} strokeWidth={4} strokeLinecap="round" />
        <line x1={0} y1={2} x2={8} y2={6} stroke={c} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  return (
    <g>
      <path d="M -30 20 L -8 -2 L 6 10 L 30 -20" stroke={w.hijau} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 14 -22 L 32 -22 L 32 -4" stroke={w.hijau} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Kartu masalah/tindakan (SVG). Titik = tengah. */
export const Kartu: React.FC<{ x: number; y: number; s?: number; judul: string; sub?: string; ikon: IkonNama; warna?: string; redup?: number; centang?: number; putar?: number }> = ({ x, y, s = 1, judul, sub, ikon, warna = w.ungu, redup = 0, centang = 0, putar = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${putar}) scale(${s})`} opacity={1 - redup * 0.6}>
    <rect x={-240 + 8} y={-70 + 10} width={480} height={140} rx={22} fill="rgba(0,0,0,.14)" />
    <rect x={-240} y={-70} width={480} height={140} rx={22} fill={w.putih} stroke={w.charcoal} strokeWidth={6} />
    <rect x={-240} y={-70} width={26} height={140} rx={10} fill={warna} />
    <circle cx={-150} cy={0} r={46} fill={warna === w.ungu ? "#EDE9FE" : "#DCFCE7"} stroke={w.charcoal} strokeWidth={4} />
    <g transform="translate(-150 0)">
      <Ikon n={ikon} />
    </g>
    <text x={-84} y={sub ? -6 : 14} fontFamily={FONT} fontWeight={800} fontSize={judul.length > 16 ? 32 : 38} fill={w.charcoal}>
      {judul}
    </text>
    {sub ? (
      <text x={-84} y={40} fontFamily={FONT} fontWeight={600} fontSize={28} fill="#57534E">
        {sub}
      </text>
    ) : null}
    {centang > 0 ? (
      <g transform={`translate(200 -54) scale(${centang})`}>
        <circle r={36} fill={w.hijau} stroke={w.charcoal} strokeWidth={5} />
        <path d="M -16 0 L -4 13 L 18 -12" stroke={w.putih} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ) : null}
  </g>
);

export { maju };
