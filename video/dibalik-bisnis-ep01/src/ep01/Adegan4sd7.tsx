import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { AngkaBerhitung } from "../seri/Angka";
import { BungkusKecil, Pil } from "../seri/Grafis";
import { ChipCentang, DataContoh, KartuPotong, LayarHP } from "../seri/LayarHP";
import { LogoTokoSubur } from "../seri/Merek";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";
import { FONT, rupiah, warna } from "../seri/tema";
import { Latar3D, Tokoh3D } from "../seri/Tokoh3D";
import { Cap, GELAP, Istilah, Jejak, LabelSimulasi, LatarSelidik, Simpul, TeksBesar } from "./bagian";
import { adegan } from "./waktu";

/** Layar sistem (tangkapan ASLI, tanpa merek) + label DATA CONTOH. */
const Layar: React.FC<{ gambar: string; potong: string; mulai: number; potongY?: number; keluar?: number | null; potongLebar?: number; potongX?: number }> = ({
  gambar,
  potong,
  mulai,
  potongY = 560,
  keluar = null,
  potongLebar = 520,
  potongX = 420,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 15 } });
  const o = keluar === null ? 1 : interpolate(frame, [keluar, keluar + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, p * 1.4) * o, transform: `translateY(${(1 - p) * 120}px)` }}>
      <LayarHP gambar={[gambar]} posisi={0} lebar={300} x={290} y={360} miring={-3} />
      <KartuPotong gambar={potong} lebar={potongLebar} x={potongX} y={potongY} mulai={mulai + 14} miring={3} />
      <DataContoh x={720} y={330} />
    </div>
  );
};

