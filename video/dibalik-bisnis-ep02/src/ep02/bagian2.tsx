import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, warna } from "../seri/tema";
import { Tokoh3D, type Tokoh } from "../seri/Tokoh3D";

/** Komponen khusus Ep02. */

export const klem = (frame: number, dari: number[], ke: number[]) =>
  interpolate(frame, dari, ke, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/**
 * Berita nyata di layar HP. Bila screenshot asli sudah ada (public/berita/<file>), isi `gambar` di BERITA → dipakai apa adanya.
 * Selama belum ada: KARTU SUMBER (nama media, tanggal, ringkasan kami) — sengaja TIDAK meniru tampilan/logo media
 * dan TIDAK disebut screenshot.
 */
export type Berita = { media: string; tanggal: string; ringkasan: string; domain: string; gambar: string | null };
export const BERITA: { a: Berita; b: Berita } = {
  a: {
    media: "detikFood",
    tanggal: "2 April 2026",
    ringkasan: "Setelah Dubai chewy cookie, perhatian pembeli mulai bergeser ke butter tteok, kue beras mentega khas Korea.",
    domain: "food.detik.com",
    gambar: null, // ganti "berita/news_detik_april.png" setelah screenshot asli dikirim pemilik
  },
  b: {
    media: "IDN Times",
    tanggal: "3 Desember 2026",
    ringkasan: "Rangkuman dessert viral 2026: trennya berganti sepanjang tahun. Menjelang akhir tahun, ube dan mochi crepes ikut ramai.",
    domain: "idntimes.com",
    gambar: null, // ganti "berita/news_idn_desember.png"
  },
};

export const KartuSumber: React.FC<{ b: Berita; lebar: number }> = ({ b, lebar }) => {
  if (b.gambar) return <Img src={staticFile(b.gambar)} style={{ width: lebar, display: "block" }} />;
  const s = lebar / 600;
  return (
    <div style={{ width: lebar, background: "#fff", fontFamily: FONT, padding: `${90 * s}px ${40 * s}px ${40 * s}px`, boxSizing: "border-box", height: "100%" }}>
      <div style={{ fontSize: 24 * s, fontWeight: 800, letterSpacing: 2 * s, color: warna.teksLembut, textTransform: "uppercase" }}>Kartu sumber berita</div>
      <div style={{ fontSize: 64 * s, fontWeight: 900, color: warna.teks, marginTop: 26 * s, letterSpacing: -1 }}>{b.media}</div>
      <div style={{ fontSize: 38 * s, fontWeight: 800, color: warna.hijau, marginTop: 6 * s }}>{b.tanggal}</div>
      <div style={{ height: 4 * s, background: warna.garis, margin: `${30 * s}px 0` }} />
      <div style={{ fontSize: 26 * s, fontWeight: 800, color: warna.teksLembut }}>Ringkasan kami:</div>
      <div style={{ fontSize: 44 * s, fontWeight: 700, color: warna.teks, lineHeight: 1.3, marginTop: 10 * s }}>{b.ringkasan}</div>
      <div style={{ fontSize: 26 * s, fontWeight: 700, color: warna.teksLembut, marginTop: 34 * s }}>Sumber: {b.domain} · tautan di keterangan video</div>
    </div>
  );
};

/** HP besar (bingkai gelap) berisi isi bebas; `geser` 0..1 = swipe dari isi a ke isi b. */
export const HPBesar: React.FC<{ lebar: number; x: number; y: number; tinggi: number; a: React.ReactNode; b?: React.ReactNode; geser?: number; style?: React.CSSProperties }> = ({
  lebar,
  x,
  y,
  tinggi,
  a,
  b,
  geser = 0,
  style,
}) => {
  const tepi = 18;
  return (
    <div
      style={{
        position: "absolute",
        left: x - lebar / 2 - tepi,
        top: y,
        width: lebar + tepi * 2,
        height: tinggi + tepi * 2,
        borderRadius: 70,
        background: "#0F1F1A",
        boxShadow: "0 40px 90px rgba(0,0,0,.45)",
        ...style,
      }}
    >
      <div style={{ position: "absolute", inset: tepi, borderRadius: 54, overflow: "hidden", background: "#fff" }}>
        <div style={{ position: "absolute", left: -geser * lebar, top: 0, width: lebar, height: tinggi }}>{a}</div>
        {b ? <div style={{ position: "absolute", left: (1 - geser) * lebar, top: 0, width: lebar, height: tinggi }}>{b}</div> : null}
      </div>
      <div style={{ position: "absolute", top: tepi + 14, left: "50%", width: 120, height: 32, marginLeft: -60, borderRadius: 20, background: "#0F1F1A" }} />
    </div>
  );
};

/** Tokoh yang berjalan/berlari melintas (bergoyang naik-turun). */
export const TokohJalan: React.FC<{ tokoh: Tokoh; pose: string; dari: number; ke: number; kaki: number; tinggi: number; mulai: number; durasi: number; geser?: number; balik?: boolean }> = ({
  tokoh,
  pose,
  dari,
  ke,
  kaki,
  tinggi,
  mulai,
  durasi,
  geser = 0,
  balik = false,
}) => {
  const frame = useCurrentFrame();
  const p = klem(frame, [mulai, mulai + durasi], [0, 1]);
  const x = dari + (ke - dari) * p;
  const loncat = p > 0 && p < 1 ? Math.abs(Math.sin((frame + geser) / 3.2)) * 16 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-loncat}px)` }}>
      <Tokoh3D tokoh={tokoh} pose={pose} x={x} kaki={kaki} tinggi={tinggi} masuk={mulai - 20} kedipGeser={geser} style={balik ? { transform: "scaleX(-1)" } : undefined} />
    </div>
  );
};

/** Gelembung notifikasi kecil (penjualan masuk). */
export const Notif: React.FC<{ teks: string; x: number; y: number; mulai: number; redup?: number }> = ({ teks, x, y, mulai, redup = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 12 } });
  const hilang = klem(frame, [mulai + 26, mulai + 40], [1, 0]);
  if (frame < mulai || hilang <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - (1 - hilang) * 50,
        transform: `translateX(-50%) scale(${p})`,
        opacity: hilang * redup,
        background: "#fff",
        borderRadius: 22,
        padding: "10px 20px",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 28,
        color: warna.teks,
        boxShadow: "0 10px 24px rgba(0,0,0,.25)",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      <span style={{ width: 30, height: 30, borderRadius: 15, background: warna.hijau, color: "#fff", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>
      {teks}
    </div>
  );
};

/** Label "BERITA NYATA" (pemisah tegas dari adegan simulasi). */
export const LabelBerita: React.FC<{ x: number; y: number; mulai: number }> = ({ x, y, mulai }) => {
  const frame = useCurrentFrame();
  const o = klem(frame, [mulai, mulai + 8], [0, 1]);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: o, background: "#fff", color: warna.hijauTua, border: `4px solid ${warna.hijauTua}`, borderRadius: 14, padding: "8px 20px", fontFamily: FONT, fontWeight: 900, fontSize: 28, letterSpacing: 2 }}>
      BERITA NYATA
    </div>
  );
};

/** Kotak kue mini 2D (ikon batang grafik). */
export const KueMini: React.FC<{ w?: number; warnaKotak?: string }> = ({ w = 64, warnaKotak = "#F4A6B4" }) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 64 32">
    <rect x={2} y={10} width={60} height={20} rx={6} fill={warnaKotak} />
    <circle cx={18} cy={11} r={8} fill="#A0612C" />
    <circle cx={34} cy={11} r={8} fill="#A0612C" />
    <circle cx={50} cy={11} r={8} fill="#A0612C" />
    <circle cx={18} cy={9} r={3} fill="#4D9A2A" />
    <circle cx={34} cy={9} r={3} fill="#4D9A2A" />
    <circle cx={50} cy={9} r={3} fill="#4D9A2A" />
  </svg>
);
