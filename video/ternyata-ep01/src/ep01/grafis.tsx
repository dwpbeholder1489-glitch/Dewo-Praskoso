import React from "react";
import { AbsoluteFill, Img, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, rupiah } from "../seri/tema";
import { Ikon } from "./ikon";
import { lin, W } from "./komponen";
import PIKSEL from "./piksel.json";

/** Chip ikon + teks yang meletup masuk. */
export const Chip: React.FC<{
  ikon: string;
  teks: string;
  x: number;
  y: number;
  mulai: number;
  warna?: string;
  ukuran?: number;
  sampai?: number;
  jangkar?: "tengah" | "kiri";
}> = ({ ikon, teks, x, y, mulai, warna = W.kuning, ukuran = 40, sampai, jangkar = "tengah" }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < mulai) return null;
  const p = spring({ frame: f - mulai, fps, config: { damping: 12 } });
  const k = sampai === undefined ? 1 : lin(f, sampai - 8, sampai, 1, 0);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${jangkar === "tengah" ? "-50%" : "0"}, -50%) scale(${0.5 + 0.5 * p})`,
        opacity: Math.min(1, p) * k,
        display: "flex",
        alignItems: "center",
        gap: ukuran * 0.35,
        background: "rgba(12,16,26,.84)",
        border: `2px solid ${warna}`,
        color: W.putih,
        borderRadius: ukuran * 0.6,
        padding: `${ukuran * 0.3}px ${ukuran * 0.6}px ${ukuran * 0.3}px ${ukuran * 0.4}px`,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: ukuran,
        whiteSpace: "nowrap",
        boxShadow: `0 0 30px ${warna}44`,
      }}
    >
      <Ikon nama={ikon} ukuran={ukuran * 1.15} warna={warna} tebal={2.2} />
      {teks}
    </div>
  );
};

/** Layar toko skin FIKTIF di dalam HP: nama skin, harga ilustrasi, tombol beli ditekan pada `tekan`. */
export const LayarToko: React.FC<{ tekan: number }> = ({ tekan }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ditekan = f >= tekan;
  const ok = spring({ frame: f - tekan - 6, fps, config: { damping: 12 } });
  const getar = ditekan ? lin(f, tekan, tekan + 6, 0.92, 1) : 1;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#121a33 0%,#0a0f1e 60%,#1a1030 100%)", fontFamily: FONT, color: "#fff" }}>
      <div style={{ padding: "26px 22px 0", fontSize: 22, fontWeight: 800, letterSpacing: 3, opacity: 0.8 }}>TOKO SKIN</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, height: 470, background: "radial-gradient(circle at 50% 55%, rgba(94,231,255,.35), rgba(0,0,0,0) 60%)" }} />
      <Img src={staticFile("3d/t_hero_skin.png")} style={{ position: "absolute", width: 520, height: 924, left: -60, top: -170 }} />
      <div style={{ position: "absolute", left: 22, right: 22, top: 578 }}>
        <div style={{ fontSize: 34, fontWeight: 900 }}>Ksatria Fajar</div>
        <div style={{ fontSize: 20, fontWeight: 600, opacity: 0.7, marginTop: 4 }}>Skin · edisi terbatas</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 14 }}>
          <div style={{ fontSize: 40, fontWeight: 900, color: W.kuning }}>{rupiah(300000)}</div>
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, opacity: 0.65, marginTop: 2 }}>ilustrasi harga</div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 22,
          right: 22,
          bottom: 30,
          height: 74,
          borderRadius: 18,
          background: ditekan ? "#16a34a" : "linear-gradient(90deg,#f59e0b,#fbbf24)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 32,
          fontWeight: 900,
          color: ditekan ? "#fff" : "#1b1200",
          transform: `scale(${getar})`,
        }}
      >
        {ditekan ? (
          <span style={{ display: "flex", alignItems: "center", gap: 10, opacity: Math.min(1, ok * 1.4) }}>
            <Ikon nama="centang" ukuran={38} warna="#fff" tebal={3} /> Berhasil
          </span>
        ) : (
          "BELI"
        )}
      </div>
    </AbsoluteFill>
  );
};

/** Hologram hero skin melayang (tidak bisa dipegang): kebiruan, garis pindai, berkedip; `sentuh` = tangan menembus → glitch. */
export const Hologram: React.FC<{ x: number; y: number; lebar: number; mulai: number; sentuh?: number }> = ({ x, y, lebar, mulai, sentuh = 1e9 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < mulai) return null;
  const p = spring({ frame: f - mulai, fps, config: { damping: 15 } });
  const gl = f >= sentuh && f < sentuh + 14;
  const geser = gl ? (random(`g${f}`) - 0.5) * 40 : 0;
  const kedip = 0.82 + 0.18 * Math.sin(f * 0.9) * (random(`k${Math.floor(f / 3)}`) > 0.85 ? 1 : 0.2);
  const t = (lebar * 16) / 9;
  return (
    <div style={{ position: "absolute", left: x - lebar / 2 + geser, top: y - t / 2 + Math.sin(f / 18) * 10, width: lebar, height: t, opacity: p * kedip }}>
      <div style={{ position: "absolute", left: "20%", right: "20%", bottom: "8%", height: 40, borderRadius: "50%", background: "rgba(94,231,255,.35)", filter: "blur(10px)" }} />
      <Img
        src={staticFile("3d/t_hero_skin.png")}
        style={{ width: lebar, height: t, filter: `drop-shadow(0 0 24px ${W.sian}) saturate(1.3) ${gl ? "hue-rotate(60deg)" : ""}`, mixBlendMode: "screen" }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "repeating-linear-gradient(0deg, rgba(94,231,255,.12) 0 2px, rgba(0,0,0,0) 2px 7px)",
          backgroundPositionY: f * 2,
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
};

/**
 * Hero skin yang terurai jadi piksel (piksel.json = warna kotak 36×64 dari t_hero_skin.png).
 * fase: 0 = gambar utuh, 1 = kotak piksel rapat, 2 = kotak beterbangan ke empat simbol (`tujuan`).
 */
export const PikselHero: React.FC<{ x: number; y: number; lebar: number; pecah: number; terbang: number; tujuan: [number, number][] }> = ({
  x,
  y,
  lebar,
  pecah,
  terbang,
  tujuan,
}) => {
  const f = useCurrentFrame();
  const kol = PIKSEL.kolom;
  const s = lebar / kol;
  const tinggi = s * PIKSEL.baris;
  const pPecah = lin(f, pecah, pecah + 14);
  const kiri = x - lebar / 2;
  const atas = y - tinggi / 2;
  return (
    <>
      <Img
        src={staticFile("3d/t_hero_skin.png")}
        style={{ position: "absolute", width: lebar, height: (lebar * 16) / 9, left: kiri, top: y - (lebar * 16) / 18, opacity: 1 - pPecah }}
      />
      {pPecah > 0
        ? (PIKSEL.titik as [number, number, string][]).map(([c, r, warna], i) => {
            const tj = tujuan[i % tujuan.length];
            const tunda = random(`d${i}`) * 18;
            const q = lin(f, terbang + tunda, terbang + tunda + 26, 0, 1, (v) => v * v * (3 - 2 * v));
            const px = kiri + c * s;
            const py = atas + r * s;
            const tx = tj[0] + (random(`x${i}`) - 0.5) * 60;
            const ty = tj[1] + (random(`y${i}`) - 0.5) * 60;
            const cx = px + (tx - px) * q + Math.sin(q * Math.PI) * (random(`c${i}`) - 0.5) * 300;
            const cy = py + (ty - py) * q;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: cx,
                  top: cy,
                  width: s * (1 - 0.1 * pPecah),
                  height: s * (1 - 0.1 * pPecah),
                  background: warna as string,
                  opacity: pPecah * (1 - lin(q, 0.85, 1)),
                }}
              />
            );
          })
        : null}
    </>
  );
};

/** Batang meter tanpa angka (mis. rasa puas yang menyusut) — kiasan, bukan data. */
export const Meter: React.FC<{ label: string; x: number; y: number; nilai: number; warna?: string; mulai: number }> = ({ label, x, y, nilai, warna = W.kuning, mulai }) => {
  const f = useCurrentFrame();
  if (f < mulai) return null;
  const o = lin(f, mulai, mulai + 8);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 520, transform: "translateX(-50%)", opacity: o, fontFamily: FONT }}>
      <div style={{ color: "#fff", fontWeight: 800, fontSize: 34, marginBottom: 10 }}>{label}</div>
      <div style={{ height: 26, borderRadius: 13, background: "rgba(255,255,255,.18)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${nilai * 100}%`, background: warna, borderRadius: 13 }} />
      </div>
    </div>
  );
};
