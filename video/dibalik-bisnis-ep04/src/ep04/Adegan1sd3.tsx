import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Pil } from "../seri/Grafis";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";
import { FONT, warna } from "../seri/tema";
import { Latar3D, Tokoh3D } from "../seri/Tokoh3D";
import { Cap, Gelembung, Istilah, LabelSimulasi, LatarSelidik, TeksBesar } from "./bagian";
import { klem } from "./bagian2";
import { BilahHP, BIRU_TOKO, hargaPada, type JejakHarga, KilatVS, KoinLaba, Laser, MERAH_TOKO, MODAL, PapanHarga, Stiker, TabelLaba } from "./komponen";
import { adegan } from "./waktu";

/** Label seri di awal. */
const LabelSeri: React.FC<{ sampai: number }> = ({ sampai }) => {
  const frame = useCurrentFrame();
  const o = klem(frame, [0, 10], [0, 1]) * klem(frame, [sampai - 10, sampai], [1, 0]);
  return (
    <div style={{ position: "absolute", left: 80, top: 230, opacity: o, display: "flex", gap: 14, alignItems: "center", fontFamily: FONT, fontWeight: 800, fontSize: 30 }}>
      <span style={{ background: warna.hijauTua, color: "#fff", padding: "8px 16px", borderRadius: 12, letterSpacing: 1 }}>TOKO SUBUR</span>
      <span style={{ color: warna.hijauTua, background: "rgba(255,255,255,.85)", padding: "6px 14px", borderRadius: 10 }}>Di Balik Sebuah Bisnis · Ep 04</span>
    </div>
  );
};

/** Arena: latar luar digelapkan + cahaya panggung. */
const Arena: React.FC<{ children?: React.ReactNode; redup?: number }> = ({ children, redup = 0.45 }) => (
  <AbsoluteFill>
    <Latar3D nama="latar_luar" skala={1.25} zoom={[1, 1.06]} durasi={600} />
    <AbsoluteFill style={{ background: `rgba(10,12,30,${redup})` }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(245,184,46,.18), transparent 60%)" }} />
    {children}
  </AbsoluteFill>
);

