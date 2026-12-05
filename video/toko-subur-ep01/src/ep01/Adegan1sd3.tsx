import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { IkonJam, JudulAdegan, KoinRp, Muncul, Panah, Pil } from "../seri/Grafis";
import { Latar3D, Tokoh3D } from "../seri/Tokoh3D";
import { IlustrasiHarga, LabelHarga } from "../seri/LabelHarga";
import { Latar, TandaSeri } from "../seri/Latar";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";
import { FONT, warna } from "../seri/tema";

// ---------------------------------------------------------------- 1 (0–7 dtk)
export const Adegan1: React.FC = () => {
  const frame = useCurrentFrame();
  // "kamera" mendekat ke dua label harga
  const z = interpolate(frame, [95, 140], [1, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <AbsoluteFill>
        <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "80px 330px" }}>
          <Latar3D nama="latar_warung" skala={1.3} durasi={210} />
          <Objek3D nama="dus_tertutup" lebar={400} x={400} y={1060} masuk={-30} lantai={0.3} />
          <Tokoh3D tokoh="pembeli" pose="pegang_mi" x={720} kaki={1190} tinggi={640} kedipGeser={30} />
          {/* melirik dus: tanda tanya */}
          <Muncul mulai={50} dari="skala" style={{ left: 560, top: 520 }}>
            <div style={{ width: 92, height: 92, borderRadius: 46, background: "#fff", boxShadow: "0 10px 24px rgba(0,0,0,.15)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 60, color: warna.hijau }}>
              ?
            </div>
          </Muncul>
          <div style={{ position: "absolute", left: 80, top: 330 }}>
            <LabelHarga judul="1 bungkus" harga={3000} mulai={105} skala={0.72} aksen={warna.kuning} />
          </div>
          <div style={{ position: "absolute", left: 420, top: 330 }}>
            <LabelHarga judul="1 dus · isi 40" harga={100000} catatan="= Rp2.500 per bungkus" mulai={118} skala={0.72} />
          </div>
        </AbsoluteFill>
        <TandaSeri episode="Bagaimana & Mengapa? · Ep 01" />
        <Muncul mulai={105} style={{ left: 80, top: 560 }}>
          <IlustrasiHarga />
        </Muncul>
      </AbsoluteFill>
      <Subtitle
        potongan={[
          { dari: 0, sampai: 2.0, teks: "Pernah nggak kamu bertanya," },
          { dari: 2.0, sampai: 4.2, teks: "kenapa beli mi instan *satu dus*" },
          { dari: 4.2, sampai: 6.3, teks: "bisa lebih murah daripada *beli satu-satu*?" },
          { dari: 6.3, sampai: 8.2, teks: "Padahal, barangnya sama." },
        ]}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2 (7–17 dtk)
export const Adegan2: React.FC = () => (
  <AbsoluteFill>
    <Latar lantai={2000} dinding="#EEF6F1">
      <JudulAdegan baris={["Dari pabrik ke warung,", "setiap langkah ada biayanya."]} ukuran={54} />
      <Objek3D nama="pabrik" lebar={440} x={300} y={640} masuk={6} />
      <Panah a={[470, 600]} b={[640, 700]} mulai={40} lengkung={-0.3} />
      <Objek3D nama="truk" lebar={440} x={720} y={760} masuk={55} masukDari="kiri" />
      <Pil teks="kirim" x={760} y={600} mulai={75} ikon={<KoinRp />} />
      <Panah a={[740, 900]} b={[640, 1010]} mulai={110} lengkung={-0.35} />
      <Objek3D nama="gudang" lebar={440} x={720} y={1080} masuk={125} />
      <Pil teks="simpan" x={800} y={1225} mulai={150} ikon={<KoinRp />} />
      <Panah a={[510, 1100]} b={[420, 1010]} mulai={180} lengkung={0.3} />
      <Objek3D nama="warung" lebar={400} x={290} y={960} masuk={195} />
      <Pil teks="jual" x={260} y={1170} mulai={220} ikon={<KoinRp />} />
    </Latar>
    <Subtitle
      potongan={[
          { dari: 0, sampai: 3.8, teks: "Sebelum sampai ke warung, barang melewati proses *pengiriman*," },
          { dari: 3.8, sampai: 6.3, teks: "*penyimpanan*, dan *penjualan*." },
          { dari: 6.3, sampai: 8.8, teks: "Semua proses itu *membutuhkan biaya*." },
        ]}
    />
  </AbsoluteFill>
);

// ---------------------------------------------------------------- 3 (17–27 dtk)
const LabelJalur: React.FC<{ teks: string; y: number; mulai: number; latar: string }> = ({ teks, y, mulai, latar }) => (
  <Muncul mulai={mulai} dari="kiri" style={{ left: 80, top: y }}>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: "#fff", background: latar, padding: "10px 24px", borderRadius: 16 }}>{teks}</div>
  </Muncul>
);

export const Adegan3: React.FC = () => (
  <AbsoluteFill>
    <Latar lantai={2000} dinding="#EEF6F1">
      {/* jalur atas: dus langsung terjual */}
      <div style={{ position: "absolute", left: 50, right: 50, top: 240, height: 450, borderRadius: 40, background: "rgba(255,255,255,.7)" }} />
      <LabelJalur teks="Jual 1 dus" y={265} mulai={0} latar={warna.hijau} />
      <Objek3D nama="dus_tertutup" lebar={360} x={290} y={500} masuk={8} keluar={46} />
      <Panah a={[460, 500]} b={[600, 500]} mulai={30} lengkung={0} />
      <Tokoh3D tokoh="pedagang" pose="berdiri" ganti={{ frame: 52, pose: "pegang_dus" }} x={770} kaki={640} tinggi={340} kedipGeser={50} anggukMulai={70} />
      <Pil teks="✓ Langsung diserahkan" x={540} y={650} mulai={45} latar={warna.hijauTua} warnaTeks="#fff" ukuran={34} />

      {/* jalur bawah: dijual satuan */}
      <div style={{ position: "absolute", left: 50, right: 50, top: 720, height: 520, borderRadius: 40, background: "rgba(255,255,255,.7)" }} />
      <LabelJalur teks="Jual satuan" y={745} mulai={160} latar={warna.kuning} />
      <Objek3D nama="dus_terbuka" lebar={330} x={230} y={960} masuk={170} />
      <Pil teks="dibuka" x={230} y={1140} mulai={185} ukuran={30} />
      <Panah a={[380, 960]} b={[470, 960]} mulai={200} lengkung={0} tebal={10} />
      <Objek3D nama="rak_kosong" lebar={340} x={590} y={960} masuk={210} />
      <Pil teks="dihitung · ditata" x={590} y={1140} mulai={225} ukuran={30} />
      <Muncul mulai={250} dari="skala" style={{ left: 760, top: 810 }}>
        <IkonJam ukuran={150} mulai={250} />
      </Muncul>
      <Pil teks="menunggu pembeli" x={800} y={1195} mulai={262} ukuran={30} latar={warna.kuning} />
    </Latar>
    <Subtitle
      potongan={[
          { dari: 0, sampai: 2.0, teks: "Kalau satu dus *langsung terjual*," },
          { dari: 2.0, sampai: 5.5, teks: "toko bisa menghemat sebagian *waktu penanganan* barang." },
          { dari: 5.5, sampai: 8.2, teks: "Tapi kalau dijual satuan, barang perlu *ditata*," },
          { dari: 8.2, sampai: 11, teks: "lalu *menunggu pembeli* berikutnya." },
        ]}
    />
  </AbsoluteFill>
);
