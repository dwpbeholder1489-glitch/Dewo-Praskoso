import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, rupiah, warna } from "../seri/tema";
import { klem } from "./bagian2";
import { KoinRp } from "../seri/Grafis";

/** Komponen khusus Ep04 "Menang Perang Harga, Kalah Cari Cuan". Semua angka = simulasi fiktif. */

export const MERAH_TOKO = "#B91C1C"; // Toko Maju Sama-Sama (fiktif)
export const BIRU_TOKO = "#1D4ED8"; // Toko Jaya Abadi (fiktif)
export const MODAL = 8000;

/** Jejak harga sebuah toko: [frame mulai berlaku, harga]. Harga aktif = entri terakhir yang sudah lewat. */
export type JejakHarga = [number, number][];
export const hargaPada = (j: JejakHarga, frame: number) => {
  let aktif = j[0];
  for (const e of j) if (frame >= e[0]) aktif = e;
  return aktif;
};

/**
 * Papan tulis harga (kapur di papan hijau berbingkai kayu, digambar langsung agar angka besar & terbaca di HP):
 * harga lama dicoret, harga baru ditulis, laba per barang (harga − modal) di bawahnya. Tinggi papan = lebar × 0,62.
 */
export const PapanHarga: React.FC<{ x: number; y: number; lebar: number; jejak: JejakHarga; mulai: number; label?: string }> = ({ x, y, lebar, jejak, mulai, label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 14 } });
  const idx = jejak.reduce((a, e, i) => (frame >= e[0] ? i : a), 0);
  const [mulaiAktif, harga] = jejak[idx];
  const lama = idx > 0 ? jejak[idx - 1][1] : null;
  const coret = lama === null ? 0 : klem(frame, [mulaiAktif, mulaiAktif + 6], [0, 1]);
  const tulis = lama === null ? 1 : klem(frame, [mulaiAktif + 4, mulaiAktif + 12], [0, 1]);
  const laba = harga - MODAL;
  const getar = lama !== null && frame - mulaiAktif < 10 ? Math.sin((frame - mulaiAktif) * 2.6) * (10 - (frame - mulaiAktif)) * 0.8 : 0;
  const s = lebar / 420;
  const tinggi = lebar * 0.62;
  return (
    <div style={{ position: "absolute", left: x - lebar / 2, top: y - tinggi / 2, width: lebar, height: tinggi, opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 60}px) translateX(${getar}px)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 14 * s, background: "linear-gradient(160deg, #2F5D4A, #1E4234)", border: `${12 * s}px solid #A9733F`, boxShadow: "inset 0 0 30px rgba(0,0,0,.35), 0 20px 30px rgba(0,0,0,.3)", fontFamily: FONT, color: "#F1F5EE", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 26 * s, fontWeight: 800, letterSpacing: 3 * s, opacity: 0.85 }}>{label ?? "HARGA"}</div>
        <div style={{ position: "relative", height: 76 * s }}>
          {lama !== null && tulis < 1 ? (
            <div style={{ position: "absolute", inset: 0, fontSize: 64 * s, fontWeight: 900, opacity: 0.7 * (1 - tulis) + 0.0 }}>
              {rupiah(lama)}
              <div style={{ position: "absolute", left: "10%", top: "50%", height: 7 * s, width: `${80 * coret}%`, background: "#F87171" }} />
            </div>
          ) : null}
          <div style={{ position: "absolute", inset: 0, fontSize: 70 * s, fontWeight: 900, lineHeight: 1.05, color: idx > 0 ? "#FDE68A" : "#F1F5EE", clipPath: `inset(0 ${(1 - tulis) * 100}% 0 0)` }}>{rupiah(harga)}</div>
        </div>
        <div style={{ fontSize: 32 * s, fontWeight: 900, marginTop: 4 * s, color: laba <= 500 ? "#FCA5A5" : "#A7F3CB" }}>laba {rupiah(laba)}/barang</div>
      </div>
    </div>
  );
};

/** Deretan koin laba per barang: 1 koin = Rp500. Koin yang hilang jatuh & memudar. */
export const KoinLaba: React.FC<{ x: number; y: number; laba: number; berubah: number; ukuran?: number }> = ({ x, y, laba, berubah, ukuran = 70 }) => {
  const frame = useCurrentFrame();
  const n = Math.max(0, Math.round(laba / 500));
  const w = 4 * ukuran + 3 * 10;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: ukuran, display: "flex", gap: 10 }}>
      {[0, 1, 2, 3].map((i) => {
        const ada = i < n;
        const jatuh = ada ? 0 : klem(frame, [berubah, berubah + 14], [0, 1]);
        return (
          <div key={i} style={{ opacity: ada ? 1 : (1 - jatuh) * 1, transform: `translateY(${jatuh * 90}px) rotate(${jatuh * 40}deg)` }}>
            <KoinRp ukuran={ukuran} />
          </div>
        );
      })}
    </div>
  );
};

