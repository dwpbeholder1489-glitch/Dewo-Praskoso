import React from "react";
import { AbsoluteFill, random } from "remotion";
import { GelasKosong } from "./benda";
import { BARIS, FPS } from "./naskah";
import { INK } from "./Orang";
import { getar, kf, lepas, mantul, naik } from "./waktu";

const KREM = "#FFF9EE";
export const M = "#C93A2C";
export const H = "#1F7672";
export const U = "#54447F";
export const O = "#B8481A";

/** Garis tepi digambar di lapis bawah supaya tidak menimpa huruf sebelahnya. */
export const Judul: React.FC<{ warna: string; style?: React.CSSProperties; children: React.ReactNode }> = ({ warna, style, children }) => (
  <div style={{ position: "relative", fontFamily: "Playfair", fontStyle: "italic", fontWeight: 600, whiteSpace: "nowrap", ...style }}>
    <div style={{ color: warna, WebkitTextStroke: `18px ${warna}`, strokeLinejoin: "round", translate: "0 4px" }}>{children}</div>
    <div style={{ position: "absolute", inset: 0, color: KREM }}>{children}</div>
  </div>
);

/* ---------- teks yang diucapkan: kata biasa di label, kata kunci besar ---------- */
type Kata = { t: string; f: number; kunci: boolean };
type Layar = { mulai: number; akhir: number; bagian: { kunci: boolean; kata: Kata[] }[] };
const susun = (i: number): Layar[] => {
  const b = BARIS[i];
  const bicara = Math.max(12, b.akhir - b.mulai - 11);
  const total = b.teks.replace(/\*/g, "").length;
  let n = 0;
  const bagian = b.teks.split("*").map((s, k) => ({ kunci: k % 2 === 1, s })).filter((x) => x.s.trim()).map(({ kunci, s }) => ({
    kunci,
    kata: s.trim().split(/\s+/).map((t) => {
      const f = b.mulai + (n / total) * bicara;
      n += t.length + 1;
      return { t, f: Math.round(f), kunci };
    }),
  }));
  // satu layar = label + kata kunci (+ sisa pendek)
  const layar: Layar["bagian"][] = [[]];
  bagian.forEach((x) => {
    const l = layar[layar.length - 1];
    if (l.some((y) => y.kunci) && (x.kunci || bagian.indexOf(x) < bagian.length - 1)) layar.push([x]);
    else l.push(x);
  });
  return layar.map((l, k) => ({ bagian: l, mulai: k ? l[0].kata[0].f - 2 : b.mulai - 1, akhir: layar[k + 1] ? layar[k + 1][0].kata[0].f - 2 : b.akhir }));
};
const SEMUA = BARIS.map((_, i) => susun(i));

export const Teks: React.FC<{ f: number; warna: (i: number) => string; lewati: number[]; tahan?: Record<number, number> }> = ({ f, warna, lewati, tahan = {} }) => (
  <>
    {SEMUA.flatMap((ls, i) =>
      lewati.includes(i)
        ? []
        : ls.map((l, k) => {
            const sampai = k === ls.length - 1 && tahan[i] ? tahan[i] : Math.min(l.akhir, l.mulai + 400);
            if (f < l.mulai || f >= sampai) return null;
            const keluar = naik(f, sampai - 4, 4);
            return (
              <div key={`${i}${k}`} style={{ position: "absolute", left: 60, right: 60, top: 180, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - keluar, translate: `0 ${-keluar * 16}px`, rotate: "-1.6deg" }}>
                {l.bagian.map((b, q) => {
                  const teks = b.kata.map((w) => w.t).join(" ");
                  if (!b.kunci) {
                    const p = naik(f, b.kata[0].f - 1, 9, lepas);
                    return (
                      <div key={q} style={{ background: KREM, borderRadius: 18, boxShadow: "0 8px 0 rgba(74,38,52,.26)", padding: "7px 28px 12px", maxWidth: 860, textAlign: "center", textWrap: "balance", fontFamily: "Jakarta", fontWeight: 800, fontSize: 50, lineHeight: 1.16, letterSpacing: "-.03em", color: INK, clipPath: p < 1 ? `inset(-20px ${(1 - p) * 100}% -20px 0)` : undefined, position: "relative", zIndex: 2, marginTop: q ? 12 : 0 }}>
                        {b.kata.map((w, n) => <span key={n} style={{ opacity: 0.22 + 0.78 * naik(f, w.f - 2, 5) }}>{w.t} </span>)}
                      </div>
                    );
                  }
                  const ukuran = Math.min(150, 1900 / teks.length);
                  return (
                    <Judul key={q} warna={warna(i)} style={{ fontSize: ukuran, lineHeight: 1.2, marginTop: q ? -2 : 0 }}>
                      {b.kata.map((w, n) => {
                        const p = naik(f, w.f - 3, 13, mantul);
                        return <span key={n} style={{ display: "inline-block", whiteSpace: "pre", opacity: Math.min(1, p * 2.4), transform: `translateY(${(1 - p) * 60}px) rotate(${(1 - p) * 9}deg) scale(${0.7 + p * 0.3})` }}>{w.t + (n < b.kata.length - 1 ? " " : "")}</span>;
                      })}
                    </Judul>
                  );
                })}
              </div>
            );
          }),
    )}
  </>
);

