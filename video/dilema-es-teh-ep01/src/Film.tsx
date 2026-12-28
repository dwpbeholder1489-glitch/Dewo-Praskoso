import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { kamera, S } from "./adegan";
import { BalokEs, Bohlam, EsTeh, KarungGula, Mahkota, Nota, Piring, Ponsel, Sendok, Sutil, Uang } from "./benda";
import { KANAN, KIRI, TENGAH } from "./Desa";
import { DuniaDesa, ES_X, Kerumunan, Letak } from "./Dunia";
import { Bandingan, H, Judul, Konfeti, M, Matriks, NotaHitung, O, PapanUntung, Penutup, Pesan, Simulasi, Teks, TidakPernah, U } from "./Grafis";
import { a, DURASI, m } from "./naskah";
import { Bentuk, Mood, muka, Orang, Pose, Tangan } from "./Orang";
import { Bayangan, Berdiri, proyeksi } from "./Panggung";
import { Mood as MoodT, moodPada, Tanya } from "./Tanya";
import { BOCAH, IBU, KAKEK, KAMU, MAS, TETANGGA, TUKANG_ES } from "./tokoh";
import { getar, hentak, kf, lepas, mantul, naik } from "./waktu";

const tegak = (r: number, isi: React.ReactNode) => <g transform={`translate(8 0) rotate(${-r})`}>{isi}</g>;
const Tokoh: React.FC<{ b: Bentuk; f: number; p: Pose; x: number; z: number; y?: number; s?: number; geser?: number }> = ({ b, f, p, x, z, y = 0, s = 1, geser = 0 }) => (
  <>
    <Bayangan x={x} y={0} z={z} w={270 * s} tinggi={p.lompat ?? 0} />
    <Berdiri x={x} y={y} z={z} skala={s}><Orang b={b} f={f} p={p} geser={geser} /></Berdiri>
  </>
);

/** Tangan berpindah antar pose; benda berganti di tengah perpindahan. */
const tangan = (f: number, daftar: [number, Tangan][], lama = 11): Tangan => {
  let i = 0;
  while (i < daftar.length - 1 && f >= daftar[i + 1][0]) i++;
  const q = daftar[i][1];
  if (!i) return q;
  const p = daftar[i - 1][1];
  const t = naik(f, daftar[i][0], lama, mantul);
  const l = (u = 0, v = 0) => u + (v - u) * t;
  return { ...(t < 0.4 ? p : q), x: l(p.x, q.x), y: l(p.y, q.y), putar: l(p.putar ?? 90, q.putar ?? 90) };
};
const ganti = (f: number, daftar: [number, number][], lama = 9) => {
  let i = 0;
  while (i < daftar.length - 1 && f >= daftar[i + 1][0]) i++;
  return i ? daftar[i - 1][1] + (daftar[i][1] - daftar[i - 1][1]) * naik(f, daftar[i][0], lama) : daftar[0][1];
};

const T = {
  turun: (s: number): Tangan => ({ x: s * 88, y: 132, putar: 90 }),
  pinggang: (s: number): Tangan => ({ x: s * 82, y: 104, putar: s > 0 ? 100 : 80 }),
  tunjuk: { x: 124, y: -46, putar: -85, bentuk: "tunjuk" } as Tangan,
  sorak: (s: number): Tangan => ({ x: s * 122, y: -58, putar: s > 0 ? -65 : -115, bentuk: "buka" }),
  teh: { x: 126, y: 6, putar: -90, bentuk: "genggam", benda: tegak(-90, <EsTeh />) } as Tangan,
  tehRendah: { x: 104, y: 62, putar: -90, bentuk: "genggam", benda: tegak(-90, <EsTeh />) } as Tangan,
  pasrah: (s: number): Tangan => ({ x: s * 126, y: 46, putar: s > 0 ? -30 : -150, bentuk: "buka" }),
  dagu: { x: -58, y: 14, putar: -55, bentuk: "tunjuk" } as Tangan,
  nota: { x: 94, y: 62, putar: -70, bentuk: "genggam", benda: tegak(-70, <g transform="translate(0 -28) rotate(-6)"><Nota /></g>) } as Tangan,
  lambai: (f: number): Tangan => ({ x: 124, y: -40 + Math.sin(f * 0.35) * 8, putar: -80 + Math.sin(f * 0.35) * 22, bentuk: "buka" }),
};