/** Bilah HP ala game pertarungan (generik, bukan dari game tertentu). */
export const BilahHP: React.FC<{ x: number; y: number; lebar: number; nama: string; isi: number; warnaBilah: string; kanan?: boolean; mulai: number }> = ({ x, y, lebar, nama, isi, warnaBilah, kanan = false, mulai }) => {
  const frame = useCurrentFrame();
  const o = klem(frame, [mulai, mulai + 8], [0, 1]);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, opacity: o, fontFamily: FONT, textAlign: kanan ? "right" : "left" }}>
      <div style={{ fontSize: 26, fontWeight: 900, color: "#fff", letterSpacing: 1, textShadow: "0 2px 6px rgba(0,0,0,.6)" }}>{nama}</div>
      <div style={{ marginTop: 6, height: 26, borderRadius: 8, background: "rgba(0,0,0,.45)", border: "3px solid #fff", overflow: "hidden", display: "flex", justifyContent: kanan ? "flex-end" : "flex-start" }}>
        <div style={{ width: `${isi * 100}%`, background: warnaBilah, height: "100%" }} />
      </div>
    </div>
  );
};

/** Kilat "VS" di tengah. */
export const KilatVS: React.FC<{ x: number; y: number; mulai: number }> = ({ x, y, mulai }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 8, stiffness: 200 } });
  const kedip = 0.75 + 0.25 * Math.sin(frame / 2);
  return (
    <div style={{ position: "absolute", left: x - 110, top: y - 190, width: 220, height: 380, opacity: Math.min(1, p * 2), transform: `scale(${0.5 + 0.5 * p})` }}>
      <svg width={220} height={380} viewBox="0 0 220 380">
        <path d="M130 0 L60 170 L120 170 L70 380 L170 150 L110 150 L170 0 Z" fill={warna.kuning} opacity={kedip} stroke="#fff" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 110, color: "#fff", letterSpacing: -4, textShadow: `0 0 18px ${warna.merah}, 0 6px 0 ${warna.merah}` }}>VS</div>
    </div>
  );
};

