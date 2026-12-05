import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { IkonJam, JudulAdegan, KoinRp, Muncul, Panah, Pil } from "../seri/Grafis";
import { Karakter } from "../seri/Karakter";
import { IlustrasiHarga, LabelHarga } from "../seri/LabelHarga";
import { Latar, TandaSeri } from "../seri/Latar";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";
import { FONT, warna } from "../seri/tema";

/** Bungkus mi kecil dalam koordinat SVG karakter (untuk prop `pegang`). */
const PegangBungkus = (
  <g transform="rotate(-18) translate(-45 -10)">
    <rect width={90} height={62} rx={13} fill={warna.hijau} />
    <rect x={18} y={14} width={54} height={33} rx={6} fill="#F3E7CC" />
    <text x={45} y={37} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill={warna.hijauTua}>
      MI
    </text>
  </g>
);

// ---------------------------------------------------------------- 1 (0–7 dtk)
export const Adegan1: React.FC = () => {
  const frame = useCurrentFrame();
  // "kamera" mendekat ke dua label harga
  const z = interpolate(frame, [95, 140], [1, 1.28], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Latar lantai={1150}>
        <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "80px 330px" }}>
          <Objek3D nama="rak_sembako" lebar={760} x={330} y={760} masuk={-30} lantai={0.4} />
          <Objek3D nama="dus_tertutup" lebar={430} x={690} y={1040} masuk={-30} lantai={0.3} />
          <Karakter
            peran="pelanggan"
            rambut="jilbab"
            tinggi={720}
            arah={-1}
            baju="#E8833A"
            senyum="kecil"
            pegang={PegangBungkus}
            kedipGeser={30}
            style={{ position: "absolute", left: 610, top: 470 }}
          />
          {/* melirik dus: tanda tanya */}
          <Muncul mulai={50} dari="skala" style={{ left: 640, top: 410 }}>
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
        <Muncul mulai={105} style={{ left: 80, top: 1180 }}>
          <IlustrasiHarga />
        </Muncul>
      </Latar>
      <Subtitle
        potongan={[
          { dari: 0, sampai: 3.6, teks: "Pernah nggak kamu bertanya, kenapa beli mi instan *satu dus*" },
          { dari: 3.6, sampai: 7, teks: "bisa lebih murah daripada *beli satu-satu*? Padahal barangnya sama." },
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
        { dari: 0, sampai: 4.4, teks: "Sebelum sampai ke warung, barang melewati proses *pengiriman*," },
        { dari: 4.4, sampai: 7.4, teks: "*penyimpanan*, dan *penjualan*." },
        { dari: 7.4, sampai: 10, teks: "Semua proses itu *membutuhkan biaya*." },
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
      <Objek3D nama="dus_tertutup" lebar={360} x={290} y={500} masuk={8} />
      <Panah a={[460, 500]} b={[600, 500]} mulai={30} lengkung={0} />
      <Karakter peran="pedagang" rambut="pendek" tinggi={400} kedipGeser={50} senyum="lebar" anggukMulai={60} style={{ position: "absolute", left: 650, top: 280 }} />
      <Pil teks="✓ Langsung diserahkan" x={540} y={650} mulai={45} latar={warna.hijauTua} warnaTeks="#fff" ukuran={34} />

      {/* jalur bawah: dijual satuan */}
      <div style={{ position: "absolute", left: 50, right: 50, top: 720, height: 520, borderRadius: 40, background: "rgba(255,255,255,.7)" }} />
      <LabelJalur teks="Jual satuan" y={745} mulai={80} latar={warna.kuning} />
      <Objek3D nama="dus_terbuka" lebar={330} x={230} y={960} masuk={90} />
      <Pil teks="dibuka" x={230} y={1140} mulai={105} ukuran={30} />
      <Panah a={[380, 960]} b={[470, 960]} mulai={120} lengkung={0} tebal={10} />
      <Objek3D nama="rak_kosong" lebar={340} x={590} y={960} masuk={130} />
      <Pil teks="dihitung · ditata" x={590} y={1140} mulai={145} ukuran={30} />
      <Muncul mulai={175} dari="skala" style={{ left: 760, top: 810 }}>
        <IkonJam ukuran={150} mulai={175} />
      </Muncul>
      <Pil teks="menunggu pembeli" x={800} y={1195} mulai={190} ukuran={30} latar={warna.kuning} />
    </Latar>
    <Subtitle
      potongan={[
        { dari: 0, sampai: 2.6, teks: "Kalau satu dus *langsung terjual*," },
        { dari: 2.6, sampai: 5.2, teks: "toko bisa menghemat sebagian *waktu penanganan* barang." },
        { dari: 5.2, sampai: 7.4, teks: "Tapi kalau dijual satuan, barang perlu *ditata*" },
        { dari: 7.4, sampai: 10, teks: "dan *menunggu pembeli* berikutnya." },
      ]}
    />
  </AbsoluteFill>
);
