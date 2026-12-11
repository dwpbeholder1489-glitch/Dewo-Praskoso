import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AMAN, FONT, JUDUL, VIDEO, warna } from "./tema";

const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Tanda pojok seri, hanya di pembuka: "MASALAHNYAAA… · Ep 01". */
export const TandaPojok: React.FC<{ sampai: number }> = ({ sampai }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [6, 18, sampai - 12, sampai], [0, 1, 1, 0], klem);
  return (
    <div
      style={{
        position: "absolute",
        left: AMAN.kiri,
        top: AMAN.atas - 20,
        opacity: o,
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: "rgba(43,33,24,.82)",
        borderRadius: 999,
        padding: "12px 26px 12px 22px",
      }}
    >
      <span style={{ fontFamily: JUDUL, fontSize: 40, color: warna.krem, letterSpacing: 1 }}>MASALAHNYAAA…</span>
      <span style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: warna.kremTua }}>· Ep 01</span>
    </div>
  );
};

/** Momen khas seri: tulisan besar tanpa huruf manga, huruf A terakhir "ditarik" mengikuti suara. */
export const TulisanBesar: React.FC<{ teks: string; tarik?: number; durasiTarik?: number }> = ({ teks, tarik = 3, durasiTarik = 34 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f, fps, config: { damping: 9, stiffness: 200, mass: 0.7 } });
  const regang = interpolate(f, [4, durasiTarik], [1, 1.25], klem);
  const getar = f < durasiTarik ? Math.sin(f * 2.3) * 3 : 0;
  const pokok = teks.slice(0, teks.length - tarik - 1);
  const ekor = teks.slice(teks.length - tarik - 1, teks.length - 1);
  const titik = teks.slice(-1);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", transform: `translate(${getar}px, 0) scale(${0.6 + p * 0.4})` }}>
      <div
        style={{
          fontFamily: JUDUL,
          fontSize: 128,
          lineHeight: 1,
          color: warna.krem,
          WebkitTextStroke: `10px ${warna.coklat}`,
          paintOrder: "stroke fill",
          textShadow: `0 14px 0 ${warna.kayuTua}`,
          whiteSpace: "nowrap",
          transform: "rotate(-4deg)",
        }}
      >
        {pokok}
        <span style={{ display: "inline-block", transform: `scaleX(${regang})`, transformOrigin: "0 50%", marginRight: (regang - 1) * 170 }}>{ekor}</span>
        {titik}
      </div>
    </div>
  );
};