export const rp = (n: number) => `Rp${Math.round(n).toLocaleString("id-ID")}`;

/** Papan untung di atas gerobak (dipakai di dalam LapisDatar + Berdiri). */
export const PapanUntung: React.FC<{ f: number; p: number; nilai: number; ubah: number; arah: number }> = ({ f, p, nilai, ubah, arah }) => {
  const g = getar(f, ubah, 9, 0.7, 0.14);
  const w = nilai <= 0 ? "#8A8090" : arah < 0 ? M : arah > 0 ? "#2E8B4F" : INK;
  return (
    <div style={{ position: "absolute", left: -190, top: -150, width: 380, transform: `scale(${p}) rotate(${g * 0.4}deg)`, transformOrigin: "190px 150px", textAlign: "center" }}>
      <div style={{ display: "inline-block", background: KREM, borderRadius: 26, padding: "8px 26px 14px", boxShadow: `0 9px 0 ${w}`, border: `6px solid ${w}`, fontFamily: "Jakarta", color: INK }}>
        <div style={{ fontWeight: 600, fontSize: 28, lineHeight: 1.2 }}>untung sehari</div>
        <div style={{ fontWeight: 800, fontSize: 56, lineHeight: 1.05, letterSpacing: "-.04em", color: w, fontVariantNumeric: "tabular-nums" }}>{rp(Math.round(nilai / 1000) * 1000)}</div>
      </div>
    </div>
  );
};

