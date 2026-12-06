import React from "react";
import { AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { KoinRp } from "../seri/Grafis";
import { FONT, rupiah } from "../seri/tema";
import { Chip, Hologram, LayarToko, PikselHero } from "./grafis";
import { Bidikan, Cap, Catatan, Grade, IsiLayar, Istilah, Kilau, Lapis, lin, Pil, Saat, titik, W } from "./komponen";
import { Subtitle } from "./Subtitle";
import { adegan, fr } from "./waktu";

export const LatarGelap: React.FC<{ warna?: string }> = ({ warna = "#1b2540" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 60% at 50% 42%, ${warna} 0%, #070a12 75%)` }} />
);

/** Koin jatuh (uang beneran keluar). */
export const KoinJatuh: React.FC<{ x: number; y: number; mulai: number; n?: number }> = ({ x, y, mulai, n = 3 }) => {
  const f = useCurrentFrame();
  if (f < mulai) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const t = f - mulai - i * 9;
        if (t < 0) return null;
        const jatuh = Math.min(1, t / 22);
        const yy = y + jatuh * jatuh * 330;
        const mantul = t > 22 ? Math.abs(Math.sin((t - 22) / 5)) * Math.max(0, 30 - (t - 22) * 2) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: x + (i - 1) * 90 + t * (i - 1) * 1.5, top: yy - mantul, transform: `rotate(${t * 9}deg)` }}>
            <KoinRp ukuran={78} />
          </div>
        );
      })}
    </>
  );
};

const TandaSeri: React.FC = () => {
  const f = useCurrentFrame();
  const o = lin(f, 6, 16) * lin(f, 80, 96, 1, 0);
  return (
    <div style={{ position: "absolute", top: 520, left: 60, opacity: o, fontFamily: FONT }}>
      <div style={{ fontSize: 30, lineHeight: 1.3, fontWeight: 900, letterSpacing: 5, color: "#fff", background: "rgba(0,0,0,.5)", padding: "14px 22px", borderRadius: 14 }}>
        TERNYATA
        <br />
        ADA ALASANNYA
      </div>
    </div>
  );
};

