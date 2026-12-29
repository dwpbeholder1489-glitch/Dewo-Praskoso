import { a, m } from "./naskah";
import { ES_X, RUMAH_X } from "./Dunia";
import { KANAN, KIRI } from "./Desa";
import { Kamera } from "./Panggung";
import { halus, kf } from "./waktu";
import { Easing } from "remotion";

/** Semua saat penting (frame). Gambar, efek suara, dan musik membaca dari sini. */
export const S = {
  pelanggan: [m(0) + 72, m(0) + 122] as [number, number],
  mahkota: m(3) + 24,
  gerobakMuncul: m(5) - 4,
  gerobakSampai: m(6) + 34,
  gulung: m(7) + 4,
  berhentiGulung: m(8) + 26,
  bagi: m(9) + 14,
  ide: m(16) + 42,
  spanduk1: a(20) + 6,
  pindah1: m(22) - 4,
  gula: m(26) + 22,
  malam: m(27),
  spanduk2: a(27) + 6,
  bagi2: m(28) + 10,
  turun: m(29) + 62,
  loh: m(30),
  lepas1: m(34) + 20,
  pindah2: m(37) - 4,
  kembali: m(39) + 6,
  hari: [m(40) - 2, m(40) + 17, m(40) + 36],
  tanya: m(42) - 6,
  papan: m(44) - 16,
  papanTutup: m(48) - 8,
  jalan: a(49) - 6,
  turunKeEs: a(54) + 2,
  hp: m(56) - 14,
  pesan: m(57) - 6,
  senyum: a(57) - 22,
  iris: a(57) + 74,
  teks: a(57) + 122,
};

