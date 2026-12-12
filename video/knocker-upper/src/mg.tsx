/**
 * Pustaka motion graphics "Nanas & Barang Viral" — semua digambar kode (SVG/CSS), tanpa aset luar.
 * Waktu memakai FRAME RELATIF ADEGAN (pakai `useAt()` dari gerak.tsx untuk mengubah detik absolut).
 * Angka di grafik = ANGKA SIMULASI / ILUSTRASI — selalu tampilkan label `Simulasi`.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DATA, DISPLAY, FONT, SERIF, W } from "./tema";

const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const keluar = Easing.bezier(0.16, 1, 0.3, 1); // ease-out kuat (gaya editorial)

export const useProg = (dari: number, durasi: number, ease = keluar) => {
  const f = useCurrentFrame();
  return interpolate(f, [dari, dari + durasi], [0, 1], { ...klem, easing: ease });
};

/* ───────────────────────── LATAR ───────────────────────── */

/** Latar gelap bergerak: grid perspektif tipis + butiran + titik melayang + vinyet. */
export const LatarGerak: React.FC<{ children?: React.ReactNode; aksen?: string; grid?: boolean }> = ({ children, aksen = W.kuning, grid = true }) => {
  const f = useCurrentFrame();
  const geser = (f * 1.2) % 90;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(110% 70% at 50% 35%, #1B2645 0%, ${W.malam} 62%, #070A14 100%)`, overflow: "hidden" }}>
      {grid && (
        <AbsoluteFill style={{ opacity: 0.22, backgroundImage: "linear-gradient(rgba(148,163,184,.35) 2px, transparent 2px), linear-gradient(90deg, rgba(148,163,184,.35) 2px, transparent 2px)", backgroundSize: "90px 90px", backgroundPosition: `0 ${geser}px`, maskImage: "radial-gradient(80% 60% at 50% 45%, #000 20%, transparent 75%)", WebkitMaskImage: "radial-gradient(80% 60% at 50% 45%, #000 20%, transparent 75%)" }} />
      )}
      {Array.from({ length: 22 }).map((_, i) => {
        const x = random(`x${i}`) * 1080;
        const y = (random(`y${i}`) * 2100 - f * (0.6 + random(`v${i}`) * 1.4)) % 2100;
        const r = 3 + random(`r${i}`) * 6;
        return <div key={i} style={{ position: "absolute", left: x, top: y < 0 ? y + 2100 : y, width: r, height: r, borderRadius: r, background: i % 5 === 0 ? aksen : "#fff", opacity: 0.12 + random(`o${i}`) * 0.25 }} />;
      })}
      {children}
      <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(120% 90% at 50% 50%, transparent 55%, rgba(0,0,0,.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/* ───────────────────────── TIPOGRAFI ───────────────────────── */

type Gaya = "display" | "serif" | "data" | "sans";
const keluarga = (g: Gaya) => (g === "display" ? DISPLAY : g === "serif" ? SERIF : g === "data" ? DATA : FONT);

/**
 * Teks kinetik: kata naik dari balik "masker" satu per satu.
 * Markup dalam teks: *kata* = aksen kuning · _kata_ = serif italic · ~kata~ = garis luar (outline) · \n = baris baru.
 */
export const Kinetik: React.FC<{
  teks: string; dari: number; x?: number; y: number; lebar?: number; ukuran?: number; gaya?: Gaya; warna?: string;
  rata?: "left" | "center" | "right"; jeda?: number; tinggiBaris?: number; aksen?: string; spasi?: number; keluarDi?: number;
}> = ({ teks, dari, x = 80, y, lebar = 850, ukuran = 120, gaya = "display", warna = W.putih, rata = "left", jeda = 3, tinggiBaris = 1.0, aksen = W.kuning, spasi, keluarDi }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const baris = teks.split("\n");
  let idx = 0;
  let aktif = "";
  const hilang = keluarDi !== undefined ? interpolate(f, [keluarDi, keluarDi + 8], [0, 1], klem) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, textAlign: rata, fontFamily: keluarga(gaya), fontSize: ukuran, lineHeight: tinggiBaris, color: warna, letterSpacing: spasi ?? (gaya === "display" ? 0 : -1), textTransform: gaya === "display" ? "uppercase" : undefined }}>
      {baris.map((b, bi) => (
        <div key={bi} style={{ display: "block" }}>
          {b.split(/\s+/).filter((k) => k.length).map((kata, ki) => {
            const i = idx++;
            const p = spring({ frame: f - dari - i * jeda, fps, config: { damping: 18, stiffness: 160 } });
            // penanda bisa membentang beberapa kata: buka di awal kata, tutup di akhir kata (sebelum tanda baca)
            let isi = kata;
            let tanda = aktif;
            if (!aktif && /^[*_~]/.test(isi)) { tanda = isi[0]; isi = isi.slice(1); aktif = tanda; }
            const tutup = aktif ? isi.match(new RegExp(`\\${aktif}([.,!?…:;”"]*)$`)) : null;
            let ekor = "";
            if (tutup) { ekor = tutup[1]; isi = isi.slice(0, isi.length - tutup[0].length); aktif = ""; }
            let st: React.CSSProperties = {};
            if (tanda === "*") st = { color: aksen };
            if (tanda === "_") st = { fontFamily: SERIF, fontStyle: "italic", fontWeight: 800, textTransform: "none", letterSpacing: -1, color: aksen };
            if (tanda === "~") st = { color: "transparent", WebkitTextStroke: `${Math.max(2, ukuran / 40)}px ${warna}` };
            return (
              <span key={ki} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: ukuran * 0.08, marginBottom: -ukuran * 0.08, marginRight: "0.25em" }}>
                <span style={{ display: "inline-block", transform: `translateY(${(1 - p) * 110 + hilang * -110}%)`, opacity: Math.min(1, p * 1.5) * (1 - hilang), ...st }}>
                  {isi}
                  {ekor && <span style={tanda === "~" ? { color: warna, WebkitTextStroke: "0" } : undefined}>{ekor}</span>}
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Label kecil berhuruf data, dengan garis/titik di depan (gaya "tag editorial"). */
export const Tag: React.FC<{ teks: string; dari: number; x: number; y: number; warna?: string; ukuran?: number }> = ({ teks, dari, x, y, warna = W.kuning, ukuran = 30 }) => {
  const p = useProg(dari, 14);
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 14, fontFamily: DATA, fontWeight: 700, fontSize: ukuran, letterSpacing: 4, color: warna, textTransform: "uppercase", opacity: p, whiteSpace: "nowrap" }}>
      <div style={{ width: 60 * p, height: 4, background: warna, borderRadius: 2 }} />
      <span style={{ clipPath: `inset(0 ${100 - p * 100}% 0 0)` }}>{teks}</span>
    </div>
  );
};

/** Sapuan stabilo di belakang teks. */
export const Stabilo: React.FC<{ dari: number; x: number; y: number; lebar: number; tinggi: number; warna?: string; miring?: number }> = ({ dari, x, y, lebar, tinggi, warna = W.kuning, miring = -2 }) => {
  const p = useProg(dari, 12);
  return <div style={{ position: "absolute", left: x, top: y, width: lebar * p, height: tinggi, background: warna, transform: `rotate(${miring}deg)`, borderRadius: 6 }} />;
};

/** Label "Simulasi" wajib di setiap grafik angka. */
export const LabelSimulasi: React.FC<{ x?: number; y?: number; teks?: string }> = ({ x = 80, y = 1440, teks = "ANGKA SIMULASI · ILUSTRASI" }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: DATA, fontWeight: 600, fontSize: 24, letterSpacing: 3, color: "rgba(248,250,252,.55)", border: "2px solid rgba(248,250,252,.25)", borderRadius: 999, padding: "6px 16px" }}>{teks}</div>
);

/* ───────────────────────── DATA ───────────────────────── */

/** Penghitung angka bergulir. */
export const Hitung: React.FC<{ dari: number; durasi?: number; ke: number; awal?: number; format?: (n: number) => string; style?: React.CSSProperties }> = ({ dari, durasi = 30, ke, awal = 0, format = (n) => Math.round(n).toLocaleString("id-ID"), style }) => {
  const p = useProg(dari, durasi, Easing.out(Easing.cubic));
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{format(awal + (ke - awal) * p)}</span>;
};

/** Kartu data kaca: label + angka besar + chip perubahan. */
export const KartuData: React.FC<{ dari: number; x: number; y: number; lebar?: number; label: string; nilai: React.ReactNode; chip?: string; chipWarna?: string; children?: React.ReactNode }> = ({ dari, x, y, lebar = 420, label, nilai, chip, chipWarna = W.kuning, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - dari, fps, config: { damping: 16 } });
  if (f < dari) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, padding: "24px 28px", borderRadius: 28, background: "linear-gradient(160deg, rgba(36,49,84,.92), rgba(16,23,42,.92))", border: "2px solid rgba(255,255,255,.12)", boxShadow: "0 24px 60px rgba(0,0,0,.45)", transform: `translateY(${(1 - p) * 60}px) scale(${0.92 + 0.08 * p})`, opacity: p, boxSizing: "border-box" }}>
      <div style={{ fontFamily: DATA, fontWeight: 600, fontSize: 24, letterSpacing: 3, color: W.abu, textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 78, color: W.putih, lineHeight: 1.05, marginTop: 6, letterSpacing: -2 }}>{nilai}</div>
      {chip && <div style={{ display: "inline-block", marginTop: 10, fontFamily: DATA, fontWeight: 700, fontSize: 26, color: W.malam, background: chipWarna, borderRadius: 999, padding: "4px 14px" }}>{chip}</div>}
      {children}
    </div>
  );
};