// ================================================================ 01 — Hook
export const Adegan1: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan, durasi } = adegan(0);
  const game = t(2); // "Kayak bocil…" → layar game generik
  const bisnis = t(5); // "Di dunia bisnis ternyata sama"
  const kill = t(4);
  const flash = klem(frame, [game - 3, game, game + 6], [0, 1, 0]) + klem(frame, [bisnis - 3, bisnis, bisnis + 6], [0, 1, 0]);
  const merah = klem(frame, [kill + 22, kill + 28], [0, 0.5]) * (frame < bisnis ? 1 : 0);
  const adu = frame < game || frame >= bisnis;
  return (
    <AbsoluteFill>
      {adu ? (
        <Arena redup={frame >= t(8) ? 0.7 : 0.45}>
          {/* dua pemilik toko berhadapan seperti arena game */}
          {frame < t(8) ? <BilahHP x={80} y={300} lebar={390} nama="TOKO MAJU" isi={frame >= bisnis ? klem(frame, [t(6), t(7) + 20], [0.9, 0.35]) : 0.9} warnaBilah="#EF4444" mulai={6} /> : null}
          {frame < t(8) ? <BilahHP x={540} y={300} lebar={390} nama="TOKO JAYA" isi={frame >= bisnis ? klem(frame, [t(6), t(7) + 20], [0.9, 0.35]) : 0.9} warnaBilah="#3B82F6" kanan mulai={6} /> : null}
          <Tokoh3D tokoh="tokoA" pose="lipat_marah" ganti={frame >= bisnis ? { frame: t(7), pose: "tunjuk_marah" } : null} x={260} kaki={1270} tinggi={600} masuk={frame >= bisnis ? bisnis - 10 : -12} kedipGeser={10} />
          <Tokoh3D tokoh="tokoB" pose="lipat_marah" x={790} kaki={1270} tinggi={600} masuk={frame >= bisnis ? bisnis - 6 : -8} kedipGeser={50} />
          {frame < t(8) ? <KilatVS x={525} y={760} mulai={frame >= bisnis ? bisnis : -4} /> : null}
          {frame < game ? (
            <>
              {frame >= t(1) ? <Pil teks="Tujuan awal: cari untung" x={500} y={445} mulai={t(1)} latar="#fff" ukuran={36} /> : null}
              {frame >= t(1) + 18 ? <Cap teks="LUPA?" x={500} y={520} mulai={t(1) + 18} warnaCap={warna.kuning} miring={-6} ukuran={54} /> : null}
            </>
          ) : (
            <>
              {frame >= t(6) && frame < t(8) ? <Gelembung teks="Nggak untung juga gapapa…" x={110} y={430} mulai={t(6)} ukuran={34} /> : null}
              {frame >= t(7) && frame < t(8) ? <Gelembung teks="…asal dia sepi!" x={520} y={560} mulai={t(7)} ukuran={38} ekor="kanan" /> : null}
              {frame >= t(8) ? <TeksBesar baris={["DAGANG", "APA DENDAM?"]} y={340} mulai={t(8)} ukuran={104} getar /> : null}
            </>
          )}
        </Arena>
      ) : (
        /* analogi game GENERIK: bocil ngejar kill sampai masuk menara musuh */
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1E1B4B 0%, #312E81 55%, #1E1B4B 100%)" }}>
          <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.05) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.05) 2px, transparent 2px)", backgroundSize: "90px 90px" }} />
          <Objek3D nama="menara" lebar={560} x={760} y={640} masuk={game - 4} zoom={[1, 1.06]} durasi={90} />
          <Laser dari={[770, 400]} ke={[330, 820]} mulai={t(3) + 6} sampai={kill + 20} />
          <Tokoh3D tokoh="bocil" pose="hp_marah" ganti={{ frame: kill + 22, pose: "kaget_kaget" }} x={300} kaki={1270} tinggi={520} masuk={game - 6} kedipGeser={20} />
          {frame >= t(3) && frame < kill + 22 ? <Pil teks="⚠ Area menara musuh" x={540} y={350} mulai={t(3)} latar={warna.merah} warnaTeks="#fff" ukuran={36} /> : null}
          {frame >= kill && frame < kill + 22 ? <Stiker teks="+1 KILL" x={330} y={520} mulai={kill} latar={warna.hijau} ukuran={64} /> : null}
          {frame >= kill + 22 ? <TeksBesar baris={["KALAH"]} y={290} mulai={kill + 22} ukuran={150} warnaTeks="#F87171" getar /> : null}
          <AbsoluteFill style={{ background: "#7F1D1D", opacity: merah }} />
          <div style={{ position: "absolute", left: 80, top: 236, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: "#C7D2FE", background: "rgba(0,0,0,.3)", padding: "6px 14px", borderRadius: 10 }}>ilustrasi game (generik)</div>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
      <LabelSeri sampai={t(1)} />
      <Subtitle potongan={potongan} />
      <AbsoluteFill style={{ background: "#000", opacity: klem(frame, [durasi - 6, durasi], [0, 0.6]) }} />
    </AbsoluteFill>
  );
};

