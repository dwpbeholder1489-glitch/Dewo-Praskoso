import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Benda, Gelap, Gelembung, Judul, Label, Latar, Sub, TandaSeri, Tokoh } from "./komponen";
import { LayarPrasara } from "./LayarPrasara";
import { AMAN, FONT, W } from "./tema";

/** Pratinjau: satu gambar diam mewakili tiap adegan (urutan naskah). */

// 01 — Hook
const A01 = () => (
  <Gelap>
    <TandaSeri />
    <Judul teks={"MANUSIA EMANG\nMAKHLUK ANEH"} y={330} ukuran={96} />
    <Benda nama="nanas_sombong" x={540} y={800} lebar={720} />
    <Label teks="pesta zaman sekarang" x={AMAN.kiri} y={1180} warna={W.abu} />
    <Sub teks="Kalau hari ini lo dateng ke pesta bawa nanas, paling disuruh bantuin bikin *rujak*." />
  </Gelap>
);

// 02 — Inggris abad ke-18
const A02 = () => (
  <Latar nama="latar_istana" skala={1.08}>
    <Label teks="INGGRIS · ABAD KE-18" x={AMAN.kiri} y={AMAN.atas + 10} warna={W.kuning} />
    <Tokoh nama="nyonya_berdiri_senyum" x={250} kaki={1290} tinggi={600} />
    <Tokoh nama="bangsawan_pamer_senyum" x={800} kaki={1300} tinggi={640} cermin />
    <Sub teks="Selamat, *kasta sosial* lo bisa mendadak naik." />
  </Latar>
);

// 03 — Bukan buat dimakan. Buat PAMER. (momen satir: beku + kata besar)
const A03 = () => (
  <Latar nama="meja_nanas" skala={1.12}>
    <AbsoluteFill style={{ background: "radial-gradient(60% 40% at 50% 45%, rgba(0,0,0,0) 0%, rgba(14,20,36,.65) 100%)" }} />
    <Judul teks="PAMER." y={1040} ukuran={190} warna={W.magenta} miring={-4} />
    <Sub teks="Bukan buat dimakan. Buat *PAMER*." />
  </Latar>
);

// 04 — "WOI! Jangan dimakan!"
const A04 = () => (
  <Latar nama="latar_istana" skala={1.08}>
    <Tokoh nama="tamu_pisau_senyum" x={300} kaki={1300} tinggi={600} />
    <Tokoh nama="bangsawan_tunjuk_marah" x={790} kaki={1300} tinggi={640} />
    <Gelembung teks={"WOI! Jangan dimakan!\nItu harga diri keluarga!"} x={360} y={330} lebar={600} ekor="kanan" teriak />
    <Sub teks="“WOI! Jangan dimakan! Itu *harga diri keluarga*!”" />
  </Latar>
);

// 05 — Budaya flexing sebelum Instagram (grafis)
const A05 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 6, fps, config: { damping: 12 } });
  return (
    <Gelap>
      <div style={{ position: "absolute", left: 210, top: 330, width: 660, height: 900, borderRadius: 60, border: `10px solid ${W.putih}`, background: "#16213B", transform: `rotate(-4deg) scale(${0.8 + 0.2 * p})` }}>
        <div style={{ display: "flex", gap: 18, padding: 30 }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ width: 100, height: 100, borderRadius: 50, border: `6px solid ${i === 0 ? W.magenta : W.abu}`, background: "#22304F" }} />
          ))}
        </div>
        <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 40, color: W.abu, marginTop: 30 }}>STORY · 1712</div>
        <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 30, color: W.magenta, marginTop: 10 }}>fitur belum tersedia</div>
      </div>
      <Benda nama="nanas_sombong" x={540} y={880} lebar={520} putar={-4} />
      <Sub teks="Ternyata budaya *flexing* udah ada jauh sebelum Instagram." />
    </Gelap>
  );
};

// 06 — Dari simbol kekayaan jadi teman sambal kacang
const A06 = () => (
  <Gelap>
    <Label teks="ZAMAN SEKARANG" x={AMAN.kiri} y={AMAN.atas + 10} warna={W.kuning} />
    <Benda nama="gerobak_rujak" x={600} y={860} lebar={900} />
    <Tokoh nama="abang_nanas_senyum" x={230} kaki={1240} tinggi={520} />
    <Judul teks="Karier yang cukup tragis." y={330} ukuran={70} warna={W.putih} />
    <Sub teks="Dari simbol kekayaan menjadi *teman sambal kacang*." />
  </Gelap>
);

// 07 — Konsep: kelangkaan (kartu istilah)
const A07 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 4, fps, config: { damping: 14 } });
  const putar = interpolate(p, [0, 1], [90, 0]);
  return (
    <Gelap>
      <Judul teks={"Nanasnya nggak berubah."} y={300} ukuran={70} />
      <div style={{ position: "absolute", left: 140, right: 140, top: 470, height: 520, borderRadius: 40, background: "#16213B", border: `4px solid ${W.kuning}`, transform: `perspective(1600px) rotateY(${putar}deg)`, padding: 50, boxSizing: "border-box", fontFamily: FONT }}>
        <div style={{ fontSize: 34, fontWeight: 800, color: W.abu, letterSpacing: 2 }}>YANG BERUBAH</div>
        <div style={{ fontSize: 96, fontWeight: 900, color: W.kuning, letterSpacing: -3, lineHeight: 1.05 }}>KELANGKAAN</div>
        <div style={{ fontSize: 40, fontWeight: 600, color: W.putih, marginTop: 24, lineHeight: 1.3 }}>Susah didapat → semua pengen. Semua punya → nggak menarik lagi.</div>
      </div>
      <Benda nama="nanas_sedih" x={540} y={1150} lebar={260} />
      <Sub teks="Yang berubah adalah *kelangkaannya*." />
    </Gelap>
  );
};