const panjang = (t: [number, number][]) => t.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - t[i - 1][0], p[1] - t[i - 1][1]) : 0), 0);

export type Seri = { nilai: number[]; warna: string; label?: string; isi?: boolean; putus?: boolean };

/**
 * Grafik garis beranimasi: sumbu, garis bantu, garis tergambar dari kiri, area gradasi, titik ujung + label nilai.
 * `catatan`: [indeks titik, teks, frame muncul] — panah anotasi.
 */
export const GrafikGaris: React.FC<{
  dari: number; durasi?: number; x: number; y: number; lebar: number; tinggi: number; seri: Seri[];
  min?: number; max?: number; sumbuX?: string[]; judul?: string; nilaiUjung?: (v: number, s: Seri) => string;
  catatan?: [number, string, number, number?][]; garisBantu?: number;
}> = ({ dari, durasi = 45, x, y, lebar, tinggi, seri, min = 0, max, sumbuX = [], judul, nilaiUjung, catatan = [], garisBantu = 4 }) => {
  const f = useCurrentFrame();
  const mx = max ?? Math.max(...seri.flatMap((s) => s.nilai)) * 1.1;
  const pBingkai = useProg(dari, 16);
  const pGaris = interpolate(f, [dari + 8, dari + 8 + durasi], [0, 1], { ...klem, easing: Easing.inOut(Easing.cubic) });
  const titik = (s: Seri): [number, number][] => s.nilai.map((v, i) => [(i / (s.nilai.length - 1)) * lebar, tinggi - ((v - min) / (mx - min)) * tinggi]);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, height: tinggi + 90 }}>
      {judul && <div style={{ position: "absolute", top: -58, left: 0, fontFamily: DATA, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: W.abu, textTransform: "uppercase", opacity: pBingkai }}>{judul}</div>}
      <svg width={lebar + 40} height={tinggi + 20} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          {seri.map((s, i) => (
            <linearGradient key={i} id={`g${i}${s.warna.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={s.warna} stopOpacity={0.45} />
              <stop offset="1" stopColor={s.warna} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        {Array.from({ length: garisBantu + 1 }).map((_, i) => (
          <line key={i} x1={0} x2={lebar * pBingkai} y1={(i / garisBantu) * tinggi} y2={(i / garisBantu) * tinggi} stroke="rgba(148,163,184,.22)" strokeWidth={2} strokeDasharray={i === garisBantu ? undefined : "6 10"} />
        ))}
        {seri.map((s, si) => {
          const t = titik(s);
          const L = panjang(t);
          const d = t.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
          // titik ujung saat ini
          let sisa = L * pGaris, ux = t[0][0], uy = t[0][1], uv = s.nilai[0];
          for (let i = 1; i < t.length; i++) {
            const seg = Math.hypot(t[i][0] - t[i - 1][0], t[i][1] - t[i - 1][1]);
            if (sisa <= seg) { const k = seg ? sisa / seg : 0; ux = t[i - 1][0] + (t[i][0] - t[i - 1][0]) * k; uy = t[i - 1][1] + (t[i][1] - t[i - 1][1]) * k; uv = s.nilai[i - 1] + (s.nilai[i] - s.nilai[i - 1]) * k; break; }
            sisa -= seg; ux = t[i][0]; uy = t[i][1]; uv = s.nilai[i];
          }
          return (
            <g key={si}>
              {s.isi !== false && (
                <path d={`${d} L${lebar},${tinggi} L0,${tinggi} Z`} fill={`url(#g${si}${s.warna.slice(1)})`} style={{ clipPath: `inset(0 ${(1 - pGaris) * 100}% 0 0)` }} />
              )}
              <path d={d} fill="none" stroke={s.warna} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={s.putus ? "2 18" : `${L} ${L}`} strokeDashoffset={s.putus ? 0 : L * (1 - pGaris)} style={s.putus ? { clipPath: `inset(0 ${(1 - pGaris) * 100}% 0 0)` } : undefined} />
              {pGaris > 0 && (
                <g>
                  <circle cx={ux} cy={uy} r={22} fill={s.warna} opacity={0.25} />
                  <circle cx={ux} cy={uy} r={11} fill={s.warna} stroke={W.malam} strokeWidth={4} />
                </g>
              )}
              {pGaris > 0 && nilaiUjung && (
                <foreignObject x={Math.min(ux + 20, lebar - 160)} y={uy - 70} width={240} height={60}>
                  <div style={{ display: "inline-block", fontFamily: DATA, fontWeight: 700, fontSize: 30, color: W.malam, background: s.warna, borderRadius: 12, padding: "4px 12px", whiteSpace: "nowrap" }}>{nilaiUjung(uv, s)}</div>
                </foreignObject>
              )}
            </g>
          );
        })}
      </svg>
      {sumbuX.map((s, i) => (
        <div key={i} style={{ position: "absolute", top: tinggi + 18, left: (i / Math.max(1, sumbuX.length - 1)) * lebar - 80, width: 160, textAlign: "center", fontFamily: DATA, fontWeight: 600, fontSize: 26, color: W.abu, opacity: pBingkai }}>{s}</div>
      ))}
      <div style={{ position: "absolute", top: tinggi + 70, left: 0, display: "flex", gap: 30, opacity: pBingkai }}>
        {seri.filter((s) => s.label).map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: DATA, fontWeight: 600, fontSize: 26, color: W.putih }}>
            <div style={{ width: 26, height: 8, borderRadius: 4, background: s.warna }} />{s.label}
          </div>
        ))}
      </div>
      {catatan.map(([i, teks, mulai, atas = 1], k) => {
        const s = seri[0];
        const t = titik(s)[i];
        const p = interpolate(f, [mulai, mulai + 10], [0, 1], { ...klem, easing: keluar });
        if (p <= 0) return null;
        const dy = atas === 1 ? -150 : 110;
        return (
          <div key={k} style={{ position: "absolute", left: 0, top: 0, opacity: p }}>
            <div style={{ position: "absolute", left: t[0] - 2, top: Math.min(t[1], t[1] + dy + 50), width: 4, height: Math.abs(dy) - 50, background: W.putih, opacity: 0.7, transform: `scaleY(${p})`, transformOrigin: atas === 1 ? "bottom" : "top" }} />
            <div style={{ position: "absolute", left: Math.max(-40, Math.min(lebar - 280, t[0] - 140)), top: t[1] + dy - (atas === 1 ? 10 : 0), width: 280, textAlign: "center" }}>
              <span style={{ display: "inline-block", fontFamily: DATA, fontWeight: 700, fontSize: 28, color: W.putih, background: "rgba(14,20,36,.92)", border: "2px solid rgba(255,255,255,.25)", borderRadius: 14, padding: "6px 14px", whiteSpace: "nowrap", transform: `scale(${0.8 + 0.2 * p})` }}>{teks}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Grafik batang vertikal beranimasi (batang tumbuh berurutan, nilai di atas). */
export const GrafikBatang: React.FC<{
  dari: number; x: number; y: number; lebar: number; tinggi: number; data: { label: string; nilai: number; warna?: string; teks?: string }[];
  max?: number; judul?: string; jeda?: number;
}> = ({ dari, x, y, lebar, tinggi, data, max, judul, jeda = 6 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mx = max ?? Math.max(...data.map((d) => d.nilai));
  const gap = 34;
  const lb = (lebar - gap * (data.length - 1)) / data.length;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, height: tinggi + 70 }}>
      {judul && <div style={{ position: "absolute", top: -58, fontFamily: DATA, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: W.abu, textTransform: "uppercase", opacity: interpolate(f, [dari, dari + 10], [0, 1], klem) }}>{judul}</div>}
      <div style={{ position: "absolute", left: 0, right: 0, top: tinggi, height: 3, background: "rgba(148,163,184,.4)", transform: `scaleX(${interpolate(f, [dari, dari + 14], [0, 1], klem)})`, transformOrigin: "left" }} />
      {data.map((d, i) => {
        const p = spring({ frame: f - dari - 6 - i * jeda, fps, config: { damping: 14, stiffness: 110 } });
        const h = Math.min(1.25, d.nilai / mx) * tinggi * p;
        const lewat = d.nilai / mx > 1;
        return (
          <div key={i} style={{ position: "absolute", left: i * (lb + gap), width: lb, top: 0, height: tinggi }}>
            <div style={{ position: "absolute", bottom: 0, width: "100%", height: h, borderRadius: "16px 16px 4px 4px", background: d.warna ?? W.abu, boxShadow: lewat ? `0 0 40px ${d.warna}` : undefined }} />
            <div style={{ position: "absolute", bottom: h + 12, width: "100%", textAlign: "center", fontFamily: DATA, fontWeight: 700, fontSize: 34, color: W.putih, opacity: p }}>{d.teks ?? Math.round(d.nilai * p)}</div>
            <div style={{ position: "absolute", top: tinggi + 14, width: "100%", textAlign: "center", fontFamily: DATA, fontWeight: 600, fontSize: 28, color: W.abu }}>{d.label}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Panel kaca gelap (latar untuk data di atas gambar 3D terang). */
export const Panel: React.FC<{ dari: number; x: number; y: number; lebar: number; tinggi: number }> = ({ dari, x, y, lebar, tinggi }) => {
  const p = useProg(dari, 14);
  return <div style={{ position: "absolute", left: x, top: y, width: lebar, height: tinggi, borderRadius: 30, background: "linear-gradient(160deg, rgba(30,41,72,.9), rgba(12,18,34,.9))", border: "2px solid rgba(255,255,255,.12)", boxShadow: "0 24px 60px rgba(0,0,0,.4)", opacity: p, transform: `translateY(${(1 - p) * 30}px)` }} />;
};

/** Bilah horizontal: label + bilah terisi beranimasi + nilai. */
export const Bilah: React.FC<{ dari: number; x: number; y: number; lebar: number; label: string; nilai: number; ke?: number; warna?: string; teks?: (v: number) => string; durasi?: number }> = ({ dari, x, y, lebar, label, nilai, ke, warna = W.kuning, teks = (v) => `${Math.round(v)}%`, durasi = 30 }) => {
  const f = useCurrentFrame();
  const p1 = useProg(dari, 24);
  const v = ke === undefined ? nilai * p1 : interpolate(f, [dari, dari + 12, dari + 12 + durasi], [0, nilai, ke], { ...klem, easing: Easing.inOut(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, opacity: Math.min(1, p1 * 2) }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: DATA, fontWeight: 700, fontSize: 30, color: W.putih, marginBottom: 12 }}>
        <span style={{ color: W.abu, letterSpacing: 2, textTransform: "uppercase", fontSize: 26 }}>{label}</span>
        <span style={{ fontVariantNumeric: "tabular-nums" }}>{teks(v)}</span>
      </div>
      <div style={{ height: 26, borderRadius: 13, background: "rgba(148,163,184,.18)", overflow: "hidden" }}>
        <div style={{ width: `${Math.max(0, Math.min(100, v))}%`, height: "100%", borderRadius: 13, background: `linear-gradient(90deg, ${warna}AA, ${warna})` }} />
      </div>
    </div>
  );
};

/** Donat persentase. */
export const Donat: React.FC<{ dari: number; x: number; y: number; r?: number; nilai: number; ke?: number; warna?: string; label?: string; durasi?: number }> = ({ dari, x, y, r = 150, nilai, ke, warna = W.kuning, label, durasi = 40 }) => {
  const f = useCurrentFrame();
  const v = ke === undefined ? nilai * useProg(dari, 30) : interpolate(f, [dari, dari + 20, dari + 20 + durasi], [0, nilai, ke], { ...klem, easing: Easing.inOut(Easing.cubic) });
  const kel = 2 * Math.PI * r;
  const o = interpolate(f, [dari, dari + 8], [0, 1], klem);
  return (
    <div style={{ position: "absolute", left: x - r - 20, top: y - r - 20, width: 2 * r + 40, height: 2 * r + 40, opacity: o }}>
      <svg width={2 * r + 40} height={2 * r + 40}>
        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke="rgba(148,163,184,.2)" strokeWidth={30} />
        <circle cx={r + 20} cy={r + 20} r={r} fill="none" stroke={warna} strokeWidth={30} strokeLinecap="round" strokeDasharray={`${(kel * v) / 100} ${kel}`} transform={`rotate(-90 ${r + 20} ${r + 20})`} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: r * 0.5, color: W.putih, fontVariantNumeric: "tabular-nums", letterSpacing: -2 }}>{Math.round(v)}%</div>
        {label && <div style={{ fontFamily: DATA, fontWeight: 600, fontSize: 24, color: W.abu, letterSpacing: 2, textTransform: "uppercase", marginTop: -6 }}>{label}</div>}
      </div>
    </div>
  );
};

/** Garis waktu horizontal dengan penanda bergerak & penghitung tahun. */
export const GarisWaktu: React.FC<{ dari: number; durasi: number; x: number; y: number; lebar: number; awal: number; akhir: number; titik: number[] }> = ({ dari, durasi, x, y, lebar, awal, akhir, titik }) => {
  const f = useCurrentFrame();
  const pB = useProg(dari, 14);
  const p = interpolate(f, [dari + 6, dari + 6 + durasi], [0, 1], { ...klem, easing: Easing.inOut(Easing.cubic) });
  const th = Math.round(awal + (akhir - awal) * p);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar }}>
      <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 210, color: W.kuning, letterSpacing: -8, lineHeight: 1, fontVariantNumeric: "tabular-nums", textAlign: "center" }}>{th}</div>
      <div style={{ position: "relative", height: 90, marginTop: 40 }}>
        <div style={{ position: "absolute", top: 40, left: 0, width: lebar * pB, height: 4, background: "rgba(148,163,184,.5)" }} />
        <div style={{ position: "absolute", top: 38, left: 0, width: lebar * p, height: 8, background: W.kuning, borderRadius: 4 }} />
        {titik.map((t, i) => {
          const px = ((t - awal) / (akhir - awal)) * lebar;
          const on = px <= lebar * p + 1;
          return (
            <div key={i} style={{ position: "absolute", left: px - 60, width: 120, top: 0, textAlign: "center", opacity: pB }}>
              <div style={{ width: on ? 26 : 18, height: on ? 26 : 18, borderRadius: 20, margin: `${on ? 29 : 33}px auto 0`, background: on ? W.kuning : W.malam, border: `4px solid ${on ? W.kuning : W.abu}` }} />
              <div style={{ fontFamily: DATA, fontWeight: 600, fontSize: 26, color: on ? W.putih : W.abu, marginTop: 10 }}>{t}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ───────────────────────── TRANSISI ───────────────────────── */

/** Masuk adegan: zoom-blur cepat (6 frame). */
export const MasukZoom: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 7], [0, 1], { ...klem, easing: keluar });
  return <AbsoluteFill style={{ transform: `scale(${1.08 - 0.08 * p})`, filter: p < 1 ? `blur(${(1 - p) * 14}px)` : undefined, opacity: 0.4 + 0.6 * p }}>{children}</AbsoluteFill>;
};

/** Sapuan berwarna diagonal (ganti bagian). Dipasang di atas, mulai `dari`, total 18 frame. */
export const Sapuan: React.FC<{ dari: number; warna?: string; warna2?: string }> = ({ dari, warna = W.kuning, warna2 = W.magenta }) => {
  const f = useCurrentFrame();
  const t = f - dari;
  if (t < 0 || t > 20) return null;
  const a = interpolate(t, [0, 9], [-1.3, 0], { ...klem, easing: Easing.in(Easing.cubic) });
  const b = interpolate(t, [9, 20], [0, 1.3], { ...klem, easing: Easing.out(Easing.cubic) });
  const geser = (t < 9 ? a : b) * 2400;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -600 + geser, top: -400, width: 2400, height: 2800, background: warna2, transform: "rotate(-14deg)" }} />
      <div style={{ position: "absolute", left: -450 + geser * 1.05, top: -400, width: 2100, height: 2800, background: warna, transform: "rotate(-14deg)" }} />
    </AbsoluteFill>
  );
};
