import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { NARASI } from "./waktu";
import { C, DATA, DISPLAY, FONT } from "./tema";

export const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const keluar = Easing.bezier(0.16, 1, 0.3, 1);
export const masukKeluar = Easing.bezier(0.65, 0, 0.35, 1);

/** Detik mulai adegan (absolut) — diisi Video.tsx. */
export const SceneCtx = React.createContext(0);
const PETA = new Map(NARASI.map((n) => [n[3], n]));
export const detik = (id: string, ujung: "awal" | "akhir" = "awal") => {
  const n = PETA.get(id);
  if (!n) throw new Error(`id narasi tidak ada: ${id}`);
  return ujung === "awal" ? n[0] : n[1];
};
/** T("bentar", 0.2) → nomor frame (relatif adegan) saat potongan narasi itu mulai (+ geser detik). */
export const useT = () => {
  const mulai = React.useContext(SceneCtx);
  const { fps } = useVideoConfig();
  const T = (id: string, d = 0) => Math.round((detik(id) + d - mulai) * fps);
  const A = (id: string, d = 0) => Math.round((detik(id, "akhir") + d - mulai) * fps);
  return { T, A };
};

/** Nilai 0→1 dari frame a ke b. */
export const seg = (f: number, a: number, b: number, ease: (t: number) => number = keluar) => interpolate(f, [a, b], [0, 1], { ...klem, easing: ease });
export const usePop = (dari: number, damping = 11, stiffness = 170) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f < dari ? 0 : spring({ frame: f - dari, fps, config: { damping, stiffness } });
};

/** "Kamera" 2D: skala + geser di sekitar titik jangkar (persen). */
export const Kam: React.FC<{ z?: number; ax?: number; ay?: number; x?: number; y?: number; r?: number; children: React.ReactNode }> = ({ z = 1, ax = 50, ay = 50, x = 0, y = 0, r = 0, children }) => (
  <div style={{ position: "absolute", inset: 0, transformOrigin: `${ax}% ${ay}%`, transform: `translate(${x}px, ${y}px) scale(${z}) rotate(${r}deg)` }}>{children}</div>
);
/** Lapisan parallax: geser = perpindahan dasar × faktor lapisan (depan 1,3 · tengah 1 · belakang 0,4). */
export const Lapis: React.FC<{ geser: number; faktor: number; y?: number; children: React.ReactNode }> = ({ geser, faktor, y = 0, children }) => (
  <div style={{ position: "absolute", inset: 0, transform: `translate(${geser * faktor}px, ${y * faktor}px)` }}>{children}</div>
);

export const Latar: React.FC<{ warna?: string; children?: React.ReactNode; titik?: boolean }> = ({ warna = C.krem, children, titik = true }) => (
  <div style={{ position: "absolute", inset: 0, background: warna, overflow: "hidden" }}>
    {titik && <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${C.krem3} 2.2px, transparent 2.4px)`, backgroundSize: "44px 44px", opacity: 0.55 }} />}
    {children}
  </div>
);

/** Huruf besar Anton dengan garis & bayangan keras. */
export const Tebal: React.FC<{ teks: string; ukuran?: number; warna?: string; garis?: number; bayang?: string; style?: React.CSSProperties }> = ({ teks, ukuran = 120, warna = C.arang, garis = 0, bayang, style }) => (
  <div style={{ fontFamily: DISPLAY, fontSize: ukuran, lineHeight: 0.95, color: warna, textTransform: "uppercase", whiteSpace: "pre", WebkitTextStroke: garis ? `${garis}px ${C.arang}` : undefined, paintOrder: "stroke fill", textShadow: bayang ? `${ukuran * 0.05}px ${ukuran * 0.05}px 0 ${bayang}` : undefined, ...style }}>{teks}</div>
);

/** Teks muncul naik + pegas. */
export const Muncul: React.FC<{ dari: number; x: number; y: number; children: React.ReactNode; tengah?: boolean; miring?: number; skala?: boolean }> = ({ dari, x, y, children, tengah = false, miring = 0, skala = true }) => {
  const p = usePop(dari);
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tengah ? "-50%" : "0"}, ${(1 - p) * 40}px) scale(${skala ? 0.6 + 0.4 * p : 1}) rotate(${miring}deg)`, transformOrigin: tengah ? "50% 50%" : "0 50%", opacity: Math.min(1, p * 1.4) }}>{children}</div>
  );
};