// ------------------------------------------------------------------------------------------- 01 HOOK
export const Adegan1: React.FC = () => {
  const A = adegan(0);
  const { t, s, durasi } = A;
  const tekan = t(1) + fr(2.55);
  const potA = t(1) - 3;
  const keAntusias = s(1) - fr(0.2);
  return (
    <AbsoluteFill>
      <Saat dari={0} sampai={potA}>
        <Bidikan src="w_ragu" sampai={potA} zoom={[1.04, 1.16]} fokus={[0.5, 0.45, 0.45, 0.5]}>
          <Pil teks={rupiah(30000)} x={titik("w_ragu")[0][0]} y={titik("w_ragu")[0][1] - 150} mulai={t(0) + fr(2.0)} ukuran={46} warna={W.kuning} />
          <Pil teks="ilustrasi harga" x={titik("w_ragu")[0][0]} y={titik("w_ragu")[0][1] - 80} mulai={t(0) + fr(2.2)} ukuran={22} />
        </Bidikan>
        <TandaSeri />
      </Saat>
      <Saat dari={potA} sampai={keAntusias}>
        <Bidikan src="w_pov" dari={potA} sampai={keAntusias} zoom={[1.0, 1.14]} fokus={[0.5, 0.5, 0.5, 0.52]}>
          <IsiLayar sudut={titik("w_pov")}>
            <LayarToko tekan={tekan} />
          </IsiLayar>
        </Bidikan>
        <Kilau x={540} y={1000} mulai={tekan} r={330} warna={W.kuning} />
      </Saat>
      <Saat dari={keAntusias} sampai={t(2) - 3}>
        <Bidikan src="w_antusias" dari={keAntusias} sampai={t(2)} zoom={[1.08, 1.0]} fokus={[0.5, 0.4, 0.5, 0.4]} />
        <Kilau x={540} y={620} mulai={keAntusias} r={300} />
      </Saat>
      <Saat dari={t(2) - 3} sampai={t(3) - 3}>
        <Bidikan src="w_ragu" dari={t(2) - 3} sampai={t(3)} zoom={[1.3, 1.42]} fokus={[titik("w_ragu")[0][0] / 1080, titik("w_ragu")[0][1] / 1920, titik("w_ragu")[0][0] / 1080, titik("w_ragu")[0][1] / 1920]}>
          <Chip ikon="centang" teks="Perut: bisa kompromi" x={540} y={titik("w_ragu")[0][1] - 230} mulai={t(2) + 6} ukuran={30} />
        </Bidikan>
      </Saat>
      <Saat dari={t(3) - 3} sampai={durasi}>
        <Bidikan src="w_hp_meja" sampai={durasi} blur={18} gelap={0.55} zoom={[1.1, 1.1]} />
        <Saat dari={0} sampai={t(4) - 2}>
          <Lapis src="t_dompet_kaget" x={540} y={1760} lebar={1100} mulai={t(3) - 3} />
        </Saat>
        <Saat dari={t(4) - 2} sampai={durasi}>
          <Lapis src="t_dompet_pasrah" x={540} y={1760} lebar={1100} />
          <KoinJatuh x={500} y={900} mulai={t(4) + 2} n={2} />
        </Saat>
      </Saat>
      <Grade />
      <Subtitle potongan={A.potongan} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------------------------------- 02 KONFLIK
export const Adegan2: React.FC = () => {
  const A = adegan(1);
  const { t, s, durasi } = A;
  const keArena = t(1) - 3;
  const keKalah = t(3) - 3;
  const kePuas = t(4) - 3;
  const [P0, P1] = titik("arena_dua");
  const [K0, K1] = titik("arena_kalah");
  return (
    <AbsoluteFill>
      <Saat dari={0} sampai={keArena}>
        <Bidikan src="w_raih" sampai={keArena} zoom={[1.02, 1.1]} fokus={[0.5, 0.45, 0.55, 0.4]} gerakMulai={s(0) - fr(1.2) - fr(14 / 12)}>
          <Hologram x={titik("w_raih")[0][0] + 40} y={titik("w_raih")[0][1] - 170} lebar={760} mulai={t(0) + 6} sentuh={s(0) - fr(1.2)} />
        </Bidikan>
        <Chip ikon="koin" teks="Uang beneran" x={300} y={420} mulai={t(0) + fr(1.3)} ukuran={34} />
        <Chip ikon="silang" teks="Nggak bisa dipegang" x={620} y={1140} mulai={s(0) - fr(1.2)} ukuran={34} warna={W.sian} />
      </Saat>
      <Saat dari={keArena} sampai={keKalah}>
        <Bidikan src="arena_dua" dari={keArena} sampai={keKalah} zoom={[1.0, 1.12]} fokus={[0.5, 0.55, 0.5, 0.55]}>
          <Pil teks="Hero yang sama" x={540} y={P0[1] - 330} mulai={t(1) + fr(1.6)} sampai={t(2)} ukuran={34} />
          <Pil teks="Tampilan standar" x={P0[0]} y={P0[1] - 250} mulai={t(2) + 2} ukuran={30} />
          <Pil teks="Skin keren" x={P1[0]} y={P1[1] - 250} mulai={t(2) + fr(1.5)} ukuran={30} warna={W.kuning} />
          <Kilau x={P1[0]} y={P1[1] - 60} r={170} mulai={t(2) + fr(1.5)} seed="sk" />
        </Bidikan>
        <Catatan teks="Game, hero & skin fiktif · ilustrasi" y={1290} />
      </Saat>
      <Saat dari={keKalah} sampai={kePuas}>
        <Bidikan src="arena_kalah" dari={keKalah} sampai={kePuas} zoom={[1.1, 1.0]}>
          <Cap teks="KALAH" x={K0[0]} y={K0[1]} mulai={t(3) + 4} ukuran={56} miring={-10} />
          <Cap teks="KALAH" x={K1[0]} y={K1[1]} mulai={t(3) + 14} ukuran={56} miring={8} />
        </Bidikan>
        <Catatan teks="Game, hero & skin fiktif · ilustrasi" y={1290} />
      </Saat>
      <Saat dari={kePuas} sampai={durasi}>
        <Bidikan src="w_puas" dari={kePuas} sampai={durasi} zoom={[1.0, 1.1]} blur={0} fokus={[0.5, 0.4, 0.5, 0.4]} />
        <Kilau x={540} y={700} r={330} mulai={kePuas + 4} seed="puas" />
        <Saat dari={t(5) - 4}>
          <Bidikan src="w_puas" sampai={durasi} blur={18} gelap={0.6} zoom={[1.1, 1.1]} fokus={[0.5, 0.4, 0.5, 0.4]} />
          <Chip ikon="palet" teks="Suka desainnya" x={540} y={560} mulai={t(5)} ukuran={44} />
          <Chip ikon="koleksi" teks="Pengen koleksi" x={540} y={760} mulai={t(5) + fr(1.4)} ukuran={44} />
          <Chip ikon="chat" teks="Tampil beda pas mabar" x={540} y={960} mulai={t(6) + 4} ukuran={44} warna={W.sian} />
        </Saat>
      </Saat>
      <Grade />
      <Subtitle potongan={A.potongan} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------------------------------- 03 FAKTA
const SIMBOL: [string, string, [number, number]][] = [
  ["hati", "Pengalaman", [290, 560]],
  ["koleksi", "Koleksi", [790, 560]],
  ["orang", "Identitas", [290, 880]],
  ["bintang", "Kepuasan", [790, 880]],
];

const PANEN: { ikon: string; teks: string; sisi: 0 | 1; k: number; geser: number }[] = [
  { ikon: "hati", teks: "Pengalaman", sisi: 1, k: 5, geser: 0.2 },
  { ikon: "bintang", teks: "Kepuasan", sisi: 1, k: 6, geser: 0 },
  { ikon: "jam", teks: "Waktu", sisi: 1, k: 6, geser: 1.0 },
  { ikon: "centang", teks: "Manfaat", sisi: 1, k: 6, geser: 1.8 },
  { ikon: "koin", teks: "Uang", sisi: 0, k: 7, geser: 0 },
  { ikon: "jam", teks: "Tenaga & waktu", sisi: 0, k: 7, geser: 0.6 },
];

const Timbangan: React.FC<{ condong: number }> = ({ condong }) => {
  const f = useCurrentFrame();
  // condong: frame mulai miring ke kanan (manfaat lebih berat)
  const o = lin(f, condong, condong + 10);
  const pans = (nama: "t_timbangan_rata" | "t_timbangan_kanan") => titik(nama);
  const rata = pans("t_timbangan_rata");
  const kanan = pans("t_timbangan_kanan");
  const k = 0.74;
  const ox = (1080 - 1080 * k) / 2;
  const oy = 120;
  const piring = (i: 0 | 1): [number, number] => [
    ox + k * (rata[i][0] + (kanan[i][0] - rata[i][0]) * o),
    oy + k * (rata[i][1] + (kanan[i][1] - rata[i][1]) * o),
  ];
  const gaya = { position: "absolute" as const, left: ox, top: oy, width: 1080 * k, height: 1920 * k };
  return (
    <>
      <Img src={staticFile("3d/t_timbangan_rata.png")} style={{ ...gaya, opacity: 1 - o }} />
      <Img src={staticFile("3d/t_timbangan_kanan.png")} style={{ ...gaya, opacity: o }} />
      {[0, 1].map((sisi) => {
        const [px, py] = piring(sisi as 0 | 1);
        const daftar = PANEN.filter((p) => p.sisi === sisi);
        return (
          <React.Fragment key={sisi}>
            <Pil teks={sisi ? "Yang dirasakan" : "Pengorbanan"} x={px} y={py + 130} mulai={sisi ? 0 : 0} ukuran={26} warna={sisi ? W.kuning : "#fff"} />
            {daftar.map((p, i) => (
              <Chip key={p.teks} ikon={p.ikon} teks={p.teks} x={px + (sisi ? -50 : 50)} y={py - 50 - i * 82} mulai={adegan(2).t(p.k) + fr(p.geser)} ukuran={28} warna={sisi ? W.kuning : "#fff"} />
            ))}
          </React.Fragment>
        );
      })}
    </>
  );
};

export const Adegan3: React.FC = () => {
  const A = adegan(2);
  const { t, durasi } = A;
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const terbang = t(1) + fr(1.5);
  const keIstilah = t(2) - 3;
  const keTimbangan = t(4) - 3;
  const keDigital = t(8) - 3;
  return (
    <AbsoluteFill>
      <Saat dari={0} sampai={keTimbangan}>
        <LatarGelap />
        <AbsoluteFill style={{ opacity: f >= keIstilah ? lin(f, keIstilah, keIstilah + 10, 1, 0) : 1 }}>
          <PikselHero x={540} y={760} lebar={1000} pecah={t(1) + 4} terbang={terbang} tujuan={SIMBOL.map((x) => x[2])} />
          {SIMBOL.map(([ik, nm, [x, y]], i) => (
            <Chip key={nm} ikon={ik} teks={nm} x={x} y={y} mulai={terbang + 22 + i * 4} ukuran={36} />
          ))}
          <Saat dari={t(0)} sampai={t(1) + 4}>
            {["?", "?", "?"].map((q, i) => {
              const p = spring({ frame: f - t(0) - 6 - i * 6, fps, config: { damping: 10 } });
              return (
                <div key={i} style={{ position: "absolute", left: [250, 800, 700][i], top: [480, 420, 1050][i], fontFamily: FONT, fontWeight: 900, fontSize: 120, color: W.kuning, opacity: p, transform: `scale(${p}) rotate(${[-12, 10, 6][i]}deg)` }}>
                  {q}
                </div>
              );
            })}
          </Saat>
        </AbsoluteFill>
        <Istilah judul="Perceived Value" arti="nilai yang dirasakan konsumen" mulai={t(2) + fr(1.7)} artiMulai={t(3) + 6} y={600} />
      </Saat>
      <Saat dari={keTimbangan} sampai={keDigital}>
        <LatarGelap warna="#23203a" />
        <Chip ikon="bahan" teks="Bahan" x={330} y={330} mulai={t(4) + fr(1.2)} ukuran={30} warna="#9aa4b2" sampai={t(5) + 8} />
        <Chip ikon="pabrik" teks="Biaya produksi" x={720} y={330} mulai={t(4) + fr(2.0)} ukuran={30} warna="#9aa4b2" sampai={t(5) + 8} />
        <Pil teks="bukan cuma ini" x={540} y={430} mulai={t(4) + 4} sampai={t(5) + 8} ukuran={26} />
        <Timbangan condong={t(6) + fr(2.4)} />
      </Saat>
      <Saat dari={keDigital} sampai={t(9) - 3}>
        <LatarGelap warna="#13304a" />
        <Lapis src="t_hero_skin" x={540} y={1760} lebar={1050} />
        <Kilau x={540} y={820} r={300} mulai={keDigital} seed="dig" />
        <Chip ikon="koin" teks="Nilai ekonomi" x={540} y={380} mulai={t(8) + fr(1.6)} ukuran={40} />
      </Saat>
      <Saat dari={t(9) - 3} sampai={durasi}>
        <Bidikan src="w_puas" dari={t(9) - 3} sampai={durasi} zoom={[1.12, 1.02]} fokus={[0.5, 0.4, 0.5, 0.4]} />
        <Chip ikon="silang" teks="Bisa dipegang" x={540} y={1020} mulai={t(9) + 4} ukuran={34} warna="#9aa4b2" />
        <Chip ikon="centang" teks="Manfaat yang dirasakan" x={540} y={1140} mulai={t(9) + fr(1.6)} ukuran={38} />
      </Saat>
      <Grade />
      <Subtitle potongan={A.potongan} />
    </AbsoluteFill>
  );
};