/* ---------- KAMU ---------- */
const gerakKamu = [m(2), m(3) + 24, m(4), m(8) + 60, m(16), S.ide, m(17), S.spanduk1, m(21), S.spanduk2, m(28), S.loh, m(34), m(35), S.pindah2, m(39), m(41)];
const kamu = (f: number): Pose => {
  const sibuk = kf(f, [[0, 1], [m(2) - 8, 1], [m(2), 0], [m(9), 0], [m(9) + 10, 1], [m(16) - 4, 1], [m(16) + 6, 0], [m(31), 0], [m(31) + 8, 1], [m(34) - 6, 1], [m(34), 0]]);
  const e = f * 0.42;
  const panik = f > m(32) && f < m(34) ? 1 : 0;
  const ee = panik ? f * 0.8 : e;
  const sutil: Tangan = { x: -96 + Math.cos(ee) * 22 * sibuk, y: 34 + Math.sin(ee) * 9 * sibuk, putar: 120, bentuk: "genggam", benda: tegak(120, <g transform={`rotate(${206 + Math.cos(ee) * 12 * sibuk})`}><Sutil /></g>) };
  return {
    wajah: muka(f, [[0, "senang"], [m(1), "gembira"], [m(4) + 8, "datar"], [m(4) + 30, "curiga"], [m(8) + 58, "kaget"], [m(9) + 6, "cemas"], [m(12), "senang"], [m(15), "gembira"], [m(16) + 4, "datar"], [S.ide, "ide"], [m(17) + 30, "gembira"], [m(18), "licik"], [m(20), "gembira"], [m(28) - 40, "kaget"], [m(28) + 10, "cemas"], [S.turun, "kaget"], [m(31), "datar"], [m(32), "cemas"], [m(33), "lelah"], [m(34), "datar"], [m(35), "curiga"], [m(36), "cemas"], [S.pindah2 + 8, "kaget"], [m(38), "cemas"], [m(39), "lelah"], [m(48), "curiga"]]),
    lihat: ganti(f, [[0, -0.2], [m(0) + 50, 0], [m(4) + 14, 0.95], [m(12), 0.1], [m(15), 0.5], [m(16) + 4, -0.5], [S.ide, 0], [m(18), 0.8], [m(20), 0], [S.spanduk2, 0.95], [m(31), 0], [m(34), 0.4], [m(35), 0], [m(35) + 24, 0.95], [m(39), 0], [m(41) + 10, 0.8], [m(42), 0.5], [m(48), 0.95]]),
    lihatY: ganti(f, [[0, 0.7], [m(0) + 50, 0.1], [m(2), 0], [m(16) + 6, -0.9], [S.ide, 0], [m(18), 0.5], [m(20), 0], [S.spanduk1, -0.5], [m(21), 0], [m(34), 0.7], [m(35), 0]]),
    tengok: ganti(f, [[0, 3], [m(1), -4], [m(2), 4], [m(3) + 24, -3], [m(4) + 14, 6], [m(9), 0], [m(15), -5], [m(16) + 4, 8], [S.ide, -6], [m(18), 5], [m(20), -4], [m(28), 6], [m(34), 5], [m(35), -3], [m(36), 6], [m(39), 9], [m(48), 5]], 12) + Math.sin(e) * 1.5 * sibuk + getar(f, S.mahkota, 4),
    condong: Math.sin(e) * 1.3 * sibuk + ganti(f, [[0, 0], [m(4) + 14, 5], [m(9), 0], [m(35) + 24, 6], [m(39), 3]]),
    gepeng: hentak(f, gerakKamu),
    naik: ganti(f, [[0, 0], [m(39), -8], [m(48), 0]]),
    goyang: Math.sin(e - 0.8) * 7 * sibuk + gerakKamu.reduce((s, g) => s + getar(f, g, 20, 0.6, 0.09), 0),
    kiri: tangan(f, [[0, sutil], [m(2), T.sorak(-1)], [m(4) + 4, T.turun(-1)], [m(9), sutil], [m(15), T.pinggang(-1)], [m(20), T.sorak(-1)], [m(23), T.pinggang(-1)], [m(31), sutil], [m(34), T.pinggang(-1)], [m(35), T.pinggang(-1)], [S.pindah2, T.pasrah(-1)], [m(38), T.turun(-1)]]),
    kanan: tangan(f, [[0, T.pinggang(1)], [m(2), T.sorak(1)], [m(3), T.pinggang(1)], [m(8) + 58, T.pasrah(1)], [m(9) + 6, T.turun(1)], [m(15), T.lambai(f)], [m(16), T.pinggang(1)], [S.ide, T.tunjuk], [m(17), T.teh], [m(20), T.sorak(1)], [m(23), T.pinggang(1)], [m(28) - 40, T.pasrah(1)], [m(31), T.tehRendah], [S.lepas1, T.turun(1)], [m(35), T.pinggang(1)], [S.pindah2, T.pasrah(1)], [m(39), T.tehRendah], [m(48), T.pinggang(1)]]),
  };
};
/* ---------- TETANGGA ---------- */
const gerakTetangga = [m(8) + 58, m(15), S.pindah1 + 20, m(24), m(25), S.gula, S.spanduk2, S.turun, m(36), S.pindah2 + 10, m(38), m(39)];
const tetangga = (f: number): Pose => {
  const dorong = f < S.gerobakSampai + 4;
  const ketuk = f > m(25) && f < m(26) ? Math.abs(Math.sin(f * 0.5)) * 8 : 0;
  return {
    wajah: muka(f, [[0, "senang"], [m(8) + 50, "gembira"], [m(9) + 10, "senang"], [m(15), "gembira"], [m(16), "senang"], [S.pindah1 + 16, "kaget"], [m(23), "curiga"], [m(24), "hitung"], [m(26) - 12, "licik"], [m(27), "senang"], [S.spanduk2, "licik"], [m(28), "gembira"], [S.turun, "kaget"], [m(31), "cemas"], [m(33), "lelah"], [m(34), "datar"], [m(36), "licik"], [S.pindah2 + 10, "gembira"], [m(38), "hitung"], [m(39), "lelah"], [m(48), "curiga"]]),
    lihat: ganti(f, [[0, 0.5], [S.gerobakSampai, 0], [m(15), -0.6], [m(16), 0], [S.pindah1, -0.9], [m(24), 0.4], [m(26) - 10, 0], [S.spanduk2 + 14, -0.7], [m(29), 0], [m(35), -0.8], [m(36), 0], [m(38), -0.4], [m(39), 0], [m(41) + 10, -0.8], [m(42), -0.4], [m(48), -0.95]]),
    lihatY: ganti(f, [[0, 0], [m(24), -0.8], [m(25), 0.8], [m(26) - 10, 0], [S.gula, 0.4], [m(27), 0], [S.spanduk2, -0.5], [m(28), 0], [m(38), -0.8], [m(39), 0]]),
    tengok: ganti(f, [[0, 4], [S.gerobakSampai, 0], [m(15), 5], [m(16), 0], [m(23), -7], [m(24), 7], [m(25), -5], [m(26), 0], [S.spanduk2, -4], [m(33), 6], [m(36), -3], [m(38), 7], [m(39), -8], [m(48), -5]], 12),
    condong: dorong ? 7 : ganti(f, [[0, 0], [m(23), -7], [m(24), 0]]),
    langkah: dorong && f > S.gerobakMuncul ? f * 0.42 : undefined,
    gepeng: hentak(f, gerakTetangga),
    naik: ganti(f, [[0, 0], [m(39), -8], [m(48), 0]]),
    goyang: gerakTetangga.reduce((s, g) => s + getar(f, g, 11, 0.55, 0.09), 0),
    kiri: tangan(f, [[0, { x: -70, y: 70, putar: -10, bentuk: "genggam" }], [S.gerobakSampai + 6, T.pinggang(-1)], [m(15), T.pinggang(-1)], [m(24), T.dagu], [m(25), { ...T.dagu, x: 36, y: 66 + ketuk, putar: 10 }], [m(26), T.sorak(-1)], [S.gula + 4, T.pinggang(-1)], [m(38), T.dagu], [m(39), T.turun(-1)]]),
    kanan: tangan(f, [[0, { x: 74, y: 70, putar: -170, bentuk: "genggam" }], [S.gerobakSampai + 6, T.pinggang(1)], [m(8) + 58, T.sorak(1)], [m(9) + 8, T.pinggang(1)], [m(15), T.lambai(f)], [m(16), T.pinggang(1)], [S.pindah1 + 16, T.pasrah(1)], [m(23), T.pinggang(1)], [m(25) - 4, T.nota], [m(26), T.sorak(1)], [S.gula + 4, T.pinggang(1)], [S.spanduk2, T.teh], [m(31), T.tehRendah], [m(36) - 6, T.teh], [m(38), T.pinggang(1)], [m(39), T.tehRendah], [m(48), T.pinggang(1)]]),
  };
};
/* ---------- TUKANG ES ---------- */
const esMembawa = (f: number): Pose => ({
  wajah: muka(0, [[0, "datar"]]), lihat: 0.8, langkah: f * 0.3, tengok: Math.sin(f * 0.3) * 1.5, goyang: Math.sin(f * 0.3) * 8, condong: 3,
  kanan: { x: 70, y: 100, putar: 180, bentuk: "buka" }, kiri: { x: -66, y: 96, putar: 180, bentuk: "genggam", bendaDepan: true, benda: <g transform="rotate(180) translate(68 -22)"><BalokEs s={0.86} /></g> },
});
const tukangEs = (f: number): Pose => {
  const hitung = f < S.hp - 4 ? Math.abs(Math.sin(f * 0.3)) : 0;
  const hp = naik(f, S.hp + 18, 14, lepas);
  const geli = f > S.senyum + 36 && f < S.iris + 10 ? Math.abs(Math.sin(f * 0.5)) * 3 : 0;
  return {
    wajah: muka(f, [[0, "datar"], [S.senyum, "licik"]], 40),
    lihat: ganti(f, [[0, 0.35], [S.hp + 4, 0.6], [S.senyum - 6, 0.5], [S.senyum + 26, 0]], 12),
    lihatY: ganti(f, [[0, 0.9], [S.hp + 2, -0.1], [S.hp + 24, 0.8], [S.senyum + 26, 0]], 10),
    tengok: ganti(f, [[0, 4], [S.hp + 2, -2], [S.hp + 22, 5], [S.senyum + 26, -4]], 14),
    goyang: Math.sin(f * 0.07) * 3 + getar(f, S.hp, 9, 0.5, 0.08),
    naik: geli,
    kanan: { x: 80, y: 84 + Math.sin(hp * Math.PI) * 60, putar: -85, bentuk: "genggam", benda: tegak(-85, hp > 0.5 ? <g transform={`rotate(${getar(f, S.pesan, 8, 1.6, 0.1)})`}><Ponsel nyala={f > S.pesan - 8 ? 1 : 1} /></g> : <Uang />) },
    kiri: { x: -62 + hitung * 26, y: 122 - hitung * 34, putar: 40 },
  };
};
const makan = (f: number, g: number, w: Mood = "senang"): Pose => {
  const s = Math.max(0, Math.sin(f * 0.13 + g));
  return {
    wajah: muka(f, [[0, w]]), lihat: 0.2, lihatY: 0.5 - s * 0.4, tengok: Math.sin(f * 0.13 + g) * 3, goyang: Math.sin(f * 0.1 + g) * 4,
    kiri: { x: -50, y: 64, putar: 20, bentuk: "buka", bendaDepan: true, benda: <g transform="rotate(-20) translate(30 -14)"><Piring /></g> },
    kanan: { x: 62 - s * 26, y: 52 - s * 62, putar: -120 - s * 20, bentuk: "genggam", benda: tegak(-120, <g transform={`rotate(${-70 - s * 20})`}><Sendok /></g>) },
  };
};

