import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Pil } from "../seri/Grafis";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";
import { FONT, warna } from "../seri/tema";
import { Tokoh3D } from "../seri/Tokoh3D";
import { Cap, Istilah, LabelSimulasi, LatarSelidik, TeksBesar } from "./bagian";
import { klem } from "./bagian2";
import { CatatanProduk, GridBarang, KartuTanya, LaporanHarian, PanelSimulasi } from "./komponen";
import { adegan } from "./waktu";

const Garis: React.FC<{ teks: React.ReactNode; y: number; mulai: number; ukuran?: number; warnaTeks?: string }> = ({ teks, y, mulai, ukuran = 52, warnaTeks = "#fff" }) => {
  const frame = useCurrentFrame();
  if (frame < mulai) return null;
  const p = klem(frame, [mulai, mulai + 12], [0, 1]);
  return (
    <div style={{ position: "absolute", left: 90, right: 160, top: y, fontFamily: FONT, fontWeight: 900, fontSize: ukuran, lineHeight: 1.15, color: warnaTeks, opacity: p, transform: `translateY(${(1 - p) * 24}px)` }}>
      {teks}
    </div>
  );
};

const tutup = (frame: number, durasi: number) => (
  <AbsoluteFill style={{ background: "#000", opacity: klem(frame, [durasi - 6, durasi], [0, 0.6]) }} />
);

// ================================================================ 04 — Filosofi (gelap, reflektif)
export const Adegan4: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan, durasi } = adegan(3);
  const tujuan = t(5);
  const zoom = interpolate(frame, [0, durasi], [1, 1.08], { easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 70%, #1F2937 0%, #07090F 75%)" }}>
      {frame < tujuan ? (
        <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 70%" }}>
          {/* lampu sorot dari atas */}
          <AbsoluteFill style={{ background: "radial-gradient(ellipse 380px 900px at 300px 900px, rgba(254,243,199,.16), transparent 70%)" }} />
          <Tokoh3D tokoh="tokoA" pose="kertas_sedih" x={300} kaki={1270} tinggi={560} masuk={-10} kedipGeser={12} />
          <LaporanHarian x={540} y={420} lebar={420} mulai={t(1) - 10} jarak={16} />
          {frame >= t(1) ? <Garis teks={<>Takut lihat orang lain <span style={{ color: "#FCA5A5" }}>menang</span>…</>} y={250} mulai={t(1)} ukuran={42} /> : null}
          {frame >= t(2) ? <Garis teks="…daripada diri sendiri kalah." y={310} mulai={t(2)} ukuran={42} warnaTeks="#D1D5DB" /> : null}
          {frame >= t(3) ? <Pil teks="Laba dikorbankan" x={750} y={970} mulai={t(3)} latar={warna.merah} warnaTeks="#fff" ukuran={34} /> : null}
        </AbsoluteFill>
      ) : (
        <>
          <Garis teks="Tujuan buka toko" y={330} mulai={tujuan} ukuran={46} warnaTeks="#9CA3AF" />
          {frame >= t(6) ? (
            <div style={{ position: "absolute", left: 90, top: 410, fontFamily: FONT, fontWeight: 900, fontSize: 64, color: "#6B7280", opacity: klem(frame, [t(6), t(6) + 8], [0, 1]) }}>
              <span style={{ position: "relative" }}>
                bikin toko sebelah bangkrut
                <span style={{ position: "absolute", left: -6, right: -6, top: "52%", height: 8, background: warna.merah, transformOrigin: "left", transform: `scaleX(${klem(frame, [t(6) + 26, t(6) + 36], [0, 1])})` }} />
              </span>
            </div>
          ) : null}
          {frame >= t(7) ? <TeksBesar baris={["TUJUAN LO:", "CARI UANG"]} y={560} mulai={t(7)} ukuran={108} warnaTeks={warna.kuning} /> : null}
          {frame >= t(8) ? <Garis teks={<>Keputusan lo, <span style={{ color: "#86EFAC" }}>bukan</span> keputusan kompetitor.</>} y={900} mulai={t(8)} ukuran={46} /> : null}
          {frame >= t(7) ? <Tokoh3D tokoh="tokoA" pose="kertas_mikir" x={790} kaki={1280} tinggi={300} masuk={t(7) + 4} kedipGeser={30} /> : null}
        </>
      )}
      <Subtitle potongan={potongan} />
      {tutup(frame, durasi)}
    </AbsoluteFill>
  );
};

