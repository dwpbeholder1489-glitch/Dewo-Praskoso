import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Pil } from "../seri/Grafis";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";
import { FONT, warna } from "../seri/tema";
import { Latar3D, Tokoh3D } from "../seri/Tokoh3D";
import { Cap, LabelSimulasi, LatarSelidik, TeksBesar } from "./bagian";
import { BERITA, HPBesar, KartuSumber, KueMini, LabelBerita, Notif, TokohJalan, klem } from "./bagian2";
import { adegan } from "./waktu";

/** Label seri di awal (satu-satunya tempat nama TOKO SUBUR). */
const LabelSeri: React.FC<{ sampai: number }> = ({ sampai }) => {
  const frame = useCurrentFrame();
  const o = klem(frame, [0, 10], [0, 1]) * klem(frame, [sampai - 10, sampai], [1, 0]);
  return (
    <div style={{ position: "absolute", left: 80, top: 230, opacity: o, display: "flex", gap: 14, alignItems: "center", fontFamily: FONT, fontWeight: 800, fontSize: 30 }}>
      <span style={{ background: warna.hijauTua, color: "#fff", padding: "8px 16px", borderRadius: 12, letterSpacing: 1 }}>TOKO SUBUR</span>
      <span style={{ color: warna.hijauTua, background: "rgba(255,255,255,.85)", padding: "6px 14px", borderRadius: 10 }}>Di Balik Sebuah Bisnis · Ep 02</span>
    </div>
  );
};