/* ---------- papan nama berputar: dari semua makanan di dunia... ---------- */
const MENU = ["Bakso", "Sate", "Soto", "Rendang", "Mie Ayam", "Burger", "Sushi", "Pizza", "Kebab", "Pempek", "Gudeg", "Ramen", "Taco", "Rawon", "Bakso", "Sate", "Soto", "Nasi Goreng"];
const Gulungan: React.FC<{ f: number }> = ({ f }) => {
  const p = f < S.gulung ? 0 : kf(f, [[S.gulung, 0], [S.berhentiGulung - 34, 13.2], [S.berhentiGulung - 12, 16.05], [S.berhentiGulung, 17]], (t) => t);
  const t = 104;
  return (
    <div style={{ position: "relative", width: "100%", height: t, transform: `scale(${1 + getar(f, S.berhentiGulung, 0.12, 0.7, 0.14)})` }}>
      {f < S.gulung - 2 ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 74 }}>?</div> : MENU.map((n, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: (i - p) * t, height: t, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
      ))}
    </div>
  );
};

/* ---------- narator di layar ---------- */
const TanyaLayar: React.FC<{ f: number; masuk: number; keluar: number; x: number; y: number; s: number; mood: [number, MoodT][]; dari?: "bawah" | "atas"; lihat?: number; tanganKiri?: [number, number][]; kiri?: (f: number) => [number, number]; kanan?: (f: number) => [number, number]; seru?: number }> = ({ f, masuk, keluar, x, y, s, mood, dari = "bawah", lihat = 0, kiri = () => [-186, 122], kanan = () => [186, 122] }) => {
  if (f < masuk || f > keluar + 12) return null;
  const jatuh = dari === "atas" ? Math.max(0, 1 - ((f - masuk) / 13) ** 2) * -1500 : (1 - naik(f, masuk, 15, mantul)) * 900;
  const tiba = masuk + 13;
  return (
    <div style={{ position: "absolute", left: x, top: y + jatuh + naik(f, keluar, 12) * 1100, transform: `scale(${s})`, transformOrigin: "0 0" }}>
      <div style={{ position: "absolute", left: -190, top: -26, width: 380, height: 60, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(60,25,40,.4), transparent)", opacity: jatuh > -40 ? 1 : 0 }} />
      <Tanya f={f} p={{ wajah: moodPada(f, mood), lihat, gepeng: kf(f, [[tiba - 4, -0.06], [tiba, 0.12], [tiba + 6, -0.05], [tiba + 13, 0]]), rambut: getar(f, tiba, 22, 0.5, 0.07) + mood.slice(1).reduce((q, [g]) => q + getar(f, g, 14, 0.5, 0.08), 0) + Math.sin(f * 0.07) * 3, miring: Math.sin(f * 0.05) * 1.5, kaki: kf(f, [[tiba - 8, 0.8], [tiba, 0]]), kiri: kiri(f), kanan: kanan(f) }} />
    </div>
  );
};
const antar = (f: number, d: [number, [number, number]][]): [number, number] => {
  let i = 0;
  while (i < d.length - 1 && f >= d[i + 1][0]) i++;
  if (!i) return d[0][1];
  const t = naik(f, d[i][0], 13, mantul);
  return [0, 1].map((k) => d[i - 1][1][k] + (d[i][1][k] - d[i - 1][1][k]) * t) as [number, number];
};

const warna = (i: number) => (i <= 4 ? M : i <= 8 ? H : i <= 15 ? O : i <= 22 ? M : i <= 27 ? H : i <= 33 ? M : i === 36 || i === 37 || i === 38 ? H : i <= 41 ? M : i <= 49 ? O : i >= 55 ? U : M);

export const Gambar: React.FC = () => {
  const f = useCurrentFrame();
  const kam = kamera(f);
  const l = kamera(f - 1);
  const laju = Math.hypot(kam.x - l.x, kam.y - l.y) + Math.abs(kam.jarak - l.jarak) * 0.4;
  const papan = kf(f, [[S.papan, 0], [S.papan + 14, 1], [S.papanTutup, 1], [S.papanTutup + 14, 0]]);
  const blur = Math.min(9, Math.max(0, (laju - 42) * 0.2)) + papan * 7;

  // gerobak tetangga: muncul dari balik rumah, belok ke jalan
  const gx = kf(f, [[S.gerobakMuncul, 0], [S.gerobakMuncul + 42, 500], [S.gerobakSampai - 26, 500], [S.gerobakSampai, KANAN]]);
  const gz = kf(f, [[S.gerobakMuncul + 34, -1010], [S.gerobakSampai - 4, 0]]);
  const ada2 = f >= S.gerobakMuncul;
  const belakang = f < S.gerobakMuncul + 42;

  const jadwal: [number, Letak][] = [[0, "kiri"], [S.bagi, "bagi"], [S.pindah1, "kiri"], [S.bagi2, "bagi"], [S.pindah2, "kanan"], [S.kembali, "bagi"]];
  const nilai = (d: [number, number][]) => ganti(f, d, 20);
  const u1 = nilai([[0, 0], [m(14) + 26, 150000], [S.pindah1 + 26, 200000], [S.bagi2 + 24, 150000], [S.turun, 100000], [S.pindah2 + 22, 0], [S.kembali + 24, 100000]]);
  const u2 = nilai([[0, 0], [m(14) + 26, 150000], [S.pindah1 + 26, 0], [S.bagi2 + 24, 150000], [S.turun, 100000], [S.pindah2 + 22, 200000], [S.kembali + 24, 100000]]);
  const ubah = [m(14) + 26, S.pindah1 + 26, S.bagi2 + 24, S.turun, S.pindah2 + 22, S.kembali + 24].filter((x) => f >= x).pop() ?? 0;
  const kecil = u1 < 125000 && u1 > 0 && f > S.turun;
  const tampil = (d: [number, number][]) => d.reduce((s, [p, q]) => Math.max(s, Math.min(naik(f, p, 13, mantul), 1.2 - naik(f, q, 9) * 1.2)), 0);
  const tag = tampil([[m(14) + 24, m(16) - 2], [m(21) + 18, m(23) - 6], [S.bagi2 + 10, m(30) - 4], [m(37) + 6, m(38) - 6], [m(39) + 14, m(42) - 10]]);
  const tag50 = [tampil([[m(10) + 4, m(11) - 2]]), tampil([[m(11) + 4, m(12) - 6]])];

  const malam = Math.max(kf(f, [[S.malam - 6, 0], [S.malam + 10, 1], [a(27) - 8, 1], [a(27) + 6, 0]]), ...S.hari.map((h) => kf(f, [[h, 0], [h + 8, 0.95], [h + 10, 0.95], [h + 18, 0]])));
  const spanduk1 = naik(f, S.spanduk1, 16, mantul) * (1 - 0.82 * naik(f, S.lepas1, 14)) + 0.82 * naik(f, S.kembali, 14);
  const spanduk2 = naik(f, S.spanduk2, 16, mantul);
  const teh1 = f < m(17) + 8 ? 0 : f < S.lepas1 ? 3 : f < S.kembali + 8 ? 0 : 3;
  const teh2 = f > S.spanduk2 + 10 ? 3 : 0;
  const mahkota = kf(f, [[S.mahkota - 12, 900], [S.mahkota, 0]], (t) => t * t);
  const adaMahkota = f > S.mahkota - 12 && f < m(8) + 70;
  const copot = naik(f, m(8) + 58, 12);
  const jalanEs = kf(f, [[m(39) - 4, -760], [m(41) + 14, 800]], (t) => t);
  const gula = kf(f, [[S.gula - 11, 700], [S.gula, 0]], (t) => t * t);
  const gulaGepeng = kf(f, [[S.gula, 0], [S.gula + 2, 0.2], [S.gula + 8, -0.08], [S.gula + 14, 0]]);
  const muka1 = proyeksi(kam, TENGAH, [ES_X, -395, 60]) ?? [540, 900];

  return (
    <DuniaDesa
      f={f}
      kam={kam}
      blur={blur}
      malam={malam}
      senja={kf(f, [[m(15) - 10, 0], [m(15) + 14, 0.9], [m(16) - 6, 0.9], [m(16) + 12, 0]])}
      gerobak2={ada2 ? { x: gx, z: gz, belakang } : null}
      nama2={f < m(9) + 40 ? <Gulungan f={f} /> : "Nasi Goreng"}
      esTeh={[teh1, teh2]}
      aduk={kf(f, [[0, 1], [m(2) - 6, 1], [m(2), 0], [m(9), 0], [m(9) + 8, 1], [m(16), 1], [m(16) + 6, 0], [m(31), 0], [m(31) + 8, 2], [m(34) - 6, 2], [m(34), 0]])}
      spanduk={[spanduk1, spanduk2]}
      penjual={
        <>
          <Tokoh b={KAMU} f={f} p={kamu(f)} x={KIRI + 40} y={-14} z={-120} />
          {adaMahkota ? (
            <Berdiri x={KIRI + 40 + copot * 90} y={-486 - mahkota + copot * copot * 420} z={-118}><div style={{ rotate: `${getar(f, S.mahkota, 12) - 3 + copot * 130}deg` }}><Mahkota /></div></Berdiri>
          ) : null}
        </>
      }
      penjual2={ada2 ? <Tokoh b={TETANGGA} f={f} p={tetangga(f)} x={gx - 30} y={-52} z={gz - 120} geser={31} /> : null}
      depan={
        <>
          <AbsoluteFill style={{ background: "#2B2438", opacity: papan * 0.34 }} />
          <NotaHitung f={f} masuk={m(12) - 2} keluar={m(15) - 12} isi={[
            { a: m(12) + 16, kiri: "harga seporsi", kanan: "Rp10.000" },
            { a: m(13) + 8, kiri: "modal", kanan: "− Rp7.000", warna: M },
            { a: m(13) + 32, kiri: "untung seporsi", kanan: "Rp3.000", garis: true },
            { a: m(14) + 8, kiri: "× 50 pembeli", kanan: "Rp150.000", besar: true, warna: "#2E8B4F" },
          ]} />
          <NotaHitung f={f} masuk={m(19) - 2} keluar={m(20) - 14} isi={[
            { a: m(19) + 10, kiri: "untung seporsi", kanan: "Rp3.000" },
            { a: m(19) + 28, kiri: "es teh gratis", kanan: "− Rp1.000", warna: M },
            { a: m(19) + 54, kiri: "sisa untung", kanan: "Rp2.000", garis: true },
            { a: m(19) + 84, kiri: "× 100 pembeli", kanan: "Rp200.000", besar: true, warna: "#2E8B4F" },
          ]} />
          <Bandingan f={f} baris={[m(31) + 6, m(32) + 2, m(33) + 6]} keluar={m(34) - 10} />
          <Simulasi p={tampil([[m(12) + 10, m(16) - 6], [m(19) + 10, m(20) - 12], [m(21) + 18, m(23) - 6], [m(28) + 10, m(30) - 4], [m(31), m(34) - 10], [m(37), m(38) - 6], [m(39) + 14, m(42) - 10], [S.papan + 14, S.papanTutup]])} />
          <Konfeti f={f} mulai={m(2) + 2} />
          <TanyaLayar f={f} masuk={m(6) - 6} keluar={m(7) - 12} x={560} y={1580} s={0.86} mood={[[0, "datar"], [m(6) + 26, "pikir"]]} lihat={0.7} kanan={(g) => antar(g, [[0, [186, 122]], [m(6) + 10, [226, 40]]])} />
          <TanyaLayar f={f} masuk={S.loh - 13} keluar={m(31) - 10} x={540} y={1500} s={1.5} dari="atas" mood={[[0, "kaget"]]} kiri={() => [-200, -110]} kanan={() => [200, -110]} />
          <TanyaLayar f={f} masuk={S.tanya} keluar={m(44) - 16} x={540} y={1470} s={1.2} mood={[[0, "gembira"], [m(43), "senang"]]} kiri={(g) => antar(g, [[0, [-200, -110]], [m(43), [-180, 112]]])} kanan={(g) => antar(g, [[0, [200, -110]], [m(43), [214, 30]]])} />
          <Matriks f={f} masuk={S.papan} keluar={S.papanTutup} isi={S.papan + 24} sendiri={m(45) + 34} bersama={m(46) + 58} buruk={m(47) + 40} />
          <TanyaLayar f={f} masuk={S.papan + 12} keluar={S.papanTutup} x={250} y={1580} s={0.72} mood={[[0, "senang"], [m(45), "pikir"], [m(46) + 58, "kaget"], [m(47) + 20, "cemas"]]} lihat={0.6} kanan={(g) => antar(g, [[0, [220, -60]], [m(45), [96, 92]], [m(46) + 58, [200, -110]], [m(47) + 40, [222, -50]]])} />
          <TanyaLayar f={f} masuk={m(48) - 4} keluar={S.jalan - 4} x={540} y={1530} s={1.05} mood={[[0, "pikir"], [m(49) + 14, "datar"]]} kiri={(g) => antar(g, [[0, [-186, 122]], [m(49), [-226, 26]]])} kanan={(g) => antar(g, [[0, [96, 92]], [m(49), [226, 26]]])} />
          <TidakPernah f={f} mulai={[m(52) + 12, m(53) + 10, m(54) + 14]} keluar={a(54) - 6} />
          <Pesan f={f} masuk={S.pesan} keluar={S.senyum + 18} />
          <Teks f={f} warna={warna} lewati={[57]} tahan={{ 20: S.spanduk1 - 2, 49: S.jalan + 14, 55: a(55) + 14 }} />
          <Penutup f={f} mulai={S.iris} teks={S.teks} x={muka1[0]} y={muka1[1]} />
        </>
      }
    >
      <Kerumunan f={f} kam={kam} jadwal={jadwal} muncul={S.pelanggan} />
      {f > S.ide - 6 && f < m(17) - 2 ? <Berdiri x={KIRI + 178} y={-400} z={96}><Bohlam f={f} p={Math.min(naik(f, S.ide, 12, mantul), 1 - naik(f, m(17) - 12, 9))} /></Berdiri> : null}
      {f > S.gula - 12 && f < S.spanduk2 ? <Berdiri x={KANAN - 158} y={-228 - gula} z={64}><div style={{ transform: `scale(${0.9 + gulaGepeng * 0.7}, ${0.9 - gulaGepeng})` }}><KarungGula /></div></Berdiri> : null}
      {tag > 0.01 ? [[KIRI, u1, kecil ? -1 : u1 > 160000 ? 1 : 0], [KANAN, u2, kecil ? -1 : u2 > 160000 ? 1 : 0]].map(([x, n, r]) => (
        <Berdiri key={x} x={x} y={-650} z={150} hadap={1}><PapanUntung f={f} p={tag} nilai={n} ubah={ubah} arah={r} /></Berdiri>
      )) : null}
      {tag50.map((p, i) => p > 0.01 ? <Berdiri key={i} x={i ? KANAN : KIRI} y={-625} z={150} hadap={1}><div style={{ position: "absolute", left: -200, top: -150, width: 400, textAlign: "center", transform: `scale(${p})`, transformOrigin: "50% 100%" }}><Judul warna={i ? H : M} style={{ fontSize: 185, lineHeight: 1 }}>50</Judul></div></Berdiri> : null)}
      {f > m(39) - 6 && f < m(41) + 16 ? <Tokoh b={TUKANG_ES} f={f} p={esMembawa(f)} x={jalanEs} z={640} s={0.95} geser={9} /> : null}
      {f > S.jalan && f < m(51) ? (
        <>
          <Tokoh b={IBU} f={f} p={makan(f, 0)} x={670} z={-10} />
          <Tokoh b={BOCAH} f={f} p={makan(f, 2, "gembira")} x={860} z={-20} geser={12} />
          <Tokoh b={KAKEK} f={f} p={makan(f, 4)} x={1050} z={-20} geser={25} />
          <Tokoh b={MAS} f={f} p={makan(f, 1, "datar")} x={1230} z={-10} geser={40} />
        </>
      ) : null}
      {f > m(54) ? <Tokoh b={TUKANG_ES} f={f} p={tukangEs(f)} x={ES_X} z={60} geser={52} /> : null}
    </DuniaDesa>
  );
};

export const Film: React.FC<{ musik: boolean }> = ({ musik }) => (
  <AbsoluteFill>
    <Gambar />
    <Sequence durationInFrames={DURASI}><Audio src={staticFile(musik ? "audio/campuran.m4a" : "audio/tanpa-musik.m4a")} /></Sequence>
  </AbsoluteFill>
);
