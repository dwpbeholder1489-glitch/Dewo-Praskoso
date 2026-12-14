import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { AngkaBerhitung } from "../seri/Angka";
import { Pil } from "../seri/Grafis";
import { TandaSeri } from "../seri/Latar";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";
import { FONT, rupiah, warna } from "../seri/tema";
import { Latar3D, Tokoh3D } from "../seri/Tokoh3D";
import { Cap, Gelembung, KacaPembesar, KartuNilai, LabelSimulasi, LatarSelidik, Retak, TeksBesar } from "./bagian";
import { adegan } from "./waktu";

const ep = "Di Balik Sebuah Bisnis · Ep 01";

// ================================================================ 01 — Kas kosong
export const Adegan1: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(0);
  const potong = t(5); // smash cut saat "tagihan datang"
  const beku = t(7); // freeze frame "Ke mana duitnya?"
  const abu = interpolate(frame, [beku, beku + 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const kilat = interpolate(frame, [potong, potong + 5], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // ka-ching berulang saat "kasir bunyi terus"
  const ching = [0, 9, 18].map((d) => t(4) + d);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: `grayscale(${abu * 0.85}) brightness(${1 - abu * 0.35})` }}>
        {frame < potong ? (
          <AbsoluteFill>
            <Latar3D nama="latar_warung" skala={1.3} zoom={[1, 1.06]} durasi={potong} />
            <Objek3D nama="mesin_kasir" lebar={330} x={500} y={1090} masuk={t(3)} lantai={0.3} />
            <Tokoh3D tokoh="pemilik" pose="berdiri" ganti={{ frame: t(2), pose: "bingung" }} x={250} kaki={1250} tinggi={560} masuk={-30} kedipGeser={20} />
            <Tokoh3D tokoh="pembeli2" pose="pegang_mi" x={940} kaki={1160} tinggi={430} masuk={t(3)} kedipGeser={60} />
            <Tokoh3D tokoh="pembeli" pose="pegang_mi" x={760} kaki={1240} tinggi={520} masuk={t(3) - 6} kedipGeser={35} />
            {/* omzet melesat */}
            <div style={{ position: "absolute", left: 80, right: 150, top: 250, fontFamily: FONT }}>
              <div style={{ fontSize: 34, fontWeight: 800, color: warna.hijauTua, background: "rgba(255,255,255,.85)", display: "inline-block", padding: "6px 18px", borderRadius: 12 }}>
                Omzet sebulan ▲
              </div>
              <div style={{ fontSize: 104, fontWeight: 900, color: warna.hijauTua, letterSpacing: -2, lineHeight: 1.05, textShadow: "0 4px 0 rgba(255,255,255,.7)" }}>
                <AngkaBerhitung ke={50000000} mulai={4} durasi={40} />
              </div>
            </div>
            <LabelSimulasi y={440} mulai={10} />
            <Pil teks="Bayar supplier?  Rp0 di tangan" x={540} y={590} mulai={t(1)} latar="#EF4444" warnaTeks="#fff" ukuran={36} />
            <Gelembung teks="Ini bisnis atau sulap?" x={300} y={640} mulai={t(2)} ukuran={36} />
            {ching.map((m, i) => (
              <Pil key={i} teks="KA-CHING!" x={[510, 545, 520][i]} y={940 - i * 70} mulai={m} latar={warna.kuning} ukuran={34} />
            ))}
          </AbsoluteFill>
        ) : (
          <LatarSelidik>
            <Objek3D nama="mesin_kasir" lebar={820} x={540} y={760} masuk={potong - 2} masukDari="skala" zoom={[1, 1.06]} durasi={120} />
            <Objek3D nama="tagihan" lebar={480} x={760} y={1080} masuk={potong + 4} masukDari="kanan" style={{ transform: "rotate(-10deg)" }} />
            <Tokoh3D tokoh="pemilik" pose="kaget" ganti={{ frame: t(6) + 10, pose: "bingung" }} x={250} kaki={1280} tinggi={520} masuk={potong + 8} kedipGeser={10} />
            {frame < beku && ["÷", "×", "−", "?", "%"].map((s, i) => (
              <Pil key={s} teks={s} x={150 + i * 70} y={720 - (i % 2) * 70} mulai={t(6) + i * 4} latar="rgba(255,255,255,.95)" ukuran={44} />
            ))}
            <Cap teks="KAS: HAMPIR KOSONG" x={540} y={330} mulai={potong + 10} warnaCap={warna.kuning} miring={-4} ukuran={54} />
          </LatarSelidik>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#fff", opacity: kilat * (frame >= potong ? 1 : 0) }} />
      {frame >= beku ? <TeksBesar baris={["DUITNYA", "KE MANA?"]} y={420} mulai={beku} ukuran={130} getar latar="rgba(11,42,32,.85)" /> : null}
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};

// ================================================================ 02 — Tersangka pertama
const Barang: React.FC<{ nama: string; label: string; x: number; y: number; lebar: number; mulai: number; dari: number }> = ({ nama, label, x, y, lebar, mulai, dari }) => {
  const frame = useCurrentFrame();
  // koin menyusut dulu, lalu barang muncul ("uang berubah bentuk")
  const k = interpolate(frame, [dari, mulai], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  return (
    <>
      {frame < mulai ? (
        <div
          style={{
            position: "absolute",
            left: x - 70,
            top: y - 70,
            width: 140,
            height: 140,
            borderRadius: 70,
            background: "radial-gradient(circle at 35% 30%, #FDE68A, #D4A017 60%, #92650A)",
            boxShadow: "0 10px 24px rgba(0,0,0,.4)",
            transform: `scale(${k}) rotate(${(1 - k) * 360}deg)`,
            opacity: frame < dari - 20 ? 0 : 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT,
            fontWeight: 900,
            fontSize: 46,
            color: "#5C3D06",
          }}
        >
          Rp
        </div>
      ) : null}
      <Objek3D nama={nama} lebar={lebar} x={x} y={y} masuk={mulai} masukDari="skala" />
      <Pil teks={label} x={x} y={y + lebar * 0.38} mulai={mulai + 6} ukuran={30} latar="#fff" />
    </>
  );
};

export const Adegan2: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(1);
  const rakKeluar = interpolate(frame, [t(3) - 8, t(3)], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tabrak = t(9) + 14;
  const g = frame >= tabrak && frame < tabrak + 12 ? Math.sin((frame - tabrak) * 2.5) * (12 - (frame - tabrak)) : 0;
  const tglMulai = t(7);
  const tanggal = Math.min(31, 6 + Math.max(0, Math.floor((frame - tglMulai) / 2)));
  return (
    <AbsoluteFill>
      <LatarSelidik>
        <TandaSeri episode={ep} />
        {frame < t(3) ? <Cap teks="PLOT TWIST" x={540} y={380} mulai={2} warnaCap={warna.kuning} miring={-6} ukuran={60} /> : null}
        {/* menyisir rak: uang ada "di depan mata" */}
        <div style={{ opacity: rakKeluar }}>
          <Objek3D nama="rak_sembako" lebar={760} x={540} y={880} masuk={t(1) - 10} />
          <KacaPembesar gambar="3d/rak_sembako.png" gx={160} gy={500} glebar={760} dari={[300, 760]} ke={[760, 980]} mulai={t(1)} durasi={t(3) - t(1)} />
          <Pil teks="Duitnya ada… tapi bukan duit" x={540} y={1215} mulai={t(2)} latar={warna.kuning} ukuran={36} />
        </div>
        {/* uang berubah bentuk */}
        {frame < t(8) + 10 ? (
          <>
            <Barang nama="dus_tertutup" label="Kardus mi" x={270} y={700} lebar={430} mulai={t(3) + 6} dari={t(3) - 4} />
            <Barang nama="botol_minyak" label="Minyak goreng" x={790} y={700} lebar={430} mulai={t(4) + 6} dari={t(4) - 4} />
            <Barang nama="nota_kasbon" label="Janji pelanggan" x={500} y={1030} lebar={430} mulai={t(5) + 6} dari={t(5) - 4} />
            <Gelembung teks="“Besok saya bayar, ya.”" x={560} y={940} mulai={t(6)} ukuran={36} />
          </>
        ) : null}
        {/* kalender berlari */}
        {frame >= tglMulai && frame < t(8) ? (
          <>
            <Objek3D nama="kalender_kosong" lebar={600} x={540} y={420} masuk={tglMulai} />
            <div style={{ position: "absolute", left: 552, top: 438, transform: "translate(-50%, -50%)", fontFamily: FONT, fontWeight: 900, fontSize: 120, color: "#14251F", opacity: frame >= tglMulai + 6 ? 1 : 0 }}>{tanggal}</div>
          </>
        ) : null}
        {/* tagihan listrik menabrak tumpukan kardus */}
        {frame >= t(8) ? (
          <AbsoluteFill style={{ background: "rgba(11,42,32,.9)", transform: `translateX(${g}px)` }}>
            <Objek3D nama="tumpukan_dus" lebar={760} x={540} y={820} masuk={t(8)} />
            <Objek3D nama="tagihan_listrik" lebar={420} x={800} y={640} masuk={t(9)} masukDari="kanan" style={{ transform: "rotate(12deg)" }} />
            <Cap teks="MODAL TERTAHAN" x={520} y={1150} mulai={tabrak + 4} />
          </AbsoluteFill>
        ) : null}
      </LatarSelidik>
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};

// ================================================================ 03 — Angka yang menipu mata
const Batang: React.FC<{ y: number; bagian: { n: number; warnaB: string; label: string; mulai: number; arsir?: boolean }[]; skala: number }> = ({ y, bagian, skala }) => {
  const frame = useCurrentFrame();
  let x = 80;
  return (
    <>
      {bagian.map((b, i) => {
        const p = interpolate(frame, [b.mulai, b.mulai + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
        const w = b.n * skala;
        const el = (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: w * p,
              height: 96,
              background: b.arsir ? `repeating-linear-gradient(45deg, ${b.warnaB}, ${b.warnaB} 14px, #FDE68A 14px, #FDE68A 28px)` : b.warnaB,
              borderRadius: 14,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 32,
              color: b.arsir ? warna.teks : "#fff",
              whiteSpace: "nowrap",
              boxShadow: "0 8px 20px rgba(0,0,0,.25)",
            }}
          >
            {p > 0.9 ? b.label : ""}
          </div>
        );
        x += w + 8;
        return el;
      })}
    </>
  );
};

export const Adegan3: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(2);
  const juta = (n: number) => rupiah(n * 1e6);
  const S = 90; // px per juta
  const retak = t(10) + 6;
  const fase2 = t(12);
  const pudar = interpolate(frame, [t(10) - 6, t(10) + 4], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <LatarSelidik>
        <div style={{ opacity: pudar }}>
          <TeksBesar baris={["BEDAH 1 TRANSAKSI"]} y={250} mulai={0} ukuran={62} warnaTeks="#fff" tengah={false} />
          <LabelSimulasi y={335} mulai={4} />
          {/* jalur 1: penjualan = modal + laba kotor */}
          <div style={{ position: "absolute", left: 80, top: 420, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#A7F3CB" }}>Penjualan (omzet)</div>
          <Batang y={465} skala={S} bagian={[{ n: 10, warnaB: "#3B82F6", label: juta(10), mulai: t(1) }]} />
          <div style={{ position: "absolute", left: 80, top: 585, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#A7F3CB" }}>Isinya</div>
          <Batang
            y={630}
            skala={S - 0.8}
            bagian={[
              { n: 8, warnaB: "#64748B", label: "Modal " + juta(8), mulai: t(2) },
              { n: 2, warnaB: warna.hijau, label: "+2 jt", mulai: t(3) },
            ]}
          />
          <Pil teks="Laba kotor Rp2.000.000" x={700} y={765} mulai={t(3)} latar={warna.hijau} warnaTeks="#fff" ukuran={32} />
          {/* jalur 2: uang yang benar-benar masuk */}
          <div style={{ position: "absolute", left: 80, top: 830, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#A7F3CB" }}>Uang yang benar-benar masuk</div>
          <Batang
            y={875}
            skala={S - 0.8}
            bagian={[
              { n: 6, warnaB: warna.hijau, label: "Kas " + juta(6), mulai: t(5) },
              { n: 4, warnaB: warna.kuning, label: "Kasbon 4 jt", mulai: t(4), arsir: true },
            ]}
          />
          {/* modal keluar vs kas masuk */}
          <KartuNilai label="Modal keluar" nilai={juta(8)} x={80} y={1005} lebar={400} mulai={t(6)} aksen="#64748B" />
          <KartuNilai label="Kas masuk" nilai={juta(6)} x={510} y={1005} lebar={400} mulai={t(6) + 6} />
          <Cap teks={"KAS −" + juta(2).replace("Rp", "Rp")} x={510} y={1200} mulai={t(8)} ukuran={54} />
          <Pil teks="…belum biaya operasional" x={540} y={1300} mulai={t(9)} ukuran={30} latar="#fff" />
        </div>
        {/* anggapan keliru dipecah */}
        {frame >= t(10) && frame < fase2 ? (
          <>
            <TeksBesar baris={["OMZET = UANG?"]} y={520} mulai={t(10)} ukuran={86} warnaTeks="#fff" />
            <Retak x={540} y={620} mulai={retak} skala={1.1} />
            <TeksBesar baris={["OMZET ≠ KAS"]} y={720} mulai={t(11)} ukuran={100} warnaTeks={warna.kuning} getar />
          </>
        ) : null}
        {frame >= fase2 ? (
          <AbsoluteFill style={{ background: "rgba(11,42,32,.92)" }}>
            <Tokoh3D tokoh="pemilik" pose="bingung" x={320} kaki={1260} tinggi={620} masuk={fase2} kedipGeser={45} />
            <Gelembung teks="Lacak tiap malam?" x={440} y={560} mulai={t(13) - 6} ekor="kiri" />
            <div style={{ position: "absolute", left: 760, top: 280, width: 150, height: 150, borderRadius: "50%", boxShadow: "-30px 20px 0 0 #FDE68A", transform: "rotate(-20deg)" }} />
          </AbsoluteFill>
        ) : null}
      </LatarSelidik>
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};
