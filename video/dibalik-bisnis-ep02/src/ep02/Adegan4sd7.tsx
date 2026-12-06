import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Pil } from "../seri/Grafis";
import { ChipCentang, DataContoh, KartuPotong, LayarHP } from "../seri/LayarHP";
import { LogoPrasara } from "../seri/Merek";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";
import { FONT, warna } from "../seri/tema";
import { Latar3D, Tokoh3D } from "../seri/Tokoh3D";
import { Cap, GELAP, Istilah, Jejak, LabelSimulasi, LatarSelidik, Simpul, TeksBesar } from "./bagian";
import { KueMini, klem } from "./bagian2";
import { adegan } from "./waktu";

/** Layar sistem (tangkapan ASLI dari harness, DATA CONTOH) + potongan kartu — sama dengan Ep01. */
const Layar: React.FC<{ gambar: string; potong: string; mulai: number; potongY?: number; potongLebar?: number; potongX?: number }> = ({
  gambar,
  potong,
  mulai,
  potongY = 560,
  potongLebar = 520,
  potongX = 420,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - mulai, fps, config: { damping: 15 } });
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 120}px)` }}>
      <LayarHP gambar={[gambar]} posisi={0} lebar={300} x={290} y={360} miring={-3} />
      <KartuPotong gambar={potong} lebar={potongLebar} x={potongX} y={potongY} mulai={mulai + 14} miring={3} />
      <DataContoh x={720} y={330} />
    </div>
  );
};

// ================================================================ 04 — Solusi sebelum nama sistem
/** Grafik penjualan mingguan (titik riwayat) + proyeksi putus-putus dengan rentang ketidakpastian. */
const RIWAYAT = [22, 30, 41, 50, 46, 38, 30, 24];
const PROYEKSI = [19, 15, 12];
const Proyeksi: React.FC<{ t: (k: number) => number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const X0 = 140;
  const DX = 70;
  const Y0 = 1150;
  const SK = 9; // px per pcs
  const px = (i: number) => X0 + i * DX;
  const py = (v: number) => Y0 - v * SK;
  const garis = klem(frame, [t(2), t(2) + 24], [0, 1]);
  const proy = klem(frame, [t(3), t(3) + 24], [0, 1]);
  const titikTampil = Math.round(klem(frame, [0, t(1) + 10], [0, RIWAYAT.length]));
  const pts = RIWAYAT.map((v, i) => `${px(i)},${py(v)}`).join(" ");
  const n = RIWAYAT.length;
  const atas = [RIWAYAT[n - 1], ...PROYEKSI].map((v, i) => `${px(n - 1 + i)},${py(v + i * 5)}`);
  const bawah = [RIWAYAT[n - 1], ...PROYEKSI].map((v, i) => `${px(n - 1 + i)},${py(Math.max(0, v - i * 5))}`).reverse();
  return (
    <svg style={{ position: "absolute", inset: 0 }} width={1080} height={1920}>
      <line x1={X0 - 30} y1={Y0} x2={px(n + 3)} y2={Y0} stroke="rgba(255,255,255,.4)" strokeWidth={4} />
      {/* rentang ketidakpastian */}
      <polygon points={[...atas, ...bawah].join(" ")} fill="rgba(245,184,46,.25)" opacity={proy} />
      <polyline points={pts} fill="none" stroke="#86EFAC" strokeWidth={10} strokeLinejoin="round" strokeDasharray={2000} strokeDashoffset={2000 * (1 - garis)} />
      <polyline
        points={[RIWAYAT[n - 1], ...PROYEKSI].map((v, i) => `${px(n - 1 + i)},${py(v)}`).join(" ")}
        fill="none"
        stroke={warna.kuning}
        strokeWidth={8}
        strokeDasharray="18 14"
        opacity={proy}
      />
      {RIWAYAT.slice(0, titikTampil).map((v, i) => (
        <circle key={i} cx={px(i)} cy={py(v)} r={14} fill="#fff" stroke="#86EFAC" strokeWidth={6} />
      ))}
      <line x1={px(n - 1)} y1={py(60)} x2={px(n - 1)} y2={Y0} stroke="rgba(255,255,255,.5)" strokeWidth={3} strokeDasharray="8 8" opacity={proy} />
      <text x={px(n - 1) - 16} y={py(60) - 10} textAnchor="end" fill="#D1FAE5" fontFamily={FONT} fontWeight={800} fontSize={26} opacity={proy}>
        sudah terjadi
      </text>
      <text x={px(n - 1) + 16} y={py(60) - 10} fill={warna.kuning} fontFamily={FONT} fontWeight={800} fontSize={26} opacity={proy}>
        perkiraan
      </text>
    </svg>
  );
};

export const Adegan4: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(3);
  const istilah = t(6);
  const layar = t(7);
  const ribuan = t(10);
  // partikel data: dari kasir (kiri bawah) ke grafik
  const partikel = Array.from({ length: 18 }).map((_, i) => {
    const m = 6 + i * 5;
    const p = klem(frame, [m, m + 26], [0, 1]);
    const tx = 140 + (i % 8) * 70;
    const ty = 1150 - RIWAYAT[i % 8] * 9;
    return { p, x: 200 + (tx - 200) * p, y: 1180 + (ty - 1180) * p - Math.sin(p * Math.PI) * 220, m };
  });
  return (
    <AbsoluteFill>
      <LatarSelidik>
        {frame < layar ? (
          <>
            <Objek3D nama="mesin_kasir" lebar={250} x={170} y={1180} masuk={-10} />
            {partikel.map((q, i) => (frame >= q.m && q.p < 1 ? <div key={i} style={{ position: "absolute", left: q.x - 12, top: q.y - 12, width: 24, height: 24, borderRadius: 12, background: "#86EFAC", boxShadow: "0 0 20px #86EFAC" }} /> : null))}
            <Proyeksi t={t} />
            {frame >= t(1) && frame < t(3) ? <Pil teks="Dikumpulin · dibandingin" x={540} y={330} mulai={t(1)} latar="#fff" ukuran={32} /> : null}
            {frame >= t(2) && frame < t(3) ? <Pil teks="Polanya: naik, lalu turun" x={540} y={420} mulai={t(2)} latar="#86EFAC" ukuran={32} /> : null}
            {frame >= t(3) && frame < istilah ? (
              <>
                <Pil teks="▲ kapan naik" x={300} y={330} mulai={t(3)} latar="#86EFAC" ukuran={30} />
                <Pil teks="▼ kapan turun" x={720} y={330} mulai={t(4)} latar="#FCA5A5" ukuran={30} />
                <Pil teks="🛒 kurangi belanja" x={540} y={420} mulai={t(5)} latar={warna.kuning} ukuran={32} />
              </>
            ) : null}
            {frame >= t(3) ? <Pil teks="Perkiraan, bukan kepastian" x={790} y={1240} mulai={t(3) + 10} latar="rgba(255,255,255,.9)" ukuran={24} /> : null}
            <LabelSimulasi x={80} y={230} mulai={0} />
            <Istilah teks="Demand Forecasting" label="Cara ini namanya" y={330} mulai={istilah} />
          </>
        ) : frame < ribuan ? (
          <>
            {/* layar sistem — seperti Ep01 */}
            <Layar gambar="prasara/belanja_saran_y3330.png" potong="prasara/potong-ramalan.png" mulai={layar} potongY={560} potongLebar={600} potongX={380} />
            {frame >= t(8) ? <ChipCentang teks="Dari jejak penjualan lalu" x={360} y={1160} mulai={t(8)} /> : null}
          </>
        ) : (
          <>
            {/* ribuan produk: dihitung satu-satu? */}
            <div style={{ position: "absolute", left: 90, right: 160, top: 300, height: 760, display: "flex", flexWrap: "wrap", gap: 6, alignContent: "flex-start", overflow: "hidden" }}>
              {Array.from({ length: Math.round(klem(frame, [ribuan, ribuan + 40], [6, 160])) }).map((_, i) => (
                <KueMini key={i} w={58} warnaKotak={["#F4A6B4", "#F8D57E", "#C4A8F0", "#93C5FD", "#86EFAC"][i % 5]} />
              ))}
            </div>
            <Tokoh3D tokoh="pemilik" pose="bingung" x={250} kaki={1290} tinggi={330} masuk={ribuan} />
            <div style={{ position: "absolute", left: 470, top: 1090, fontFamily: FONT, fontWeight: 900, fontSize: 70, color: warna.kuning, fontVariantNumeric: "tabular-nums" }}>
              {Math.round(klem(frame, [ribuan, ribuan + 90], [1, 2734]))}…?
            </div>
          </>
        )}
      </LatarSelidik>
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};

// ================================================================ 05 — Plot twist
export const Adegan5: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(4);
  const xray = klem(frame, [0, 24], [0, 1]);
  const alarm = t(4);
  const layar = t(5);
  const istilah = t(6);
  const duaToko = t(7);
  const paham = t(9);
  const asal: [number, number] = [540, 1120];
  const node = { stok: [230, 560] as [number, number], pola: [540, 420] as [number, number], beli: [850, 560] as [number, number] };
  const stok = Math.round(klem(frame, [t(1), t(1) + 20], [48, 47]));
  const bahaya = frame >= alarm && frame < layar;
  return (
    <AbsoluteFill style={{ background: GELAP }}>
      {frame < layar ? (
        <>
          <AbsoluteFill style={{ filter: `saturate(${1 - xray * 0.8}) brightness(${1 - xray * 0.55}) hue-rotate(${xray * 40}deg)` }}>
            <Latar3D nama="latar_warung" skala={1.3} zoom={[1.04, 1]} durasi={layar} />
          </AbsoluteFill>
          <AbsoluteFill style={{ opacity: xray * 0.9, backgroundImage: "linear-gradient(rgba(134,239,172,.12) 2px, transparent 2px), linear-gradient(90deg, rgba(134,239,172,.12) 2px, transparent 2px)", backgroundSize: "60px 60px" }} />
          <Objek3D nama="mesin_kasir" lebar={300} x={asal[0]} y={asal[1]} masuk={-10} />
          <Jejak a={asal} b={node.stok} mulai={t(1)} lengkung={0.15} />
          <Jejak a={asal} b={node.pola} mulai={t(2)} lengkung={0} warnaGaris="#93C5FD" />
          <Jejak a={asal} b={node.beli} mulai={t(3)} lengkung={-0.15} warnaGaris={warna.kuning} />
          <Simpul x={node.stok[0]} y={node.stok[1]} label="STOK" nilai={`${stok} pcs`} mulai={t(1) + 12} warnaSimpul="#3B82F6" />
          <Simpul x={node.pola[0]} y={node.pola[1]} label="POLA JUAL" nilai={frame >= t(2) + 14 ? "diperbarui" : "…"} mulai={t(2) + 12} warnaSimpul="#0EA5E9" />
          <Simpul x={node.beli[0]} y={node.beli[1]} label="PERLU BELI" nilai={frame >= t(3) + 14 ? "hitung ulang" : "…"} mulai={t(3) + 12} warnaSimpul="#D97706" />
          {bahaya ? (
            <>
              <AbsoluteFill style={{ background: "rgba(239,68,68,.18)", opacity: Math.floor(frame / 6) % 2 ? 1 : 0.4 }} />
              <Pil teks="⚠ Penjualan turun tidak biasa" x={540} y={800} mulai={alarm} latar="#EF4444" warnaTeks="#fff" ukuran={34} />
            </>
          ) : null}
          <LabelSimulasi x={80} y={230} mulai={0} />
        </>
      ) : frame < duaToko ? (
        <LatarSelidik>
          <Layar gambar="prasara/tindak-lanjut_stok_menipis.png" potong="prasara/potong-peringatan.png" mulai={layar} potongY={560} potongLebar={580} potongX={400} />
          {frame >= istilah ? <KartuPotong gambar="prasara/potong-skor.png" lebar={440} x={560} y={790} mulai={istilah} miring={-3} /> : null}
          <Istilah teks="Business Intelligence" label="Ini bagian dari" y={1090} mulai={istilah} />
        </LatarSelidik>
      ) : (
        <LatarSelidik>
          {/* dua toko, data sama, keputusan beda */}
          {frame < paham ? (
            <>
              <div style={{ position: "absolute", left: 538, top: 420, width: 4, height: 850, background: "rgba(134,239,172,.35)" }} />
              <div style={{ position: "absolute", left: 80, right: 150, top: 300, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 36, color: "#fff" }}>
                Data sama: <span style={{ color: warna.kuning }}>50 → 30 → 15</span>
              </div>
              <Objek3D nama="warung" lebar={360} x={290} y={620} masuk={duaToko} />
              <Objek3D nama="warung" lebar={360} x={790} y={620} masuk={duaToko + 4} />
              {frame >= t(8) ? <Pil teks="✗ Borong lagi" x={290} y={900} mulai={t(8)} latar="#EF4444" warnaTeks="#fff" ukuran={36} /> : null}
              {frame >= t(8) ? <Pil teks="✓ Kurangi belanja" x={790} y={900} mulai={t(8) + 8} latar={warna.hijau} warnaTeks="#fff" ukuran={36} /> : null}
              <Tokoh3D tokoh="pedagang" pose="pegang_dus" x={290} kaki={1280} tinggi={280} masuk={duaToko + 6} />
              <Tokoh3D tokoh="pedagang2" pose="tunjuk" x={790} kaki={1280} tinggi={280} masuk={duaToko + 10} />
            </>
          ) : (
            <>
              <TeksBesar baris={["PUNYA INFO"]} y={480} mulai={paham} ukuran={100} warnaTeks="#fff" />
              <TeksBesar baris={["≠"]} y={610} mulai={paham + 6} ukuran={130} warnaTeks="#EF4444" />
              <TeksBesar baris={["PAHAM INFO"]} y={770} mulai={t(10)} ukuran={100} />
            </>
          )}
        </LatarSelidik>
      )}
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};

// ================================================================ 06 — Pertanyaan yang lebih besar
export const Adegan6: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(5);
  const mundur = interpolate(frame, [0, t(3) + 20], [1.3, 0.92], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const pusat: [number, number] = [540, 720];
  const titik = [
    { l: "KASIR", x: 230, y: 420, k: 0, w: "#86EFAC" },
    { l: "STOK", x: 850, y: 420, k: 0, w: "#3B82F6" },
    { l: "PEMBELIAN", x: 230, y: 1020, k: 2, w: "#D97706" },
    { l: "KEUANGAN", x: 850, y: 1020, k: 1, w: warna.kuning },
  ];
  const nyatu = frame >= t(3);
  return (
    <AbsoluteFill>
      <LatarSelidik>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${mundur})`, transformOrigin: `${pusat[0]}px ${pusat[1]}px` }}>
          {titik.map((s) => (
            <Jejak key={s.l} a={pusat} b={[s.x, s.y]} mulai={t(s.k) + 4} lengkung={0.1} warnaGaris={s.w} nyala={nyatu ? 1.6 : 1} />
          ))}
          {nyatu
            ? [
                [titik[0], titik[1]],
                [titik[1], titik[3]],
                [titik[3], titik[2]],
                [titik[2], titik[0]],
              ].map(([a, b], i) => <Jejak key={i} a={[a.x, a.y]} b={[b.x, b.y]} mulai={t(3) + i * 4} lengkung={0} warnaGaris="#86EFAC" />)
            : null}
          <Objek3D nama="warung" lebar={420} x={pusat[0]} y={pusat[1]} masuk={-20} />
          {titik.map((s) => (
            <Simpul key={s.l} x={s.x} y={s.y} label={s.l} mulai={t(s.k) + 14} warnaSimpul={s.w} ukuran={0.95} />
          ))}
        </div>
        {frame >= t(1) && frame < t(3) ? <Pil teks="Duitnya?" x={850} y={1180} mulai={t(1)} latar={warna.kuning} ukuran={36} /> : null}
        {nyatu ? <Cap teks="SATU SISTEM?" x={540} y={290} mulai={t(3) + 6} warnaCap={warna.kuning} miring={-3} ukuran={60} /> : null}
      </LatarSelidik>
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};

