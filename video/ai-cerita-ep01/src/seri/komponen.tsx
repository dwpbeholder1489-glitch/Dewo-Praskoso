import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, GARIS, VIDEO, warna } from "./tema";

/** Pegas standar seri: 0 → 1 mulai `mulai` frame. */
export const usePegas = (mulai: number, opsi: { damping?: number; stiffness?: number; mass?: number } = {}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - mulai, fps, config: { damping: opsi.damping ?? 12, stiffness: opsi.stiffness ?? 170, mass: opsi.mass ?? 0.8 } });
};

export const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Nilai 0→1 linear antara dua frame. */
export const antara = (frame: number, a: number, b: number) => interpolate(frame, [a, b], [0, 1], klem);

/** Guncangan kecil deterministik (punchline). */
export const guncang = (frame: number, mulai: number, kuat = 14, lama = 10) => {
  const t = frame - mulai;
  if (t < 0 || t > lama) return { x: 0, y: 0 };
  const k = kuat * (1 - t / lama);
  return { x: Math.sin(t * 2.7) * k, y: Math.cos(t * 3.3) * k * 0.6 };
};

// ---------------------------------------------------------------- latar berlapis
/** Latar: warna + grid titik yang bergeser (lapisan belakang, parallax pelan). */
export const Latar: React.FC<{ warnaLatar?: string; warnaTitik?: string; geser?: number; gelap?: number }> = ({
  warnaLatar = warna.putih,
  warnaTitik = warna.titik,
  geser = 0,
  gelap = 0,
}) => (
  <div style={{ position: "absolute", inset: 0, background: warnaLatar }}>
    <div
      style={{
        position: "absolute",
        inset: -80,
        backgroundImage: `radial-gradient(${warnaTitik} 3px, transparent 3.5px)`,
        backgroundSize: "54px 54px",
        transform: `translate(${(geser * 0.35) % 54}px, ${(geser * 0.2) % 54}px)`,
      }}
    />
    {gelap > 0 && <div style={{ position: "absolute", inset: 0, background: warna.malam, opacity: gelap }} />}
  </div>
);

