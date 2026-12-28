import React from "react";
import { AbsoluteFill, Audio, random, staticFile, useCurrentFrame } from "remotion";
import { hujanPada, kamera, malamPada, S, tinggiMenara, X } from "./adegan";
import { Angkot, Ayam, BingkaiLup, JasHujan, KardusAkuarium, Koin, Koper, KursiPlastik, Megafon, Motor, Ngengat, Payung, PayungAtas, Pion, Roda, Sepatu, T, TINTA } from "./benda";
import { Hujan, JADI, Kota, Langit, Menara, Ramai, RupaToko, TokoBelakang, TokoDepan } from "./Dunia";
import { Asap, GarisPusat, Hantam, KilatLayar, Konfeti, Petir, pop, Sinar, Stiker } from "./fx";
import { bicara, m } from "./naskah";
import { Mood, muka, Orang, Pose, Tangan } from "./Orang";
import { Bayang, Berdiri, buatRuang, Dunia3, Kotak, Poli, Tempel, useRuang } from "./ruang";
import { Mood as MoodT, moodPada, PoseTanya, Tanya } from "./Tanya";
import { Gaya, Teks } from "./Teks";
import { BOCAH, IBU, JUNA, KAKEK, MAS } from "./tokoh";
import { getar, kf, lepas, naik } from "./waktu";

/* ---------- pembungkus tokoh ---------- */
type PT = Partial<Omit<PoseTanya, "wajah">> & { mood: [number, MoodT][] };
const Tn: React.FC<{ f: number; x: number; y?: number; z: number; s?: number; p: PT; putar?: number; bayang?: boolean }> = ({ f, x, y = 0, z, s = 0.92, p, putar, bayang = true }) => {
  const { mood, ...q } = p;
  const w = moodPada(f, mood);
  const b = bicara(f);
  const buka = Math.max(w.buka, b * 44);
  return (
    <>
      {bayang ? <Bayang x={x} z={z} w={270 * s} tinggi={Math.max(0, -y)} /> : null}
      <Berdiri x={x} y={y} z={z} skala={s} putar={putar}>
        <Tanya f={f} p={{ wajah: { ...w, buka, lebar: b > 0.1 ? Math.max(w.lebar, 20) : w.lebar }, kiri: [-215, 95], kanan: [215, 95], rambut: Math.sin(f * 0.17) * 6 + getar(f, mood.reduce((n, [t]) => (f >= t ? t : n), 0), 22), ...q }} />
      </Berdiri>
    </>
  );
};
type PO = Partial<Omit<Pose, "wajah">> & { mood: [number, Mood][] };
const Or: React.FC<{ b?: typeof JUNA; f: number; x: number; y?: number; z: number; s?: number; p: PO; putar?: number; bayang?: boolean }> = ({ b = JUNA, f, x, y = 0, z, s = 1, p, putar, bayang = true }) => {
  const { mood, ...q } = p;
  const w = muka(f, mood);
  const v = b === JUNA ? bicara(f, "K") : 0;
  return (
    <>
      {bayang ? <Bayang x={x} z={z} w={230 * s} tinggi={Math.max(0, -y)} /> : null}
      <Berdiri x={x} y={y} z={z} skala={s} putar={putar}>
        <Orang b={b} f={f} p={{ wajah: { ...w, buka: Math.max(w.buka, v * 46) }, goyang: Math.sin(f * 0.21) * 4, ...q }} />
      </Berdiri>
    </>
  );
};
const PINGGANG = { kiri: { x: -92, y: 126, arah: -1, bentuk: "genggam" } as Tangan, kanan: { x: 92, y: 126, arah: 1, bentuk: "genggam" } as Tangan };
const sorak = (f: number): Pick<Pose, "kiri" | "kanan"> => ({ kiri: { x: -118, y: -118 + Math.sin(f * 0.7) * 26, bentuk: "genggam" }, kanan: { x: 118, y: -118 - Math.sin(f * 0.7) * 26, bentuk: "genggam" } });
const lompat = (f: number, t: number, h = 90, laju = 0.36) => (f < t ? 0 : Math.abs(Math.sin((f - t) * laju)) * h);

/* ---------- toko menurut waktu ---------- */
const toko = (f: number): RupaToko => {
  const biru = f >= S.ganti && f < S.lama;
  const r = S.rakit.map((t, i) => (f < t ? 0 : i === 4 ? kf(f, [[t, 0], [t + 7, 1]], (q) => q * q) : kf(f, [[t, 0], [t + 7, 1]], (q) => q * q)));
  return {
    rakit: f < S.masalah ? r : JADI, hujan: biru,
    papan: biru ? "SIAP HUJAN" : "TOKO APA AJA", anak: biru ? "payung · jas hujan · antar" : undefined,
    tanpaPapan: (f >= S.masalah && f < S.promo - 7) || (f >= S.kenapa && f < S.bukan) || (f >= S.butuh && f < S.satu - 8) || (f >= S.berapa && f < S.roda) || (f >= S.lho && f < S.lama),
    miring: f >= S.papanJatuh && f < S.ganti ? kf(f, [[S.papanJatuh, 0], [S.papanJatuh + 5, 27], [S.papanJatuh + 9, 18]]) + getar(f, S.papanJatuh + 9, 9, 0.4, 0.06) : getar(f, S.rakit[4] + 7, 5, 0.6, 0.12) + getar(f, S.ganti + 6, 6, 0.6, 0.1),
    barang: f > S.laku && f < S.ganti ? 3 : 4,
    getarAtap: f > S.menara && f < S.masalah ? Math.max(0, 1 - Math.abs(f - S.rakit[3] - 10) / 8) : 0,
  };
};