export const Simulasi: React.FC<{ p: number; top?: number }> = ({ p, top = 1478 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", opacity: p }}>
    <span style={{ fontFamily: "Jakarta", fontWeight: 600, fontSize: 28, color: INK, background: "rgba(255,249,238,.88)", borderRadius: 30, padding: "7px 22px" }}>Angka simulasi</span>
  </div>
);

export type BarisHitung = { a: number; kiri: string; kanan: string; warna?: string; garis?: boolean; besar?: boolean };
/** Nota kertas tempat hitungan ditulis baris demi baris. */
export const NotaHitung: React.FC<{ f: number; masuk: number; keluar: number; isi: BarisHitung[] }> = ({ f, masuk, keluar, isi }) => {
  if (f < masuk || f > keluar + 12) return null;
  const p = naik(f, masuk, 16, mantul);
  const k = naik(f, keluar, 12);
  return (
    <div style={{ position: "absolute", left: 130, width: 820, top: 1010, rotate: `${-1.5 + (1 - p) * 8}deg`, translate: `0 ${(1 - p) * 900 + k * 1000}px` }}>
      <div style={{ background: "#FFFDF5", padding: "30px 46px 44px", filter: "drop-shadow(0 12px 0 rgba(74,38,52,.3))", fontFamily: "Jakarta", color: INK, clipPath: `polygon(0 0,100% 0,100% calc(100% - 20px),${Array.from({ length: 20 }, (_, i) => `${100 - (i + 0.5) * 5}% 100%,${100 - (i + 1) * 5}% calc(100% - 20px)`).join(",")})` }}>
        {isi.map((b, i) => {
          const q = naik(f, b.a, 10, lepas);
          return (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20, opacity: q, translate: `${(1 - q) * -40}px 0`, borderTop: b.garis ? `5px solid ${INK}` : undefined, marginTop: b.garis ? 10 : 0, paddingTop: b.garis ? 8 : 0, fontSize: b.besar ? 62 : 44, fontWeight: b.besar ? 800 : 600, letterSpacing: "-.03em", lineHeight: 1.36, color: b.warna ?? INK, whiteSpace: "nowrap" }}>
              <span style={{ fontSize: 44 }}>{b.kiri}</span>
              <span style={{ fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{b.kanan}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- papan pilihan (matriks Prisoner's Dilemma) ---------- */
const SEL: [number, number][] = [[200, 0], [100, 100], [150, 150], [0, 200]];
// urutan sel: [kamu gratis, dia tidak] [kamu gratis, dia gratis] [dua-duanya tidak] [kamu tidak, dia gratis]
export const Matriks: React.FC<{ f: number; masuk: number; keluar: number; isi: number; sendiri: number; bersama: number; buruk: number }> = ({ f, masuk, keluar, isi, sendiri, bersama, buruk }) => {
  if (f < masuk || f > keluar + 14) return null;
  const p = naik(f, masuk, 20, mantul);
  const k = naik(f, keluar, 14);
  const [X, Y, W, Hh] = [250, 176, 306, 212];
  const pos = [[0, 0], [1, 0], [0, 1], [1, 1]];
  const kepala = (t: string, w: string, st: React.CSSProperties) => <div style={{ position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontWeight: 800, fontSize: 34, lineHeight: 1.12, letterSpacing: "-.03em", color: w, ...st }}>{t}</div>;
  return (
    <div style={{ position: "absolute", left: 90, top: 560, width: 900, height: 640, transform: `translateY(${(1 - p) * -1300 - k * 1400}px) rotate(${(1 - p) * -8 + getar(f, masuk + 14, 1.6, 0.4, 0.07)}deg)`, fontFamily: "Jakarta", color: INK }}>
      {[180, 690].map((x) => <div key={x} style={{ position: "absolute", left: x, top: -900, width: 10, height: 920, background: "#8A5A3C" }} />)}
      <div style={{ position: "absolute", inset: 0, background: "#FFF6E3", borderRadius: 34, border: "14px solid #B87942", boxShadow: "0 16px 0 #7C4A2D", boxSizing: "border-box" }} />
      {kepala("Tetangga", H, { left: X, top: 32, width: W * 2 + 14, fontSize: 40 })}
      {kepala("tidak gratis", H, { left: X, top: 88, width: W, height: 78 })}
      {kepala("gratis es teh", H, { left: X + W + 14, top: 88, width: W, height: 78 })}
      {kepala("Kamu", M, { left: 32, top: 100, width: 200, fontSize: 40 })}
      {kepala("gratis es teh", M, { left: 40, top: Y, width: 190, height: Hh })}
      {kepala("tidak gratis", M, { left: 40, top: Y + Hh + 14, width: 190, height: Hh })}
      {pos.map(([cx, cy], i) => {
        const q = naik(f, isi + i * 9, 12, mantul);
        const [a, b] = SEL[i];
        const terang = i === 1 ? naik(f, bersama, 10) : i === 2 ? naik(f, buruk, 10) : 0;
        const redup = i === 0 || i === 3 ? naik(f, bersama, 10) : 0;
        const w = i === 1 ? "#FFD3C7" : "#CDEBCF";
        // saat memikirkan diri sendiri: bandingkan pilihan Kamu di tiap kolom
        const pilih = i < 2 ? naik(f, sendiri + i * 34, 9) * (1 - naik(f, bersama - 6, 6)) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: X + cx * (W + 14), top: Y + cy * (Hh + 14), width: W, height: Hh, borderRadius: 22, background: "#fff", opacity: Math.min(1, q * 2) * (1 - redup * 0.62), transform: `scale(${q * (1 + 0.06 * terang)})`, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: w, opacity: terang }} />
            <div style={{ position: "absolute", inset: 0, border: `9px solid ${i === 1 && terang ? M : i === 2 && terang ? "#2E8B4F" : M}`, borderRadius: 22, opacity: Math.max(pilih, terang) }} />
            <div style={{ position: "absolute", left: 0, right: 40, top: 22, textAlign: "center", fontWeight: 800, letterSpacing: "-.04em" }}>
              <div style={{ color: M, fontSize: 56, lineHeight: 1.16 }}><span style={{ fontSize: 28, letterSpacing: 0 }}>kamu </span>{a} rb</div>
              <div style={{ color: H, fontSize: 56, lineHeight: 1.16, marginTop: 14 }}><span style={{ fontSize: 28, letterSpacing: 0 }}>dia </span>{b} rb</div>
            </div>
          </div>
        );
      })}
      {[0, 1].map((c) => {
        const q = naik(f, sendiri + c * 34 + 4, 12, mantul) * (1 - naik(f, bersama - 6, 6));
        return (
          <svg key={c} width={90} height={110} viewBox="0 0 90 110" style={{ position: "absolute", left: X + c * (W + 14) + W - 74, top: Y + Hh - 48, transform: `scale(${q})` }}>
            <path d="M45 104V26M45 8L14 42M45 8L76 42" stroke="#fff" strokeWidth={30} strokeLinecap="round" fill="none" />
            <path d="M45 104V26M45 10L16 42M45 10L74 42" stroke={M} strokeWidth={17} strokeLinecap="round" fill="none" />
          </svg>
        );
      })}
    </div>
  );
};

/* ---------- tiga hal yang tidak pernah ia lakukan ---------- */
export const TidakPernah: React.FC<{ f: number; mulai: number[]; keluar: number }> = ({ f, mulai, keluar }) => (
  <>
    {mulai.map((a, i) => {
      if (f < a - 4 || f > keluar + 14) return null;
      const p = naik(f, a - 2, 13, mantul);
      const x = naik(f, a + 24, 8, lepas);
      const k = naik(f, keluar + i * 2, 11);
      const isi = [
        <g key="s"><path d="M-104 -44Q0 -28 104 -44V28Q0 46 -104 28Z" fill="#FFD75A" /><text y={14} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={46} fill={M}>GRATIS!</text></g>,
        <g key="d"><path d="M-66 -66H22L96 0L22 66H-66Z" fill="#5FA765" transform="rotate(180)" /><circle cx={-66} r={10} fill="#FFFDF5" /><text x={12} y={24} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={74} fill="#fff">%</text></g>,
        <g key="w"><path d="M-104 -8H-124M104 -8H124" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d="M-104 -14Q-88 56 0 58Q88 56 104 -14Z" fill="#3B3448" /><path d="M-90 -14Q-60 -58 0 -54Q60 -58 90 -14Z" fill="#D98A3A" /><circle cx={-30} cy={-34} r={8} fill="#5FA765" /><circle cx={26} cy={-30} r={8} fill={M} /></g>,
      ][i];
      return (
        <div key={i} style={{ position: "absolute", left: 90 + i * 306, top: 1130, width: 288, height: 288, borderRadius: 40, background: "#FFFDF5", boxShadow: "0 12px 0 rgba(74,38,52,.3)", transform: `scale(${p}) rotate(${(i - 1) * 3 + getar(f, a + 27, 6)}deg) translateY(${k * 900}px)` }}>
          <svg width={288} height={288} viewBox="-144 -144 288 288">
            <g opacity={1 - x * 0.45}>{isi}</g>
            <path d="M-92 -92L92 92" stroke={M} strokeWidth={30} strokeLinecap="round" strokeDasharray={262} strokeDashoffset={262 * (1 - x)} opacity={x > 0.02 ? 1 : 0} />
            <path d="M92 -92L-92 92" stroke={M} strokeWidth={30} strokeLinecap="round" strokeDasharray={262} strokeDashoffset={262 * (1 - naik(f, a + 29, 8, lepas))} opacity={f > a + 29 ? 1 : 0} />
          </svg>
        </div>
      );
    })}
  </>
);

export const Pesan: React.FC<{ f: number; masuk: number; keluar: number }> = ({ f, masuk, keluar }) => {
  if (f < masuk || f > keluar + 10) return null;
  const p = naik(f, masuk, 13, mantul);
  const k = naik(f, keluar, 10);
  const kata = "Bang, sebelah sekarang gratis es jeruk.".split(" ");
  return (
    <div style={{ position: "absolute", left: 120, top: 200, width: 840, transformOrigin: "78% 118%", transform: `scale(${p * (1 - k)}) rotate(${(1 - p) * 7}deg)`, fontFamily: "Jakarta" }}>
      <div style={{ background: KREM, borderRadius: 44, padding: "28px 44px 36px", boxShadow: "0 13px 0 rgba(74,38,52,.3)", color: INK }}>
        <div style={{ fontWeight: 600, fontSize: 32, color: H }}>pesan baru</div>
        <div style={{ fontWeight: 800, fontSize: 62, lineHeight: 1.16, letterSpacing: "-.035em", textWrap: "balance" }}>
          {kata.map((w, i) => <span key={i} style={{ opacity: naik(f, masuk + 5 + i * 8, 5), color: i > 3 ? O : INK }}>{w} </span>)}
        </div>
      </div>
      <svg width={90} height={64} viewBox="0 0 90 64" style={{ position: "absolute", left: 600, bottom: -56 }}><path d="M0 0H72Q66 40 86 62Q26 50 0 0Z" fill={KREM} /></svg>
    </div>
  );
};

export const Konfeti: React.FC<{ f: number; mulai: number }> = ({ f, mulai }) => {
  const t = (f - mulai) / FPS;
  if (t < 0 || t > 2.6) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: 64 }, (_, i) => {
        const s = i % 2 ? 1 : -1;
        const vx = -s * (160 + random(`v${i}`) * 620);
        const vy = -(1150 + random(`w${i}`) * 750);
        const x = 540 + s * 560 + vx * t * (1 - t * 0.12);
        const y = 1330 + vy * t + 980 * t * t;
        return <rect key={i} x={-11} y={-7} width={22} height={14} rx={3} fill={["#EE5B45", "#FFC93F", "#2F9C95", "#7C8FD6", "#FFF9EE"][i % 5]} opacity={kf(t, [[2, 1], [2.6, 0]])} transform={`translate(${x} ${y}) rotate(${i * 40 + t * 420 * s}) scale(1 ${Math.cos(t * 9 + i)})`} />;
      })}
    </svg>
  );
};

/** Bandingan sebelum → sesudah, tiga baris mengikuti narasi. */
export const Bandingan: React.FC<{ f: number; baris: number[]; keluar: number }> = ({ f, baris, keluar }) => {
  const isi: [string, string, string, string][] = [["Pelanggan", "50", "50", INK], ["Kerjaan", "masak", "masak + es teh", O], ["Untung", "Rp150.000", "Rp100.000", M]];
  if (f < baris[0] - 8 || f > keluar + 12) return null;
  const k = naik(f, keluar, 12);
  return (
    <div style={{ position: "absolute", left: 110, width: 860, top: 1010, translate: `0 ${k * 1000}px`, fontFamily: "Jakarta" }}>
      {isi.map(([n, a, b, w], i) => {
        const p = naik(f, baris[i] - 4, 14, mantul);
        const q = naik(f, baris[i] + 12, 12, lepas);
        return (
          <div key={n} style={{ height: 132, marginBottom: 18, borderRadius: 30, background: "#FFFDF5", boxShadow: "0 9px 0 rgba(74,38,52,.3)", display: "flex", alignItems: "center", padding: "0 36px", transform: `translateX(${(1 - p) * (i % 2 ? 1100 : -1100)}px) rotate(${(i - 1) * 0.8}deg)`, color: INK, letterSpacing: "-.03em", whiteSpace: "nowrap" }}>
            <div style={{ width: 226, fontWeight: 600, fontSize: 40 }}>{n}</div>
            <div style={{ fontWeight: 800, fontSize: 42, opacity: 0.55 }}>{a}</div>
            <svg width={76} height={40} viewBox="0 0 76 40" style={{ margin: "0 10px", opacity: q }}><path d="M8 20H60M46 6L62 20L46 34" stroke={w} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
            <div style={{ fontWeight: 800, fontSize: i === 2 ? 56 : 46, color: w, opacity: q, transform: `scale(${0.6 + q * 0.4})`, transformOrigin: "0 50%" }}>{b}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Lingkaran menutup ke wajah, lalu BERSAMBUNG. */
export const Penutup: React.FC<{ f: number; mulai: number; teks: number; x: number; y: number }> = ({ f, mulai, teks, x, y }) => {
  if (f < mulai) return null;
  const r = kf(f, [[mulai, 1500], [mulai + 26, 250], [mulai + 44, 236], [mulai + 58, 0]]);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <path d={`M-10 -10H1090V1930H-10Z M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`} fillRule="evenodd" fill="#241B33" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center" }}>
        <div style={{ fontFamily: "Playfair", fontStyle: "italic", fontWeight: 600, fontSize: 150, color: KREM, letterSpacing: "-.01em" }}>
          {[..."Bersambung."].map((h, i) => {
            const p = naik(f, teks + i * 2, 14, mantul);
            return <span key={i} style={{ display: "inline-block", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 60}px)` }}>{h}</span>;
          })}
        </div>
        <svg width={230} height={250} viewBox="-60 -110 120 130" style={{ opacity: naik(f, teks + 30, 12), marginTop: 20 }}><g transform={`rotate(${getar(f, teks + 32, 12, 0.5, 0.07)})`}><GelasKosong /></g></svg>
      </div>
    </AbsoluteFill>
  );
};