/** Stiker teriak ("PROMO!", "LEBIH MURAH!"). */
export const Stiker: React.FC<{ teks: string; x: number; y: number; mulai: number; latar: string; miring?: number; ukuran?: number }> = ({ teks, x, y, mulai, latar, miring = -8, ukuran = 46 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 7, stiffness: 220 } });
  if (frame < mulai) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${miring}deg) scale(${p})`,
        background: latar,
        color: "#fff",
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: ukuran,
        padding: "10px 24px",
        borderRadius: 18,
        border: "5px solid #fff",
        boxShadow: "0 12px 30px rgba(0,0,0,.35)",
        whiteSpace: "nowrap",
      }}
    >
      {teks}
    </div>
  );
};

/** Kotak-kotak barang (1 kotak = 1 barang), muncul bertahap. */
export const GridBarang: React.FC<{ x: number; y: number; jumlah: number; kolom: number; sisi: number; celah: number; mulai: number; durasi: number; warnaKotak: string }> = ({ x, y, jumlah, kolom, sisi, celah, mulai, durasi, warnaKotak }) => {
  const frame = useCurrentFrame();
  const tampil = Math.floor(klem(frame, [mulai, mulai + durasi], [0, jumlah]));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: kolom * (sisi + celah), display: "flex", flexWrap: "wrap", gap: celah }}>
      {Array.from({ length: jumlah }).map((_, i) => (
        <div key={i} style={{ width: sisi, height: sisi, borderRadius: sisi * 0.2, background: i < tampil ? warnaKotak : "rgba(255,255,255,.06)" }} />
      ))}
    </div>
  );
};

/** Kartu pertanyaan kuning (menghitung dampak). */
export const KartuTanya: React.FC<{ no: number; teks: string; y: number; mulai: number }> = ({ no, teks, y, mulai }) => {
  const frame = useCurrentFrame();
  if (frame < mulai) return null;
  const o = klem(frame, [mulai, mulai + 8], [0, 1]);
  return (
    <div style={{ position: "absolute", left: 120, right: 190, top: y, opacity: o, transform: `translateX(${(1 - klem(frame, [mulai, mulai + 10], [0, 1])) * 120}px)`, background: warna.kuning, borderRadius: 26, padding: "20px 28px", fontFamily: FONT, fontWeight: 900, fontSize: 38, color: warna.teks, display: "flex", gap: 18, alignItems: "center" }}>
      <span style={{ flex: "none", width: 54, height: 54, borderRadius: 27, background: warna.teks, color: warna.kuning, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}>{no}</span>
      {teks}
    </div>
  );
};

/** Tabel laba kotor per barang (angka simulasi), baris muncul bertahap, batang menyusut. */
export const TabelLaba: React.FC<{ x: number; y: number; lebar: number; baris: number[]; mulai: number; jarak: number; sorot?: number | null }> = ({ x, y, lebar, baris, mulai, jarak, sorot = null }) => {
  const frame = useCurrentFrame();
  const maks = Math.max(...baris.map((h) => h - MODAL));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, background: "#fff", borderRadius: 30, padding: "22px 28px", fontFamily: FONT, boxShadow: "0 24px 60px rgba(0,0,0,.35)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr 1.6fr", fontSize: 26, fontWeight: 800, color: warna.teksLembut, paddingBottom: 10 }}>
        <span>Harga jual</span>
        <span>Modal</span>
        <span>Laba kotor / barang</span>
      </div>
      {baris.map((h, i) => {
        const m = mulai + i * jarak;
        const o = klem(frame, [m, m + 8], [0, 1]);
        const laba = h - MODAL;
        const w = klem(frame, [m + 4, m + 18], [0, maks ? laba / maks : 0], );
        const s = sorot === i;
        return (
          <div key={h} style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr 1.6fr", alignItems: "center", fontSize: 34, fontWeight: 800, color: warna.teks, padding: "10px 0", borderTop: `2px solid ${warna.garis}`, opacity: o, background: s ? "#FEF3C7" : undefined, borderRadius: s ? 12 : 0 }}>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>{rupiah(h)}</span>
            <span style={{ color: warna.teksLembut, fontVariantNumeric: "tabular-nums" }}>{rupiah(MODAL)}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: `${Math.max(w * 60, laba === 0 ? 0 : 3)}%`, height: 24, borderRadius: 8, background: laba <= 500 ? warna.merah : warna.hijau }} />
              <span style={{ fontVariantNumeric: "tabular-nums", color: laba <= 500 ? warna.merah : warna.hijauTua, fontWeight: 900 }}>{rupiah(laba)}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
};

/** Laporan harian (kartu kertas) — angka simulasi. */
export const LaporanHarian: React.FC<{ x: number; y: number; lebar: number; mulai: number; jarak: number }> = ({ x, y, lebar, mulai, jarak }) => {
  const frame = useCurrentFrame();
  const baris: [string, string, string][] = [
    ["Penjualan", "Banyak", "✓"],
    ["Laba / barang", "Rp500", "!"],
    ["Biaya operasional", "belum dihitung", "?"],
    ["Keuntungan", "Tipis…", "!"],
  ];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, background: "#FBF7EC", borderRadius: 18, padding: "24px 28px", fontFamily: FONT, boxShadow: "0 24px 60px rgba(0,0,0,.4)", transform: "rotate(2deg)", opacity: klem(frame, [mulai, mulai + 10], [0, 1]) }}>
      <div style={{ fontSize: 36, fontWeight: 900, color: warna.teks }}>Laporan Harian</div>
      {baris.map(([a, b, ikon], i) => {
        const m = mulai + 8 + i * jarak;
        const buruk = ikon !== "✓";
        return (
          <div key={a} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30, fontWeight: 700, color: warna.teks, padding: "12px 0", borderTop: "2px dashed #D6CFBF", opacity: klem(frame, [m, m + 8], [0, 1]) }}>
            <span>{a}</span>
            <span style={{ fontWeight: 900, color: buruk ? warna.merah : warna.hijau }}>
              {b} {ikon}
            </span>
          </div>
        );
      })}
    </div>
  );
};

/** Panel simulasi keputusan (generik, tanpa logo/merek): harga → laba/barang → barang yang harus terjual untuk laba kotor Rp200.000. */
export const PanelSimulasi: React.FC<{ x: number; y: number; lebar: number; mulai: number; sorot: number }> = ({ x, y, lebar, mulai, sorot }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 14 } });
  const TARGET = 200000;
  const harga = [10000, 9500, 9000, 8500];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, background: "rgba(6,40,30,.92)", border: "3px solid #86EFAC", borderRadius: 30, padding: "24px 28px", fontFamily: FONT, color: "#fff", boxShadow: "0 0 40px rgba(134,239,172,.35)", opacity: Math.min(1, p * 1.5), transform: `scale(${0.85 + 0.15 * p})` }}>
      <div style={{ fontSize: 36, fontWeight: 900, color: "#86EFAC" }}>Simulasi keputusan</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: "#D1FAE5", marginTop: 4 }}>Target laba kotor {rupiah(TARGET)} · modal {rupiah(MODAL)}/barang</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.3fr", fontSize: 24, fontWeight: 800, color: "#A7F3CB", marginTop: 16, paddingBottom: 8 }}>
        <span>Harga</span>
        <span>Laba/barang</span>
        <span>Harus terjual</span>
      </div>
      {harga.map((h, i) => {
        const laba = h - MODAL;
        const n = Math.ceil(TARGET / laba);
        const m = mulai + 6 + i * 6;
        const s = frame >= sorot && i === 3;
        return (
          <div key={h} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.3fr", fontSize: 32, fontWeight: 800, padding: "9px 8px", borderTop: "2px solid rgba(134,239,172,.25)", opacity: klem(frame, [m, m + 6], [0, 1]), background: s ? "rgba(245,184,46,.3)" : undefined, borderRadius: 10, fontVariantNumeric: "tabular-nums" }}>
            <span>{rupiah(h)}</span>
            <span style={{ color: laba <= 500 ? "#FCA5A5" : "#fff" }}>{rupiah(laba)}</span>
            <span style={{ color: s ? warna.kuning : "#fff" }}>{n} barang</span>
          </div>
        );
      })}
    </div>
  );
};

/** Catatan penjualan (angka simulasi): produk laris dengan laba per barang. */
export const CatatanProduk: React.FC<{ x: number; y: number; lebar: number; mulai: number; sorot: number }> = ({ x, y, lebar, mulai, sorot }) => {
  const frame = useCurrentFrame();
  const baris: [string, string, string, boolean][] = [
    ["Minyak goreng 1 L", "312 terjual", "Rp300/barang", true],
    ["Gula 1 kg", "140 terjual", "Rp1.200/barang", false],
    ["Sabun cuci", "96 terjual", "Rp1.500/barang", false],
    ["Kopi saset", "520 terjual", "Rp150/barang", true],
  ];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: lebar, background: "#fff", borderRadius: 26, padding: "22px 26px", fontFamily: FONT, boxShadow: "0 24px 60px rgba(0,0,0,.35)", opacity: klem(frame, [mulai, mulai + 10], [0, 1]) }}>
      <div style={{ fontSize: 32, fontWeight: 900, color: warna.hijauTua }}>Catatan penjualan bulan ini</div>
      {baris.map(([a, b, c, tipis], i) => {
        const s = frame >= sorot && tipis;
        return (
          <div key={a} style={{ display: "grid", gridTemplateColumns: "1.5fr 1.1fr 1.3fr", alignItems: "center", fontSize: 27, fontWeight: 700, color: warna.teks, padding: "11px 8px", borderTop: `2px solid ${warna.garis}`, background: s ? "#FEE2E2" : undefined, borderRadius: 10, opacity: klem(frame, [mulai + 6 + i * 4, mulai + 12 + i * 4], [0, 1]) }}>
            <span>{a}</span>
            <span style={{ fontWeight: 900, color: warna.hijau }}>{b}</span>
            <span style={{ fontWeight: 900, color: s ? warna.merah : warna.teks, textAlign: "right" }}>{c}</span>
          </div>
        );
      })}
    </div>
  );
};

/** Garis laser menara (analogi game generik). */
export const Laser: React.FC<{ dari: [number, number]; ke: [number, number]; mulai: number; sampai: number }> = ({ dari, ke, mulai, sampai }) => {
  const frame = useCurrentFrame();
  if (frame < mulai || frame > sampai) return null;
  const p = interpolate(frame, [mulai, mulai + 6], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const x2 = dari[0] + (ke[0] - dari[0]) * p;
  const y2 = dari[1] + (ke[1] - dari[1]) * p;
  const lebar = 10 + 6 * Math.abs(Math.sin(frame / 2));
  return (
    <svg style={{ position: "absolute", inset: 0 }} width={1080} height={1920}>
      <line x1={dari[0]} y1={dari[1]} x2={x2} y2={y2} stroke="#FCA5A5" strokeWidth={lebar * 2.2} strokeLinecap="round" opacity={0.35} />
      <line x1={dari[0]} y1={dari[1]} x2={x2} y2={y2} stroke="#EF4444" strokeWidth={lebar} strokeLinecap="round" />
    </svg>
  );
};