// ================================================================ 07 — Ending: tantangan buat penonton
const CATATAN = [
  ["Kotak kue viral", "38 pcs"],
  ["Mi instan goreng", "112 pcs"],
  ["Minyak goreng 1 L", "64 pcs"],
  ["Gula 1 kg", "51 pcs"],
  ["Kopi saset", "240 pcs"],
];

export const Adegan7: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { t, s, potongan, durasi } = adegan(6);
  const tanya = [
    { k: 2, teks: "Barang mana yang paling untung?" },
    { k: 3, teks: "Mana yang bikin modal nganggur?" },
    { k: 4, teks: "Kapan harus belanja lagi?" },
  ];
  const sibuk = t(5);
  const otomatis = t(8);
  const komen = t(9); // "Kalau punya sistem kayak gitu, apa yang pertama… Tulis di komentar."
  // Penutup PRASARA (4 potongan tambahan k12–k15) hanya tampil bila rekamannya sudah ada di NASKAH/REKAMAN.
  const adaPrasara = potongan.length >= 16;
  const gede = adaPrasara ? t(12) : Infinity;
  const cta = adaPrasara ? t(14) : Infinity;
  const akhirSuara = s(potongan.length - 1) + 8;
  const kartuAkhir = akhirSuara + 6;
  const pTanya = spring({ frame: frame - kartuAkhir, fps, config: { damping: 16 } });
  const pCta = spring({ frame: frame - kartuAkhir - 45, fps, config: { damping: 14 } });
  const hitam = klem(frame, [durasi - 15, durasi], [0, 1]);
  return (
    <AbsoluteFill>
      {frame < kartuAkhir ? (
        <LatarSelidik>
          {frame < sibuk ? (
            <>
              {/* catatan penjualan 30 hari (simulasi) + tiga pertanyaan */}
              <Tokoh3D tokoh="pemilik" pose="hp" x={190} kaki={1290} tinggi={420} masuk={-20} />
              <div style={{ position: "absolute", left: 360, top: 300, width: 560, background: "#fff", borderRadius: 30, padding: "24px 30px", fontFamily: FONT, boxShadow: "0 20px 50px rgba(0,0,0,.35)", opacity: klem(frame, [t(1), t(1) + 10], [0, 1]) }}>
                <div style={{ fontSize: 30, fontWeight: 900, color: warna.hijauTua }}>Penjualan 30 hari terakhir</div>
                {CATATAN.map(([a, b], i) => (
                  <div key={a} style={{ display: "flex", justifyContent: "space-between", fontSize: 30, fontWeight: 700, color: warna.teks, padding: "10px 0", borderTop: i ? `2px solid ${warna.garis}` : "none", opacity: klem(frame, [t(1) + 6 + i * 4, t(1) + 12 + i * 4], [0, 1]) }}>
                    <span>{a}</span>
                    <span style={{ fontWeight: 900 }}>{b}</span>
                  </div>
                ))}
              </div>
              <LabelSimulasi x={80} y={230} mulai={t(1)} />
              {frame < t(1) ? <Cap teks="TANTANGAN BUAT LO" x={540} y={560} mulai={6} warnaCap={warna.kuning} miring={-4} ukuran={64} /> : null}
              {tanya.map((q, i) =>
                frame >= t(q.k) ? (
                  <div key={q.k} style={{ position: "absolute", left: 360, width: 560, top: 780 + i * 150, opacity: klem(frame, [t(q.k), t(q.k) + 8], [0, 1]), transform: `translateX(${(1 - klem(frame, [t(q.k), t(q.k) + 10], [0, 1])) * 120}px)`, background: warna.kuning, borderRadius: 26, padding: "18px 26px", fontFamily: FONT, fontWeight: 900, fontSize: 34, color: warna.teks }}>
                    {i + 1}. {q.teks}
                  </div>
                ) : null,
              )}
            </>
          ) : frame < otomatis ? (
            <>
              {frame < t(6) ? <TeksBesar baris={["SUSAH", "DIJAWAB?"]} y={520} mulai={sibuk} ukuran={110} warnaTeks={warna.kuning} /> : null}
              {frame >= t(6) ? <TeksBesar baris={["SIBUK", "MENJALANKAN"]} y={380} mulai={t(6)} ukuran={96} warnaTeks="#fff" /> : null}
              <TeksBesar baris={["≠"]} y={640} mulai={t(7)} ukuran={120} warnaTeks="#EF4444" />
              <TeksBesar baris={["MENGENDALIKAN"]} y={800} mulai={t(7) + 6} ukuran={96} />
            </>
          ) : frame < komen ? (
            <>
              {/* jawaban otomatis dari transaksi — layar sistem seperti Ep01 */}
              <LayarHP gambar={["prasara/analisis_p_bulan_lalu.png", "prasara/belanja_saran.png", "prasara/tindak-lanjut_stok_menipis.png"]} posisi={klem(frame, [otomatis + 20, otomatis + 34, otomatis + 54, otomatis + 68], [0, 1, 1, 2])} lebar={380} x={540} y={300} />
              <DataContoh x={720} y={260} />
            </>
          ) : frame < gede ? (
            <>
              {/* tantangan komentar (sesuai rekaman) */}
              <div style={{ position: "absolute", left: 80, right: 150, top: 300, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 52, color: "#fff", opacity: klem(frame, [komen, komen + 8], [0, 1]) }}>Kalau punya sistem kayak gitu…</div>
              {frame >= t(10) ? (
                <div style={{ position: "absolute", left: 80, right: 150, top: 400, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 70, lineHeight: 1.12, letterSpacing: -1, color: warna.kuning, textWrap: "balance", opacity: klem(frame, [t(10), t(10) + 8], [0, 1]), transform: `translateY(${(1 - klem(frame, [t(10), t(10) + 10], [0, 1])) * 30}px)` }}>
                  Apa yang PERTAMA pengen lo ketahui?
                </div>
              ) : null}
              {frame >= t(11) ? (
                <div style={{ position: "absolute", left: 130, right: 200, top: 680, background: "#fff", borderRadius: 34, padding: "26px 32px", fontFamily: FONT, boxShadow: "0 20px 50px rgba(0,0,0,.35)", transform: `scale(${spring({ frame: frame - t(11), fps, config: { damping: 12 } })})` }}>
                  <div style={{ fontSize: 30, fontWeight: 800, color: warna.teksLembut }}>💬 Tulis di komentar</div>
                  <div style={{ marginTop: 14, border: `3px solid ${warna.garis}`, borderRadius: 22, padding: "16px 22px", fontSize: 34, fontWeight: 700, color: warna.teks }}>
                    Pertama, gue pengen tahu…<span style={{ opacity: Math.floor(frame / 15) % 2 ? 0 : 1, color: warna.hijau }}>|</span>
                  </div>
                </div>
              ) : null}
              <Tokoh3D tokoh="pemilik" pose="hp" x={540} kaki={1290} tinggi={330} masuk={komen} />
            </>
          ) : frame < cta ? (
            <>
              <Objek3D nama="pabrik" lebar={420} x={290} y={760} masuk={gede} />
              <Objek3D nama="warung" lebar={420} x={790} y={760} masuk={gede + 10} />
              <div style={{ position: "absolute", left: 290 - 200, top: 560, width: 400, height: 400, opacity: klem(frame, [t(13), t(13) + 8], [0, 1]) }}>
                <svg width={400} height={400}>
                  <line x1={40} y1={40} x2={360} y2={360} stroke="#EF4444" strokeWidth={22} strokeLinecap="round" />
                  <line x1={360} y1={40} x2={40} y2={360} stroke="#EF4444" strokeWidth={22} strokeLinecap="round" />
                </svg>
              </div>
              {frame >= t(13) ? <Pil teks="✓ Usaha kecil juga bisa" x={790} y={1060} mulai={t(13) + 6} latar={warna.hijau} warnaTeks="#fff" ukuran={34} /> : null}
              {frame >= t(13) ? <Pil teks="Harus perusahaan gede?" x={290} y={1060} mulai={t(13)} latar="#fff" ukuran={30} /> : null}
            </>
          ) : (
            <>
              {/* ajakan komentar */}
              <div style={{ position: "absolute", left: 80, right: 150, top: 380, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 70, color: "#fff" }}>Penasaran gimana caranya?</div>
              {frame >= t(15) ? (
                <div style={{ position: "absolute", left: 130, right: 200, top: 640, background: "#fff", borderRadius: 34, padding: "28px 34px", fontFamily: FONT, boxShadow: "0 20px 50px rgba(0,0,0,.35)", transform: `scale(${spring({ frame: frame - t(15), fps, config: { damping: 12 } })})` }}>
                  <div style={{ fontSize: 30, fontWeight: 800, color: warna.teksLembut }}>💬 Komen satu kata:</div>
                  <div style={{ marginTop: 14, display: "flex", justifyContent: "center" }}>
                    <LogoPrasara ukuran={110} />
                  </div>
                </div>
              ) : null}
            </>
          )}
        </LatarSelidik>
      ) : (
        <AbsoluteFill style={{ background: "#061A13" }}>
          <div style={{ position: "absolute", left: 80, right: 150, top: 470, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 72, lineHeight: 1.14, letterSpacing: -1, color: "#fff", textWrap: "balance", opacity: pTanya, transform: `translateY(${(1 - pTanya) * 30}px)` }}>
            Lo yang mengendalikan bisnis, atau <span style={{ color: warna.kuning }}>bisnis yang mengendalikan hidup lo?</span>
          </div>
          <div style={{ position: "absolute", left: 80, right: 150, top: 1000, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 46, color: "#A7F3CB", opacity: pCta, transform: `translateY(${(1 - pCta) * 20}px)` }}>
            {adaPrasara ? (
              <>
                Komen satu kata: <span style={{ color: "#fff", fontWeight: 900 }}>PRASARA</span>
              </>
            ) : (
              "Tulis jawaban lo di komentar"
            )}
          </div>
        </AbsoluteFill>
      )}
      {frame < kartuAkhir ? <Subtitle potongan={potongan} /> : null}
      <AbsoluteFill style={{ background: "#000", opacity: hitam }} />
    </AbsoluteFill>
  );
};