// ================================================================ 01 — Hook
export const Adegan1: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan, durasi } = adegan(0);
  const berita = t(4); // "Coba lihat berita ini"
  const swipe = t(7); // Desember
  const tembus = t(8); // "Semua berlomba ngejar cuan" → kamera menembus layar
  const tanya = t(9);
  // HP berita: muncul membesar, swipe, lalu membesar penuh (kamera menembus layar)
  const masukHP = interpolate(frame, [berita - 4, berita + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const geser = interpolate(frame, [swipe - 6, swipe + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const zoomTembus = interpolate(frame, [tembus - 8, tembus + 6], [1, 5], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const putih = klem(frame, [tembus - 2, tembus + 4, tembus + 10], [0, 1, 0]);
  const LEBAR = 560;
  const TINGGI = 860;
  return (
    <AbsoluteFill>
      {frame < tembus + 4 ? (
        <AbsoluteFill>
          {/* miniatur toko: tokoh scroll HP, orang mulai berdatangan karena viral */}
          <Latar3D nama="latar_warung" skala={1.3} zoom={[1, 1.08]} durasi={berita} />
          {frame < berita + 12 ? (
            <>
              <Tokoh3D tokoh="pemilik" pose="hp" x={300} kaki={1260} tinggi={560} masuk={-30} kedipGeser={10} />
              <Objek3D nama="kotak_kue" lebar={300} x={760} y={980} masuk={t(1)} lantai={0.25} />
              {frame >= t(2) ? <Pil teks="🔥 MASUK FYP" x={760} y={800} mulai={t(2)} latar={warna.kuning} ukuran={34} /> : null}
              {[0, 1, 2, 3, 4].map((i) => (
                <Notif key={i} teks={["Pengen beli!", "Restock kapan?", "Masih ada?", "Mau 2!", "Jual juga ah"][i]} x={[700, 860, 640, 820, 700][i]} y={[620, 540, 470, 400, 330][i]} mulai={t(2) + i * 7} />
              ))}
              <TokohJalan tokoh="pedagang2" pose="pegang_dus" dari={1300} ke={900} kaki={1270} tinggi={470} mulai={t(3)} durasi={24} geser={30} />
            </>
          ) : null}
          {/* HP berita (BERITA NYATA) */}
          {frame >= berita - 4 ? (
            <AbsoluteFill style={{ background: `rgba(6,26,19,${0.75 * masukHP})` }}>
              <div style={{ position: "absolute", inset: 0, transform: `scale(${(0.6 + 0.4 * masukHP) * zoomTembus})`, transformOrigin: "540px 760px", opacity: masukHP }}>
                <HPBesar lebar={LEBAR} tinggi={TINGGI} x={540} y={330} geser={geser} a={<KartuSumber b={BERITA.a} lebar={LEBAR} />} b={<KartuSumber b={BERITA.b} lebar={LEBAR} />} />
                {/* sorotan DI LUAR teks: kurung hijau di sisi kartu */}
                <div style={{ position: "absolute", left: 210, top: 470, width: 14, height: 300, borderRadius: 7, background: "#86EFAC", opacity: klem(frame, [berita + 14, berita + 22], [0, 1]) }} />
              </div>
              {frame < tembus - 8 ? <LabelBerita x={80} y={250} mulai={berita + 4} /> : null}
              {frame < tembus - 8 ? (
                <div style={{ position: "absolute", left: 0, right: 0, top: 1260, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 40, color: warna.kuning, opacity: masukHP }}>
                  {frame < swipe ? "Awal April 2026" : "Desember 2026"}
                </div>
              ) : null}
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
      ) : (
        /* kerumunan mengejar produk viral */
        <LatarSelidik>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(134,239,172,.18), transparent 70%)" }} />
          <div style={{ position: "absolute", left: 870 - 260, top: 440, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(245,184,46,.55), transparent 65%)" }} />
          <Objek3D nama="kotak_kue" lebar={380} x={870} y={700} masuk={tembus} zoom={[1, 1.12]} durasi={80} />
          <Pil teks="🔥 VIRAL" x={870} y={500} mulai={tembus + 6} latar={warna.kuning} ukuran={34} />
          {(
            [
              ["pembeli", "hp", 1000, 0, 560],
              ["pedagang", "hp", 1110, 6, 400],
              ["pembeli2", "hp", 1040, 12, 250],
              ["pedagang2", "pegang_dus", 1200, 3, 640],
              ["pemilik", "hp", 1280, 9, 330],
            ] as const
          ).map(([tk, ps, kaki, g, ke], i) => (
            <TokohJalan key={i} tokoh={tk} pose={ps} dari={-200 - i * 80} ke={ke} kaki={kaki} tinggi={300 + (kaki - 1000) * 0.9} mulai={tembus + g} durasi={50} geser={g * 7} />
          ))}
          <Cap teks="SEMUA NGEJAR CUAN" x={500} y={330} mulai={tembus + 10} warnaCap={warna.kuning} miring={-4} ukuran={58} />
          {frame >= tanya ? (
            <AbsoluteFill style={{ background: `rgba(6,26,19,${klem(frame, [t(10) - 4, t(10) + 4], [0, 0.78])})` }}>
              <TeksBesar baris={["SIAPA UNTUNG", "DARI SIAPA?"]} y={560} mulai={t(10)} ukuran={110} getar />
            </AbsoluteFill>
          ) : null}
        </LatarSelidik>
      )}
      <AbsoluteFill style={{ background: "#fff", opacity: putih }} />
      <LabelSeri sampai={t(2)} />
      <Subtitle potongan={potongan} />
      <AbsoluteFill style={{ background: "#000", opacity: klem(frame, [durasi - 6, durasi], [0, 0.6]) }} />
    </AbsoluteFill>
  );
};

// ================================================================ 02 — Realitas di balik tren (SIMULASI)
const MINGGU = [
  // [terjual A, terjual B] per minggu — angka simulasi
  [120, 70],
  [40, 30],
  [5, 0],
  [2, 0],
];

const Sisi: React.FC<{ x: number; nama: string; stok: number; sisa: number; aktif: boolean; tokoh: "pedagang" | "pedagang2"; pose: string; ganti?: { frame: number; pose: string } | null }> = ({
  x,
  nama,
  stok,
  sisa,
  aktif,
  tokoh,
  pose,
  ganti,
}) => {
  const tumpuk = Math.ceil(sisa / 50); // 1 ikon = ±50 pcs
  return (
    <>
      <div style={{ position: "absolute", left: x - 230, top: 420, width: 460, textAlign: "center", fontFamily: FONT }}>
        <div style={{ fontSize: 34, fontWeight: 900, color: "#A7F3CB", letterSpacing: 1 }}>{nama}</div>
        <div style={{ fontSize: 30, fontWeight: 700, color: "#D1FAE5" }}>kulakan {stok} pcs</div>
        <div style={{ fontSize: 92, fontWeight: 900, color: aktif ? "#fff" : warna.kuning, lineHeight: 1.05, fontVariantNumeric: "tabular-nums" }}>{sisa}</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: "#D1FAE5" }}>sisa di gudang</div>
      </div>
      <div style={{ position: "absolute", left: x - 210, top: 760, width: 420, height: 180, display: "flex", flexWrap: "wrap-reverse", alignContent: "flex-start", justifyContent: "center", gap: 4 }}>
        {Array.from({ length: tumpuk }).map((_, i) => (
          <KueMini key={i} w={78} warnaKotak={["#F4A6B4", "#F8D57E", "#C4A8F0"][i % 3]} />
        ))}
      </div>
      <Tokoh3D tokoh={tokoh} pose={pose} ganti={ganti ?? null} x={x} kaki={1290} tinggi={300} masuk={-20} kedipGeser={x} />
    </>
  );
};

export const Adegan2: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(1);
  // minggu berjalan: 1 di t(3), 2 di tengah, 3 di t(4), 4 di t(6)
  const mingguMulai = [t(3), Math.round((t(3) + t(4)) / 2), t(4), t(6)];
  const m = mingguMulai.filter((f) => frame >= f).length; // 0..4
  const jual = (sisi: 0 | 1) =>
    mingguMulai.reduce((s, f, i) => s + MINGGU[i][sisi] * klem(frame, [f, f + 20], [0, 1]), 0);
  const sisaA = Math.round(500 - jual(0));
  const sisaB = Math.round(100 - jual(1));
  const redup = frame >= t(4) ? 0.35 : 1;
  return (
    <AbsoluteFill>
      <LatarSelidik>
        {/* garis pembagi split screen */}
        <div style={{ position: "absolute", left: 538, top: 400, width: 4, height: 900, background: "rgba(134,239,172,.35)" }} />
        {/* kalender minggu */}
        <div style={{ position: "absolute", left: 80, right: 150, top: 290, display: "flex", gap: 14, justifyContent: "center", fontFamily: FONT }}>
          {[1, 2, 3, 4].map((n) => (
            <div key={n} style={{ padding: "10px 18px", borderRadius: 14, fontWeight: 900, fontSize: 28, background: m === n ? warna.kuning : "rgba(255,255,255,.12)", color: m === n ? warna.teks : "#D1FAE5", transform: `scale(${m === n ? 1.1 : 1})` }}>
              Minggu {n}
            </div>
          ))}
        </div>
        <Sisi x={290} nama="PEDAGANG A" stok={500} sisa={frame >= t(1) ? sisaA : 0} aktif={sisaA > 200} tokoh="pedagang" pose="pegang_dus" ganti={{ frame: t(6), pose: "hp" }} />
        <Sisi x={790} nama="PEDAGANG B" stok={100} sisa={frame >= t(2) ? sisaB : 0} aktif tokoh="pedagang2" pose="pegang_dus" ganti={{ frame: t(5), pose: "tunjuk" }} />
        {/* notifikasi penjualan (minggu 1–2), lalu memudar */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Notif key={i} teks="Terjual!" x={i % 2 ? 790 : 290} y={720} mulai={t(3) + i * 9} redup={redup} />
        ))}
        {frame >= t(5) && frame < t(8) ? <Pil teks="✓ MODAL UDAH MUTER" x={790} y={712} mulai={t(5)} latar={warna.hijau} warnaTeks="#fff" ukuran={30} /> : null}
        {frame >= t(6) && frame < t(8) ? <Pil teks="0 notifikasi…" x={290} y={712} mulai={t(6)} latar="rgba(255,255,255,.9)" ukuran={30} /> : null}
        {frame >= t(8) ? <Cap teks="KOLEKTOR BARANG VIRAL" x={540} y={712} mulai={t(8)} warnaCap="#EF4444" miring={-2} ukuran={48} /> : null}
        <LabelSimulasi x={80} y={230} mulai={0} />
      </LatarSelidik>
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};

// ================================================================ 03 — Membongkar cara berpikir
export const Adegan3: React.FC = () => {
  const frame = useCurrentFrame();
  const { t, potongan } = adegan(2);
  const rak = t(3); // kamera menembus rak → grafik
  const tembus = interpolate(frame, [rak - 10, rak + 4], [1, 4], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const batang = [
    { n: 50, k: 3, label: "Minggu ini" },
    { n: 30, k: 4, label: "Minggu depan" },
    { n: 15, k: 5, label: "Lalu" },
  ];
  const numpuk = t(8);
  return (
    <AbsoluteFill>
      <LatarSelidik>
        {frame < rak + 4 ? (
          <>
            <div style={{ position: "absolute", inset: 0, transform: `scale(${tembus})`, transformOrigin: "540px 1000px", opacity: klem(frame, [rak - 2, rak + 4], [1, 0]) }}>
              <Objek3D nama="rak_sembako" lebar={640} x={540} y={1000} masuk={-20} zoom={[1, 1.05]} durasi={rak} />
            </div>
            {frame < rak - 10 ? (
              <div style={{ position: "absolute", left: 80, right: 150, top: 290, textAlign: "center", fontFamily: FONT, fontWeight: 900 }}>
                <div style={{ fontSize: frame < t(1) ? 76 : 96, color: "#fff", opacity: klem(frame, [6, 14], [0, 1]) }}>{frame < t(1) ? "BISNIS = BERANI?" : "BERANI"}</div>
                <div style={{ fontSize: 120, color: "#EF4444", lineHeight: 1, opacity: klem(frame, [t(2), t(2) + 6], [0, 1]) }}>≠</div>
                <div style={{ fontSize: 80, color: warna.kuning, opacity: klem(frame, [t(1) + 20, t(1) + 28], [0, 1]) }}>NGGAK TAHU RISIKO</div>
              </div>
            ) : null}
          </>
        ) : (
          <>
            {/* grafik dari produk yang terjual: tiap ikon = 5 pcs */}
            <div style={{ position: "absolute", left: 120, right: 190, top: 1220, height: 4, background: "rgba(255,255,255,.4)" }} />
            {batang.map((b, i) => {
              const tampil = frame >= t(b.k) && (frame < numpuk || frame >= t(10));
              const jml = Math.round(klem(frame, [t(b.k), t(b.k) + 18], [0, b.n / 5]));
              const x = 200 + i * 260;
              return tampil ? (
                <div key={i}>
                  <div style={{ position: "absolute", left: x, top: 1220 - jml * 64, width: 150, display: "flex", flexDirection: "column-reverse", alignItems: "center", gap: 0 }}>
                    {Array.from({ length: jml }).map((_, j) => (
                      <KueMini key={j} w={118} warnaKotak={j % 2 ? "#F4A6B4" : "#F8D57E"} />
                    ))}
                  </div>
                  <div style={{ position: "absolute", left: x - 30, width: 210, top: 1220 - (b.n / 5) * 64 - 90, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 64, color: i === 0 ? "#fff" : i === 1 ? warna.kuning : "#F87171" }}>{b.n}</div>
                  <div style={{ position: "absolute", left: x - 40, width: 230, top: 1236, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 26, color: "#D1FAE5" }}>{b.label}</div>
                </div>
              ) : null;
            })}
            {frame >= t(7) && frame < numpuk ? <Pil teks="📉 Ada yang sedang berubah" x={540} y={330} mulai={t(7)} latar={warna.kuning} ukuran={34} /> : null}
            {/* tanda yang sebenarnya sudah muncul: lingkari penurunan pertama */}
            {frame >= t(10) ? (
              <div style={{ position: "absolute", left: 160, top: 470, width: 560, height: 260, borderRadius: "50%", border: `8px dashed ${warna.kuning}`, opacity: klem(frame, [t(10), t(10) + 8], [0, 1]) }} />
            ) : null}
            {frame >= t(10) ? <Pil teks="Tandanya sudah di sini" x={760} y={420} mulai={t(10) + 6} latar="#fff" ukuran={30} /> : null}
            {frame >= numpuk && frame < t(10) ? (
              <>
                <Objek3D nama="tumpukan_kue" lebar={640} x={680} y={880} masuk={numpuk} masukDari="kanan" />
                <Tokoh3D tokoh="pedagang" pose="kaget" x={180} kaki={1290} tinggi={380} masuk={numpuk + 4} />
                <Cap teks="UDAH NUMPUK" x={540} y={420} mulai={numpuk + 8} warnaCap="#EF4444" miring={-4} ukuran={64} />
              </>
            ) : null}
            <LabelSimulasi x={80} y={230} mulai={0} />
          </>
        )}
      </LatarSelidik>
      <Subtitle potongan={potongan} />
    </AbsoluteFill>
  );
};