// ================================================================ 05 — Mekanisme solusi: hitung dulu sebelum turun harga
export const Adegan5: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan, durasi } = adegan(4);
  const banding = t(5);
  const grid = t(7);
  const strategi = t(9);
  const dss = t(11);
  return (
    <LatarSelidik>
      {frame < banding ? (
        <>
          <Tokoh3D tokoh="tokoA" pose="hp_mikir" x={790} kaki={1270} tinggi={360} masuk={0} kedipGeser={8} />
          <Garis teks="Sebelum turun harga, hitung dulu:" y={290} mulai={t(1)} ukuran={46} />
          <KartuTanya no={1} teks="Berapa barang tambahan harus terjual?" y={420} mulai={t(2)} />
          <KartuTanya no={2} teks="Berapa keuntungan yang tersisa?" y={575} mulai={t(3)} />
          <KartuTanya no={3} teks="Biaya operasional masih tertutup?" y={730} mulai={t(4)} />
        </>
      ) : frame < strategi ? (
        <>
          <LabelSimulasi x={80} y={240} mulai={banding} />
          <div style={{ position: "absolute", left: 90, right: 160, top: 330, display: "flex", alignItems: "center", gap: 26, fontFamily: FONT, fontWeight: 900, opacity: klem(frame, [banding, banding + 8], [0, 1]) }}>
            <span style={{ fontSize: 30, color: "#D1FAE5" }}>Laba/barang</span>
            <span style={{ fontSize: 64, color: "#86EFAC" }}>Rp2.000</span>
            <span style={{ fontSize: 52, color: "#fff" }}>→</span>
            <span style={{ fontSize: 64, color: "#FCA5A5", opacity: klem(frame, [t(6), t(6) + 8], [0, 1]) }}>Rp500</span>
          </div>
          {frame >= grid ? (
            <>
              <div style={{ position: "absolute", left: 90, top: 450, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#86EFAC" }}>100 barang × Rp2.000</div>
              <GridBarang x={90} y={500} jumlah={100} kolom={20} sisi={30} celah={6} mulai={grid} durasi={14} warnaKotak="#22C55E" />
              <div style={{ position: "absolute", left: 90, top: 700, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#FCA5A5", opacity: klem(frame, [grid + 18, grid + 24], [0, 1]) }}>400 barang × Rp500</div>
              <GridBarang x={90} y={750} jumlah={400} kolom={40} sisi={12} celah={4} mulai={grid + 20} durasi={36} warnaKotak="#F87171" />
              {frame >= grid + 40 ? <Cap teks="4×" x={890} y={830} mulai={grid + 40} warnaCap={warna.kuning} ukuran={84} miring={-8} /> : null}
            </>
          ) : null}
          {frame >= t(8) ? <Pil teks="Sama-sama Rp200.000 laba kotor" x={510} y={1020} mulai={t(8)} latar={warna.kuning} ukuran={36} /> : null}
          {frame >= t(8) + 10 ? <div style={{ position: "absolute", left: 90, right: 160, top: 1090, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 26, color: "#D1FAE5", opacity: klem(frame, [t(8) + 10, t(8) + 18], [0, 1]) }}>Sebelum biaya operasional</div> : null}
        </>
      ) : frame < dss ? (
        <>
          <Garis teks="Strategi lain, keputusan sendiri:" y={300} mulai={strategi} ukuran={46} />
          {[
            ["⭐", "Bedakan barang & layanan"],
            ["🤝", "Pelayanan yang bikin balik lagi"],
            ["⚙️", "Tekan biaya operasional"],
          ].map(([ikon, teks], i) => {
            const m = strategi + 10 + i * 12;
            if (frame < m) return null;
            const p = klem(frame, [m, m + 10], [0, 1]);
            return (
              <div key={teks} style={{ position: "absolute", left: 110, right: 190, top: 420 + i * 150, background: "#fff", borderRadius: 26, padding: "24px 30px", display: "flex", gap: 22, alignItems: "center", fontFamily: FONT, fontWeight: 900, fontSize: 40, color: warna.teks, opacity: p, transform: `translateX(${(1 - p) * -100}px)` }}>
                <span style={{ fontSize: 48 }}>{ikon}</span>
                {teks}
              </div>
            );
          })}
          {frame >= t(10) ? <Cap teks="BUKAN IKUT PERANG HARGA" x={480} y={970} mulai={t(10)} miring={-4} ukuran={50} /> : null}
          <Tokoh3D tokoh="tokoA" pose="hp_senyum" x={900} kaki={1290} tinggi={210} masuk={strategi + 30} kedipGeser={44} />
        </>
      ) : (
        <>
          <LabelSimulasi x={80} y={240} mulai={dss} />
          <PanelSimulasi x={90} y={320} lebar={810} mulai={dss + 2} sorot={dss + 40} />
          {frame >= t(12) ? <Istilah label="Dikenal sebagai" teks="Decision Support System" y={900} mulai={t(12)} /> : null}
          {frame >= t(12) + 14 ? <div style={{ position: "absolute", left: 90, right: 160, top: 1110, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 28, color: "#D1FAE5", opacity: klem(frame, [t(12) + 14, t(12) + 22], [0, 1]) }}>Alat bantu membandingkan skenario keputusan</div> : null}
        </>
      )}
      <Subtitle potongan={potongan} />
      {tutup(frame, durasi)}
    </LatarSelidik>
  );
};

// ================================================================ 06 — Action trigger + penutup hitam "Komen PRASARA"
export const Adegan6: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, s, potongan, durasi } = adegan(5);
  const tantang = t(3);
  const papan = t(6);
  const hitam = t(8);
  const akhir = s(potongan.length - 1);
  return (
    <AbsoluteFill>
      {frame < hitam ? (
        <LatarSelidik>
          {frame < tantang ? (
            <>
              <LabelSimulasi x={80} y={240} mulai={0} />
              <CatatanProduk x={90} y={320} lebar={820} mulai={4} sorot={t(2)} />
              {frame >= t(1) ? <Pil teks="🔥 Laris banget" x={540} y={760} mulai={t(1)} latar="#fff" ukuran={36} /> : null}
              {frame >= t(2) ? <Pil teks="…tapi laba hampir nol" x={540} y={850} mulai={t(2) + 6} latar={warna.merah} warnaTeks="#fff" ukuran={36} /> : null}
              <Tokoh3D tokoh="tokoA" pose="kaget_kaget" x={540} kaki={1270} tinggi={330} masuk={t(2) + 4} kedipGeser={2} />
            </>
          ) : frame < papan ? (
            <>
              <Garis teks="Jangan-jangan selama ini…" y={330} mulai={tantang} ukuran={48} />
              {frame >= t(4) ? (
                <div style={{ position: "absolute", left: 90, top: 430, fontFamily: FONT, fontWeight: 900, fontSize: 70, color: "#9CA3AF", opacity: klem(frame, [t(4), t(4) + 8], [0, 1]) }}>
                  <span style={{ position: "relative" }}>
                    membangun bisnis?
                    <span style={{ position: "absolute", left: -6, right: -6, top: "52%", height: 8, background: warna.merah, transformOrigin: "left", transform: `scaleX(${klem(frame, [t(5) - 6, t(5) + 4], [0, 1])})` }} />
                  </span>
                </div>
              ) : null}
              {frame >= t(5) ? <Cap teks="KOMPETISI YANG SALAH" x={510} y={680} mulai={t(5)} warnaCap={warna.kuning} miring={-5} ukuran={64} /> : null}
              <Tokoh3D tokoh="tokoA" pose="bingung_sedih" ganti={null} x={300} kaki={1270} tinggi={340} masuk={tantang} kedipGeser={18} />
              <Tokoh3D tokoh="tokoB" pose="bingung_sedih" x={760} kaki={1270} tinggi={340} masuk={tantang + 6} kedipGeser={56} />
            </>
          ) : (
            <>
              <Objek3D nama="papan_catur" lebar={940} x={540} y={640} masuk={papan - 4} zoom={[1.15, 1]} durasi={hitam - papan} />
              {frame >= t(7) ? <Pil teks="Baca permainan lo sendiri" x={510} y={1000} mulai={t(7)} latar={warna.kuning} ukuran={40} /> : null}
            </>
          )}
          <Subtitle potongan={potongan} />
        </LatarSelidik>
      ) : (
        /* potong ke hitam: tipografi saja, tanpa logo, harga, atau promosi aplikasi */
        <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center", fontFamily: FONT }}>
          <div style={{ fontSize: 60, fontWeight: 700, color: "#E5E7EB", letterSpacing: 2, opacity: klem(frame, [hitam + 4, hitam + 14], [0, 1]) }}>Komen</div>
          <div style={{ fontSize: 150, fontWeight: 900, color: "#fff", letterSpacing: 6, marginTop: 10, opacity: klem(frame, [hitam + 14, hitam + 26], [0, 1]), transform: `scale(${interpolate(frame, [hitam + 14, akhir + 60], [1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
            PRASARA
          </div>
          <div style={{ width: klem(frame, [hitam + 26, hitam + 40], [0, 260]), height: 6, background: warna.kuning, borderRadius: 3, marginTop: 24 }} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ background: "#000", opacity: klem(frame, [durasi - 20, durasi], [0, 1]) }} />
    </AbsoluteFill>
  );
};