type K = [x: number, y: number, rx: number, ry: number, jarak: number, rz?: number];
const kam = ([x, y, rx, ry, jarak, rz = 0]: K): Kamera => ({ x, y, z: 0, rx, ry, jarak, rz });
const campurK = (p: Kamera, q: Kamera, t: number): Kamera => {
  const l = (u: number, v: number) => u + (v - u) * t;
  return { x: l(p.x, q.x), y: l(p.y, q.y), z: 0, rx: l(p.rx, q.rx), ry: l(p.ry, q.ry), jarak: l(p.jarak, q.jarak), rz: l(p.rz ?? 0, q.rz ?? 0) };
};
/** [frame mulai, kamera awal, kamera akhir, lama perpindahan]. Tanpa potongan: satu gerak bersambung. */
const SHOT: [number, K, K, number?][] = [
  [0, [KIRI - 60, -300, -5, -14, -880, 1.5], [KIRI - 10, -370, -5, -6, -660], 1],
  [m(0) + 62, [KIRI + 30, -230, -25, -9, 190], [KIRI + 30, -230, -23, 5, 110], 24],
  [m(1) + 4, [KIRI + 10, -330, -12, 10, -330], [KIRI + 10, -350, -9, 2, -470], 20],
  [m(2) - 4, [KIRI + 30, -390, -3, -7, -720], [KIRI + 30, -410, 1, 4, -800], 14],
  [m(4) - 2, [KIRI + 90, -390, -4, 9, -660], [KIRI + 150, -370, -5, 12, -560], 16],
  [m(5) - 14, [120, -330, -8, 8, 260], [130, -330, -9, -4, 200], 22],
  [m(6) + 2, [60, -330, -9, -8, 140], [50, -330, -8, -3, 60], 20],
  [m(7) - 4, [KANAN, -270, -4, -11, -790, 1], [KANAN, -265, -3, 7, -850, -1], 18],
  [m(8) + 58, [0, -370, -7, 5, -90], [0, -370, -7, 1, -130], 16],
  [m(9) - 4, [0, -230, -25, -7, 380], [0, -230, -24, 1, 340], 20],
  [m(10) - 6, [KIRI + 70, -260, -20, 9, -60], [KIRI + 60, -260, -19, 6, -110], 16],
  [m(11) - 6, [KANAN - 70, -260, -20, -9, -60], [KANAN - 60, -260, -19, -6, -110], 16],
  [m(12) - 6, [0, -40, -17, 5, 420], [0, -40, -17, -4, 390], 18],
  [m(15) - 4, [0, -350, -9, -7, 60], [0, -350, -8, 0, 0], 20],
  [m(16) + 2, [KIRI + 40, -380, -5, 10, -620], [KIRI + 50, -390, -3, 3, -780], 18],
  [m(17) - 2, [KIRI + 60, -390, -3, -9, -700], [KIRI + 60, -390, -2, -4, -780], 14],
  [m(18) - 2, [KIRI + 60, -390, -4, -9, -740, 1.5], [KIRI + 60, -390, -4, -3, -800], 14],
  [m(19) - 4, [0, -40, -17, -5, 420], [0, -40, -17, 4, 390], 20],
  [m(20) - 6, [KIRI, -400, -3, -13, -520], [KIRI, -440, 1, 5, -720], 18],
  [m(21) - 4, [0, -230, -24, 6, 380], [0, -230, -23, -4, 330], 20],
  [m(23) - 4, [KANAN - 20, -390, -5, -13, -600], [KANAN - 20, -395, -4, -5, -700], 18],
  [m(24) - 4, [KANAN - 20, -400, -2, 9, -800], [KANAN - 20, -400, -2, 5, -850], 12],
  [m(25) - 4, [KANAN + 10, -380, -6, 14, -760], [KANAN + 10, -375, -6, 9, -800], 12],
  [m(26) - 4, [KANAN - 40, -350, -7, -9, -660], [KANAN - 40, -350, -7, -5, -700], 16],
  [m(27) - 6, [KANAN - 40, -380, -7, 3, -300], [KANAN, -390, -5, 3, -380], 18],
  [a(27) - 4, [KANAN, -420, -3, 8, -560], [KANAN, -440, 1, -6, -720], 14],
  [m(28) - 4, [0, -230, -24, -6, 380], [0, -230, -23, 4, 340], 20],
  [m(29) - 2, [0, -330, -15, 6, 210], [0, -330, -14, -5, 120], 20],
  [m(30) - 4, [0, -300, -8, -4, 240], [0, -300, -8, -2, 200], 12],
  [m(31) - 6, [0, -40, -17, 5, 420], [0, -40, -17, -4, 390], 18],
  [m(34) - 6, [KIRI + 30, -390, -4, -9, -620], [KIRI + 30, -400, -3, -3, -720], 20],
  [m(35) - 4, [KIRI + 20, -390, -4, 9, -640], [KIRI + 20, -395, -3, 4, -720], 14],
  [m(36) - 4, [KANAN - 20, -400, -4, -10, -620], [KANAN - 10, -410, -1, 2, -740], 20],
  [m(37) - 8, [0, -230, -24, 6, 380], [0, -230, -23, -3, 330], 20],
  [m(38) - 4, [KANAN - 20, -395, -3, 11, -700], [KANAN - 20, -400, -2, 5, -820], 20],
  [m(39) - 6, [0, -300, -13, -8, 200], [0, -310, -12, 4, 130], 22],
  [m(40) - 2, [0, -350, -10, 4, 60], [0, -350, -10, 0, 20], 14],
  [m(41) - 2, [0, -370, -6, -3, 60], [0, -375, -6, 2, 25], 16],
  [m(42) - 8, [0, -330, -9, 5, 150], [0, -330, -9, -4, 190], 20],
  [m(48) - 6, [0, -340, -8, -4, 120], [0, -345, -7, 3, 60], 20],
];
const JALAN: [number, K][] = [
  [S.jalan, [0, -345, -7, 3, 60]],
  [S.jalan + 44, [560, -330, -8, -11, -170, 1]],
  [S.jalan + 82, [1010, -320, -8, -5, -240]],
  [S.jalan + 122, [1600, -330, -8, 8, -130, -1]],
  [S.jalan + 166, [RUMAH_X - 30, -350, -6, -9, -250]],
  [m(51) + 20, [RUMAH_X - 10, -380, -3, -5, -340]],
  [m(51) + 96, [RUMAH_X, -500, 3, 9, -400]],
  [m(52) - 6, [RUMAH_X + 130, -390, -4, 6, -330]],
  [a(54), [RUMAH_X + 140, -390, -4, 0, -380]],
  [S.turunKeEs + 34, [ES_X + 20, -330, -5, -13, -520]],
  [m(56) - 20, [ES_X + 10, -350, -4, 6, -680]],
  [m(57) - 8, [ES_X + 10, -350, -4, 8, -700]],
  [a(57) - 10, [ES_X + 5, -400, -3, 3, -860]],
  [S.iris + 10, [ES_X + 4, -425, -2, -2, -1060]],
  [S.iris + 90, [ES_X + 4, -425, -2, -3, -1080]],
];
export const kamera = (f: number): Kamera => {
  if (f >= JALAN[0][0]) {
    let i = 0;
    while (i < JALAN.length - 1 && f >= JALAN[i + 1][0]) i++;
    const [f0, k0] = JALAN[i];
    const n = JALAN[i + 1];
    if (!n) return kam(k0);
    const t = (f - f0) / (n[0] - f0);
    // bagian perjalanan: laju tetap supaya terasa satu tarikan panjang
    const e = i > 0 && i < 3 ? t : i === 0 ? Easing.in(Easing.quad)(t) : i === 3 ? Easing.out(Easing.quad)(t) : halus(t);
    return campurK(kam(k0), kam(n[1]), e);
  }
  let i = 0;
  while (i < SHOT.length - 1 && f >= SHOT[i + 1][0]) i++;
  const pada = (j: number, g: number) => {
    const [f0, p, q] = SHOT[j];
    const f1 = SHOT[j + 1]?.[0] ?? S.jalan;
    return campurK(kam(p), kam(q), kf(g, [[f0, 0], [f1 + 10, 1]], Easing.out(Easing.sin)));
  };
  const [f0, , , lama = 16] = SHOT[i];
  const t = halus(Math.min(1, (f - f0) / lama));
  return i && t < 1 ? campurK(pada(i - 1, f), pada(i, f), t) : pada(i, f);
};