// ================================================================ 02 — Konflik: perang harga (SIMULASI)
export const Adegan2: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan, durasi } = adegan(1);
  const jejakA: JejakHarga = [[0, 10000], [t(3), 9500], [t(5), 8500]];
  const jejakB: JejakHarga = [[0, 10000], [t(4), 9000]];
  const [ubahA, hA] = hargaPada(jejakA, frame);
  const [ubahB, hB] = hargaPada(jejakB, frame);
  const rame = t(6);
  const pemilik = t(8);
  // antrean pembeli bertambah tiap harga turun
  const antreA = frame >= rame ? 4 : frame >= t(5) ? 3 : frame >= t(3) ? 2 : 1;
  const antreB = frame >= rame ? 4 : frame >= t(4) ? 3 : 1;
  const zoom = interpolate(frame, [pemilik - 4, pemilik + 14], [1, 1.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const Sisi = (x: number, kanan: boolean) => {
    const [ubah, h] = kanan ? [ubahB, hB] : [ubahA, hA];
    const antre = kanan ? antreB : antreA;
    return (
      <>
        <Objek3D nama={kanan ? "warung_jaya" : "warung_maju"} lebar={440} x={x} y={490} masuk={kanan ? 8 : 2} />
        <PapanHarga x={x} y={830} lebar={420} jejak={kanan ? jejakB : jejakA} mulai={t(1) - 6} />
        {frame >= t(2) ? <KoinLaba x={x} y={985} laba={h - MODAL} berubah={ubah} ukuran={54} /> : null}
        {/* antrean pembeli (bertambah) */}
        {[0, 1, 2, 3].map((i) =>
          i < antre ? (
            <Tokoh3D key={i} tokoh={i % 2 ? "pembeli2" : "pembeli"} pose="pegang_mi" x={kanan ? x - 165 + i * 78 : x + 165 - i * 78} kaki={1290 - (i % 2) * 6} tinggi={230} masuk={i === 0 ? 10 : [0, t(3), t(5), rame][i]} kedipGeser={i * 23 + (kanan ? 7 : 0)} style={kanan ? { transform: "scaleX(-1)" } : undefined} />
          ) : null,
        )}
      </>
    );
  };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "50% 60%" }}>
        <Latar3D nama="latar_luar" skala={1.25} zoom={[1.02, 1.08]} durasi={durasi} />
        <AbsoluteFill style={{ background: "rgba(6,26,19,.25)" }} />
        <div style={{ position: "absolute", left: 538, top: 300, width: 4, height: 980, background: "rgba(255,255,255,.55)" }} />
        {Sisi(300, false)}
        {Sisi(780, true)}
        {frame < t(7) ? <Stiker teks="PROMO!" x={300} y={335} mulai={t(3)} latar={MERAH_TOKO} miring={-8} /> : null}
        {frame < t(7) ? <Stiker teks="LEBIH MURAH!" x={790} y={335} mulai={t(4)} latar={BIRU_TOKO} miring={6} ukuran={40} /> : null}
      </AbsoluteFill>
      <LabelSimulasi x={80} y={230} mulai={4} />
      {frame >= t(2) && frame < pemilik ? <Pil teks={`Modal ${"Rp8.000"} / barang`} x={760} y={252} mulai={t(2)} latar="#fff" ukuran={32} /> : null}
      {frame >= t(7) && frame < pemilik ? (
        <>
          <Pil teks="😊 Pelanggan senang" x={300} y={335} mulai={t(7)} latar="#fff" ukuran={32} />
          <Pil teks="😊 Supplier senang" x={780} y={335} mulai={t(7) + 8} latar="#fff" ukuran={32} />
        </>
      ) : null}
      {frame >= pemilik ? (
        <AbsoluteFill style={{ background: `rgba(6,26,19,${klem(frame, [pemilik, pemilik + 8], [0, 1])})` }}>
          <Tokoh3D tokoh="tokoA" pose="bingung_sedih" x={290} kaki={1240} tinggi={470} masuk={pemilik} kedipGeser={5} />
          <Tokoh3D tokoh="tokoB" pose="bingung_sedih" x={790} kaki={1240} tinggi={470} masuk={pemilik + 4} kedipGeser={40} />
          <TeksBesar baris={["Pemilik toko?"]} y={330} mulai={pemilik} ukuran={84} warnaTeks="#fff" />
          {frame >= t(9) ? <Cap teks="KERJA BAKTI" x={540} y={560} mulai={t(9)} warnaCap={warna.kuning} miring={-5} ukuran={78} /> : null}
          {frame >= t(9) + 10 ? <Pil teks="laba per barang tinggal Rp500" x={540} y={680} mulai={t(9) + 10} latar={warna.merah} warnaTeks="#fff" ukuran={34} /> : null}
        </AbsoluteFill>
      ) : null}
      <Subtitle potongan={potongan} />
      <AbsoluteFill style={{ background: "#000", opacity: klem(frame, [durasi - 6, durasi], [0, 0.6]) }} />
    </AbsoluteFill>
  );
};

