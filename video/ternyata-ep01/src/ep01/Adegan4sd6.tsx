import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../seri/tema";
import { KoinJatuh, LatarGelap } from "./Adegan1sd3";
import { Chip, Meter } from "./grafis";
import { Ikon } from "./ikon";
import { Bidikan, Catatan, Grade, IsiLayar, Istilah, Lapis, lin, Orang, Pil, Saat, titik, W } from "./komponen";
import { Subtitle } from "./Subtitle";
import { adegan, fr } from "./waktu";

/** Kata besar yang meletup (tipografi). */
const Kata: React.FC<{ teks: string; x: number; y: number; mulai: number; ukuran?: number; warna?: string; miring?: number; sampai?: number }> = ({
  teks,
  x,
  y,
  mulai,
  ukuran = 96,
  warna = W.putih,
  miring = 0,
  sampai,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < mulai) return null;
  const p = spring({ frame: f - mulai, fps, config: { damping: 12 } });
  const k = sampai === undefined ? 1 : lin(f, sampai - 8, sampai, 1, 0);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * p}) rotate(${miring}deg)`,
        opacity: Math.min(1, p) * k,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: ukuran,
        color: warna,
        whiteSpace: "nowrap",
        textShadow: "0 6px 30px rgba(0,0,0,.65)",
        letterSpacing: -1,
      }}
    >
      {teks}
    </div>
  );
};

/** Gelembung ucapan. */
const Gelembung: React.FC<{ teks: string; x: number; y: number; mulai: number; ekor?: "kiri" | "kanan"; lebar?: number }> = ({ teks, x, y, mulai, ekor = "kiri", lebar = 520 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < mulai) return null;
  const p = spring({ frame: f - mulai, fps, config: { damping: 13 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: lebar,
        transform: `translate(-50%,-100%) scale(${0.6 + 0.4 * p})`,
        transformOrigin: ekor === "kiri" ? "15% 100%" : "85% 100%",
        opacity: p,
      }}
    >
      <div style={{ background: "#fff", color: "#14251F", fontFamily: FONT, fontWeight: 800, fontSize: 38, lineHeight: 1.25, padding: "20px 26px", borderRadius: 30, textAlign: "center", boxShadow: "0 12px 30px rgba(0,0,0,.35)" }}>
        {teks}
      </div>
      <svg width={60} height={40} style={{ position: "absolute", bottom: -34, left: ekor === "kiri" ? 60 : lebar - 120 }}>
        <path d={ekor === "kiri" ? "M0 0 L30 0 L6 40Z" : "M30 0 L60 0 L54 40Z"} fill="#fff" />
      </svg>
    </div>
  );
};

// ------------------------------------------------------------------------------------------- 04 FILOSOFI
export const Adegan4: React.FC = () => {
  const A = adegan(3);
  const { t, durasi } = A;
  const f = useCurrentFrame();
  const kePov = t(2) - 3;
  const keMeja = t(5) - 3;
  const keDompet = t(7) - 3;
  const pantul = t(4) + 4; // layar berubah jadi pantulan diri
  return (
    <AbsoluteFill>
      <Saat dari={0} sampai={t(1) - 3}>
        <LatarGelap warna="#2a2140" />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 60% 30% at 50% 72%, rgba(255,209,102,.18), rgba(0,0,0,0) 70%)" }} />
        <Orang src="t_raka_depan" x={225} kaki={1230} tinggi={640} />
        <Orang src="t_sinta_depan" x={540} kaki={1230} tinggi={640} mulai={4} />
        <Orang src="t_bima_depan" x={855} kaki={1230} tinggi={640} mulai={8} />
        <Chip ikon="stik" teks="Skin" x={225} y={470} mulai={t(0) + 10} ukuran={34} />
        <Chip ikon="mangkuk" teks="Kuliner" x={540} y={400} mulai={t(0) + 20} ukuran={34} warna={W.sian} />
        <Chip ikon="sepatu" teks="Sepatu" x={855} y={470} mulai={t(0) + 30} ukuran={34} warna="#FF9F6B" />
      </Saat>
      <Saat dari={t(1) - 3} sampai={kePov}>
        <Bidikan src="w_kamera_serius" dari={t(1) - 3} sampai={kePov} blur={16} gelap={0.6} zoom={[1.1, 1.15]} />
        <Kata teks="Butuh" x={540} y={620} mulai={t(1) + 4} ukuran={120} />
        <Kata teks="≠" x={540} y={790} mulai={t(1) + fr(1.2)} ukuran={110} warna={W.kuning} />
        <Kata teks="selalu dibeli" x={540} y={960} mulai={t(1) + fr(1.5)} ukuran={92} />
      </Saat>
      <Saat dari={kePov} sampai={keMeja}>
        <Bidikan src="w_pov" dari={kePov} sampai={keMeja} zoom={[1.05, 1.55]} fokus={[0.5, 0.5, 0.5, 0.5]}>
          <IsiLayar sudut={titik("w_pov")}>
            <AbsoluteFill style={{ background: "linear-gradient(180deg,#121a33,#0a0f1e)", opacity: 1 - lin(f, pantul, pantul + 24) }}>
              <div style={{ padding: "26px 22px 0", fontFamily: FONT, color: "#fff", fontSize: 22, fontWeight: 800, letterSpacing: 3, opacity: 0.8 }}>PROFIL</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 90, height: 520, background: "radial-gradient(circle at 50% 50%, rgba(94,231,255,.4), rgba(0,0,0,0) 62%)" }} />
              <Img src={staticFile("3d/t_hero_skin.png")} style={{ position: "absolute", width: 560, height: 996, left: -80, top: -150 }} />
              <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: FONT, color: "#fff", fontSize: 34, fontWeight: 900 }}>Ksatria Fajar</div>
            </AbsoluteFill>
            {/* pantulan diri di layar gelap */}
            <AbsoluteFill style={{ background: "#05070c", opacity: lin(f, pantul, pantul + 24) }}>
              <Img
                src={staticFile("3d/w_kamera_serius.png")}
                style={{ position: "absolute", width: 1100, height: 1956, left: -350, top: -520, transform: "scaleX(-1)", opacity: 0.55, filter: "grayscale(.4) brightness(.8) contrast(1.1)" }}
              />
              <AbsoluteFill style={{ background: "linear-gradient(135deg, rgba(255,255,255,.12) 0%, rgba(255,255,255,0) 40%)" }} />
            </AbsoluteFill>
          </IsiLayar>
        </Bidikan>
      </Saat>
      <Saat dari={keMeja} sampai={keDompet}>
        <Bidikan src="w_hp_meja" dari={keMeja} sampai={keDompet} zoom={[1.0, 1.1]} fokus={[0.5, 0.45, 0.5, 0.45]} />
        <Saat dari={t(6) - 3}>
          <AbsoluteFill style={{ background: "rgba(5,8,14,.35)" }} />
          <Meter label="Rasa puas" x={540} y={360} nilai={lin(f, t(6) + 10, t(6) + fr(1.8), 1, 0.22)} mulai={t(6)} />
        </Saat>
      </Saat>
      <Saat dari={keDompet} sampai={durasi}>
        <Bidikan src="w_hp_meja" sampai={durasi} blur={18} gelap={0.55} zoom={[1.1, 1.1]} />
        <Lapis src="t_dompet_pasrah" x={540} y={1760} lebar={1100} mulai={keDompet} />
        <KoinJatuh x={500} y={900} mulai={t(7) + fr(1.0)} n={3} />
        <Chip ikon="koin" teks="Uang beneran" x={540} y={400} mulai={t(7) + fr(1.6)} ukuran={40} />
      </Saat>
      <Grade />
      <Subtitle potongan={A.potongan} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------------------------------- 05 SOLUSI
const PELANGGAN = ["A", "B", "C", "D", "E"];
const MINGGU = 8;
/** pola DATA CONTOH: [pelanggan][minggu] = belanja? (produk favorit = lingkaran kuning) */
const POLA = [
  [1, 0, 1, 0, 1, 0, 1, 0],
  [0, 1, 0, 0, 1, 1, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 1, 0, 0, 0, 1, 0],
  [1, 0, 0, 1, 0, 0, 1, 0],
];
const PROMO = [2, 6];
const BATANG = [0.35, 0.4, 0.82, 0.38, 0.42, 0.36, 0.9, 0.4];

const DataPola: React.FC<{ k4: number; k5: number; k6: number; k7: number }> = ({ k4, k5, k6, k7 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kiri = 250;
  const atas = 330;
  const sel = 90;
  const ringkas = lin(f, k7 - 4, k7 + 10, 1, 0);
  return (
    <AbsoluteFill style={{ fontFamily: FONT, color: "#fff" }}>
      <div style={{ opacity: ringkas }}>
        <div style={{ position: "absolute", left: 80, top: 250, fontSize: 30, fontWeight: 800, color: W.kuning, letterSpacing: 2 }}>POLA BELANJA · 8 MINGGU</div>
        {PELANGGAN.map((p, r) => (
          <div key={p} style={{ position: "absolute", left: 80, top: atas + 40 + r * sel, fontSize: 30, fontWeight: 700, opacity: lin(f, k4 + r * 3, k4 + r * 3 + 8) * 0.85 }}>
            Pelanggan {p}
          </div>
        ))}
        {POLA.map((baris, r) =>
          baris.map((v, c) => {
            const m = k4 + 10 + (r * MINGGU + c) * 1.2;
            const p = spring({ frame: f - m, fps, config: { damping: 14 } });
            const ulang = r === 2;
            return v ? (
              <div
                key={`${r}${c}`}
                style={{
                  position: "absolute",
                  left: kiri + 60 + c * 90,
                  top: atas + 44 + r * sel,
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  transform: `scale(${p})`,
                  background: ulang && f > k4 + fr(2.2) ? W.kuning : "rgba(255,255,255,.75)",
                  boxShadow: ulang && f > k4 + fr(2.2) ? `0 0 20px ${W.kuning}` : "none",
                }}
              />
            ) : null;
          }),
        )}
        <Chip ikon="ulang" teks="Sering dibeli ulang" x={540} y={atas - 10} mulai={k4 + fr(2.3)} ukuran={28} sampai={k5} />
        {/* respons promo */}
        <Saat dari={k5 - 4}>
          {BATANG.map((h, i) => {
            const p = lin(f, k5 + i * 2, k5 + i * 2 + 12);
            const promo = PROMO.includes(i);
            return (
              <div key={i} style={{ position: "absolute", left: kiri + 50 + i * 90, top: 1190 - 240 * h * p, width: 54, height: 240 * h * p, borderRadius: 10, background: promo ? W.kuning : "rgba(255,255,255,.35)" }} />
            );
          })}
          <div style={{ position: "absolute", left: 80, top: 1000, fontSize: 30, fontWeight: 700, opacity: lin(f, k5, k5 + 8) * 0.85 }}>Transaksi</div>
          <Chip ikon="megafon" teks="Minggu promo" x={kiri + 50 + 2 * 90 + 27} y={905} mulai={k5 + 14} ukuran={26} sampai={k6} />
        </Saat>
        {/* kapan kembali */}
        <Saat dari={k6 - 4}>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {[0, 2, 4].map((c, i) => {
              const x1 = kiri + 77 + c * 90;
              const x2 = x1 + 180;
              const y = atas + 40 + 2 * sel - 26;
              const p = lin(f, k6 + i * 6, k6 + i * 6 + 12);
              return <path key={i} d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y - 60} ${x2} ${y}`} stroke={W.sian} strokeWidth={6} fill="none" strokeDasharray="300" strokeDashoffset={300 * (1 - p)} />;
            })}
          </svg>
          <Chip ikon="kalender" teks="Balik ± tiap 2 minggu" x={600} y={atas + 2 * sel - 70} mulai={k6 + 16} ukuran={26} warna={W.sian} />
        </Saat>
        <Catatan teks="DATA CONTOH · anonim, bukan data nyata" y={1250} mulai={k4} />
      </div>
      {/* strategi */}
      <Saat dari={k7 - 4}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontSize: 40, fontWeight: 900, color: W.kuning, letterSpacing: 4, opacity: lin(f, k7, k7 + 8) }}>STRATEGI</div>
        {["Stok produk favorit aman", "Promo di waktu yang pas", "Ingatkan sebelum mereka lupa"].map((x, i) => (
          <Chip key={x} ikon="centang" teks={x} x={130} y={500 + i * 130} mulai={k7 + 6 + i * 12} ukuran={40} jangkar="kiri" />
        ))}
      </Saat>
    </AbsoluteFill>
  );
};