/** Label kecil yang muncul dengan pegas (2017, +6 BULAN, IMAJINASI, DISKON…). */
export const Label: React.FC<{
  teks: string;
  x: number;
  y: number;
  dari?: number;
  ukuran?: number;
  miring?: number;
  latar?: string;
  warnaTeks?: string;
  font?: string;
}> = ({ teks, x, y, dari = 0, ukuran = 56, miring = -3, latar = warna.krem, warnaTeks = warna.coklat, font = JUDUL }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - dari, fps, config: { damping: 10, stiffness: 190 } });
  if (f < dari) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${miring}deg) scale(${p})`,
        background: latar,
        color: warnaTeks,
        fontFamily: font,
        fontWeight: 800,
        fontSize: ukuran,
        letterSpacing: font === JUDUL ? 2 : 0,
        padding: `${ukuran * 0.18}px ${ukuran * 0.45}px`,
        borderRadius: ukuran * 0.3,
        border: `5px solid ${warna.coklat}`,
        boxShadow: `0 8px 0 ${warna.coklat}`,
        whiteSpace: "nowrap",
      }}
    >
      {teks}
    </div>
  );
};

/** Diagram 3 langkah (S25): ruang tambahan → keputusan menyimpan → ruang terisi lagi (melingkar). */
export const Diagram: React.FC<{ langkah: { teks: string; dari: number }[]; panahBalik: number }> = ({ langkah, panahBalik }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const y0 = 330;
  const jarak = 250;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {langkah.map((l, i) => {
        const p = spring({ frame: f - l.dari, fps, config: { damping: 12, stiffness: 170 } });
        const panah = i > 0 ? interpolate(f, [l.dari - 6, l.dari + 6], [0, 1], klem) : 0;
        return (
          <React.Fragment key={i}>
            {i > 0 ? (
              <div style={{ position: "absolute", left: VIDEO.width / 2 - 30, top: y0 + i * jarak - 92, fontFamily: FONT, fontWeight: 900, fontSize: 64, color: warna.coklat, opacity: panah, transform: `scaleY(${panah})` }}>↓</div>
            ) : null}
            <div
              style={{
                position: "absolute",
                left: VIDEO.width / 2,
                top: y0 + i * jarak,
                transform: `translate(-50%, 0) scale(${p})`,
                opacity: f >= l.dari ? 1 : 0,
                background: i === 2 ? warna.zaitun : warna.krem,
                color: i === 2 ? warna.krem : warna.coklat,
                border: `5px solid ${warna.coklat}`,
                boxShadow: `0 8px 0 ${warna.coklat}`,
                borderRadius: 28,
                padding: "22px 38px",
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 52,
                whiteSpace: "nowrap",
              }}
            >
              {l.teks}
            </div>
          </React.Fragment>
        );
      })}
      {/* panah balik: ruang terisi → butuh ruang tambahan lagi */}
      <svg width={VIDEO.width} height={VIDEO.height} style={{ position: "absolute", inset: 0, opacity: interpolate(f, [panahBalik, panahBalik + 12], [0, 1], klem) }}>
        <path
          d={`M ${VIDEO.width / 2 + 300} ${y0 + 2 * jarak + 50} C ${VIDEO.width / 2 + 450} ${y0 + 2 * jarak}, ${VIDEO.width / 2 + 450} ${y0 + 60}, ${VIDEO.width / 2 + 280} ${y0 + 50}`}
          stroke={warna.coklat}
          strokeWidth={10}
          fill="none"
          strokeDasharray="1000"
          strokeDashoffset={interpolate(f, [panahBalik, panahBalik + 24], [1000, 0], klem)}
          strokeLinecap="round"
        />
        <path d={`M ${VIDEO.width / 2 + 300} ${y0 + 30} l -36 22 l 38 18`} stroke={warna.coklat} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** Simbol rupiah (TANPA angka) dalam kardus yang terkunci gembok (S35). Ilustrasi, bukan uang asli. */
export const RupiahTerkunci: React.FC<{ dari: number; kunci: number }> = ({ dari, kunci }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - dari, fps, config: { damping: 11, stiffness: 150 } });
  const g = spring({ frame: f - kunci, fps, config: { damping: 7, stiffness: 260 } });
  const turun = interpolate(g, [0, 1], [-140, 0]);
  if (f < dari) return null;
  return (
    <div style={{ position: "absolute", left: VIDEO.width / 2, top: 820, transform: `translate(-50%, -50%) scale(${p})` }}>
      <div
        style={{
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: warna.krem,
          border: `14px solid ${warna.coklat}`,
          boxShadow: `0 16px 0 ${warna.coklat}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: JUDUL,
          fontSize: 190,
          color: warna.zaitunTua,
        }}
      >
        Rp
      </div>
      {f >= kunci ? (
        <svg width={220} height={240} viewBox="0 0 220 240" style={{ position: "absolute", left: 250, top: 230 + turun, opacity: Math.min(1, g * 2) }}>
          <path d="M55 110 V75 a55 55 0 0 1 110 0 V110" stroke={warna.coklat} strokeWidth={22} fill="none" />
          <rect x={25} y={105} width={170} height={125} rx={22} fill={warna.kayu} stroke={warna.coklat} strokeWidth={12} />
          <circle cx={110} cy={160} r={16} fill={warna.coklat} />
          <rect x={102} y={165} width={16} height={36} rx={6} fill={warna.coklat} />
        </svg>
      ) : null}
    </div>
  );
};

/** Tipografi refleksi (S36): baris demi baris mengikuti suara. */
export const Refleksi: React.FC<{ baris: { teks: string; dari: number; warna?: string }[] }> = ({ baris }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kiri, top: 560, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      {baris.map((b, i) => {
        const p = spring({ frame: f - b.dari, fps, config: { damping: 13, stiffness: 160 } });
        return (
          <div
            key={i}
            style={{
              fontFamily: JUDUL,
              fontSize: 108,
              lineHeight: 1.02,
              textAlign: "center",
              color: b.warna ?? warna.krem,
              WebkitTextStroke: `8px ${warna.coklat}`,
              paintOrder: "stroke fill",
              opacity: f >= b.dari ? Math.min(1, p * 1.4) : 0,
              transform: `translateY(${(1 - p) * 40}px)`,
            }}
          >
            {b.teks}
          </div>
        );
      })}
    </div>
  );
};

/** Teks penutup putih di latar #080808, muncul mengikuti suara. */
export const TeksPenutup: React.FC<{
  baris: { teks: string; dari: number; ukuran?: number; warna?: string; font?: string; tebal?: number }[];
  top?: number;
}> = ({ baris, top = 520 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kiri, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
      {baris.map((b, i) => {
        const o = interpolate(f, [b.dari, b.dari + 8], [0, 1], klem);
        return (
          <div
            key={i}
            style={{
              fontFamily: b.font ?? FONT,
              fontWeight: b.tebal ?? 800,
              fontSize: b.ukuran ?? 62,
              lineHeight: 1.18,
              textAlign: "center",
              color: b.warna ?? warna.putih,
              opacity: o,
              transform: `translateY(${(1 - o) * 14}px)`,
              textWrap: "balance",
            }}
          >
            {b.teks}
          </div>
        );
      })}
    </div>
  );
};