// ================================================================ 03 — Pengungkapan ilmu
export const Adegan3: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan, durasi } = adegan(2);
  const tabel = t(3);
  const istilah = t(5);
  const banding = t(9);
  return (
    <LatarSelidik>
      {frame < tabel || (frame >= istilah && frame < banding) ? (
        <>
          {/* papan strategi: dua toko di atas papan catur */}
          <Objek3D nama="papan_catur" lebar={frame < tabel ? 980 : 820} x={540} y={frame < tabel ? 720 : 560} masuk={frame < tabel ? 0 : istilah - 4} zoom={[1, 1.1]} durasi={frame < tabel ? tabel : banding - istilah} />
          {frame < tabel && frame >= t(1) ? (
            <>
              <Pil teks="✓ Terbaik buat gue" x={330} y={360} mulai={t(1)} latar={MERAH_TOKO} warnaTeks="#fff" ukuran={32} />
              <Pil teks="✓ Terbaik buat gue" x={760} y={360} mulai={t(1) + 8} latar={BIRU_TOKO} warnaTeks="#fff" ukuran={32} />
            </>
          ) : null}
          {frame >= istilah ? <Istilah label="Dijelaskan lewat" teks="Game Theory" y={880} mulai={t(7)} /> : null}
          {frame >= t(8) ? <Istilah label="Khususnya" teks="Prisoner's Dilemma" y={1050} mulai={t(8)} gelap /> : null}
        </>
      ) : frame < istilah ? (
        <>
          {/* keduanya menurunkan harga → laba per barang menyusut (angka simulasi) */}
          <LabelSimulasi x={80} y={240} mulai={tabel} />
          <div style={{ position: "absolute", left: 80, right: 150, top: 330, fontFamily: FONT, fontWeight: 900, fontSize: 52, color: "#fff", opacity: klem(frame, [tabel, tabel + 8], [0, 1]) }}>
            Dua-duanya turun harga…
          </div>
          <TabelLaba x={90} y={430} lebar={840} baris={[10000, 9500, 9000, 8500, 8000]} mulai={tabel + 6} jarak={10} sorot={frame >= t(4) ? 3 : null} />
          <div style={{ position: "absolute", left: 90, right: 150, top: 1030, fontFamily: FONT, fontWeight: 700, fontSize: 28, color: "#D1FAE5", opacity: klem(frame, [tabel + 50, tabel + 60], [0, 1]) }}>
            Angka simulasi, sebelum biaya operasional.
          </div>
          {frame >= t(4) ? <Cap teks="MERUGIKAN BERDUA" x={510} y={1150} mulai={t(4) + 4} miring={-4} ukuran={56} /> : null}
        </>
      ) : (
        <>
          {/* rasional sendiri-sendiri ≠ terbaik secara keseluruhan */}
          <div style={{ position: "absolute", left: 90, right: 160, top: 300, background: "#fff", borderRadius: 30, padding: "26px 30px", fontFamily: FONT, opacity: klem(frame, [banding, banding + 8], [0, 1]) }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: warna.teksLembut }}>Buat diri sendiri</div>
            <div style={{ fontSize: 44, fontWeight: 900, color: warna.hijauTua, marginTop: 6 }}>Turunkan harga → rebut pelanggan ✓</div>
          </div>
          {frame >= t(10) ? (
            <div style={{ position: "absolute", left: 90, right: 160, top: 640, background: "#FEE2E2", borderRadius: 30, padding: "26px 30px", fontFamily: FONT, opacity: klem(frame, [t(10), t(10) + 8], [0, 1]), transform: `translateY(${(1 - klem(frame, [t(10), t(10) + 10], [0, 1])) * 40}px)` }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: warna.merah }}>Kalau dua-duanya begitu</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: warna.teks, marginTop: 6 }}>Laba per barang tinggal Rp500 ✗</div>
            </div>
          ) : null}
          <TeksBesar baris={["≠"]} y={500} mulai={t(10)} ukuran={110} warnaTeks="#EF4444" />
          {frame >= t(10) + 20 ? <Pil teks="Rasional sendiri ≠ terbaik bersama" x={510} y={1000} mulai={t(10) + 20} latar={warna.kuning} ukuran={36} /> : null}
        </>
      )}
      <Subtitle potongan={potongan} />
      <AbsoluteFill style={{ background: "#000", opacity: klem(frame, [durasi - 6, durasi], [0, 0.6]) }} />
    </LatarSelidik>
  );
};