export const Adegan5: React.FC = () => {
  const A = adegan(4);
  const { t, durasi } = A;
  const f = useCurrentFrame();
  const sapu = t(0) + fr(0.9);
  const keData = t(4) - 3;
  const keIstilah = t(8) - 3;
  const keKepala = t(9) - 3;
  const keToko = t(11) - 3;
  const [papanKiri, papanKanan, tanahKiri, tanahKanan] = titik("toko_dua");
  const [kepalaPemilik, kepalaSinta] = titik("toko_dalam");
  const jalan = (dari: number, ke: number, m: number, lama: number) => dari + (ke - dari) * lin(f, m, m + lama, 0, 1);
  return (
    <AbsoluteFill>
      <Saat dari={0} sampai={sapu + 10}>
        <AbsoluteFill style={{ transform: `translateX(${-lin(f, sapu, sapu + 10, 0, 1100)}px)`, filter: f > sapu ? "blur(8px)" : undefined }}>
          <Bidikan src="arena_dua" sampai={sapu} zoom={[1.1, 1.15]} />
        </AbsoluteFill>
      </Saat>
      <Saat dari={sapu} sampai={keData}>
        <AbsoluteFill style={{ transform: `translateX(${lin(f, sapu, sapu + 10, 1100, 0)}px)` }}>
          <Bidikan src="toko_dua" dari={sapu} sampai={keData} zoom={[1.0, 1.08]} fokus={[0.5, 0.5, 0.62, 0.5]}>
            {tanahKiri ? (
              <>
                <Orang src="t_sinta_jalan" x={jalan(-120, tanahKanan[0] - 60, t(1), fr(3.2))} kaki={tanahKanan[1] + 10} tinggi={420} goyang={f < t(1) + fr(3.2) ? 8 : 0} />
                <Orang src="t_bima_jalan" x={jalan(-260, tanahKanan[0] - 230, t(1) + 10, fr(3.4))} kaki={tanahKanan[1] + 40} tinggi={440} goyang={f < t(1) + fr(3.6) ? 8 : 0} />
                <Pil teks="Produk sama" x={papanKiri[0]} y={papanKiri[1] - 130} mulai={t(1) + 6} ukuran={28} />
                <Pil teks="Produk sama" x={papanKanan[0]} y={papanKanan[1] - 130} mulai={t(1) + 12} ukuran={28} />
                <Chip ikon="senyum" teks="Pelayanan" x={papanKanan[0] - 40} y={papanKanan[1] + 120} mulai={t(2) + 4} ukuran={28} />
                <Chip ikon="keranjang" teks="Mudah belanja" x={papanKanan[0] - 80} y={papanKanan[1] + 220} mulai={t(2) + fr(1.3)} ukuran={28} />
                <Chip ikon="kotak" teks="Selalu tersedia" x={papanKanan[0] - 80} y={papanKanan[1] + 320} mulai={t(3) + fr(1.2)} ukuran={28} />
              </>
            ) : null}
          </Bidikan>
        </AbsoluteFill>
        <Catatan teks="Toko & tokoh fiktif" y={1290} />
      </Saat>
      <Saat dari={keData} sampai={keIstilah}>
        <LatarGelap warna="#12233a" />
        <DataPola k4={t(4)} k5={t(5)} k6={t(6)} k7={t(7)} />
      </Saat>
      <Saat dari={keIstilah} sampai={keKepala}>
        <LatarGelap warna="#12233a" />
        <Istilah judul="Customer Analytics" arti="membaca pola dari data pelanggan" mulai={t(8) + fr(1.3)} artiMulai={t(8) + fr(2.2)} y={620} />
      </Saat>
      <Saat dari={keKepala} sampai={keToko}>
        <LatarGelap warna="#1c2238" />
        <Chip ikon="ulang" teks="Pola" x={540} y={330} mulai={t(9) + fr(1.2)} ukuran={36} />
        <Orang src="t_sinta_depan" x={540} kaki={1250} tinggi={760} mulai={keKepala} />
        <Saat dari={t(10)}>
          {[0, 1, 2].map((i) => {
            const p = lin(f, t(10) + i * 5, t(10) + i * 5 + 8);
            return <div key={i} style={{ position: "absolute", left: 640 + i * 40, top: 560 - i * 50, width: 24 + i * 14, height: 24 + i * 14, borderRadius: "50%", background: "#fff", opacity: p }} />;
          })}
          <div
            style={{
              position: "absolute",
              left: 640,
              top: 300,
              width: 300,
              height: 220,
              borderRadius: 110,
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: lin(f, t(10) + 15, t(10) + 24),
            }}
          >
            <Ikon nama="tanya" ukuran={130} warna="#14251F" tebal={2.4} />
          </div>
        </Saat>
      </Saat>
      <Saat dari={keToko} sampai={durasi}>
        <Bidikan src="toko_dalam" dari={keToko} sampai={durasi} zoom={[1.0, 1.1]} fokus={[0.5, 0.4, 0.55, 0.38]}>
          {kepalaPemilik ? (
            <>
              <Gelembung teks="Kak, biasanya cari apa di sini?" x={kepalaPemilik[0] - 60} y={kepalaPemilik[1] - 30} mulai={t(11) + 8} ekor="kanan" lebar={470} />
              <Gelembung teks="Yang selalu ada stoknya!" x={kepalaSinta[0] + 170} y={kepalaSinta[1] + 330} mulai={t(11) + fr(1.3)} ekor="kiri" lebar={400} />
            </>
          ) : null}
        </Bidikan>
        <Catatan teks="Toko & tokoh fiktif" y={1290} />
      </Saat>
      <Grade />
      <Subtitle potongan={A.potongan} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------------------------------- 06 TRIGGER
export const Adegan6: React.FC = () => {
  const A = adegan(5);
  const { t, durasi } = A;
  const f = useCurrentFrame();
  const keHitam = t(4) - 6;
  const baris: [string, number, number, string?][] = [
    ["Kalau lo penasaran", t(4), 540],
    ["gimana caranya punya sistem", t(5), 640],
    ["buat memahami pelanggan", t(6), 740],
    ["bisnis lo sendiri...", t(6) + fr(0.9), 830],
  ];
  return (
    <AbsoluteFill>
      <Saat dari={0} sampai={t(3) - 3}>
        <Bidikan src="w_kamera_serius" sampai={t(3)} zoom={[1.0, 1.18]} fokus={[0.5, 0.36, 0.5, 0.36]} />
        <Kata teks="Produk?" x={300} y={420} mulai={t(1) + fr(1.3)} ukuran={70} miring={-6} />
        <Kata teks="Harga?" x={780} y={340} mulai={t(2) + 2} ukuran={70} miring={5} />
        <Kata teks="Pengalaman?" x={720} y={1180} mulai={t(2) + fr(1.0)} ukuran={70} warna={W.kuning} miring={-3} />
      </Saat>
      <Saat dari={t(3) - 3} sampai={keHitam}>
        <Bidikan src="w_kamera_penasaran" dari={t(3) - 3} sampai={keHitam} zoom={[1.12, 1.3]} fokus={[0.5, 0.36, 0.5, 0.34]} />
      </Saat>
      <Saat dari={keHitam} sampai={durasi}>
        <AbsoluteFill style={{ background: "#000" }} />
        {baris.map(([x, m, y]) => (
          <div key={x} style={{ position: "absolute", left: 80, right: 80, top: y, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 56, color: "#fff", opacity: lin(f, m, m + 10), transform: `translateY(${(1 - lin(f, m, m + 12)) * 18}px)` }}>
            {x}
          </div>
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: 1010, textAlign: "center", fontFamily: FONT, opacity: lin(f, t(7), t(7) + 10) }}>
          <div style={{ fontSize: 46, fontWeight: 700, color: "rgba(255,255,255,.85)" }}>komen satu kata:</div>
          <div style={{ fontSize: 150, fontWeight: 900, color: W.hijauPrasara, letterSpacing: 4, marginTop: 6, transform: `scale(${0.85 + 0.15 * lin(f, t(7) + 8, t(7) + 22)})` }}>PRASARA</div>
        </div>
      </Saat>
      <Saat dari={0} sampai={keHitam}>
        <Grade />
        <Subtitle potongan={A.potongan} />
      </Saat>
    </AbsoluteFill>
  );
};

