import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame, Easing } from "remotion";
import { ChipCentang, DataContoh, KartuPotong, LayarHP } from "../seri/LayarHP";
import { Subtitle } from "../seri/Subtitle";
import { FONT, warna } from "../seri/tema";

/**
 * Adegan 8 (9,6 detik): layar ASLI PRASARA bergaya motion graphic — sengaja diperlihatkan SEBAGIAN
 * (judul berupa pertanyaan, sebagian layar dibuat buram) agar penonton penasaran.
 * HP kecil di tengah, isi bergeser antar 3 layar; potongan kartu asli ditarik keluar & melayang.
 * Semua gambar = tangkapan harness prasara-layar (kode asli + DATA CONTOH toko fiktif).
 */
const SLIDE = 96; // 3,2 detik per layar (adegan 9,6 dtk mengikuti narasi)
const GANTI = 16; // lama transisi geser

const layar = [
  {
    gambar: "prasara/barang.png",
    potong: "prasara/potong-mi.png",
    judul: ["1 dus = 40 bungkus,", "stoknya dihitung sendiri?"],
    chip: "Satuan dus ↔ bungkus",
    tirai: 0.62,
    kartuY: 540,
  },
  {
    gambar: "prasara/kas.png",
    potong: "prasara/potong-kas.png",
    judul: ["Kas, bank, kasbon…", "dipisah otomatis?"],
    chip: "Kas · bank · utang",
    tirai: 0.5,
    kartuY: 620,
  },
  {
    gambar: "prasara/analisis.png",
    potong: "prasara/potong-tren.png",
    judul: ["Untung bulan ini…", "naik atau turun?"],
    chip: "Omzet & laba per bulan",
    tirai: 0.4,
    kartuY: 530,
  },
];

const Latar8: React.FC = () => (
  <AbsoluteFill style={{ background: "#F2F8F4", overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "linear-gradient(rgba(6,78,59,.05) 2px, transparent 2px), linear-gradient(90deg, rgba(6,78,59,.05) 2px, transparent 2px)",
        backgroundSize: "72px 72px",
      }}
    />
    <div style={{ position: "absolute", width: 900, height: 900, left: -380, top: 820, borderRadius: "50%", background: "radial-gradient(circle, rgba(21,128,61,.18), transparent 65%)" }} />
    <div style={{ position: "absolute", width: 800, height: 800, right: -320, top: 120, borderRadius: "50%", background: "radial-gradient(circle, rgba(245,184,46,.16), transparent 65%)" }} />
  </AbsoluteFill>
);

const Judul: React.FC<{ baris: string[] }> = ({ baris }) => {
  const frame = useCurrentFrame();
  const masuk = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const keluar = interpolate(frame, [SLIDE - 10, SLIDE], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 150,
        top: 260,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: 66,
        lineHeight: 1.12,
        letterSpacing: -1,
        color: warna.teks,
        opacity: masuk * keluar,
        transform: `translateY(${(1 - masuk) * 30}px)`,
      }}
    >
      <div>{baris[0]}</div>
      <div style={{ color: warna.hijau }}>{baris[1]}</div>
    </div>
  );
};

export const Adegan8: React.FC = () => {
  const frame = useCurrentFrame();
  // Posisi carousel: diam 0 → geser ke 1 → diam → geser ke 2.
  const posisi = interpolate(
    frame,
    [SLIDE - GANTI, SLIDE, 2 * SLIDE - GANTI, 2 * SLIDE],
    [0, 1, 1, 2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) },
  );
  const lokal = frame % SLIDE;
  const gulir = interpolate(lokal, [20, SLIDE - GANTI], [0, 120], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const hpMasuk = interpolate(frame, [0, 18], [80, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <Latar8 />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${hpMasuk}px)`, opacity: interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" }) }}>
        <LayarHP gambar={layar.map((l) => l.gambar)} posisi={posisi} gulir={gulir} lebar={360} x={320} y={450} miring={-2} tirai={{ dari: 0.42, tingkat: interpolate(frame, [24, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
      </div>
      {layar.map((l, i) => (
        <Sequence key={l.gambar} from={i * SLIDE} durationInFrames={SLIDE} layout="none">
          <Judul baris={l.judul} />
          <Keluar>
            <KartuPotong gambar={l.potong} lebar={i === 2 ? 440 : 500} x={i === 2 ? 470 : 420} y={l.kartuY} mulai={22} miring={i % 2 ? 3 : -3} tirai={{ dari: l.tirai, mulai: 52 }} />
            <ChipCentang teks={l.chip} x={80} y={1140} mulai={40} ikon="tanya" />
          </Keluar>
        </Sequence>
      ))}
      <DataContoh x={730} y={430} />
      <Subtitle
        potongan={[
          { dari: 0, sampai: 2.3, teks: "Karena menjalankan usaha bukan cuma soal *membeli murah*" },
          { dari: 2.3, sampai: 4.6, teks: "dan menjual lebih mahal," },
          { dari: 4.6, sampai: 7.4, teks: "tetapi juga tentang bagaimana kamu mengelola *stok*," },
          { dari: 7.4, sampai: 9.6, teks: "*keuangan*, dan *keuntungan*." },
        ]}
        ukuran={50}
      />
    </AbsoluteFill>
  );
};

/** Memudarkan elemen slide di akhir durasinya. */
const Keluar: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [SLIDE - 12, SLIDE], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
