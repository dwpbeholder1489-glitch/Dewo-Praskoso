import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, warna } from "./tema";

/** Lapisan buram (kaca es) dengan tanda "?" untuk menyembunyikan sebagian isi layar asli. */
export const Tirai: React.FC<{ dari: number; tingkat: number; radius?: number; ukuranTanya?: number }> = ({ dari, tingkat, radius = 0, ukuranTanya = 84 }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      top: `${dari * 100}%`,
      bottom: 0,
      opacity: tingkat,
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      background: "rgba(240,248,244,.35)",
      borderBottomLeftRadius: radius,
      borderBottomRightRadius: radius,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        width: ukuranTanya,
        height: ukuranTanya,
        borderRadius: ukuranTanya / 2,
        background: warna.hijauTua,
        color: "#fff",
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: ukuranTanya * 0.62,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 24px rgba(6,78,59,.35)",
        transform: `scale(${0.6 + 0.4 * tingkat})`,
      }}
    >
      ?
    </div>
  </div>
);

/**
 * Bingkai HP sederhana berisi tangkapan layar ASLI (PNG dari harness prasara-layar).
 * Isi layar bisa bergeser horizontal antar-gambar (carousel) dan digulir pelan.
 */
export const LayarHP: React.FC<{
  gambar: string[];
  /** Indeks layar aktif (boleh pecahan saat transisi). */
  posisi: number;
  /** Gulir vertikal (px gambar asli) untuk layar aktif. */
  gulir?: number;
  lebar?: number;
  x: number;
  y: number;
  miring?: number;
  /** Tirai buram di bagian bawah layar: { dari: 0–1 tinggi layar, tingkat: 0–1 }. */
  tirai?: { dari: number; tingkat: number } | null;
}> = ({ gambar, posisi, gulir = 0, lebar = 430, x, y, miring = 0, tirai = null }) => {
  const skala = lebar / 780;
  const tinggi = 1688 * skala;
  const tepi = 16;
  return (
    <div
      style={{
        position: "absolute",
        left: x - lebar / 2 - tepi,
        top: y,
        width: lebar + tepi * 2,
        height: tinggi + tepi * 2,
        borderRadius: 64,
        background: "#0F1F1A",
        boxShadow: "0 40px 80px rgba(6,78,59,.28), 0 8px 20px rgba(0,0,0,.18)",
        transform: `rotate(${miring}deg)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: tepi,
          borderRadius: 50,
          overflow: "hidden",
          background: "#fff",
        }}
      >
        {gambar.map((g, i) => (
          <Img
            key={g}
            src={staticFile(g)}
            style={{
              position: "absolute",
              left: (i - posisi) * lebar,
              top: -(Math.round(i) === Math.round(posisi) ? gulir : 0) * skala,
              width: lebar,
            }}
          />
        ))}
        {tirai ? <Tirai dari={tirai.dari} tingkat={tirai.tingkat} ukuranTanya={70} /> : null}
      </div>
      {/* poni kamera */}
      <div
        style={{
          position: "absolute",
          top: tepi + 12,
          left: "50%",
          width: 110,
          height: 30,
          marginLeft: -55,
          borderRadius: 20,
          background: "#0F1F1A",
        }}
      />
    </div>
  );
};

/** Potongan kartu ASLI dari tangkapan layar yang "ditarik keluar" dan melayang. */
export const KartuPotong: React.FC<{
  gambar: string;
  lebar: number;
  x: number;
  y: number;
  mulai: number;
  miring?: number;
  dari?: "kiri" | "kanan";
  /** Tirai buram bagian bawah kartu (0–1 tinggi kartu) yang muncul di frame tertentu. */
  tirai?: { dari: number; mulai: number } | null;
}> = ({ gambar, lebar, x, y, mulai, miring = -3, dari = "kanan", tirai = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 15, mass: 0.8 } });
  const melayang = Math.sin((frame - mulai) / 24) * 6;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + melayang,
        width: lebar,
        opacity: p,
        transform: `translateX(${(1 - p) * (dari === "kanan" ? 160 : -160)}px) scale(${0.85 + p * 0.15}) rotate(${miring * p}deg)`,
        transformOrigin: "center",
        borderRadius: 30,
        overflow: "hidden",
        background: "#fff",
        border: `4px solid #fff`,
        boxShadow: "0 30px 60px rgba(6,78,59,.30), 0 6px 14px rgba(0,0,0,.12)",
      }}
    >
      <Img src={staticFile(gambar)} style={{ width: "100%", display: "block" }} />
      {tirai ? (
        <Tirai dari={tirai.dari} tingkat={interpolate(frame, [tirai.mulai, tirai.mulai + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      ) : null}
    </div>
  );
};

/** Chip putih kecil bertanda centang/peringatan. */
export const ChipCentang: React.FC<{
  teks: string;
  x: number;
  y: number;
  mulai: number;
  ikon?: "centang" | "info" | "tanya";
}> = ({ teks, x, y, mulai, ikon = "centang" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 13 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: p,
        transform: `translateY(${(1 - p) * 30}px) scale(${interpolate(p, [0, 1], [0.8, 1])})`,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "16px 26px 16px 16px",
        borderRadius: 40,
        background: "#fff",
        boxShadow: "0 14px 34px rgba(6,78,59,.20)",
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 34,
        color: warna.teks,
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: 46,
          height: 46,
          borderRadius: 23,
          background: ikon === "centang" ? warna.hijau : warna.kuning,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
        }}
      >
        {ikon === "centang" ? "✓" : ikon === "tanya" ? "?" : "i"}
      </span>
      {teks}
    </div>
  );
};

/** Label wajib untuk layar PRASARA: isinya data contoh, bukan data toko sungguhan. */
export const DataContoh: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      padding: "10px 20px",
      borderRadius: 14,
      background: warna.kuning,
      color: warna.teks,
      fontFamily: FONT,
      fontWeight: 900,
      fontSize: 28,
      letterSpacing: 1.5,
    }}
  >
    DATA CONTOH
  </div>
);