/* ---------- pemain di jalan ---------- */
const AdaToko: React.FC<{ f: number; dalam?: React.ReactNode; meja?: React.ReactNode }> = ({ f, dalam, meja }) => {
  const t = toko(f);
  return <><TokoBelakang f={f} t={t} />{dalam}<TokoDepan f={f} t={t} atasMeja={meja} /></>;
};
const PapanPromo: React.FC<{ f: number }> = ({ f }) => {
  if (f < S.promo) return null;
  const p = kf(f, [[S.promo, 0], [S.promo + 5, 1]], (q) => q * q);
  return (
    <>
      <Bayang x={330} z={170} w={330} />
      <Berdiri x={330} y={-(1 - p) * 1100} z={170} hadap={0.5} putar={(1 - p) * 40 + getar(f, S.promo + 5, 9, 0.7, 0.12)}>
        <path d="M-120 0L-96 -150M120 0L96 -150" stroke="#5A3A2E" strokeWidth={17} strokeLinecap="round" />
        <rect x={-172} y={-424} width={344} height={300} rx={20} fill={TINTA} opacity={0.35} transform="translate(9 11)" />
        <rect x={-172} y={-424} width={344} height={300} rx={20} fill="#FFD23F" stroke="#B52A3B" strokeWidth={13} />
        <T y={-352} s={39}>BELI APA AJA</T>
        <g transform={`rotate(-5 0 -270) scale(${1 + Math.sin(f * 0.4) * 0.035})`}><T y={-256} s={99} w="#EF4B55" tepi="#fff" lebarTepi={16}>GRATIS</T></g>
        <T y={-166} s={47}>APA AJA!</T>
      </Berdiri>
      <Tempel o={[330, -200, 200]}><Hantam l={f - S.promo - 5} s={1.1} /></Tempel>
    </>
  );
};
const Daun: React.FC<{ f: number; t0: number; z?: number }> = ({ f, t0, z = 330 }) => {
  const x = -1100 + (f - t0) * 34;
  return x > 1500 ? null : <><Bayang x={x} z={z} w={110} /><Berdiri x={x} y={-52 - Math.abs(Math.sin(f * 0.24)) * 58} z={z} putar={f * 17}>{Array.from({ length: 9 }, (_, i) => <ellipse key={i} rx={56} ry={18 + (i % 3) * 13} fill="none" stroke={i % 2 ? "#A9793F" : "#7D5426"} strokeWidth={6} transform={`rotate(${i * 21})`} />)}</Berdiri></>;
};
const AyamDi: React.FC<{ f: number }> = ({ f }) => {
  if (f < S.ayam || f > S.wah + 30) return null;
  const pergi = f >= S.ayamPergi + 4;
  const x = pergi ? 110 - (f - S.ayamPergi - 4) * 21 : kf(f, [[S.ayam, -760], [S.ayamLihat - 2, 110]], (q) => q);
  const jalan = pergi || f < S.ayamLihat - 2;
  const toleh = naik(f, S.ayamToleh, 4) * (1 - naik(f, S.ayamPergi - 2, 4));
  return <><Bayang x={x} z={250} w={190} /><Berdiri x={x} z={250} skala={1.08}><g transform={`scale(${pergi ? -1 : 1} 1)`}><Ayam langkah={jalan ? f * 0.75 : undefined} angguk={jalan ? Math.sin(f * 1.5) * 9 : toleh > 0.1 ? 0 : -24 + Math.sin(f * 0.35) * 5} toleh={toleh} kedip={f > S.ayamToleh + 10 && f < S.ayamToleh + 14 ? 0.05 : 1} /></g></Berdiri></>;
};
const IBU_X = 250;
/** Semua yang terjadi di jalan, menurut waktu. */
const Pemain: React.FC<{ f: number }> = ({ f }) => {
  // pembuka: narator jatuh ke kursi plastik
  if (f < S.terjun) {
    const jt = kf(f, [[0, -300], [S.jatuh, 0]], (q) => q * q);
    const dimulai = f >= m("mulai");
    const M = m("mulai");
    const jx = X.juna;
    const kop = f >= S.koper && f < S.pede;
    const melayang = f > S.menara;
    return (
      <>
        <Berdiri x={X.tanya} z={-20} skala={0.95}><KursiPlastik bagian="belakang" /><KursiPlastik bagian="depan" /></Berdiri>
        {dimulai && f < S.orang + 4 ? Array.from({ length: 13 }, (_, i) => {
          const q = pop(f, M + 14 + i * 2.2, 13);
          const [dx, dz, dy] = [(random(`qx${i}`) - 0.5) * 1000, -420 + random(`qz${i}`) * 640, -180 - random(`qy${i}`) * 640];
          return Math.abs(dx) < 230 && dz > -80 ? null : <Berdiri key={i} x={X.tanya + dx} y={dy + Math.sin(f * 0.09 + i) * 22} z={dz} skala={q * (0.7 + random(`qs${i}`) * 0.9)} putar={Math.sin(f * 0.11 + i) * 17}><T s={210} w={["#EF4B55", "#FFD23F", "#2FB6A8", "#3A7BE8", "#C45BD0"][i % 5]} tepi={TINTA} lebarTepi={24} huruf={i % 2 ? "Playfair" : "Jakarta"}>?</T></Berdiri>;
        }) : null}
        <Tn f={f} x={X.tanya} y={-104 + jt} z={30} p={{
          mood: [[0, "kaget"], [22, "senang"], [m("eh") + 30, "pikir"], [M + 10, "kaget"], [M + 44, "pikir"], [S.orang - 12, "senang"]], kaki: 0.7,
          gepeng: getar(f, S.jatuh, 0.3, 0.62, 0.15) + getar(f, M + 12, 0.1), miring: Math.sin(f * 0.12) * 4 + (dimulai ? getar(f, M + 12, 9) : 0),
          kiri: dimulai ? [-230 - Math.sin(f * 0.3) * 22, -40 + Math.sin(f * 0.3) * 30] : [-120, 60 - naik(f, 24, 8) * 40], kanan: dimulai ? [230 + Math.sin(f * 0.3 + 1) * 22, -40 - Math.sin(f * 0.3) * 30] : f > m("eh") + 26 ? [92, 92] : [225, -90 + Math.sin(f * 0.8) * 36],
          lihat: Math.sin(f * 0.06) * 0.5,
        }} />
        {/* calon pengusaha */}
        {melayang ? <Menara x={jx} z={-60} f={f} h={tinggiMenara(f)} /> : null}
        <Or f={f} x={jx} z={0} p={{
          mood: [[0, "gembira"], [S.koper, "ide"], [S.nol, "datar"], [S.nol + 14, "gembira"], [S.cv, "datar"], [S.cv + 12, "gembira"], [S.pede + 8, "licik"], [S.menara, "gembira"]],
          ...(melayang ? sorak(f) : f < S.koper ? { ...PINGGANG } : f < m("alam") - 3 ? { kiri: { x: -112, y: 128, bentuk: "buka" }, kanan: { x: 112, y: 128, bentuk: "buka" }, condong: 5, lihatY: 1.4 } : f < S.pede ? { kiri: { x: -92, y: 126, arah: -1, bentuk: "genggam" }, kanan: { x: 122, y: -30, bentuk: "tunjuk" } } : PINGGANG),
          gepeng: getar(f, S.orang + 6, 0.12) + getar(f, S.nol, 0.13) + getar(f, S.cv, 0.12) + getar(f, S.menara, 0.2), tengok: Math.sin(f * 0.1) * 4, naik: kop ? -34 : 0, goyang: Math.sin(f * 0.3) * 7,
        }} />
        {kop ? (
          <>
            <Bayang x={jx} z={120} w={300} />
            <Berdiri x={jx} y={-Math.max(0, 40 - (f - S.koper) * 6)} z={120} skala={1.15}><Koper buka={kf(f, [[S.bukaKoper, 0], [S.bukaKoper + 5, 1.12], [S.bukaKoper + 9, 1]])} /></Berdiri>
            {f > S.bukaKoper + 3 ? <><Berdiri x={jx} y={-120} z={130}><Asap l={f - S.bukaKoper - 3} s={0.8} warna="#E9DCC8" teduh="#C4B29A" /></Berdiri><Berdiri x={jx + Math.sin(f * 0.19) * 120} y={-150 - (f - S.bukaKoper) * 6.5} z={190} skala={0.95} putar={Math.sin(f * 0.3) * 22}><Ngengat f={f} /></Berdiri></> : null}
            {f >= S.nol - 5 && f < m("alam") - 3 ? <Berdiri x={jx + 120} y={-kf(f, [[S.nol - 5, 900], [S.nol, 0]], (q) => q * q)} z={190} putar={getar(f, S.nol, 14)}><T s={300} w="#EF4B55" tepi={TINTA} lebarTepi={34}>0</T></Berdiri> : null}
            <Berdiri x={jx + 120} y={-90} z={200}><Hantam l={f - S.nol} s={0.7} /></Berdiri>
          </>
        ) : null}
        {f >= S.cv - 5 && f < S.pede ? (
          <><Berdiri x={jx + 122} y={-90 - kf(f, [[S.cv - 5, 900], [S.cv, 0]], (q) => q * q)} z={150} putar={7 + getar(f, S.cv, 12)}>
            <rect x={-112} y={-300} width={224} height={300} rx={12} fill={TINTA} opacity={0.35} transform="translate(9 10)" /><rect x={-112} y={-300} width={224} height={300} rx={12} fill="#FFFBF1" stroke={TINTA} strokeWidth={6} />
            <circle cx={-66} cy={-248} r={30} fill="#BFD8FF" /><path d="M-92 -222q26 -36 52 0z" fill="#3A4FA3" /><T x={36} y={-236} s={48}>CV</T><T y={-168} s={25} tebal={600}>pengalaman:</T><T y={-62} s={116} w="#EF4B55">0</T>
          </Berdiri><Berdiri x={jx + 122} y={-220} z={170}><Hantam l={f - S.cv} s={0.5} warna="#7FD3F0" tepi="#3A7BE8" /></Berdiri></>
        ) : null}
        {melayang ? (
          <>
            {[[-430, -2300, 1], [470, -3100, 2]].map(([dx, y, i]) => <Berdiri key={i} x={jx + dx + Math.sin(f * 0.1 + i) * 60} y={y} z={60} skala={1.5}><path d={`M-70 ${Math.sin(f * 0.7) * 26}Q-34 -24 0 0Q34 -24 70 ${Math.sin(f * 0.7) * 26}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /></Berdiri>)}
            <Berdiri x={jx - 330} y={-8820} z={140} skala={1.35} putar={-14 + Math.sin(f * 0.08) * 5}><rect x={-46} y={-36} width={92} height={72} rx={12} fill="#D9DFE8" stroke={TINTA} strokeWidth={6} />{[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><path d="M46 0H70" stroke={TINTA} strokeWidth={8} /><rect x={70} y={-34} width={120} height={68} fill="#3A7BE8" stroke={TINTA} strokeWidth={6} /><path d="M110 -34V34M150 -34V34M70 0H190" stroke="#BFD8FF" strokeWidth={4} /></g>)}<circle cx={-14} cy={-4} r={7} fill={TINTA} /><circle cx={16} cy={-4} r={7} fill={TINTA} /><circle cy={18} r={9} fill={TINTA} /></Berdiri>
            <Berdiri x={jx + 420} y={-9180} z={-300} skala={2.1}><circle r={130} fill="#FFF3C4" /><circle cx={-40} cy={-30} r={26} fill="#E8D08A" /><circle cx={42} cy={34} r={36} fill="#E8D08A" /><circle cx={34} cy={-56} r={15} fill="#E8D08A" /></Berdiri>
            <Berdiri x={jx} y={-9300} z={180}><Hantam l={f - S.puncak} s={2.1} /></Berdiri>
          </>
        ) : null}
      </>
    );
  }
  // tanah lapang: siapa yang punya masalah
  if (f >= S.semua && f < S.satu) return <Ladang f={f} />;
  if (f >= S.lama) return <Peta f={f} />;
  // deretan masalah saat hujan
  if (f >= S.hujan && f < S.nah + 120 && f < S.semua) return <Masalah f={f} />;
  return <DiToko f={f} />;
};

const DiToko: React.FC<{ f: number }> = ({ f }) => {
  const dalam = f >= S.rakitSelesai - 6 && f < S.sorak ? "ada" : f >= S.bukan && f < S.butuh ? "sedih" : f >= S.satu && f < S.baru ? "ada" : f >= S.cuma ? "ada" : "";
  const lempar = f >= S.tiga && f < S.sepi;
  const jumlah = f >= S.berapa && f < S.untung;
  const mood: [number, Mood][] = [[0, "gembira"], [S.masalah, "senang"], [S.masalah + 14, "hitung"], [m("masalah") + 40, "cemas"], [S.promo - 10, "gembira"], [S.wah, "senang"], [S.tiga, "gembira"], [S.sepi, "lelah"], [S.laku - 20, "kaget"], [S.laku, "gembira"], [S.bukan, "cemas"], [S.satu, "ide"], [S.berapa, "hitung"], [S.untung, "ide"], [S.balik, "gembira"], [S.reda, "kaget"], [S.dadak, "cemas"], [S.lho, "kaget"], [S.cuma, "cemas"]];
  const sama = Math.sin(f * 0.45) > 0;
  const tangan: Pick<Pose, "kiri" | "kanan"> =
    f < S.masalah ? sorak(f)
    : f < S.promo - 7 ? { kiri: { x: -150, y: 40 + Math.sin(f * 0.25) * 12, bentuk: "buka", putar: -160 }, kanan: { x: 150, y: 40 - Math.sin(f * 0.25) * 12, bentuk: "buka", putar: -20 } }
    : f < S.wah ? { kiri: { x: -110, y: -100 + Math.sin(f * 0.6) * 20, bentuk: "genggam" }, kanan: { x: 96, y: -8, bentuk: "genggam", putar: 0, bendaDepan: true, benda: <g transform="translate(36 -36) scale(.86)"><Megafon f={f} /></g> } }
    : lempar ? { kiri: { x: -120, y: sama ? -40 : 30, bentuk: "buka" }, kanan: { x: 120, y: sama ? 30 : -40, bentuk: "buka" } }
    : f < S.empat ? { kiri: { x: -60, y: 60, bentuk: "rileks" }, kanan: { x: 34, y: -10, bentuk: "genggam" } }
    : f < S.sorak ? { kiri: { x: -110, y: 40, bentuk: "buka" }, kanan: { x: f < S.laku ? 150 : 120, y: f < S.laku ? 20 : -80, bentuk: "buka", putar: -20 } }
    : f >= S.bukan && f < S.butuh ? { kiri: { x: -74, y: -78, bentuk: "buka", putar: -70 }, kanan: { x: 74, y: -78, bentuk: "buka", putar: -110 } }
    : f >= S.satu && f < S.siapa ? { kiri: { x: -150, y: -60, bentuk: "buka", putar: -120 }, kanan: { x: 150, y: -60, bentuk: "buka", putar: -60 } }
    : jumlah ? { kiri: { x: -40, y: 90, bentuk: "genggam" }, kanan: { x: 36, y: -4, bentuk: "tunjuk", putar: -100 } }
    : f < S.balik && f >= S.untung ? { kiri: { x: -90, y: 90 }, kanan: { x: 130, y: f < m("untung") + 12 ? 50 : -90, bentuk: "buka" } }
    : f < S.reda ? sorak(f)
    : f < S.lho ? { kiri: { x: -96, y: 70, bentuk: "buka" }, kanan: { x: 96, y: 70, bentuk: "buka" } }
    : { kiri: { x: -86, y: -80, bentuk: "buka", putar: -70 }, kanan: { x: 86, y: -80, bentuk: "buka", putar: -110 } };
  const barang = [<Payung key="p" p={0.08} s={0.62} />, <g key="s" transform="scale(1.15)"><path d="M-62 0Q-70 -18 -44 -20H44Q70 -18 64 0Q60 10 -56 10Z" fill="#2FB6A8" /><path d="M-34 -18Q-6 -66 34 -18" stroke="#FFD23F" strokeWidth={15} fill="none" /></g>, <g key="k" transform="scale(1.1)"><path d="M0 60V0" stroke="#5A3A2E" strokeWidth={14} strokeLinecap="round" /><path d="M0 10L-86 -46A104 104 0 0 1 86 -46Z" fill="#EF4B55" /><path d="M0 10L-44 -82M0 10L0 -92M0 10L44 -82" stroke="#FFD23F" strokeWidth={6} /></g>, <g key="b" transform="translate(0 36) scale(1.15)"><path d="M-62 0C-78 -34 -50 -76 -16 -82C30 -92 74 -52 64 0Q0 10 -62 0Z" fill="#9A93A8" /><T y={-26} s={30} w="#fff">batu</T></g>];
  const ram = f >= S.ramai && f < S.dadak;
  return (
    <>
      <AdaToko f={f}
        dalam={dalam ? <Or f={f} x={0} z={-210} y={-18} bayang={false} p={{ mood, ...tangan, lompat: f < S.masalah ? lompat(f, S.rakitSelesai - 6, 60) : lempar ? Math.abs(Math.sin(f * 0.45)) * 18 : f >= S.ramai && f < S.reda ? lompat(f, S.ramai, 40) : 0, tengok: f >= S.masalah && f < S.promo ? Math.sin(f * 0.24) * 12 : f >= S.sepi && f < S.empat ? 14 : Math.sin(f * 0.13) * 4, gepeng: getar(f, S.ganti + 5, 0.14) + getar(f, S.reda + 6, 0.12) + getar(f, S.lho + 4, 0.17), goyang: Math.sin(f * 0.3) * 6, lihat: f >= S.reda && f < S.lho ? Math.sin(f * 0.2) * 0.9 : 0, lihatY: f >= S.dadak && f < S.lho ? -1.2 : 0 }} /> : null}
        meja={f >= S.sepi && f < S.empat ? null : null} />
      {/* debu tiap bagian toko mendarat */}
      {S.rakit.map((t, i) => f > t && f < t + 40 ? <React.Fragment key={i}><Berdiri x={-230} z={60}><Asap l={f - t - 7} s={1.05} /></Berdiri><Berdiri x={230} z={60}><Asap l={f - t - 7} s={1.05} /></Berdiri></React.Fragment> : null)}
      {f >= S.masalah && f < S.promo - 7 ? [-1, 1].map((s, i) => <Berdiri key={s} x={s * 215} y={-440 + Math.sin(f * 0.15 + i) * 18} z={40} skala={pop(f, S.masalah + 14 + i * 5)} putar={s * 14 + Math.sin(f * 0.12) * 8}><T s={230} w={i ? "#FFD23F" : "#7FD3F0"} tepi={TINTA} lebarTepi={28}>?</T></Berdiri>) : null}
      {f < S.tiga ? <PapanPromo f={f} /> : null}
      <AyamDi f={f} />
      {f < S.rakit[0] - 1 ? <Terjun f={f} /> : null}
      {[S.sepi + 6, S.siapa + 6, S.dadak + 14].map((t, i) => { const x = (i === 1 ? -1 : 1) * (-1900 + (f - t) * 78); return f >= t && Math.abs(x) < 2000 ? <React.Fragment key={t}><Bayang x={x} z={i === 1 ? 980 : 640} w={560} /><Berdiri x={x} y={34} z={i === 1 ? 980 : 640}><g transform={`scale(${i === 1 ? -1 : 1} 1)`}><Angkot f={f} /></g></Berdiri></React.Fragment> : null; })}
      {f >= S.wah - 26 && f < S.tiga ? <Tn f={f} x={-470} z={260} y={-Math.max(0, 60 - (f - S.wah) * 8)} p={{ mood: [[0, "datar"], [S.khawatir, "cemas"]], kiri: f > S.khawatir ? [-90, -20] : [-180, 100], kanan: f > S.khawatir ? [90, -20] : [180, 100], gepeng: getar(f, S.khawatir, 0.12), miring: Math.sin(f * 0.15) * 3 }} /> : null}
      {lempar ? barang.map((b, i) => { const q = ((f - S.tiga) / 26 + i / 4) % 1; const x = Math.cos(q * Math.PI * 2 + Math.PI) * 300; const y = -430 - Math.sin(q * Math.PI) * 340 * (q < 0.5 ? 1 : 0.6); return <Berdiri key={i} x={x} y={y - 60} z={40} putar={q * 720}>{b}</Berdiri>; }) : null}
      {f >= S.sepi && f < S.empat ? <Daun f={f} t0={S.sepi + 2} /> : null}
      {f >= S.dadak - 10 && f < S.lho ? <><Daun f={f} t0={S.dadak - 6} /><Berdiri x={-520 + (f - S.dadak) * 17} z={160}><Ayam langkah={f * 0.75} angguk={Math.sin(f * 1.5) * 9} /></Berdiri></> : null}
      {/* satu-satunya pembeli */}
      {f >= S.empat && f < S.sorak ? (
        <>
          <Or b={IBU} f={f} x={IBU_X + 60} z={130} p={{ mood: [[0, "senang"]], lihat: -0.7, langkah: f < S.laku - 12 ? f * 0.5 : undefined, kiri: { x: -118, y: 18, bentuk: "genggam", putar: 0, benda: f >= S.laku ? <g transform="translate(6 10)"><Payung p={0.06} s={0.62} /></g> : null }, kanan: { x: 60, y: 90, bentuk: "genggam" }, gepeng: getar(f, S.laku, 0.08) }} />
          {f >= S.laku - 14 && f < S.laku ? <Berdiri x={kf(f, [[S.laku - 14, 90], [S.laku, 190]])} y={-330} z={90}><Payung p={0.06} s={0.62} /></Berdiri> : null}
          <Berdiri x={170} y={-380} z={160}><Hantam l={f - S.laku} s={0.45} /></Berdiri>
        </>
      ) : null}
      {f >= S.bentar && f < S.bukan ? <Selidik f={f} /> : null}
      {f >= S.butuh && f < S.hujan ? <Butuh f={f} /> : null}
      {/* rombak toko */}
      {f >= S.satu && f < S.siapa ? <>{[-250, 0, 250].map((x, i) => <Berdiri key={i} x={x} y={i === 1 ? -420 : -60} z={130}><Asap l={f - S.ganti} s={2.1} /></Berdiri>)}<Berdiri x={0} y={-760} z={160}><Hantam l={f - S.ganti - 4} s={1.4} warna="#7FD3F0" tepi="#2F6FE0" /></Berdiri></> : null}
      {f >= S.siapa && f < S.berapa ? <Radar f={f} /> : null}
      {f >= S.untung && f < S.roda ? <Bumerang f={f} /> : null}
      {ram ? <Ramai f={f} n={32} datang={S.ramai - 34} pergi={naik(f, S.pulang, 30, (q) => q)} payung={1 - naik(f, S.reda + 2, 8)} /> : null}
      {f >= S.ramai && f < S.reda ? Array.from({ length: 9 }, (_, i) => { const l = f - S.ramai - 8 - i * 6; return l < 0 || l > 26 ? null : <Berdiri key={i} x={(random(`kr${i}`) - 0.5) * 760} y={-260 - l * 17} z={120} op={1 - naik(l, 18, 8)}><Koin s={1.25} putar={l * 0.4} /></Berdiri>; }) : null}
      {f >= S.baru && f < S.cuma ? <Tepuk f={f} /> : null}
      {f >= S.cuma ? <Grafik f={f} /> : null}
    </>
  );
};

/** Jatuh bebas dari puncak kepercayaan diri: selalu di tengah kamera. */
const Terjun: React.FC<{ f: number }> = ({ f }) => {
  const { k } = useRuang();
  return <Or f={f} x={k.x} y={k.y + 250 / Math.max(0.8, k.s)} z={k.z} s={0.95} bayang={false} putar={(f - S.terjun) * 23} p={{ mood: [[0, "kaget"]], ...sorak(f), goyang: Math.sin(f) * 18 }} />;
};
/** Narator menghentikan perayaan dan merebut payung. */
const Selidik: React.FC<{ f: number }> = ({ f }) => {
  const masuk = kf(f, [[S.bentar, 1300], [S.bentar + 9, 420], [S.bentar + 12, 460]], lepas);
  const tarik = naik(f, S.rebut, 8, lepas);
  const pay = <Payung p={0.06} s={0.7} />;
  const kaget = f >= S.oh;
  return (
    <>
      {f < S.kenapa ? <g style={{ filter: "grayscale(1) contrast(.92)" }}><Or f={S.bentar} x={-60} z={180} y={-70} p={{ mood: [[0, "gembira"]], ...sorak(S.bentar), goyang: 14 }} /></g> : null}
      {f < S.kenapa ? <g style={{ filter: f < S.rebut ? "grayscale(1)" : undefined }}><Or b={IBU} f={f} x={170} z={130} p={{ mood: [[0, "senang"], [S.rebut, "kaget"]], lihat: 0.7, kiri: { x: -70, y: 100 }, kanan: { x: 112, y: 20, bentuk: "buka", putar: 0 }, gepeng: getar(f, S.rebut, 0.12) }} /></g> : null}
      <Tn f={f} x={masuk + (f >= S.kenapa ? 20 : 0)} z={240} p={{
        mood: [[0, "datar"], [S.kenapa, "pikir"], [S.petir1, "kaget"], [S.oh, "kaget"], [S.oh + 14, "datar"]], lihat: f < S.kenapa ? -0.8 : f > S.petir1 ? 0 : 0.35, lihatY: f > S.petir1 && f < S.oh ? -1.5 : 0,
        kiri: f < S.kenapa ? [-240 + tarik * 60, 30 - tarik * 40] : [-190, 110], kanan: f >= S.kenapa ? [190, -30 + Math.sin(f * 0.14) * 12] : [210, 100], gepeng: getar(f, S.bentar + 9, 0.17) + getar(f, S.petir1, 0.13), miring: f < S.bentar + 9 ? -14 : Math.sin(f * 0.1) * 3 + (kaget ? 0 : 0),
      }} />
      {f < S.kenapa ? <Berdiri x={215 + tarik * 45} y={-260} z={250} putar={f >= S.rebut ? 20 + Math.sin(f * 0.5) * 9 : 0}>{pay}</Berdiri> : <Berdiri x={652} y={-292} z={250} putar={(f - S.kenapa) * 6}><g transform="translate(0 80)">{pay}</g></Berdiri>}
      <Berdiri x={250} y={-350} z={260}><Hantam l={f - S.rebut} s={0.6} /></Berdiri>
    </>
  );
};
const Butuh: React.FC<{ f: number }> = ({ f }) => {
  const buka = kf(f, [[S.mekar - 3, 0], [S.mekar + 2, 1.18], [S.mekar + 6, 0.94], [S.mekar + 10, 1]]);
  return (
    <>
      <Or b={IBU} f={f} x={240} z={260} p={{ mood: [[0, "cemas"], [S.mekar, "gembira"]], kanan: { x: 62, y: -8, bentuk: "genggam", putar: -90, bendaDepan: false }, kiri: { x: -86, y: 96 }, gepeng: getar(f, S.mekar, 0.14), lompat: f > S.mekar ? lompat(f, S.mekar, 26, 0.3) : 0 }} />
      <Berdiri x={302} y={-268 - (f > S.mekar ? lompat(f, S.mekar, 26, 0.3) : 0)} z={264} putar={Math.sin(f * 0.16) * 7}><Payung p={buka} s={1.25} /></Berdiri>
      <Berdiri x={302} y={-600} z={240}><Hantam l={f - S.mekar} s={1.2} /></Berdiri>
      {f >= S.lihat - 4 ? <Tn f={f} x={700} z={240} p={{ mood: [[0, "senang"], [m("lihat"), "gembira"]], kanan: [230, -60], kiri: [-190, 90], gepeng: getar(f, m("lihat"), 0.1) }} /> : null}
    </>
  );
};
/** Orang-orang yang kehujanan, dilihat lewat kaca pembesar. */
const Masalah: React.FC<{ f: number }> = ({ f }) => {
  const jalanK = X.kakek - 260 + (f - S.kardus) * 3.1;
  const ikan = f - S.ikan;
  return (
    <>
      <Or b={BOCAH} f={f} x={X.bocah - 90 + (f - S.hujan) * 3.2} z={60} s={1.12} p={{ mood: [[0, "cemas"]], langkah: f * 0.62, condong: 9, kiri: { x: -88, y: -128, bentuk: "buka", putar: -50 }, kanan: { x: 88, y: -128, bentuk: "buka", putar: -130 }, lihat: 0.5 }} />
      <Berdiri x={X.bocah + 330 - (f - S.hujan) * 2.6} z={-120}><g transform="scale(2)"><Pion i={3} /></g></Berdiri>
      <Tempel o={[X.sepatu + 10, -1, 120]} v={[0, 0, 1]}><ellipse rx={330} ry={120} fill="#7FA6DA" /><ellipse rx={270} ry={88} fill="#A9C9EE" /></Tempel>
      <Berdiri x={X.sepatu} y={-Math.abs(Math.sin((f - S.sepatu) * 0.2)) * 70 + 6} z={110} skala={1.05} putar={Math.sin((f - S.sepatu) * 0.2) * -9}><Sepatu /></Berdiri>
      {f >= S.sepatu - 2 && f < S.motor ? [-1, 1].map((s) => <Berdiri key={s} x={X.sepatu + s * 130} z={130}>{Array.from({ length: 6 }, (_, i) => { const l = ((f - S.sepatu) % 15.7) - 1; return l < 0 ? null : <ellipse key={i} cx={s * l * (6 + i * 3)} cy={-l * (22 - i * 2) + l * l * 1.7} rx={13 - i} ry={17 - i} fill="#A9D4FF" stroke="#fff" strokeWidth={4} />; })}</Berdiri>) : null}
      <Bayang x={X.motor} z={90} w={420} />
      <Berdiri x={X.motor + Math.sin(f * 1.4) * (f % 30 < 14 ? 5 : 0)} z={90} skala={1.08}><Motor f={f} /></Berdiri>
      <Or b={MAS} f={f} x={X.motor - 210} z={60} p={{ mood: [[0, "lelah"], [S.motor + 18, "cemas"]], condong: 12, lihat: 0.6, langkah: f * 0.22, kiri: { x: 90, y: 96, bentuk: "buka" }, kanan: { x: 150, y: 80, bentuk: "buka", putar: 0 }, gepeng: getar(f, S.motor + 12, 0.1) }} />
      {f >= S.motor ? <Berdiri x={X.motor + 120} y={-330} z={140} skala={0.8}><Stiker l={f - S.motor - 11} x={0} y={-60} r={-8}><rect x={-150} y={-54} width={300} height={92} rx={18} fill="#FFD23F" stroke={TINTA} strokeWidth={9} /><T y={14} s={58}>brebet…</T></Stiker></Berdiri> : null}
      {f >= S.kardus - 5 ? <><Or b={KAKEK} f={f} x={jalanK} z={80} s={1.08} p={{ mood: [[0, "datar"]], langkah: f < S.nah ? f * 0.36 : undefined, lihat: 0.5, kiri: { x: -98, y: -128, bentuk: "buka", putar: -80 }, kanan: { x: 98, y: -128, bentuk: "buka", putar: -100 } }} />
      <Berdiri x={jalanK} y={-425 - Math.abs(Math.sin(f * 0.36)) * 8} z={92} skala={1.18} putar={Math.sin(f * 0.18) * 3}><KardusAkuarium /></Berdiri></> : null}
      {ikan >= 0 && ikan < 34 ? <Berdiri x={jalanK + ikan * 8} y={-640 - ikan * 24 + ikan * ikan * 0.95} z={96} skala={1.25} putar={-50 + ikan * 7}><path d="M-46 0Q0 -44 46 0Q0 44 -46 0ZM38 0L82 -32V32Z" fill="#FF8A3D" stroke="#fff" strokeWidth={6} strokeLinejoin="round" /><circle cx={-20} cy={-6} r={8} fill={TINTA} /></Berdiri> : null}
      {f >= S.mana - 2 && f < S.nah ? <Or f={f} x={X.kakek - 160} y={kf(f, [[S.mana, 460], [S.mana + 9, -30], [S.mana + 13, 0]], lepas)} z={210} p={{ mood: [[0, "kaget"], [S.mana + 26, "curiga"]], lihat: 0.8, kanan: { x: 160, y: -22 + Math.sin(f * 0.7) * 8, bentuk: "tunjuk", putar: -8 }, kiri: { x: -88, y: 110 }, tengok: -5, goyang: Math.sin(f * 0.4) * 8 }} /> : null}
      {f >= S.mana - 2 ? <Tn f={f} x={f < S.nah ? X.kakek + 290 : X.kakek + 620} z={240} p={{ mood: [[0, "senang"], [S.nah, "pikir"], [m("nah") + 26, "gembira"]], lihat: f < S.nah ? 0.9 : 0, langkah: f < S.nah ? undefined : undefined, kiri: f < S.nah ? [-190, 100] : [-190, 60], kanan: f < S.nah ? [205, 20] : [170, 20], miring: Math.sin(f * 0.1) * 3, gepeng: getar(f, S.nah + 4, 0.1) }} /> : null}
      {f >= S.mana - 2 && f < S.nah ? <Berdiri x={X.kakek + 482} y={-240} z={250}><BingkaiLup r={74} putar={12} /></Berdiri> : null}
      {f >= S.nah ? <Berdiri x={X.kakek + 620 + kf(f, [[S.nah, 260], [m("nah") + 14, 54]], lepas)} y={kf(f, [[S.nah, -180], [m("nah") + 14, -296]], lepas)} z={262}>
        <circle r={104} fill="#FFB26B" /><ellipse rx={56} ry={74 * (f % 60 < 4 ? 0.1 : 1)} fill={TINTA} /><circle cx={16 + Math.sin(f * 0.15) * 8} cy={-28} r={22} fill="#fff" /><circle cx={-18} cy={30} r={10} fill="#fff" opacity={0.8} /><BingkaiLup r={104} putar={24} />
      </Berdiri> : null}
    </>
  );
};
const NYALA = [4, 9, 13, 18, 24, 29, 33, 38, 44];
const Ladang: React.FC<{ f: number }> = ({ f }) => (
  <>
    {Array.from({ length: 81 }, (_, i) => {
      const x = X.ladang + ((i % 9) - 4) * 165 + (random(`lx${i}`) - 0.5) * 60;
      const z = 40 + Math.floor(i / 9) * 125 + (random(`lz${i}`) - 0.5) * 40;
      const n = NYALA.indexOf(i);
      const t = S.punya + 8 + n * 4;
      const hidup = n >= 0 ? pop(f, t) : 0;
      const bayar = n >= 0 ? f - S.bayar - 4 - n * 3 : -1;
      const lahir = pop(f, S.semua - 4 + random(`ll${i}`) * 9, 9);
      return (
        <React.Fragment key={i}>
          {hidup > 0 ? <Tempel o={[x, 32, z]} v={[0, 0, 1]}><circle r={86 * hidup + Math.sin(f * 0.2 + i) * 6} fill="#FFD23F" opacity={0.75} /><circle r={56 * hidup} fill="#FFF3C4" /></Tempel> : null}
          <Bayang x={x} z={z} w={110} />
          <Berdiri x={x} y={-(hidup > 0 ? Math.abs(Math.sin((f - t) * 0.3)) * 34 : 0)} z={z} skala={2.2 * lahir}><Pion i={i} abu={hidup > 0 ? 0 : 1} /></Berdiri>
          {hidup > 0 ? <Berdiri x={x} y={-250 + Math.sin(f * 0.15 + i) * 8} z={z} skala={hidup}><path d="M-52 -96H52Q74 -96 74 -74V-14Q74 8 52 8H14L0 34L-14 8H-52Q-74 8 -74 -14V-74Q-74 -96 -52 -96Z" fill="#fff" stroke={TINTA} strokeWidth={7} />{n % 3 === 0 ? <g transform="translate(0 -2)"><Payung s={0.3} /></g> : n % 3 === 1 ? <g transform="translate(-4 -86) scale(.5)"><JasHujan /></g> : <g transform="translate(-4 -14) scale(.34)"><Sepatu /></g>}</Berdiri> : null}
          {bayar >= 0 && bayar < 40 ? <Berdiri x={x} y={-330 - bayar * 22} z={z + bayar * 6} op={1 - naik(bayar, 30, 10)}><Koin s={1.3 + bayar * 0.03} putar={bayar * 0.35} /></Berdiri> : null}
        </React.Fragment>
      );
    })}
  </>
);
const Radar: React.FC<{ f: number }> = ({ f }) => {
  const l = f - S.siapa;
  return (
    <>
      {[0, 1, 2].map((i) => { const q = ((l - 8) / 34 + i / 3) % 1; return l < 8 ? null : <Tempel key={i} o={[0, -2, 200]} v={[0, 0, 1]}><circle r={1000 * q} fill="none" stroke="#FFD23F" strokeWidth={34 * (1 - q)} opacity={1 - q} /></Tempel>; })}
      {Array.from({ length: 22 }, (_, i) => {
        const x = (random(`dx${i}`) - 0.5) * 1700;
        const z = 230 + random(`dz${i}`) * 760;
        const cari = i % 3 === 0;
        const d = Math.hypot(x, z - 200);
        const t = S.siapa + 10 + d / 30;
        const p = cari ? pop(f, t) : 0;
        return <React.Fragment key={i}><Bayang x={x} z={z} w={100} /><Berdiri x={x + Math.sin(f * 0.06 + i) * 20} y={p > 0 ? -Math.abs(Math.sin((f - t) * 0.3)) * 26 : 0} z={z} skala={2}><Pion i={i} abu={cari && p > 0 ? 0 : 1} /></Berdiri>{p > 0 ? <Berdiri x={x} y={-190} z={z} skala={p * 1.15}><path d="M0 0C-58 -70 -74 -96 -74 -128A74 74 0 0 1 74 -128C74 -96 58 -70 0 0Z" fill="#EF4B55" stroke={TINTA} strokeWidth={8} /><circle cy={-126} r={48} fill="#fff" /><g transform="translate(0 -92)"><Payung s={0.28} /></g></Berdiri> : null}</React.Fragment>;
      })}
    </>
  );
};
/** Uang keluar, berputar, lalu pulang membawa teman. */
const Bumerang: React.FC<{ f: number }> = ({ f }) => {
  const q = kf(f, [[m("untung") + 10, 0], [S.balik, 1]], (x) => x);
  const t = q * Math.PI * 2;
  const [x, y, z] = [130 + Math.sin(t) * 330, -470 - Math.sin(q * Math.PI) * 360, -100 + (1 - Math.cos(t)) * 270];
  const n = q > 0.55 ? 3 : 1;
  return f >= S.balik ? <>{[0, 1, 2].map((i) => <Berdiri key={i} x={(i - 1) * 150} y={-470 - lompat(f + i * 3, S.balik, 46, 0.32)} z={70} skala={i === 1 ? 1.9 : 1.6}><Koin putar={i === 1 ? 0 : (f - S.balik) * 0.16} /></Berdiri>)}<Berdiri x={0} y={-440} z={80}><Hantam l={f - S.balik} s={1.3} /></Berdiri></> : (
    <>{q > 0 ? Array.from({ length: n * 1 }, (_, i) => { const u = t - i * 0.34; return <Berdiri key={i} x={i ? 130 + Math.sin(u) * 330 : x} y={i ? y + i * 26 : y} z={i ? -100 + (1 - Math.cos(u)) * 270 : z} skala={1.7}><Koin putar={f * 0.5 + i} /></Berdiri>; }) : null}</>
  );
};
const Tepuk: React.FC<{ f: number }> = ({ f }) => {
  const pukul = S.tepuk.reduce((n, t) => n + (f < t - 7 || f > t + 8 ? 0 : kf(f, [[t - 7, 0], [t, 1], [t + 8, 0]])), 0);
  const g = S.tepuk.reduce((n, t) => n + getar(f, t, 0.17, 0.7, 0.16), 0);
  const menang = f >= S.solusi;
  return (
    <>
      <Or f={f} x={menang ? 120 : 130} z={320} p={{ mood: [[0, "cemas"], [S.solusi, "kaget"], [S.solusi + 7, "gembira"]], gepeng: g + getar(f, S.solusi + 6, 0.16), ...(menang ? { kiri: { x: -86, y: 118, arah: -1, bentuk: "genggam" }, kanan: { x: 92, y: -124, bentuk: "genggam" } } : { kiri: { x: -84, y: 140 }, kanan: { x: 84, y: 140 } }), tengok: menang ? -5 : 7 - g * 40, lihat: menang ? 0.3 : -0.4, lompat: menang ? lompat(f, S.solusi + 6, 44, 0.3) : 0, goyang: g * 60 }} />
      {menang ? <Berdiri x={215} y={-390 - lompat(f, S.solusi + 6, 44, 0.3)} z={326} putar={Math.sin(f * 0.2) * 8}><path d="M-34 0H34L22 -34H-22Z" fill="#C98512" /><path d="M-72 -160H72C72 -76 34 -34 0 -30C-34 -34 -72 -76 -72 -160Z" fill="#FFD23F" stroke="#C98512" strokeWidth={7} /><path d="M-72 -140C-118 -140 -112 -84 -56 -82M72 -140C118 -140 112 -84 56 -82" stroke="#FFD23F" strokeWidth={15} fill="none" /><g transform="translate(0 -70)"><Payung s={0.29} /></g></Berdiri> : null}
      <Tn f={f} x={-210} z={330} p={{ mood: [[0, "senang"], [S.baru + 30, "pikir"], [S.solusi, "gembira"]], lihat: 0.7, kanan: menang ? [120, 40 + Math.sin(f * 0.9) * 30] : [250 + pukul * 20, -120 + pukul * 66], kiri: menang ? [40, 50 - Math.sin(f * 0.9) * 30] : [-200, 100], gepeng: pukul * 0.05, miring: menang ? Math.sin(f * 0.2) * 5 : pukul * 5 }} />
      {S.tepuk.map((t) => <Berdiri key={t} x={22} y={-292} z={345}><Hantam l={f - t} s={0.24} /></Berdiri>)}
    </>
  );
};
/** Permintaan naik turun mengikuti hujan. */
const Grafik: React.FC<{ f: number }> = ({ f }) => {
  const h = hujanPada(f);
  const [w, t] = [760, 300];
  const titik = Array.from({ length: 60 }, (_, i) => { const ff = f - (59 - i) * 1.5; return `${(i / 59) * w} ${t - 26 - (ff < S.cuma ? 0.08 : hujanPada(ff - 3)) * (t - 70)}`; });
  const masuk = kf(f, [[S.cuma, -900], [S.cuma + 9, 24], [S.cuma + 13, 0]], lepas);
  return (
    <>
      <Berdiri x={0} y={-800 + masuk} z={150} hadap={0.4} skala={0.76} putar={getar(f, S.cuma + 9, 4)}>
        <g transform={`translate(${-w / 2 - 24} ${-20})`}>
          <rect width={w + 48} height={t + 64} rx={30} fill={TINTA} opacity={0.35} transform="translate(10 12)" /><rect width={w + 48} height={t + 64} rx={30} fill="#FFFBF1" stroke={TINTA} strokeWidth={9} />
          <g transform="translate(24 54)"><path d={`M0 ${t - 26}H${w}`} stroke="#C9BEDA" strokeWidth={5} /><path d={`M0 ${t - 26}L${titik.join("L")}V${t - 26}Z`} fill={h > 0.5 ? "#7FC4FF" : "#FFC2B5"} opacity={0.7} /><path d={`M${titik.join("L")}`} fill="none" stroke={h > 0.5 ? "#2F6FE0" : "#EF4B55"} strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" /><circle cx={w} cy={Number(titik[59].split(" ")[1])} r={22} fill={h > 0.5 ? "#2F6FE0" : "#EF4B55"} stroke="#fff" strokeWidth={7} /></g>
          <T x={34} y={54} s={42} anchor="start">pembeli payung</T>
        </g>
      </Berdiri>
      <Ramai f={f} n={22} datang={S.cuma + 4} pergi={1 - h} payung={h} z0={190} />
    </>
  );
};

/* ---------- peta kota yang terbuka seperti buku lipat ---------- */
const BUTUH: [number, number, string, string][] = [[-330, 60, "lapar", "#EF4B55"], [-290, -330, "atap bocor", "#3A7BE8"], [30, -480, "cucian numpuk", "#2FB6A8"], [330, -300, "sakit gigi", "#C45BD0"], [330, 40, "macet", "#FF8A3D"], [190, 390, "anak rewel", "#F0A51E"], [-190, 380, "haus", "#1F8FBF"]];
const Peta: React.FC<{ f: number }> = ({ f }) => {
  const b = naik(f, S.lama, 20, lepas);
  const c = X.peta;
  const L = 900;
  const sunyi = f >= S.hening;
  const [W1, W2] = [L * b, 720];
  const mm = m("hujanaja");
  return (
    <>
      <Poli t={[[c - 2600, 2, -2600], [c + 2600, 2, -2600], [c + 2600, 2, 2200], [c - 2600, 2, 2200]]} isi="#2E8F86" />
      {Array.from({ length: 13 }, (_, i) => <Poli key={i} t={[[c - 2600, 1, -2400 + i * 360], [c + 2600, 1, -2400 + i * 360], [c + 2600, 1, -2400 + i * 360 + 170], [c - 2600, 1, -2400 + i * 360 + 170]]} isi="#35A096" />)}
      <Poli t={[[c - W1 - 30, 0, -W2 - 30], [c + W1 + 30, 0, -W2 - 30], [c + W1 + 30, 0, W2 + 30], [c - W1 - 30, 0, W2 + 30]]} isi="#1C6660" op={0.6} />
      <Poli t={[[c - W1, -1, -W2], [c + W1, -1, -W2], [c + W1, -1, W2], [c - W1, -1, W2]]} isi="#FFF3D6" />
      {b > 0.6 ? <>
        <Poli t={[[c - W1 + 20, -2, 180], [c - 200, -2, 120], [c + 180, -2, 230], [c + W1 - 20, -2, 170], [c + W1 - 20, -2, 260], [c + 180, -2, 320], [c - 200, -2, 210], [c - W1 + 20, -2, 270]]} isi="#8FD3F0" />
        {[-560, -130, 230].map((z) => <Poli key={z} t={[[c - W1 + 20, -3, z - 28], [c + W1 - 20, -3, z - 28], [c + W1 - 20, -3, z + 28], [c - W1 + 20, -3, z + 28]]} isi="#D9C7A6" />)}
        {[-590, -100, 390].map((x) => <Poli key={x} t={[[c + x - 26, -3, -W2 + 20], [c + x + 26, -3, -W2 + 20], [c + x + 26, -3, W2 - 20], [c + x - 26, -3, W2 - 20]]} isi="#D9C7A6" />)}
        {[-W1 / 3, W1 / 3].map((x) => <Poli key={x} t={[[c + x - 3, -4, -W2], [c + x + 3, -4, -W2], [c + x + 3, -4, W2], [c + x - 3, -4, W2]]} isi="#CDB68F" op={0.7} />)}
      </> : null}
      {Array.from({ length: 57 }, (_, i) => {
        const depan = i >= 27;
        const n = i - 27;
        const x = depan ? [-790, -690, 500, 610, 740, -480][n % 6] : [-760, -480, -360, -230, 20, 130, 260, 540, 700][i % 9] + (random(`gx${i}`) - 0.5) * 34;
        const z = depan ? [-30, 90, 400, 520, 640][Math.floor(n / 6)] : [-640, -400, -260][Math.floor(i / 9)] + (random(`gz${i}`) - 0.5) * 30;
        const p = pop(f, S.lama + 12 + random(`gt${i}`) * 22, 14);
        const h = (90 + random(`gh${i}`) * 210) * p;
        const w = [["#FF9F6B", "#D9733F", "#FFC59F"], ["#7FC8C2", "#4E9C97", "#B0E2DD"], ["#F5C65B", "#CC9A2F", "#FFE096"], ["#C79BE0", "#9A6CB8", "#E3C6F3"], ["#86A9EA", "#587CC2", "#B7CDF8"]][i % 5];
        return p > 0.02 ? { z, el: <Kotak key={i} x={c + x} z={z} w={86} h={h} d={80} depan={w[0]} sisi={w[1]} atas={w[2]} Muka={(q) => Array.from({ length: Math.floor(h / 48) * 2 }, (_, n) => <Poli key={n} t={[q(16 + (n % 2) * 32, 14 + Math.floor(n / 2) * 48), q(38 + (n % 2) * 32, 14 + Math.floor(n / 2) * 48), q(38 + (n % 2) * 32, 40 + Math.floor(n / 2) * 48), q(16 + (n % 2) * 32, 40 + Math.floor(n / 2) * 48)]} isi="#FFFBF1" />)} /> } : null;
      }).filter((q) => q !== null).sort((p, q) => p.z - q.z).map((q) => q.el)}
      {b > 0.9 ? Array.from({ length: 34 }, (_, i) => {
        const [x, z] = [(random(`px${i}`) - 0.5) * 1240, -60 + random(`pz${i}`) * 720];
        if (f >= S.jangan && f < S.selalu && Math.abs(x) < 330) return null;
        if (f >= S.muncul && Math.abs(x) < 520) return null;
        return <Berdiri key={i} x={c + x} z={z} skala={pop(f, S.lama + 20 + i, 12) * (0.8 + random(`ps${i}`) * 0.5)}><rect x={-5} y={-34} width={10} height={34} fill="#8A5A3B" /><circle cy={-58} r={34} fill="#2FA36B" /><circle cx={-9} cy={-67} r={19} fill="#5CC98F" /></Berdiri>;
      }) : null}
      {b > 0.9 ? [[-130, 1, "#EF4B55"], [230, -1, "#FFC93F"], [-560, -1, "#3A7BE8"], [230, 1, "#C45BD0"]].map(([z, a, w], i) => {
        const x = (((f * 9 * Number(a) + i * 410) % 1500) + 1500) % 1500 - 750;
        return f >= S.muncul || (f >= S.jangan && f < S.selalu) ? null : <Kotak key={i} x={c + x} z={Number(z) + Number(a) * 14} w={74} h={34} d={26} depan={w as string} sisi={w as string} atas="#FFFBF1" />;
      }) : null}
      {f >= S.selalu ? BUTUH.map(([x, z, t, w], i) => {
        const p = pop(f, S.selalu + 6 + i * 7, 13);
        const l = t.length * 21 + 62;
        return p > 0 && !(sunyi && Math.abs(x) < 480 && z > 0) && (f < S.muncul || z < 0) ? <Berdiri key={t} x={c + x} y={-10 - Math.abs(Math.sin(f * 0.13 + i)) * 26} z={z} skala={p * (f < S.muncul ? 1.25 : 0.9)} putar={Math.sin(f * 0.1 + i) * 5}><path d={`M0 0L-22 -62H22Z`} fill={TINTA} /><rect x={-l / 2} y={-140} width={l} height={86} rx={43} fill={w} stroke={TINTA} strokeWidth={8} /><T y={-83} s={41} w="#fff">{t}</T></Berdiri> : null;
      }) : null}
      {/* narator raksasa di atas peta */}
      {f >= S.jangan - 2 && f < S.selalu ? <Tn f={f} x={c - 20} z={250} p={{ mood: [[0, "senang"], [m("jangan") + 24, "datar"], [S.tanya, "pikir"], [m("tanya") + 16, "gembira"]], kanan: f < S.tanya ? [235, -50 + Math.sin(f * 0.5) * 26] : [140, -170], kiri: f < S.tanya ? [-120, 80] : [-200, 90], miring: Math.sin(f * 0.13) * 5, gepeng: getar(f, S.jangan + 8, 0.13) + getar(f, S.tanya + 3, 0.12) }} /> : null}
      {f >= S.muncul ? (
        <>
          {f < S.hening ? <><Or f={f} x={c} z={120} y={kf(f, [[S.muncul, 480], [S.muncul + 5, -150], [S.muncul + 13, 0]])} bayang={f > S.muncul + 5} p={{ mood: [[0, "ide"], [mm + 34, "gembira"]], kanan: { x: 96, y: -120, bentuk: "genggam", putar: -90 }, kiri: { x: -92, y: 122, arah: -1, bentuk: "genggam" }, gepeng: getar(f, S.muncul + 13, 0.15), tengok: Math.sin(f * 0.2) * 5, goyang: Math.sin(f * 0.4) * 9 }} />
            <Berdiri x={c + 100} y={-375 + kf(f, [[S.muncul, 480], [S.muncul + 5, -150], [S.muncul + 13, 0]])} z={126} putar={Math.sin(f * 0.25) * 8}><Payung p={kf(f, [[S.muncul + 3, 0], [S.muncul + 9, 1.15], [S.muncul + 13, 1]])} s={1.15} /></Berdiri>
            <Berdiri x={c} y={-60} z={150}><Asap l={f - S.muncul - 2} s={1.7} /></Berdiri></> : null}
          {sunyi ? (
            <>
              <Or f={f} x={c + 172} z={215} p={{ mood: [[0, "gembira"]], kanan: { x: 92, y: -30, bentuk: "genggam", putar: -90 }, kiri: { x: -88, y: 122, arah: -1, bentuk: "genggam" }, goyang: 0, lihat: -0.4 }} />
              <Berdiri x={c + 262} y={-300} z={219} putar={6}><Payung s={0.72} /></Berdiri>
              <Tn f={f} x={c - 90} z={300} p={{ mood: [[0, "datar"]], rambut: f > S.rapat ? Math.sin(f * 0.17) * 3 : 0, kiri: [-196, 112], kanan: [196, 112], lihat: f > S.rapat ? 0 : 0.12 }} />
              {f > S.ayam2 - 2 ? <Berdiri x={c - 420 + naik(f, S.ayam2, 16, lepas) * 142} z={335} skala={0.8}><Ayam langkah={f < S.ayam2 + 14 ? f * 0.8 : undefined} toleh={naik(f, S.ayam2 + 20, 4)} kedip={f > S.ayam2 + 30 && f < S.ayam2 + 34 ? 0.05 : 1} /></Berdiri> : null}
            </>
          ) : null}
        </>
      ) : null}
    </>
  );
};

/* ---------- adegan layar penuh (bukan di jalan) ---------- */
const Gerigi: React.FC<{ f: number; macet?: boolean }> = ({ f, macet }) => {
  const t0 = macet ? S.henti : S.roda;
  const l = f - t0;
  const putar = macet ? kf(f, [[S.henti, 0], [S.macet, 70], [S.macet + 1, 70]], (q) => 1 - (1 - q) ** 2) + (f > S.macet ? Math.sin(f * 2.6) * 1.6 * Math.exp(-(f - S.macet) * 0.06) : 0) : l * 2.3;
  const s = macet ? kf(f, [[S.henti, 1], [S.macet, 1.12], [S.baru, 1.22]]) : kf(f, [[S.roda, 2.3], [S.roda + 13, 1], [S.ramai - 8, 1.1], [S.ramai, 2.6]]);
  const jatuh = macet ? Math.max(0, f - S.macet - 6) : 0;
  const R: [number, number, number, number, string, string, string, number][] = [[330, 850, 262, 16, "#EF4B55", "#A8232F", "KEBUTUHAN", 1], [752, 1080, 262, 16, "#3A7BE8", "#1C4AA3", "PRODUK", -1], [356, 1330, 262, 16, "#2FB67C", "#1A7A50", "KEUNTUNGAN", 1]];
  return (
    <>
      <Sinar f={macet ? kf(f, [[S.henti, 0], [S.macet, 30]]) : f * 1.5} a={macet ? "#3B2D5E" : "#FFC93F"} b={macet ? "#453669" : "#FFD766"} y={1080} />
      {macet ? null : <GarisPusat f={f} y={1080} kuat={0.35 * (1 - naik(f, S.roda, 20))} />}
      <g transform={`translate(540 1290) rotate(${macet ? kf(f, [[S.henti, 0], [S.macet, -3], [S.macet + 4, 4]]) : Math.sin(l * 0.05) * 4}) scale(${s * 0.93}) translate(-540 -1080)`}>
        {R.map(([x, y, r, g, w, t, n, arah], i) => {
          const p = macet ? 1 : pop(f, S.roda + 2 + i * 9, 13);
          const d = macet && i === 0 ? jatuh : 0;
          return <g key={n} transform={`translate(${x - d * 5} ${y + d * d * 0.62}) scale(${p}) rotate(${d * 3})`}><Roda r={r} gigi={g} putar={putar * arah + (i === 1 ? 11 : 0)} w={macet && i === 0 && f > S.macet ? "#8C88A0" : w} t={macet && i === 0 && f > S.macet ? "#5E5A74" : t}><T y={12} s={n.length > 8 ? 47 : 58} w={t}>{n}</T></Roda></g>;
        })}
        {/* pengusaha berlari di atas roda, terlempar saat roda macet */}
        {(() => {
          const q = macet ? Math.max(0, f - S.macet) : 0;
          const p = macet ? 1 : pop(f, S.roda + 16, 12);
          return q > 40 ? null : <g transform={`translate(${330 + q * 17} ${592 - q * 27 + q * q * 1.25}) rotate(${q * 19}) scale(${p * 0.72})`}><Orang b={JUNA} f={f} p={{ wajah: muka(f, macet ? [[0, "gembira"], [S.macet, "kaget"]] : [[0, "gembira"]]), langkah: q ? undefined : f * 0.62, condong: q ? 0 : 9, lihat: 0.6, goyang: Math.sin(f * 0.5) * 10, ...(q ? sorak(f) : { kiri: { x: -70 + Math.sin(f * 0.62) * 50, y: 70 }, kanan: { x: 70 - Math.sin(f * 0.62) * 50, y: 70 } }) }} /></g>;
        })()}
        {macet ? <><g transform="translate(540 960)"><Hantam l={f - S.macet} s={1.5} warna="#FF8A3D" tepi="#EF4B55" /></g><g transform="translate(500 1000)"><Asap l={f - S.macet - 4} s={2} warna="#8C88A0" teduh="#5E5A74" /></g></> : null}
      </g>
    </>
  );
};
const Lup: React.FC<{ f: number; isi: React.ReactNode }> = ({ f, isi }) => {
  const awal = [S.hujan, S.sepatu, S.motor, S.kardus].filter((t) => f >= t).pop()!;
  const l = f - awal;
  const lepasLup = f > S.mana - 9 ? naik(f, S.mana - 9, 9) : 0;
  const cx = 540 + Math.sin(f * 0.07) * 16;
  const cy = 1010 + Math.sin(f * 0.09) * 12;
  const r = 440 * kf(l, [[0, 0.94], [5, 1.05], [10, 1]]) + lepasLup * 1300;
  return (
    <>
      <defs><clipPath id="lup"><circle cx={cx} cy={cy} r={r} /></clipPath></defs>
      <rect width={1080} height={1920} fill="#1C1740" opacity={0.5} />
      <g clipPath="url(#lup)">{isi}</g>
      <g transform={`translate(${cx} ${cy})`}><BingkaiLup r={r} putar={34 + Math.sin(f * 0.08) * 3} /></g>
    </>
  );
};
const Meteran: React.FC<{ f: number }> = ({ f }) => {
  const l = f - S.khawatir;
  const q = kf(l, [[4, -78], [20, 40], [30, 62], [44, 88]]) + Math.sin(f * 1.7) * 4 * naik(l, 20, 10);
  const c = (d: number, r: number) => `${Math.cos(((d - 90) * Math.PI) / 180) * r} ${Math.sin(((d - 90) * Math.PI) / 180) * r}`;
  return (
    <>
      <rect width={1080} height={1920} fill="#EF2F45" opacity={0.2 * Math.max(0, Math.sin(f * 0.42)) * naik(l, 14, 10)} />
      <Stiker l={l - 3} x={620} y={1420} r={-4} s={1.12}>
        <path d="M-300 40A300 300 0 0 1 300 40Z" fill={TINTA} opacity={0.35} transform="translate(12 14)" /><path d="M-300 40A300 300 0 0 1 300 40Z" fill="#FFFBF1" stroke={TINTA} strokeWidth={13} strokeLinejoin="round" />
        {[["#2FB67C", -86, -32], ["#FFC93F", -28, 26], ["#EF4B55", 30, 86]].map(([w, x, y]) => <path key={w} d={`M${c(+x, 236)}A236 236 0 0 1 ${c(+y, 236)}`} stroke={w as string} strokeWidth={62} fill="none" />)}
        <g transform={`rotate(${q})`}><path d="M-13 0L0 -226L13 0Z" fill={TINTA} /></g><circle r={29} fill={TINTA} />
        <rect x={-262} y={54} width={524} height={84} rx={20} fill={TINTA} /><T y={112} s={43} w="#FFD23F">TINGKAT KHAWATIR</T>
      </Stiker>
    </>
  );
};
const rp = (n: number) => `Rp${n.toLocaleString("id-ID")}`;
const Harga: React.FC<{ f: number }> = ({ f }) => {
  const l = f - S.berapa;
  const n = kf(l, [[8, 5000], [26, 60000], [40, 15000], [50, 25000]]);
  return (
    <Stiker l={l - 4} x={560} y={1380} r={-5} s={1.05}>
      <g transform={`rotate(${Math.sin(f * 0.2) * 5} -330 0)`}>
        <path d="M-370 0L-250 -140H350Q390 -140 390 -100V100Q390 140 350 140H-250Z" fill={TINTA} opacity={0.35} transform="translate(12 14)" /><path d="M-370 0L-250 -140H350Q390 -140 390 -100V100Q390 140 350 140H-250Z" fill={l > 50 ? "#2FB67C" : "#FFD23F"} stroke={TINTA} strokeWidth={12} strokeLinejoin="round" /><circle cx={-276} r={25} fill={TINTA} />
        <T x={70} y={-64} s={41} w={l > 50 ? "#fff" : TINTA}>sanggup bayar</T><T x={70} y={66} s={122} w={l > 50 ? "#fff" : TINTA}>{rp(Math.round(n / 1000) * 1000)}</T>
      </g>
    </Stiker>
  );
};
const Kipasan: React.FC<{ f: number }> = ({ f }) => {
  const l = f - m("untung");
  return (
    <>
      <Stiker l={l - 14} x={290} y={1470} r={-6}><rect x={-228} y={-92} width={456} height={178} rx={28} fill="#EF4B55" stroke={TINTA} strokeWidth={11} /><T y={-28} s={40} w="#fff">uang keluar</T><T y={56} s={84} w="#fff">{rp(15000)}</T></Stiker>
      <Stiker l={f - S.balik} x={776} y={1500} r={5}><rect x={-236} y={-92} width={472} height={178} rx={28} fill="#2FB67C" stroke={TINTA} strokeWidth={11} /><T y={-28} s={40} w="#fff">uang kembali</T><T y={56} s={84} w="#fff">{rp(25000)}</T></Stiker>
    </>
  );
};
const Simulasi: React.FC = () => <g transform="translate(540 1668)"><rect x={-128} y={-32} width={256} height={48} rx={24} fill="#FFFBF1" opacity={0.92} /><T y={2} s={29} tebal={600}>Angka simulasi</T></g>;
const Kalender: React.FC<{ f: number }> = ({ f }) => {
  const q = ((f - S.tiga) / (S.sepi - S.tiga)) * 3;
  const h = Math.min(2, Math.floor(q));
  const p = q - h;
  return (
    <g transform={`translate(832 1430) rotate(${5 + Math.sin(f * 0.3) * 2}) scale(1.08)`}>
      <rect x={-150} y={-170} width={300} height={340} rx={26} fill={TINTA} opacity={0.35} transform="translate(11 13)" /><rect x={-150} y={-170} width={300} height={340} rx={26} fill="#FFFBF1" stroke={TINTA} strokeWidth={11} /><path d="M-150 -96V-144Q-150 -170 -124 -170H124Q150 -170 150 -144V-96Z" fill="#EF4B55" stroke={TINTA} strokeWidth={11} />
      <T y={-114} s={42} w="#fff">HARI</T><T y={106} s={226}>{p > 0.6 && h < 2 ? h + 2 : h + 1}</T>
      {p > 0.6 && h < 2 ? <g transform={`translate(${(p - 0.6) * 1100} ${-(p - 0.6) * 900}) rotate(${(p - 0.6) * 130}) scale(${1 + (p - 0.6) * 1.7})`}><rect x={-144} y={-92} width={288} height={256} rx={18} fill="#FFFBF1" stroke={TINTA} strokeWidth={9} /><T y={106} s={226}>{h + 1}</T></g> : null}
    </g>
  );
};

const GAYA: Record<string, Gaya> = {
  eh: { warna: "#FFD23F", y: 190, keras: true }, mulai: { warna: "#FFD23F", y: 120, besar: 165 }, orang: { warna: "#FFD23F", keras: true, y: 190 },
  modal: { warna: "#FF6A66", keras: true, y: 190, sampai: m("modal") + 30 }, alam: { warna: "#FF6A66", keras: true, y: 190 }, pede: { warna: "#FFD23F", y: 200 },
  seribu: { warna: "#FFD23F", keras: true, y: 1180, besar: 200, sampai: S.terjun }, jualan: { warna: "#FFD23F", y: 90, besar: 150, masuk: "kiri" }, masalah: { warna: "#7FD3F0", keras: true, y: 180 }, gratis: { warna: "#FFD23F", keras: true, y: 1370 },
  wah: { warna: "#fff", y: 260, besar: 170 }, strategi: { warna: "#FF6A66", keras: true, y: 180 }, tiga: { warna: "#FFD23F", keras: true, y: 170 }, sepi: { warna: "#fff", y: 1290 }, empat: { warna: "#FFD23F", y: 150, sampai: S.sorak }, sorak: { warna: "#fff", keras: true, y: 170, sampai: S.bentar },
  bentar: { warna: "#FFD23F", keras: true, y: 240, sampai: S.kenapa }, kenapa: { warna: "#FFD23F", y: 230 }, oh: { warna: "#fff", y: 300, besar: 210 }, bukan: { warna: "#fff", y: 1260, besar: 150 }, butuh: { warna: "#FFD23F", keras: true, y: 170 },
  lihat: { warna: "#FFD23F", keras: true, y: 230 }, hujan: { warna: "#7FD3F0", y: 190, masuk: "kiri" }, sepatu: { warna: "#7FD3F0", y: 190, masuk: "kiri", keras: true }, motor: { warna: "#FF9A5A", y: 190, masuk: "kiri", keras: true }, kardus: { warna: "#FFD23F", y: 180, keras: true }, mana: { warna: "#fff", y: 200 },
  nah: { warna: "#FFD23F", y: 120, besar: 150 }, semua: { warna: "#fff", y: 190, keras: true }, punya: { warna: "#FFD23F", y: 190 }, satu: { warna: "#FFD23F", y: 1290, keras: true }, siapa: { warna: "#FFD23F", y: 170, keras: true }, berapa: { warna: "#FFD23F", y: 210, keras: true }, untung: { warna: "#FFD23F", y: 170 },
  usaha: { warna: "#fff", y: 80, besar: 120, keras: true }, pulang: { warna: "#fff", y: 1290, keras: true, masuk: "kanan" }, dadak: { warna: "#fff", y: 1290, besar: 170 }, lho: { warna: "#FF6A66", y: 190, keras: true, sampai: S.henti }, henti: { warna: "#FF9A5A", y: 200, keras: true, sampai: S.baru },
  baru: { warna: "#FFD23F", y: 210, keras: true }, solusi: { warna: "#FFD23F", y: 210, keras: true }, cuma: { warna: "#7FD3F0", y: 80, keras: true, besar: 130 }, lama: { warna: "#FFD23F", y: 190 }, jangan: { warna: "#FF6A66", y: 170 }, tanya: { warna: "#FFD23F", y: 130, besar: 165 }, selalu: { warna: "#FFD23F", y: 170 }, hujanaja: { warna: "#7FD3F0", y: 100, keras: true }, rapat: { warna: "#fff", y: 150, besar: 165 },
};

export const Film: React.FC<{ musik?: boolean; suara?: boolean }> = ({ musik = true, suara = true }) => {
  const f = useCurrentFrame();
  const { k, bx, by, gx, gy } = kamera(f);
  const s = { hujan: hujanPada(f), malam: malamPada(f) };
  const r = buatRuang(k);
  const layarPenuh = (f >= S.roda && f < S.ramai) || (f >= S.henti && f < S.baru);
  const lup = f >= S.hujan && f < S.mana;
  const rayakan = f >= S.sorak && f < S.bentar;
  const beku = f >= S.bentar && f < S.rebut;
  const peta = f >= S.lama;
  const dunia = (R: typeof r, kunci: string) => (
    <Dunia3 r={R} key={kunci}>
      {rayakan ? <Sinar f={f} a="#FF9A2F" b="#FFC93F" laju={2.2} y={1000} /> : (
        <>
          <g style={{ filter: beku ? "grayscale(1)" : undefined }}>
            <Langit f={f} s={s} />
            {k.y > -3600 && !peta ? <Kota f={f} s={s} /> : null}
            {beku ? <AdaToko f={f} /> : null}
          </g>
        </>
      )}
      {rayakan ? (
        <Or f={f} x={0} z={330} y={-lompat(f, S.sorak + 3, 170, 0.27)} bayang={false} putar={Math.sin(f * 0.27) * 9} p={{ mood: [[0, "gembira"]], ...sorak(f), goyang: Math.sin(f * 0.5) * 15, gepeng: Math.cos((f - S.sorak) * 0.54) * 0.07 }} />
      ) : beku ? <Selidik f={f} /> : <Pemain f={f} />}
      {peta ? null : <Hujan f={f} kuat={s.hujan} />}
    </Dunia3>
  );
  const luar = lup ? buatRuang({ ...k, s: k.s * 0.62, rz: k.rz * 0.3 }) : null;
  const jr = f >= S.tutupLayar && f < S.lihat + 9 ? kf(f, [[S.tutupLayar, 0], [S.lihat - 2, 1500], [S.lihat + 1, 1500], [S.lihat + 9, 0]], (q) => q * q) : 0;
  const hitam = f >= S.tutup;
  const gelap = kf(f, [[S.pede, 0], [S.pede + 16, 0.72], [S.menara, 0.72], [S.menara + 4, 0]]) + kf(f, [[S.lho, 0], [S.lho + 6, 0.5], [S.henti, 0.5]]) * (f < S.henti ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: "#0F0B1E" }}>
      {hitam ? <Penutup f={f - S.tutup} /> : (
        <>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
            <defs>
              <filter id="gerak" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={`${bx.toFixed(1)} ${by.toFixed(1)}`} /></filter>
              <radialGradient id="vin" cx=".5" cy=".5" r=".75"><stop offset=".55" stopColor="#1B1030" stopOpacity="0" /><stop offset="1" stopColor="#1B1030" stopOpacity=".42" /></radialGradient>
              <radialGradient id="sorot" cx=".5" cy=".47" r=".6"><stop offset=".3" stopColor="#0F0B1E" stopOpacity="0" /><stop offset="1" stopColor="#0F0B1E" stopOpacity="1" /></radialGradient>
            </defs>
            <g transform={`translate(${gx} ${gy}) translate(540 960) scale(1.035) translate(-540 -960)`}>
              <g filter={bx + by > 1.2 ? "url(#gerak)" : undefined}>
                {layarPenuh ? <Gerigi f={f} macet={f >= S.henti} /> : luar ? <><g filter="url(#buram)"><defs><filter id="buram"><feGaussianBlur stdDeviation="7" /></filter></defs>{dunia(luar, "luar")}</g><Lup f={f} isi={dunia(r, "dalam")} /></> : dunia(r, "satu")}
              </g>
              <Petir l={f - S.petir1} x={250} /><Petir l={f - S.petir2} x={860} />
              {f >= S.khawatir && f < S.tiga ? <Meteran f={f} /> : null}
              {f >= S.tiga && f < S.sepi ? <Kalender f={f} /> : null}
              {f >= S.orang && f < S.koper ? <><GarisPusat f={f} kuat={0.75 * (1 - naik(f, S.orang + 10, 12))} dalam={560} y={960} /><Stiker l={f - S.orang - 9} x={540} y={1540} r={-5}><rect x={-392} y={-74} width={784} height={128} rx={18} fill={TINTA} /><rect x={-404} y={-88} width={784} height={128} rx={18} fill="#FFD23F" stroke={TINTA} strokeWidth={10} /><T x={-12} y={6} s={78}>CALON PENGUSAHA</T></Stiker></> : null}
              {f < 26 ? <GarisPusat f={f} kuat={0.7 * (1 - naik(f, 12, 13))} dalam={600} y={960} /> : null}
              {f >= S.terjun && f < S.rakit[0] ? <GarisPusat f={f} kuat={0.7} dalam={560} y={960} /> : null}
              {f >= S.menara && f < S.puncak + 6 ? <GarisPusat f={f} kuat={0.6} dalam={640} y={760} /> : null}
              {f >= S.promo + 5 && f < S.promo + 20 ? <GarisPusat f={f} kuat={0.8 * (1 - naik(f, S.promo + 10, 10))} dalam={620} y={960} /> : null}
              {f >= S.laku ? <><Stiker l={f < S.sorak ? f - S.laku : -1} x={400} y={1440} r={-9}><rect x={-240} y={-92} width={480} height={168} rx={26} fill="none" stroke="#EF4B55" strokeWidth={20} /><rect x={-240} y={-92} width={480} height={168} rx={26} fill="#FFFBF1" opacity={0.9} /><T y={34} s={122} w="#EF4B55">LAKU 1</T></Stiker></> : null}
              {rayakan ? <><GarisPusat f={f} kuat={0.3} warna="#FFF3C4" dalam={680} y={960} /><Konfeti l={f - S.sorak - 2} x={120} benih="a" kuat={1.05} /><Konfeti l={f - S.sorak - 2} x={960} benih="b" kuat={1.05} /></> : null}
              {f >= S.solusi + 6 && f < S.cuma ? <><Konfeti l={f - S.solusi - 6} n={50} benih="c" x={60} /><Konfeti l={f - S.solusi - 6} n={50} benih="d" x={1020} /></> : null}
              {f >= S.balik && f < S.roda ? <GarisPusat f={f} kuat={0.4 * (1 - naik(f, S.balik + 10, 14))} dalam={620} y={960} /> : null}
              {f >= S.berapa && f < S.untung ? <Harga f={f} /> : null}
              {f >= S.untung && f < S.roda ? <Kipasan f={f} /> : null}
              {f >= S.berapa + 8 && f < S.roda ? <Simulasi /> : null}
              {f >= S.reda && f < S.pulang ? <KilatLayar l={f - S.reda - 4} warna="#FFF3C4" lama={16} kuat={0.9} /> : null}
              {gelap > 0.01 ? <rect x={-60} y={-60} width={1200} height={2040} fill="url(#sorot)" opacity={gelap} /> : null}
              {f >= S.lho + 4 && f < S.henti ? <GarisPusat f={f} kuat={0.75} warna="#1B1030" dalam={600} y={960} n={70} /> : null}
              {f >= S.muncul + 4 && f < S.hening ? <GarisPusat f={f} kuat={0.55 * (1 - naik(f, S.muncul + 16, 14))} dalam={600} y={960} /> : null}
            </g>
            <rect width={1080} height={1920} fill="url(#vin)" />
            {jr > 1 ? <g transform="translate(540 900)"><PayungAtas r={jr} putar={f * 5} /></g> : null}
            <KilatLayar l={f - S.petir1} kuat={0.75} /><KilatLayar l={f - S.petir2} kuat={0.95} lama={8} /><KilatLayar l={f - S.puncak} kuat={0.8} lama={7} /><KilatLayar l={f - S.sorak} kuat={0.8} lama={5} /><KilatLayar l={f - S.ganti} kuat={0.8} lama={6} />
          </svg>
          <AbsoluteFill style={{ transform: `translate(${gx * 0.5}px, ${gy * 0.5}px)` }}><Teks f={f} gaya={GAYA} /></AbsoluteFill>
          {f >= S.coret && f < S.tanya ? <svg width={1080} height={1920} style={{ position: "absolute" }}><path d="M130 250L950 620" stroke={TINTA} strokeWidth={62} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - naik(f, S.coret, 5))} /><path d="M130 250L950 620" stroke="#EF4B55" strokeWidth={40} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - naik(f, S.coret, 5))} /></svg> : null}
        </>
      )}
      {suara ? <Audio src={staticFile(musik ? "audio/campuran.m4a" : "audio/tanpa-musik.m4a")} /> : null}
    </AbsoluteFill>
  );
};
/** Potong ke hitam, lalu satu pertanyaan untuk penonton. */
const Penutup: React.FC<{ f: number }> = ({ f }) => {
  const p = naik(f, 20, 10);
  const jatuh = kf(f, [[18, -260], [30, 0]], (q) => q * q);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {f >= 18 ? <g transform={`translate(540 ${880 + jatuh}) rotate(${Math.sin(f * 0.1) * 5 + getar(f, 30, 12)})`}><Payung s={1.15} p={kf(f, [[28, 0], [35, 1.15], [39, 1]])} /></g> : null}
      {Array.from({ length: 7 }, (_, i) => { const q = (f * 0.03 + i * 0.27) % 1; return f > 34 && f < 88 ? <path key={i} d={`M${360 + i * 60} ${480 + q * 240}v26`} stroke="#7FD3F0" strokeWidth={7} strokeLinecap="round" opacity={(1 - q) * (1 - naik(f, 70, 16))} /> : null; })}
      <g opacity={p} transform={`translate(0 ${(1 - p) * 40})`}><T x={540} y={1130} s={66} w="#fff">Kalau hujannya berhenti,</T></g>
      <g opacity={naik(f, 40, 8)} transform={`translate(540 1236) scale(${0.8 + 0.2 * pop(f, 40, 12)})`}><T s={78} w="#FFD23F" huruf="Playfair" tebal={600}>bisnismu ikut berhenti?</T></g>
    </svg>
  );
};