// ================================================================ 04 — Setiap rupiah punya jejak
export const Adegan4: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(3);
  const xray = interpolate(frame, [0, 24], [0, 1], { extrapolateRight: "clamp" });
  const layar = t(7);
  const tunggu = t(9);
  const kasNilai = interpolate(frame, [t(5), t(5) + 20], [6850000, 6985000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const piutangNilai = interpolate(frame, [t(4), t(4) + 15, t(5), t(5) + 20], [505000, 640000, 640000, 505000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stokNilai = interpolate(frame, [t(3), t(3) + 15], [13, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const asal: [number, number] = [540, 1120];
  const node = { stok: [250, 640] as [number, number], piutang: [540, 500] as [number, number], kas: [830, 640] as [number, number] };
  const nyala = frame >= t(6) && frame < layar ? 1 + Math.sin(frame / 4) * 0.5 : 1;
  const mundur = interpolate(frame, [layar - 10, layar], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: GELAP }}>
      {/* toko menjadi "transparan" (sinar-X) */}
      <AbsoluteFill style={{ filter: `saturate(${1 - xray * 0.8}) brightness(${1 - xray * 0.55}) hue-rotate(${xray * 40}deg)` }}>
        <Latar3D nama="latar_warung" skala={1.3} zoom={[1.04, 1]} durasi={t(7)} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: xray * 0.9,
          backgroundImage: "linear-gradient(rgba(134,239,172,.12) 2px, transparent 2px), linear-gradient(90deg, rgba(134,239,172,.12) 2px, transparent 2px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div style={{ opacity: mundur }}>
        {/* analogi lacak paket */}
        {frame >= t(1) && frame < t(3) ? (
          <div style={{ position: "absolute", left: 120, right: 190, top: 300, background: "#fff", borderRadius: 30, padding: "26px 30px", fontFamily: FONT, boxShadow: "0 20px 50px rgba(0,0,0,.35)" }}>
            <div style={{ fontSize: 30, fontWeight: 800, color: warna.teksLembut }}>{frame < t(2) ? "Lacak paket" : "Lacak modal toko"}</div>
            {(frame < t(2) ? ["Dikemas", "Dikirim", "Sampai"] : ["Jadi barang", "Terjual", "Jadi uang"]).map((s, i) => {
              const on = frame >= (frame < t(2) ? t(1) : t(2)) + 8 + i * 8;
              return (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14, fontSize: 38, fontWeight: 900, color: on ? warna.hijauTua : "#B6C2BC" }}>
                  <span style={{ width: 40, height: 40, borderRadius: 20, background: on ? warna.hijau : "#DCE7E0", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>✓</span>
                  {s}
                </div>
              );
            })}
          </div>
        ) : null}
        {/* satu transaksi bercabang */}
        <Objek3D nama="mesin_kasir" lebar={330} x={asal[0]} y={asal[1]} masuk={t(3) - 10} />
        <Jejak a={[asal[0], asal[1] - 120]} b={[node.stok[0], node.stok[1] + 60]} mulai={t(3)} nyala={nyala} />
        <Simpul x={node.stok[0]} y={node.stok[1]} label="STOK" nilai={`${Math.round(stokNilai)} bks`} mulai={t(3) + 14} warnaSimpul="#3B82F6" />
        <Jejak a={[asal[0], asal[1] - 120]} b={[node.piutang[0], node.piutang[1] + 70]} mulai={t(4)} lengkung={0} warnaGaris={warna.kuning} nyala={nyala} />
        <Simpul x={node.piutang[0]} y={node.piutang[1]} label="PIUTANG" nilai={rupiah(piutangNilai)} mulai={t(4) + 14} warnaSimpul="#D97706" />
        <Jejak a={[asal[0], asal[1] - 120]} b={[node.kas[0], node.kas[1] + 60]} mulai={t(5)} lengkung={-0.2} nyala={nyala} />
        <Simpul x={node.kas[0]} y={node.kas[1]} label="KAS" nilai={rupiah(kasNilai)} mulai={t(5) + 14} />
        {frame >= t(3) ? <LabelSimulasi y={250} mulai={t(3)} /> : null}
        <Pil teks="1 transaksi → 3 catatan" x={540} y={850} mulai={t(6)} latar={warna.kuning} ukuran={38} />
      </div>
      {/* contoh sistem nyata */}
      {frame >= layar && frame < tunggu + 6 ? (
        <>
          <Layar gambar="prasara/kasbon.png" potong="prasara/potong-saldo.png" mulai={layar} keluar={tunggu - 4} potongY={540} />
          <Istilah teks="Sistem manajemen bisnis terintegrasi" y={1050} mulai={t(8)} />
        </>
      ) : null}
      {frame >= tunggu ? (
        <>
          <TeksBesar baris={["TAPI TUNGGU…"]} y={420} mulai={tunggu} ukuran={96} getar />
          <TeksBesar baris={["Sudah terjadi", "→ bakal terjadi?"]} y={640} mulai={t(10)} ukuran={80} warnaTeks="#fff" />
        </>
      ) : null}
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};

// ================================================================ 05 — Masalah dari masa depan
const Grafik: React.FC<{ t: (k: number) => number }> = ({ t }) => {
  const frame = useCurrentFrame();
  // sumbu: hari -3..6 (x), stok 0..24 (y)
  const X0 = 150, X1 = 960, Y0 = 1150, Y1 = 560;
  const hx = (h: number) => X0 + ((h + 3) / 9) * (X1 - X0);
  const sy = (s: number) => Y0 - (s / 24) * (Y0 - Y1);
  const turun = interpolate(frame, [t(1), t(3) + 10], [0, 3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const mundur = interpolate(frame, [t(6) - 4, t(6) + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const kosong = frame >= t(4);
  return (
    <svg style={{ position: "absolute", inset: 0 }} width={1080} height={1920}>
      {/* zona rak kosong (hari 3–5) */}
      {kosong ? <rect x={hx(3)} y={Y1 - 20} width={hx(5) - hx(3)} height={Y0 - Y1 + 20} fill="#EF4444" opacity={0.25} /> : null}
      {kosong ? (
        <text x={(hx(3) + hx(5)) / 2} y={Y1 + 30} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={32} fill="#FCA5A5">
          RAK KOSONG
        </text>
      ) : null}
      {/* sumbu */}
      <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#A7F3CB" strokeWidth={4} />
      {Array.from({ length: 10 }, (_, i) => i - 3).map((h) => (
        <text key={h} x={hx(h)} y={Y0 + 46} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={28} fill={h === 0 ? "#FDE68A" : "#A7F3CB"}>
          {h === 0 ? "kini" : h > 0 ? `+${h}` : h}
        </text>
      ))}
      {/* garis titik pesan = 20 */}
      {mundur > 0 ? (
        <>
          <line x1={X0} y1={sy(20)} x2={X0 + (X1 - X0) * mundur} y2={sy(20)} stroke={warna.kuning} strokeWidth={6} strokeDasharray="18 12" />
          <text x={X0} y={sy(20) - 18} fontFamily="Inter" fontWeight={900} fontSize={32} fill={warna.kuning} opacity={mundur}>
            Titik pesan: 4 × 5 = 20
          </text>
        </>
      ) : null}
      {/* stok masa lalu (dari 20 ke 12) saat mundur */}
      {mundur > 0 ? <polyline points={`${hx(-2)},${sy(20)} ${hx(0)},${sy(12)}`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={8} strokeDasharray="4 14" strokeLinecap="round" /> : null}
      {mundur > 0.6 ? <circle cx={hx(-2)} cy={sy(20)} r={20} fill={warna.kuning} /> : null}
      {/* stok turun 4/hari */}
      <polyline points={`${hx(0)},${sy(12)} ${hx(turun)},${sy(12 - 4 * turun)}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <circle cx={hx(turun)} cy={sy(12 - 4 * turun)} r={16} fill="#fff" />
      {/* kiriman tiba hari ke-5 */}
      {frame >= t(2) ? (
        <>
          <line x1={hx(5)} y1={Y1 - 20} x2={hx(5)} y2={Y0} stroke="#93C5FD" strokeWidth={5} strokeDasharray="10 10" />
          <text x={hx(5) + 12} y={Y0 - 24} textAnchor="start" fontFamily="Inter" fontWeight={900} fontSize={28} fill="#93C5FD">
            kiriman tiba
          </text>
        </>
      ) : null}
    </svg>
  );
};

export const Adegan5: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(4);
  const layar = t(8);
  const sisa = Math.max(0, Math.round(12 - 4 * interpolate(frame, [t(1), t(3) + 10], [0, 3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const rewind = frame >= t(6) - 4 && frame < t(6) + 24;
  return (
    <AbsoluteFill>
      <LatarSelidik>
        {frame < layar ? (
          <>
            {/* 12 bungkus yang menyusut */}
            <div style={{ position: "absolute", left: 80, top: 250, display: "flex", flexWrap: "wrap", width: 560, gap: 8 }}>
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} style={{ opacity: i < sisa ? 1 : 0.15, transform: `scale(${i < sisa ? 1 : 0.8})` }}>
                  <BungkusKecil lebar={80} />
                </div>
              ))}
            </div>
            <div style={{ position: "absolute", left: 680, top: 250, fontFamily: FONT, color: "#fff" }}>
              <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{sisa}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#A7F3CB" }}>bungkus tersisa</div>
            </div>
            <LabelSimulasi y={426} mulai={0} />
            <Pil teks="laku 4 / hari" x={300} y={500} mulai={t(1)} latar="#fff" ukuran={32} />
            <Pil teks="kirim 5 hari" x={720} y={500} mulai={t(2)} latar="#93C5FD" ukuran={32} />
            <Grafik t={t} />
            <Pil teks="Pelanggan pindah ke sebelah" x={540} y={1250} mulai={t(5)} latar="#EF4444" warnaTeks="#fff" ukuran={32} />
            {rewind ? (
              <div style={{ position: "absolute", left: 560, top: 620, fontFamily: FONT, fontWeight: 900, fontSize: 64, color: warna.kuning, opacity: Math.floor(frame / 5) % 2 ? 1 : 0.4 }}>◀◀ MUNDUR</div>
            ) : null}
          </>
        ) : (
          <>
            <Layar gambar="prasara/saran.png" potong="prasara/potong-saran.png" mulai={layar} potongY={520} potongLebar={560} potongX={400} />
            {frame < t(11) ? <ChipCentang teks="Ditandai sebelum habis" x={80} y={1070} mulai={t(10)} /> : null}
            <Istilah label="Prinsipnya" teks="Reorder point (titik pesan ulang)" y={1050} mulai={t(11)} />
            {frame >= t(12) ? <Cap teks="DETEKSI SEBELUM TERLAMBAT" x={540} y={262} mulai={t(12)} warnaCap={warna.kuning} miring={-3} ukuran={50} /> : null}
          </>
        )}
      </LatarSelidik>
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};

// ================================================================ 06 — Bukan cuma alarm
const Alarm: React.FC<{ x: number; y: number; label: string; mulai: number; tenang?: number }> = ({ x, y, label, mulai, tenang = 1e9 }) => {
  const frame = useCurrentFrame();
  const kedip = frame >= mulai && frame < tenang ? (Math.floor((frame - mulai) / 6) % 2 ? 1 : 0.35) : 0.2;
  return (
    <>
      <div style={{ position: "absolute", left: x - 160, top: y - 160, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(239,68,68,.55), transparent 65%)", opacity: frame >= mulai && frame < tenang ? kedip : 0 }} />
      <Objek3D nama="lampu_alarm" lebar={240} x={x} y={y} masuk={mulai - 4} />
      <Pil teks={label} x={x} y={y + 120} mulai={mulai} ukuran={30} latar="#fff" />
    </>
  );
};

export const Adegan6: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(5);
  const urut = t(5);
  const pusing = frame >= t(4) && frame < urut;
  const goyang = pusing ? Math.sin(frame / 3) * 8 : 0;
  const tindakan = [
    { teks: "Beli barang", k: 6 },
    { teks: "Tagih pelanggan", k: 7 },
    { teks: "Periksa transaksi", k: 8 },
  ];
  return (
    <AbsoluteFill>
      <LatarSelidik>
        {frame < urut ? (
          <AbsoluteFill style={{ transform: `rotate(${goyang * 0.15}deg)` }}>
            <Alarm x={270} y={420} label="Stok kritis" mulai={t(1)} />
            <Alarm x={810} y={420} label="Kasbon telat" mulai={t(2)} />
            <Alarm x={540} y={650} label="Tagihan besok" mulai={t(3)} />
            <Tokoh3D tokoh="pemilik" pose="berdiri" ganti={{ frame: t(4), pose: "bingung" }} x={540} kaki={1270} tinggi={380} masuk={t(0)} kedipGeser={5} />
            {pusing ? <Pil teks="PUSING!" x={720} y={950} mulai={t(4)} latar="#EF4444" warnaTeks="#fff" ukuran={40} /> : null}
          </AbsoluteFill>
        ) : (
          <>
            <Pil teks="Business Monitoring" x={540} y={300} mulai={urut} latar={warna.kuning} ukuran={36} />
            {frame < t(9) + 10 ? (
              <>
                <Layar gambar="prasara/tindak.png" potong="prasara/potong-tindak.png" mulai={urut} potongY={380} potongLebar={540} potongX={430} />
                {tindakan.map((a, i) => (
                  <ChipCentang key={a.teks} teks={`${i + 1}. ${a.teks}`} x={500} y={970 + i * 90} mulai={t(a.k)} ikon="info" />
                ))}
              </>
            ) : null}
            {frame >= t(9) ? (
              <AbsoluteFill style={{ background: "rgba(11,42,32,.9)" }}>
                <Pil teks="Decision Support" x={540} y={300} mulai={t(9)} latar={warna.kuning} ukuran={36} />
                <Istilah teks="Decision support system" y={380} mulai={t(9)} />
                <Tokoh3D tokoh="pemilik" pose="berdiri" ganti={{ frame: t(10) + 10, pose: "tunjuk" }} x={320} kaki={1260} tinggi={560} masuk={t(9) + 4} kedipGeser={25} anggukMulai={t(11)} />
                {tindakan.map((a, i) => (
                  <Pil key={a.teks} teks={a.teks} x={760} y={720 + i * 110} mulai={t(10) + i * 5} latar={i === 0 && frame >= t(10) + 24 ? warna.hijau : "#fff"} warnaTeks={i === 0 && frame >= t(10) + 24 ? "#fff" : warna.teks} ukuran={32} />
                ))}
                <Pil teks="Keputusan tetap di tangan pemilik" x={540} y={1110} mulai={t(11)} latar="#fff" ukuran={32} />
              </AbsoluteFill>
            ) : null}
          </>
        )}
      </LatarSelidik>
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};

// ================================================================ 07 — Misteri berikutnya
export const Adegan7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { t, potongan, durasi } = adegan(6);
  const tanya = t(7);
  const mundur = interpolate(frame, [0, t(4)], [1.35, 0.9], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const pusat: [number, number] = [540, 640];
  const titik: { l: string; x: number; y: number; k: number; w?: string }[] = [
    // tata letak: semua simpul di atas kotak istilah (y ≥ 1050) & subtitle — tidak ada yang bertumpuk
    { l: "STOK", x: 210, y: 400, k: 1, w: "#3B82F6" },
    { l: "KAS", x: 870, y: 400, k: 1 },
    { l: "PIUTANG", x: 210, y: 900, k: 2, w: "#D97706" },
    { l: "PELANGGAN", x: 870, y: 900, k: 2, w: "#8B5CF6" },
    { l: "RISIKO", x: 540, y: 290, k: 3, w: "#EF4444" },
  ];
  const tanyaP = spring({ frame: frame - tanya, fps, config: { damping: 16 } });
  const hitam = interpolate(frame, [durasi - 18, durasi], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <LatarSelidik>
        {frame < tanya ? (
          <>
            <div style={{ position: "absolute", inset: 0, transform: `scale(${mundur})`, transformOrigin: `${pusat[0]}px ${pusat[1]}px` }}>
              {titik.map((s) => (
                <Jejak key={s.l} a={pusat} b={[s.x, s.y]} mulai={t(s.k)} lengkung={0.1} warnaGaris={s.w || "#86EFAC"} />
              ))}
              <Objek3D nama="warung" lebar={520} x={pusat[0]} y={pusat[1]} masuk={-20} />
              {titik.map((s) => (
                <Simpul key={s.l} x={s.x} y={s.y} label={s.l} mulai={t(s.k) + 12} warnaSimpul={s.w || warna.hijau} ukuran={0.9} />
              ))}
              {frame >= t(5)
                ? [
                    [130, 650],
                    [950, 650],
                    [540, 960],
                  ].map(([x, y], i) => <Simpul key={i} x={x} y={y} label="?" mulai={t(5) + i * 6} warnaSimpul="#A7F3CB" ukuran={0.7} />)
                : null}
            </div>
            {frame >= t(1) && frame < t(4) ? <KartuPotong gambar="prasara/potong-skor.png" lebar={440} x={320} y={1070} mulai={t(1)} miring={-3} /> : null}
            {frame >= t(1) && frame < t(4) ? <DataContoh x={620} y={1020} /> : null}
            <Istilah teks="Business intelligence" y={1080} mulai={t(4)} />
          </>
        ) : (
          <AbsoluteFill style={{ background: "#061A13" }}>
            <div
              style={{
                position: "absolute",
                left: 80,
                right: 150,
                top: 560,
                opacity: tanyaP,
                transform: `translateY(${(1 - tanyaP) * 30}px)`,
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: 74,
                lineHeight: 1.12,
                color: "#fff",
                textAlign: "center",
                letterSpacing: -1,
              }}
            >
              Masalah apa yang paling pengin kamu{" "}
              <span style={{ color: warna.kuning }}>deteksi sebelum terlambat?</span>
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 1060, display: "flex", justifyContent: "center", opacity: tanyaP * 0.9 }}>
              <LogoTokoSubur lebar={300} />
            </div>
          </AbsoluteFill>
        )}
      </LatarSelidik>
      {frame < tanya ? <Subtitle potongan={potongan.slice(0, 7)} /> : null}
      <AbsoluteFill style={{ background: "#000", opacity: hitam }} />
    </AbsoluteFill>
  );
};

export { AngkaBerhitung };