// 08 — Pemilik toko nemu produk viral
const A08 = () => (
  <Latar nama="latar_toko" skala={1.06}>
    <Tokoh nama="juragan_kacamata_pamer_senyum" x={380} kaki={1300} tinggi={620} />
    <Benda nama="produk_viral" x={820} y={760} lebar={420} masuk={6} />
    <Label teks="Antre ✓" x={600} y={400} warna={W.kuning} />
    <Label teks="Stok habis ✓" x={600} y={460} warna={W.kuning} />
    <Label teks="Margin gede ✓" x={600} y={520} warna={W.kuning} />
    <Sub teks="Baru jualan seminggu, udah merasa punya insting bisnis *Warren Buffett*." />
  </Latar>
);

// 09 — "Ambil semuanya, Pak!" + pokoknya feeling
const A09 = () => (
  <Latar nama="latar_toko" skala={1.06} gelap={0.35}>
    <Tokoh nama="juragan_tunjuk_senyum" x={360} kaki={1300} tinggi={640} cermin />
    <Gelembung teks="Ambil semuanya, Pak!" x={360} y={340} lebar={560} ekor="kiri" teriak />
    <div style={{ position: "absolute", left: 600, top: 620, fontFamily: FONT, fontWeight: 800, fontSize: 38, color: W.putih, lineHeight: 1.6, background: "rgba(14,20,36,.85)", borderRadius: 28, padding: "24px 32px" }}>
      <div style={{ textDecoration: "line-through", color: W.abu }}>Analisis pasar</div>
      <div style={{ textDecoration: "line-through", color: W.abu }}>Riset permintaan</div>
      <div style={{ color: W.magenta, fontSize: 60, fontWeight: 900 }}>FEELING ✓</div>
    </div>
    <Sub teks="Analisis pasar? Nggak perlu. Pokoknya *feeling*." />
  </Latar>
);

// 10 — Sebulan kemudian: museum kardus
const A10 = () => (
  <Latar nama="gudang_museum" skala={1.05}>
    <Label teks="SEBULAN KEMUDIAN…" x={AMAN.kiri} y={AMAN.atas + 10} warna={W.kuning} />
    <Tokoh nama="juragan_bingung_sedih" x={820} kaki={1310} tinggi={560} />
    <Judul teks={"KURATOR\nMUSEUM"} y={360} ukuran={130} warna={W.magenta} miring={-3} />
    <Sub teks="Lo sekarang *kurator museum* barang viral." />
  </Latar>
);

// 11 — Pengungkapan
const A11 = () => (
  <Gelap>
    <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, top: 380, fontFamily: FONT, textAlign: "center" }}>
      <div style={{ fontSize: 44, fontWeight: 700, color: W.abu }}>Oh, jadi ternyata selama ini…</div>
      <div style={{ fontSize: 96, fontWeight: 900, color: W.putih, marginTop: 70, lineHeight: 1.05 }}>Yang viral <span style={{ color: W.kuning }}>produknya.</span></div>
      <div style={{ fontSize: 96, fontWeight: 900, color: W.putih, marginTop: 30, lineHeight: 1.05 }}>Yang permanen <span style={{ color: W.magenta }}>utangnya.</span></div>
    </div>
    <Benda nama="produk_viral" x={540} y={1130} lebar={300} />
    <Sub teks="Ternyata yang viral produknya. Yang *permanen* utangnya." />
  </Gelap>
);

// 12 — Pertanyaan + layar PRASARA (tiruan berlabel DATA CONTOH)
const A12 = () => (
  <Gelap>
    <Tokoh nama="juragan_hp_mikir" x={250} kaki={1290} tinggi={520} />
    <LayarPrasara x={410} y={270} lebar={500} />
    <Sub teks="Penjualannya masih *tumbuh* atau mulai turun?" />
  </Gelap>
);

// 13 — Penutup
const A13 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - 10, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill style={{ background: "#000", justifyContent: "center", alignItems: "center", fontFamily: FONT }}>
      <div style={{ fontSize: 60, fontWeight: 700, color: W.putih }}>Komen satu kata:</div>
      <div style={{ fontSize: 170, fontWeight: 900, color: W.hijau, letterSpacing: -4, transform: `scale(${0.5 + 0.5 * p})`, marginTop: 20 }}>PRASARA</div>
    </AbsoluteFill>
  );
};

export const ADEGAN: [string, React.FC][] = [
  ["01-hook", A01], ["02-inggris", A02], ["03-pamer", A03], ["04-woi", A04], ["05-flexing", A05], ["06-rujak", A06],
  ["07-kelangkaan", A07], ["08-viral", A08], ["09-feeling", A09], ["10-museum", A10], ["11-utang", A11], ["12-prasara", A12], ["13-penutup", A13],
];