/** Stiker/cap miring. */
export const Cap: React.FC<{ dari: number; teks: string; x: number; y: number; warna?: string; teksWarna?: string; ukuran?: number; miring?: number }> = ({ dari, teks, x, y, warna = C.merah, teksWarna = C.putih, ukuran = 70, miring = -6 }) => {
  const f = useCurrentFrame();
  const p = usePop(dari, 9, 260);
  if (f < dari) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${miring}deg) scale(${2.2 - 1.2 * p})`, opacity: Math.min(1, p * 2) }}>
      <div style={{ fontFamily: DISPLAY, fontSize: ukuran, color: teksWarna, background: warna, padding: `${ukuran * 0.12}px ${ukuran * 0.32}px`, border: `6px solid ${C.arang}`, borderRadius: 14, boxShadow: `9px 9px 0 ${C.arang}`, whiteSpace: "pre", textAlign: "center", lineHeight: 1, textTransform: "uppercase" }}>{teks}</div>
    </div>
  );
};

/** Kartu angka (input → operasi → hasil). */
export const Kartu: React.FC<{ dari: number; x: number; y: number; label: string; nilai: React.ReactNode; warna?: string; lebar?: number; nilaiWarna?: string }> = ({ dari, x, y, label, nilai, warna = C.putih, lebar = 420, nilaiWarna = C.arang }) => (
  <Muncul dari={dari} x={x} y={y}>
    <div style={{ width: lebar, background: warna, border: `5px solid ${C.arang}`, borderRadius: 26, boxShadow: `10px 10px 0 ${C.arang}`, padding: "18px 26px 20px" }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.arang2, letterSpacing: 1, textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 78, color: nilaiWarna, lineHeight: 1.05 }}>{nilai}</div>
    </div>
  </Muncul>
);

export const Simulasi: React.FC<{ x: number; y: number; teks?: string; dari?: number }> = ({ x, y, teks = "ANGKA SIMULASI · FIKTIF", dari = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: seg(f, dari, dari + 8), fontFamily: FONT, fontWeight: 800, fontSize: 26, letterSpacing: 2, color: C.arang2, background: C.krem2, border: `3px dashed ${C.arang2}`, borderRadius: 999, padding: "6px 18px" }}>{teks}</div>
  );
};

export const rp = (n: number) => `${n < 0 ? "−" : ""}Rp${Math.abs(Math.round(n)).toLocaleString("id-ID")}`;

/** Mulut mi bergerak selama ada potongan narasi (kecuali penutup). */
export const useBicara = () => {
  const mulai = React.useContext(SceneCtx);
  const f = useCurrentFrame();
  const t = mulai + f / 30;
  return NARASI.some(([a, b, , , sc]) => sc !== "s10" && t >= a && t <= b - 0.05);
};

/** Tangan pembeli dari luar layar menuju titik (x,y). p = 0..1 (terulur). */
export const TanganRaih: React.FC<{ dariX: number; dariY: number; x: number; y: number; p: number; warna?: string }> = ({ dariX, dariY, x, y, p, warna = C.putih }) => {
  const hx = dariX + (x - dariX) * p, hy = dariY + (y - dariY) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M${dariX} ${dariY} L${hx} ${hy}`} stroke={C.arang} strokeWidth={22} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={30} fill={warna} stroke={C.arang} strokeWidth={9} />
    </svg>
  );
};

/** Konfeti vektor (5 bentuk) meledak dari titik. */
export const Konfeti: React.FC<{ dari: number; x: number; y: number; n?: number }> = ({ dari, x, y, n = 22 }) => {
  const f = useCurrentFrame();
  const t = (f - dari) / 30;
  if (t < 0 || t > 1.6) return null;
  const warna = [C.kuning, C.merah, C.hijau, C.abuBiru, C.putih];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + i;
        const v = 520 + ((i * 97) % 300);
        const px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 900 * t * t;
        const w = warna[i % 5];
        const r = (t * 600 + i * 40) % 360;
        const k = i % 3;
        return <g key={i} transform={`translate(${px} ${py}) rotate(${r})`} opacity={Math.min(1, (1.6 - t) * 2)}>
          {k === 0 ? <rect x={-12} y={-6} width={24} height={12} fill={w} stroke={C.arang} strokeWidth={3} /> : k === 1 ? <circle r={9} fill={w} stroke={C.arang} strokeWidth={3} /> : <path d="M0 -12 L11 8 L-11 8 Z" fill={w} stroke={C.arang} strokeWidth={3} />}
        </g>;
      })}
    </svg>
  );
};

/** Garis-garis tegang (crash zoom / kaget). */
export const GarisFokus: React.FC<{ dari: number; x: number; y: number; warna?: string }> = ({ dari, x, y, warna = C.arang }) => {
  const f = useCurrentFrame();
  const p = seg(f, dari, dari + 6);
  if (f < dari) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: 0.55 }}>
      {Array.from({ length: 28 }).map((_, i) => {
        const a = (i / 28) * Math.PI * 2;
        const r0 = 560 - 140 * p, r1 = 1400;
        return <path key={i} d={`M${x + Math.cos(a) * r0} ${y + Math.sin(a) * r0} L${x + Math.cos(a) * r1} ${y + Math.sin(a) * r1}`} stroke={warna} strokeWidth={i % 2 ? 6 : 12} />;
      })}
    </svg>
  );
};