/** Lapisan dengan parallax + dorongan kamera. `dalam` 0 = jauh, 1 = dekat. */
export const Lapisan: React.FC<{ children: React.ReactNode; kamera: { x: number; y: number; zoom: number }; dalam: number; style?: React.CSSProperties }> = ({
  children,
  kamera,
  dalam,
  style,
}) => {
  const z = 1 + (kamera.zoom - 1) * (0.4 + dalam * 0.8);
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transformOrigin: "50% 45%",
        transform: `translate(${kamera.x * (0.3 + dalam)}px, ${kamera.y * (0.3 + dalam)}px) scale(${z})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ---------------------------------------------------------------- tipografi
/** Tipografi kinetik: kata demi kata meletup (pegas), Inter Black. `*kata*` = warna aksen. */
export const KineticText: React.FC<{
  teks: string;
  mulai: number;
  x?: number;
  y: number;
  ukuran?: number;
  warnaTeks?: string;
  aksen?: string;
  jedaKata?: number;
  lebar?: number;
  rata?: "center" | "left";
  keluar?: number;
  miring?: number;
  garisTepi?: string;
}> = ({ teks, mulai, x = VIDEO.width / 2, y, ukuran = 110, warnaTeks = warna.tinta, aksen = warna.hijau, jedaKata = 4, lebar = 900, rata = "center", keluar, miring = 0, garisTepi }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kata = teks.split(" ");
  const hilang = keluar === undefined ? 1 : interpolate(frame, [keluar, keluar + 8], [1, 0], klem);
  if (frame < mulai || hilang <= 0) return null;
  let sorot = false;
  return (
    <div
      style={{
        position: "absolute",
        left: rata === "center" ? x - lebar / 2 : x,
        top: y,
        width: lebar,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: rata === "center" ? "center" : "flex-start",
        gap: `0 ${ukuran * 0.24}px`,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: ukuran,
        lineHeight: 1.02,
        letterSpacing: -ukuran * 0.03,
        opacity: hilang,
        transform: `rotate(${miring}deg)`,
      }}
    >
      {kata.map((k, i) => {
        let isi = k;
        const mulaiSorot = isi.startsWith("*");
        if (mulaiSorot) sorot = true;
        const warnaKata = sorot ? aksen : warnaTeks;
        if (isi.endsWith("*")) sorot = false;
        isi = isi.replace(/\*/g, "");
        const p = spring({ frame: frame - mulai - i * jedaKata, fps, config: { damping: 11, stiffness: 220, mass: 0.6 } });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              color: warnaKata,
              transform: `translateY(${(1 - p) * ukuran * 0.5}px) scale(${0.6 + p * 0.4})`,
              opacity: Math.min(1, p * 1.6),
              WebkitTextStroke: garisTepi ? `${Math.round(ukuran * 0.08)}px ${garisTepi}` : undefined,
              paintOrder: "stroke fill",
            }}
          >
            {isi}
          </span>
        );
      })}
    </div>
  );
};

/** Angka berjalan (pegas) dengan format bebas. */
export const AnimatedCounter: React.FC<{ dari: number; ke: number; mulai: number; lama?: number; format?: (n: number) => string; style?: React.CSSProperties }> = ({
  dari,
  ke,
  mulai,
  lama = 24,
  format = (n) => String(Math.round(n)),
  style,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [mulai, mulai + lama], [0, 1], { ...klem, easing: (x) => 1 - Math.pow(1 - x, 3) });
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{format(dari + (ke - dari) * t)}</span>;
};

/** Label kecil wajib untuk angka/grafik: "Ilustrasi fiktif". */
export const LabelFiktif: React.FC<{ x: number; y: number; teks?: string; gelap?: boolean }> = ({ x, y, teks = "Ilustrasi fiktif", gelap }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 26,
      color: gelap ? "#CBD5E1" : warna.abu,
      border: `2px solid ${gelap ? "#475569" : warna.abuMuda}`,
      background: gelap ? "rgba(20,26,43,.7)" : "rgba(255,255,255,.9)",
      borderRadius: 999,
      padding: "6px 18px",
    }}
  >
    {teks}
  </div>
);

// ---------------------------------------------------------------- UI digital
/** Jendela aplikasi generik (fiktif). */
export const Jendela: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  judul: string;
  aksen?: string;
  skala?: number;
  miring?: number;
  opacity?: number;
  children?: React.ReactNode;
  gelap?: boolean;
}> = ({ x, y, w, h, judul, aksen = warna.hijau, skala = 1, miring = 0, opacity = 1, children, gelap }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      background: gelap ? "#1E2538" : warna.putih,
      border: `${GARIS}px solid ${warna.tinta}`,
      borderRadius: 26,
      boxShadow: "0 14px 0 rgba(17,19,24,.10)",
      transform: `scale(${skala}) rotate(${miring}deg)`,
      opacity,
      overflow: "hidden",
      fontFamily: FONT,
    }}
  >
    <div style={{ height: 50, background: aksen, borderBottom: `${GARIS}px solid ${warna.tinta}`, display: "flex", alignItems: "center", gap: 10, padding: "0 18px" }}>
      {[warna.putih, warna.putih, warna.putih].map((c, i) => (
        <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: c, border: `3px solid ${warna.tinta}` }} />
      ))}
      <div style={{ marginLeft: 8, fontWeight: 800, fontSize: 24, color: warna.tinta, whiteSpace: "nowrap" }}>{judul}</div>
    </div>
    <div style={{ position: "relative", height: h - 50 }}>{children}</div>
  </div>
);

export const PROYEK = [
  { nama: "Toko Online", warnaP: warna.hijau },
  { nama: "Kos-kosan", warnaP: warna.biru },
  { nama: "Aplikasi Kasir", warnaP: warna.jingga },
  { nama: "Kedai Kopi", warnaP: "#A16207" },
  { nama: "Laundry", warnaP: "#06B6D4" },
  { nama: "Channel Video", warnaP: warna.merah },
  { nama: "Ternak Lele", warnaP: "#0D9488" },
  { nama: "Jasa Desain", warnaP: warna.ungu },
  { nama: "Kebun Hidroponik", warnaP: "#65A30D" },
] as const;

/** Kartu proyek (nama usaha fiktif & generik). */
export const ProjectCard: React.FC<{ nomor: number; x: number; y: number; w?: number; skala?: number; miring?: number; opacity?: number }> = ({
  nomor,
  x,
  y,
  w = 250,
  skala = 1,
  miring = 0,
  opacity = 1,
}) => {
  const p = PROYEK[(nomor - 1) % PROYEK.length];
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y,
        width: w,
        background: warna.putih,
        border: `${GARIS}px solid ${warna.tinta}`,
        borderRadius: 22,
        boxShadow: "0 10px 0 rgba(17,19,24,.12)",
        fontFamily: FONT,
        transform: `scale(${skala}) rotate(${miring}deg)`,
        opacity,
        overflow: "hidden",
      }}
    >
      <div style={{ height: 22, background: p.warnaP, borderBottom: `4px solid ${warna.tinta}` }} />
      <div style={{ padding: "12px 16px 16px" }}>
        <div style={{ fontWeight: 800, fontSize: 20, color: warna.abu, letterSpacing: 1 }}>PROYEK #{nomor}</div>
        <div style={{ fontWeight: 900, fontSize: 30, color: warna.tinta, lineHeight: 1.1, marginTop: 4 }}>{p.nama}</div>
        <div style={{ marginTop: 12, height: 12, borderRadius: 6, background: warna.abuMuda }}>
          <div style={{ width: `${12 + ((nomor * 37) % 30)}%`, height: "100%", borderRadius: 6, background: p.warnaP }} />
        </div>
      </div>
    </div>
  );
};

/** Gelembung obrolan dengan ekor. */
export const ChatBubble: React.FC<{ teks: string; x: number; y: number; mulai: number; dari?: "lyra" | "claude" | "dewo"; ekor?: "kiri" | "kanan"; lebar?: number; ukuran?: number; keluar?: number }> = ({
  teks,
  x,
  y,
  mulai,
  dari = "lyra",
  ekor = "kiri",
  lebar = 420,
  ukuran = 38,
  keluar,
}) => {
  const frame = useCurrentFrame();
  const p = usePegas(mulai, { damping: 10, stiffness: 200 });
  const h = keluar === undefined ? 1 : interpolate(frame, [keluar, keluar + 6], [1, 0], klem);
  if (frame < mulai || h <= 0) return null;
  const bg = dari === "lyra" ? warna.hijauMuda : dari === "claude" ? warna.krem : warna.putih;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        maxWidth: lebar,
        transformOrigin: ekor === "kiri" ? "0% 100%" : "100% 100%",
        transform: `scale(${p})`,
        opacity: h,
      }}
    >
      <div
        style={{
          background: bg,
          border: `${GARIS}px solid ${warna.tinta}`,
          borderRadius: 30,
          padding: "16px 24px",
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: ukuran,
          color: warna.tinta,
          lineHeight: 1.15,
          boxShadow: "0 8px 0 rgba(17,19,24,.10)",
        }}
      >
        {teks}
      </div>
      <svg width={40} height={30} style={{ position: "absolute", bottom: -24, [ekor === "kiri" ? "left" : "right"]: 34 }} viewBox="0 0 40 30">
        <path d={ekor === "kiri" ? "M2,0 L10,28 L30,0" : "M38,0 L30,28 L10,0"} fill={bg} stroke={warna.tinta} strokeWidth={GARIS} strokeLinejoin="round" />
        <rect x={ekor === "kiri" ? 5 : 12} y={-4} width={22} height={6} fill={bg} />
      </svg>
    </div>
  );
};

/** Notifikasi bergaya pemberitahuan HP (fiktif). */
export const Notification: React.FC<{ judul: string; isi: string; mulai: number; y?: number; aksen?: string; keluar?: number }> = ({
  judul,
  isi,
  mulai,
  y = 260,
  aksen = warna.merah,
  keluar,
}) => {
  const frame = useCurrentFrame();
  const p = usePegas(mulai, { damping: 13, stiffness: 160 });
  const h = keluar === undefined ? 0 : interpolate(frame, [keluar, keluar + 8], [0, 1], klem);
  if (frame < mulai) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 160,
        top: y,
        transform: `translateY(${(1 - p) * -260 - h * 700}px)`,
        background: warna.putih,
        border: `${GARIS}px solid ${warna.tinta}`,
        borderRadius: 30,
        padding: "20px 24px",
        display: "flex",
        gap: 20,
        alignItems: "center",
        fontFamily: FONT,
        boxShadow: "0 12px 0 rgba(17,19,24,.14)",
      }}
    >
      <div style={{ width: 74, height: 74, borderRadius: 20, background: aksen, border: `4px solid ${warna.tinta}`, display: "grid", placeItems: "center", color: warna.putih, fontWeight: 900, fontSize: 44 }}>+</div>
      <div>
        <div style={{ fontWeight: 900, fontSize: 36, color: aksen, letterSpacing: 1 }}>{judul}</div>
        <div style={{ fontWeight: 700, fontSize: 28, color: warna.tinta }}>{isi}</div>
      </div>
    </div>
  );
};

/** Grid kalender 7 kolom; isi tiap sel dari `sel(i)`. */
export const CalendarGrid: React.FC<{ x: number; y: number; w: number; baris?: number; judul: string; aksen?: string; sel: (i: number) => React.ReactNode }> = ({
  x,
  y,
  w,
  baris = 4,
  judul,
  aksen = warna.hijau,
  sel,
}) => {
  const uk = (w - 36) / 7;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, background: warna.putih, border: `${GARIS}px solid ${warna.tinta}`, borderRadius: 26, overflow: "hidden", fontFamily: FONT, boxShadow: "0 10px 0 rgba(17,19,24,.10)" }}>
      <div style={{ background: aksen, borderBottom: `${GARIS}px solid ${warna.tinta}`, padding: "10px 18px", fontWeight: 900, fontSize: 30, color: warna.tinta }}>{judul}</div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(7, ${uk}px)`, gap: 0, padding: 18 }}>
        {"SSRKJSM".split("").map((h, i) => (
          <div key={`h${i}`} style={{ textAlign: "center", fontWeight: 800, fontSize: 20, color: warna.abu, paddingBottom: 6 }}>
            {h}
          </div>
        ))}
        {Array.from({ length: 7 * baris }, (_, i) => (
          <div key={i} style={{ width: uk, height: uk, border: `2px solid ${warna.abuMuda}`, position: "relative", display: "grid", placeItems: "center" }}>
            <div style={{ position: "absolute", left: 6, top: 3, fontSize: 15, fontWeight: 700, color: warna.abu }}>{i + 1}</div>
            {sel(i)}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Transisi adegan: dua panel hijau & jingga menyapu layar. `t` 0→1 (0,5 = layar tertutup). */
export const SceneTransition: React.FC<{ t: number }> = ({ t }) => {
  if (t <= 0 || t >= 1) return null;
  const masuk = Math.min(1, t * 2);
  const keluar = Math.max(0, t * 2 - 1);
  const pos = (geser: number) => (keluar > 0 ? -VIDEO.width * 1.3 * keluar - geser : VIDEO.width * 1.3 * (1 - masuk) + geser);
  return (
    <>
      <div style={{ position: "absolute", top: -200, bottom: -200, left: 0, width: VIDEO.width * 1.3, background: warna.jingga, transform: `translateX(${pos(140)}px) skewX(-12deg)` }} />
      <div style={{ position: "absolute", top: -200, bottom: -200, left: 0, width: VIDEO.width * 1.3, background: warna.hijau, transform: `translateX(${pos(0)}px) skewX(-12deg)` }} />
    </>
  );
};

// ---------------------------------------------------------------- benda
/** Laptop dilihat dari belakang (penonton melihat punggung layar), cahaya layar opsional. */
export const Laptop: React.FC<{ x: number; y: number; skala?: number; cahaya?: number }> = ({ x, y, skala = 1, cahaya = 0 }) => (
  <div style={{ position: "absolute", left: x - 170 * skala, top: y - 210 * skala, width: 340 * skala, height: 230 * skala }}>
    {cahaya > 0 && (
      <div style={{ position: "absolute", left: "-30%", right: "-30%", top: "-90%", height: "160%", background: "radial-gradient(closest-side, rgba(147,197,253,.55), transparent)", opacity: cahaya }} />
    )}
    <svg width={340 * skala} height={230 * skala} viewBox="0 0 340 230" style={{ position: "absolute", inset: 0 }}>
      <path d="M40,10 L300,10 Q310,10 310,20 L322,196 L18,196 L30,20 Q30,10 40,10 Z" fill="#9CA3AF" stroke={warna.tinta} strokeWidth={GARIS} strokeLinejoin="round" />
      <circle cx={170} cy={100} r={20} fill="#D1D5DB" stroke={warna.tinta} strokeWidth={4} />
      <rect x={4} y={196} width={332} height={24} rx={10} fill="#6B7280" stroke={warna.tinta} strokeWidth={GARIS} />
    </svg>
  </div>
);

/** Meja sederhana (garis + bidang). */
export const Meja: React.FC<{ y: number; gelap?: boolean }> = ({ y, gelap }) => (
  <div style={{ position: "absolute", left: -40, right: -40, top: y, height: 600, background: gelap ? "#2A3350" : "#EDE4D8", borderTop: `${GARIS}px solid ${warna.tinta}` }} />
);

/** Jam pasir: `sisa` 0..1 = pasir di atas. Butiran jatuh mengikuti frame. */
export const JamPasir: React.FC<{ x: number; y: number; skala?: number; sisa: number }> = ({ x, y, skala = 1, sisa }) => {
  const frame = useCurrentFrame();
  const atas = Math.max(0, Math.min(1, sisa));
  return (
    <svg style={{ position: "absolute", left: x - 130 * skala, top: y - 190 * skala }} width={260 * skala} height={380 * skala} viewBox="-130 -190 260 380">
      <rect x={-110} y={-190} width={220} height={26} rx={10} fill="#A16207" stroke={warna.tinta} strokeWidth={GARIS} />
      <rect x={-110} y={164} width={220} height={26} rx={10} fill="#A16207" stroke={warna.tinta} strokeWidth={GARIS} />
      <clipPath id="atasJP">
        <path d="M-86,-164 L86,-164 C86,-80 14,-30 8,0 L-8,0 C-14,-30 -86,-80 -86,-164 Z" />
      </clipPath>
      <clipPath id="bawahJP">
        <path d="M-8,0 L8,0 C14,30 86,80 86,164 L-86,164 C-86,80 -14,30 -8,0 Z" />
      </clipPath>
      <rect x={-90} y={-164 + (1 - atas) * 164} width={180} height={164} fill="#F59E0B" clipPath="url(#atasJP)" />
      <rect x={-90} y={164 - (1 - atas) * 120} width={180} height={170} fill="#F59E0B" clipPath="url(#bawahJP)" />
      {atas > 0.02 &&
        [0, 1, 2, 3, 4].map((i) => {
          const yy = ((frame * 6 + i * 30) % 150) + 2;
          return <circle key={i} cx={0} cy={yy} r={3.2} fill="#F59E0B" />;
        })}
      <path d="M-86,-164 C-86,-80 -14,-30 -8,0 C-14,30 -86,80 -86,164 M86,-164 C86,-80 14,-30 8,0 C14,30 86,80 86,164" fill="none" stroke={warna.tinta} strokeWidth={GARIS} />
      <path d="M-62,-150 C-60,-100 -40,-70 -24,-50" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth={6} strokeLinecap="round" />
    </svg>
  );
};

/** Jam dinding sederhana; `menit` total menit sejak 00:00. */
export const JamDinding: React.FC<{ x: number; y: number; menit: number; skala?: number; gelap?: boolean }> = ({ x, y, menit, skala = 1, gelap }) => {
  const sm = (menit % 60) * 6;
  const sj = ((menit / 60) % 12) * 30;
  return (
    <svg style={{ position: "absolute", left: x - 80 * skala, top: y - 80 * skala }} width={160 * skala} height={160 * skala} viewBox="-80 -80 160 160">
      <circle r={72} fill={gelap ? "#E2E8F0" : warna.putih} stroke={warna.tinta} strokeWidth={GARIS} />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={0} y1={-60} x2={0} y2={-52} stroke={warna.tinta} strokeWidth={4} transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={6} x2={0} y2={-38} stroke={warna.tinta} strokeWidth={7} strokeLinecap="round" transform={`rotate(${sj})`} />
      <line x1={0} y1={8} x2={0} y2={-56} stroke={warna.jingga} strokeWidth={5} strokeLinecap="round" transform={`rotate(${sm})`} />
      <circle r={6} fill={warna.tinta} />
    </svg>
  );
};

/** Ikon garis sederhana (SVG sendiri) untuk timeline & montase. */
export const Ikon: React.FC<{ jenis: "jalan" | "mobil" | "gir" | "komputer" | "buku" | "error" | "ulang" | "uang" | "mahkota" | "piala" | "kasur" | "matahari" | "toko" | "gedung" | "app" | "daun"; uk?: number; warnaIkon?: string }> = ({
  jenis,
  uk = 120,
  warnaIkon = warna.tinta,
}) => {
  const s = { fill: "none", stroke: warnaIkon, strokeWidth: 7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const isi: Record<string, React.ReactNode> = {
    jalan: (
      <>
        <circle cx={52} cy={18} r={10} {...s} />
        <path d="M50,32 L44,62 L60,84 M44,62 L30,88 M48,40 L32,52 M48,40 L66,50" {...s} />
      </>
    ),
    mobil: (
      <>
        <path d="M12,64 L12,50 L26,32 L70,32 L86,50 L88,64 Z" {...s} />
        <circle cx={30} cy={68} r={9} {...s} fill={warna.putih} />
        <circle cx={72} cy={68} r={9} {...s} fill={warna.putih} />
        <path d="M30,34 L30,50 M52,34 L52,50 M14,50 L86,50" {...s} strokeWidth={5} />
      </>
    ),
    gir: (
      <>
        <circle cx={50} cy={50} r={16} {...s} />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={50} y1={20} x2={50} y2={10} {...s} transform={`rotate(${i * 45} 50 50)`} />
        ))}
        <circle cx={50} cy={50} r={30} {...s} />
      </>
    ),
    komputer: (
      <>
        <rect x={14} y={18} width={72} height={48} rx={6} {...s} />
        <path d="M40,66 L36,82 M60,66 L64,82 M28,84 L72,84" {...s} />
      </>
    ),
    buku: (
      <>
        <path d="M50,26 C40,18 24,18 12,22 L12,78 C24,74 40,74 50,82 C60,74 76,74 88,78 L88,22 C76,18 60,18 50,26 Z M50,26 L50,82" {...s} />
      </>
    ),
    error: (
      <>
        <path d="M50,14 L90,84 L10,84 Z" {...s} />
        <path d="M50,40 L50,60 M50,72 L50,73" {...s} />
      </>
    ),
    ulang: (
      <>
        <path d="M78,50 A28,28 0 1 1 66,27" {...s} />
        <path d="M58,16 L70,28 L56,38" {...s} />
      </>
    ),
    uang: (
      <>
        <rect x={10} y={28} width={80} height={46} rx={8} {...s} />
        <circle cx={50} cy={51} r={11} {...s} />
      </>
    ),
    mahkota: <path d="M14,74 L14,30 L34,50 L50,22 L66,50 L86,30 L86,74 Z" {...s} />,
    piala: (
      <>
        <path d="M30,16 L70,16 L68,44 C66,58 34,58 32,44 Z M30,24 L16,24 C16,40 26,44 32,44 M70,24 L84,24 C84,40 74,44 68,44 M50,58 L50,72 M34,84 L66,84 L62,72 L38,72 Z" {...s} />
      </>
    ),
    kasur: (
      <>
        <path d="M10,70 L10,30 M10,56 L90,56 L90,70 M10,46 L36,46 L36,56" {...s} />
        <path d="M40,46 L88,46 L88,56" {...s} />
      </>
    ),
    matahari: (
      <>
        <circle cx={50} cy={50} r={16} {...s} />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={50} y1={22} x2={50} y2={12} {...s} transform={`rotate(${i * 45} 50 50)`} />
        ))}
      </>
    ),
    toko: <path d="M14,40 L20,18 L80,18 L86,40 Z M18,40 L18,84 L82,84 L82,40 M42,84 L42,60 L58,60 L58,84" {...s} />,
    gedung: <path d="M24,86 L24,14 L64,14 L64,86 M64,40 L82,40 L82,86 M14,86 L90,86 M36,28 L36,30 M52,28 L52,30 M36,46 L36,48 M52,46 L52,48 M36,64 L36,66 M52,64 L52,66" {...s} />,
    app: (
      <>
        <rect x={28} y={10} width={44} height={80} rx={10} {...s} />
        <path d="M44,78 L56,78 M38,26 L62,26 M38,38 L56,38" {...s} />
      </>
    ),
    daun: <path d="M20,80 C20,40 50,18 84,16 C82,50 60,80 20,80 Z M20,80 L58,42" {...s} />,
  };
  return (
    <svg width={uk} height={uk} viewBox="0 0 100 100">
      {isi[jenis]}
    </svg>
  );
};