/* ───────── Tipografi kinetik & grafis gerak ───────── */
/** Judul Anton: tiap huruf naik dari balik "jendela" (bertahap), kata di `sorot` diberi stabilo kuning yang menyapu. */
export const Judul: React.FC<{ dari: number; teks: string; x?: number; y?: number; ukuran?: number; warna?: string; sorot?: string[]; tengah?: boolean; jeda?: number; stabilo?: string }> = ({ dari, teks, x = 108, y = 290, ukuran = 150, warna = C.arang, sorot = [], tengah = false, jeda = 1.4, stabilo = C.kuning }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  let k = 0;
  const baris = teks.split("\n");
  const total = teks.replace(/\s/g, "").length;
  return (
    <div style={{ position: "absolute", left: tengah ? 0 : x, right: tengah ? 0 : undefined, top: y, textAlign: tengah ? "center" : "left" }}>
      {baris.map((b, bi) => (
        <div key={bi} style={{ fontFamily: DISPLAY, fontSize: ukuran, lineHeight: 1.0, color: warna, textTransform: "uppercase", whiteSpace: "pre" }}>
          {b.split(" ").map((w, wi) => {
            const mulaiKata = k;
            const huruf = w.split("").map((h, hi) => {
              const d = dari + (k++) * jeda;
              const p = f < d ? 0 : spring({ frame: f - d, fps, config: { damping: 13, stiffness: 190 } });
              return <span key={hi} style={{ display: "inline-block", transform: `translateY(${(1 - p) * 105}%)` }}>{h}</span>;
            });
            const sapu = sorot.includes(w) ? seg(f, dari + total * jeda + 2, dari + total * jeda + 12) : 0;
            return (
              <React.Fragment key={wi}>
                {wi > 0 && " "}
                <span style={{ position: "relative", display: "inline-block", overflow: "hidden", paddingBottom: "0.04em", verticalAlign: "top" }}>
                  {sapu > 0 && <span style={{ position: "absolute", left: "-0.06em", right: "-0.06em", top: "52%", height: "40%", background: stabilo, transform: `scaleX(${sapu})`, transformOrigin: "0 50%", borderRadius: 6, opacity: 0.95 }} />}
                  <span style={{ position: "relative" }} data-mulai={mulaiKata}>{huruf}</span>
                </span>
              </React.Fragment>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Angka berjalan (count-up/down). */
export const Hitung: React.FC<{ dari: number; ke: number; awal?: number; durasi?: number; format?: (n: number) => string }> = ({ dari, ke, awal = 0, durasi = 18, format = rp }) => {
  const f = useCurrentFrame();
  const p = seg(f, dari, dari + durasi);
  return <>{format(awal + (ke - awal) * p)}</>;
};

/** Garis/panah yang tergambar (stroke-dashoffset). */
export const Gores: React.FC<{ d: string; dari: number; durasi?: number; warna?: string; tebal?: number; panah?: boolean }> = ({ d, dari, durasi = 12, warna = C.merah, tebal = 10, panah = false }) => {
  const f = useCurrentFrame();
  const p = seg(f, dari, dari + durasi, masukKeluar);
  if (p <= 0) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      <defs><marker id={`ujung${dari}`} viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={warna} /></marker></defs>
      <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={warna} strokeWidth={tebal} fill="none" strokeLinecap="round" strokeLinejoin="round" markerEnd={panah && p > 0.95 ? `url(#ujung${dari})` : undefined} />
    </svg>
  );
};

/** Gelombang bunyi (lingkaran meluas) di titik, sekali per pemicu. */
export const Gelombang: React.FC<{ x: number; y: number; pemicu: number[]; warna?: string }> = ({ x, y, pemicu, warna = C.merah }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
      {pemicu.map((t, i) => {
        const u = (f - t) / 14;
        if (u < 0 || u > 1) return null;
        return [0, 1].map((j) => <path key={`${i}${j}`} d={`M${x - 40 - j * 34 - u * 60} ${y - 30 - j * 26 - u * 40} Q${x} ${y - 90 - j * 40 - u * 70} ${x + 40 + j * 34 + u * 60} ${y - 30 - j * 26 - u * 40}`} stroke={warna} strokeWidth={7} fill="none" strokeLinecap="round" opacity={1 - u} />);
      })}
    </svg>
  );
};

/** Guncangan singkat saat angka "dibanting". */
export const Banting: React.FC<{ dari: number; kuat?: number; children: React.ReactNode }> = ({ dari, kuat = 14, children }) => {
  const f = useCurrentFrame();
  const t = f - dari;
  const a = t >= 0 && t < 10 ? (1 - t / 10) * kuat : 0;
  return <div style={{ position: "absolute", inset: 0, transform: `translate(${Math.sin(t * 2.7) * a}px, ${Math.cos(t * 3.3) * a}px)` }}>{children}</div>;
};
