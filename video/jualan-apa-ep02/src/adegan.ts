import { random } from "remotion";
import { a, m, TUTUP } from "./naskah";
import { buatRuang, Kam, KAM0 } from "./ruang";
import { halus, kf, lepas } from "./waktu";

/** Saat penting di layar (frame). Efek suara di efek.ts membaca angka yang sama. */
const g = a("gratis");
const p0 = m("pulang");
export const S = {
  jatuh: 7,
  orang: m("orang") - 6,
  koper: m("modal") - 20, bukaKoper: m("modal") - 11,
  nol: m("modal") + 14, cv: m("alam") + 17,
  pede: m("pede") - 3,
  menara: m("seribu") - 24, puncak: m("seribu") + 20,
  terjun: a("seribu") + 6,
  rakit: [0, 9, 18, 27, 38].map((n) => m("jualan") - 9 + n),
  rakitSelesai: m("jualan") + 29,
  masalah: m("masalah") - 6,
  promo: m("gratis") + 4,
  ayam: g + 2, ayamLihat: g + 30, ayamToleh: g + 52, ayamPergi: g + 72,
  wah: m("wah") - 4, khawatir: m("strategi") - 2,
  tiga: m("tiga") - 5, sepi: a("tiga") + 1,
  empat: m("empat") - 7, laku: a("empat") - 14,
  sorak: m("sorak") - 3,
  bentar: m("bentar") - 8, rebut: m("bentar") + 9,
  kenapa: m("kenapa") - 5, petir1: a("kenapa") + 6, petir2: m("oh") + 1,
  oh: m("oh") - 5, bukan: m("bukan") - 2, papanJatuh: m("bukan") + 25,
  butuh: m("butuh") - 2, mekar: m("butuh") + 20, tutupLayar: a("butuh") - 9,
  lihat: m("lihat") - 5,
  hujan: m("hujan") - 4, sepatu: m("sepatu") - 4, motor: m("motor") - 4, kardus: m("kardus") - 4, ikan: a("kardus") - 14,
  mana: m("mana") - 8, nah: m("nah") - 6, semua: m("semua") - 4, punya: m("punya") - 2, bayar: m("punya") + 48,
  satu: m("satu") - 6, ganti: m("satu") + 8,
  siapa: m("siapa") - 3, berapa: m("berapa") - 3, untung: m("untung") - 3, balik: m("untung") + 52,
  roda: m("usaha") - 4, ramai: a("usaha") - 2,
  reda: p0 - 34, pulang: p0 - 2, dadak: m("dadak") - 2,
  lho: m("lho") - 5, henti: m("henti") - 4, macet: m("henti") + 14,
  baru: m("baru") - 5, tepuk: [m("baru") + 8, m("baru") + 22, m("baru") + 36],
  solusi: m("solusi") - 3, cuma: m("cuma") - 3,
  lama: m("lama") - 7, jangan: m("jangan") - 3, coret: a("jangan") - 14,
  tanya: m("tanya") - 3, selalu: m("selalu") - 2,
  muncul: m("hujanaja") - 10, hening: a("hujanaja") + 6, ayam2: a("hujanaja") + 52, rapat: m("rapat") - 2, tutup: TUTUP,
};
/** cuaca menurut waktu film. 0 cerah .. 1 hujan */
export const hujanPada = (f: number) => {
  const c = S.cuma;
  if (f >= c && f < S.lama) return kf(f, [[c, 0], [c + 6, 0], [c + 12, 1], [c + 34, 1], [c + 39, 0], [c + 52, 0], [c + 57, 1], [c + 200, 1]]);
  return f < S.satu + 400 && f < S.reda ? kf(f, [[S.petir1 - 14, 0], [S.petir1 + 8, 0.8], [S.petir2 + 6, 1]]) : f < S.muncul - 200 ? kf(f, [[S.reda, 1], [S.reda + 9, 0]]) : 0;
};
export const malamPada = (f: number) => {
  if (f < S.tiga || f > S.sepi + 6) return 0;
  const q = ((f - S.tiga) / (S.sepi - S.tiga)) * 3;
  return q >= 3 ? 0 : Math.max(0, Math.sin(q * Math.PI * 2 - Math.PI / 2)) ** 0.6;
};

/** Tempat bermain di jalan yang sama. */
export const X = { tanya: -1700, juna: -950, toko: 0, bocah: 950, sepatu: 1430, motor: 1930, kakek: 2480, ladang: 4600, peta: 12000 };
type K = Partial<Kam>;
type Shot = { dari: number; k: [number, K][]; masuk?: number; mulus?: boolean };
const e = (f: number, d: number) => f + d;
export const SHOT: Shot[] = [
  { dari: 0, k: [[0, { x: X.tanya, y: -600, s: 3.1, t: 0, rz: 16 }], [9, { x: X.tanya, y: -350, s: 3.5, t: 0, rz: -7 }], [15, { x: X.tanya, y: -350, s: 3.3, t: 2, rz: -5 }], [27, { x: X.tanya, y: -395, s: 1.62, t: 5, ry: -20, rz: 3 }], [m("mulai") - 3, { x: X.tanya, y: -395, s: 1.75, t: 6, ry: -10, rz: 1 }], [m("mulai") + 18, { x: X.tanya, y: -440, s: 1.24, t: 14, ry: 26, rz: -4 }], [m("mulai") + 44, { x: X.tanya, y: -440, s: 1.38, t: 3, ry: 40, rz: 2 }], [S.orang, { x: X.tanya + 30, y: -430, s: 1.9, t: -7, ry: 12, rz: -7 }]] },
  { dari: S.orang, masuk: 1, k: [[S.orang, { x: X.juna, y: -360, s: 1.95, t: -13, ry: -26, rz: 8 }], [e(S.orang, 15), { x: X.juna, y: -385, s: 1.5, t: -11, ry: -12, rz: -5 }], [S.koper, { x: X.juna, y: -390, s: 1.75, t: -7, ry: 14, rz: 3 }]] },
  { dari: S.koper, k: [[S.koper, { x: X.juna, y: -330, s: 1.5, t: 16, ry: 16 }], [S.bukaKoper + 3, { x: X.juna, y: -190, z: 120, s: 2.3, t: 30, ry: -4, rz: 5 }], [S.nol - 3, { x: X.juna, y: -230, z: 120, s: 2.15, t: 24, ry: -14 }], [S.nol + 8, { x: X.juna, y: -260, z: 60, s: 1.75, t: 14, ry: -20, rz: -4 }], [m("alam") - 3, { x: X.juna, y: -270, z: 60, s: 1.85, t: 12, ry: -26, rz: -2 }]] },
  { dari: m("alam") - 3, k: [[m("alam") - 3, { x: X.juna, y: -350, s: 1.7, t: 4, ry: 34, rz: 7 }], [S.cv + 4, { x: X.juna, y: -350, s: 1.45, t: 5, ry: 18, rz: -4 }], [S.pede, { x: X.juna, y: -350, s: 1.56, t: 5, ry: 10, rz: -1 }]] },
  { dari: S.pede, k: [[S.pede, { x: X.juna, y: -385, s: 1.9, t: 0, ry: -8 }], [S.menara, { x: X.juna, y: -372, s: 3.1, t: -3, ry: 4, rz: 3 }], [S.menara + 6, { x: X.juna, y: -440, s: 1.25, t: 0, ry: -14, rz: -4 }], [S.puncak - 4, { x: X.juna, y: -8950, s: 0.98, t: -15, ry: 24, rz: 8 }], [S.puncak + 8, { x: X.juna, y: -9010, s: 1.05, t: -4, ry: 34, rz: -5 }], [S.terjun, { x: X.juna, y: -9010, s: 1.2, t: 4, ry: 46, rz: 3 }]] },
  { dari: S.terjun, k: [[S.terjun, { x: 300, y: -7600, s: 0.7, t: 24, ry: -60, rz: -14 }], [S.rakit[0] - 3, { x: 0, y: -330, s: 0.98, t: 24, ry: -34, rz: 4 }], [S.rakit[2], { x: 0, y: -330, s: 1.04, t: 14, ry: -14, rz: -3 }], [S.rakit[4] + 2, { x: 0, y: -450, s: 1.0, t: 4, ry: 14, rz: 3 }], [S.rakitSelesai + 10, { x: 0, y: -470, s: 1.2, t: -3, ry: 24, rz: -2 }], [S.masalah, { x: 0, y: -470, s: 1.12, t: 2, ry: 30 }]] },
  { dari: S.masalah, k: [[S.masalah, { x: 0, y: -330, z: -150, s: 2.6, t: -2, ry: -18, rz: -7 }], [e(S.masalah, 13), { x: 0, y: -400, z: -150, s: 1.72, t: 3, ry: -8, rz: 4 }], [m("masalah") + 44, { x: 0, y: -400, z: -150, s: 1.6, t: 4, ry: 16, rz: -3 }], [S.promo - 7, { x: 0, y: -390, z: -150, s: 1.95, t: 2, ry: 24, rz: 3 }]] },
  { dari: S.promo - 7, masuk: 1, k: [[S.promo - 7, { x: 180, y: -330, z: 60, s: 1.1, t: 8, ry: -24, rz: 5 }], [S.promo + 6, { x: 250, y: -330, z: 60, s: 1.42, t: 4, ry: -10, rz: -5 }], [m("gratis") + 30, { x: 330, y: -300, z: 120, s: 1.72, t: 2, ry: 6, rz: 3 }], [S.ayam, { x: 300, y: -300, z: 120, s: 1.5, t: 3, ry: 16 }]] },
  { dari: S.ayam, k: [[S.ayam, { x: -170, y: -240, z: 250, s: 1.85, t: 3, ry: -22 }], [S.ayamLihat, { x: 120, y: -280, z: 250, s: 1.9, t: -6, ry: -8, rz: 2 }], [S.ayamToleh, { x: 130, y: -275, z: 250, s: 2.0, t: -6, ry: -6, rz: 2 }], [S.ayamToleh + 4, { x: 110, y: -205, z: 250, s: 3.5, t: 0, ry: 0, rz: -4 }], [S.ayamPergi, { x: 110, y: -205, z: 250, s: 3.75, t: 0, ry: 0, rz: -4 }], [S.ayamPergi + 5, { x: 0, y: -300, z: 250, s: 1.45, t: 8, ry: 8, rz: 1 }], [S.wah, { x: -60, y: -300, z: 250, s: 1.4, t: 8, ry: 12 }]] },
  { dari: S.wah, k: [[S.wah, { x: -470, y: -300, z: 260, s: 2.5, t: 0, ry: 12, rz: -3 }], [S.khawatir, { x: -470, y: -300, z: 260, s: 2.75, t: 0, ry: 8, rz: -4 }]] },
  { dari: S.khawatir, k: [[S.khawatir, { x: -470, y: -430, z: 260, s: 1.7, t: 0, ry: -14, rz: 7 }], [e(S.khawatir, 12), { x: -430, y: -480, z: 260, s: 1.38, t: 4, ry: -4, rz: -4 }], [S.tiga, { x: -420, y: -480, z: 260, s: 1.62, t: 2, ry: 10, rz: 4 }]] },
  { dari: S.tiga, k: [[S.tiga, { x: 0, y: -430, s: 1.02, t: 14, ry: -44, rz: -4 }], [S.sepi, { x: 0, y: -430, s: 1.22, t: 6, ry: 34, rz: 4 }]] },
  { dari: S.sepi, k: [[S.sepi, { x: 0, y: -290, s: 0.72, t: 33, ry: 8 }], [S.empat, { x: 0, y: -340, s: 0.98, t: 22, ry: -4 }]] },
  { dari: S.empat, masuk: -1, k: [[S.empat, { x: 60, y: -360, z: 40, s: 1.5, t: 4, ry: 42, rz: 4 }], [S.laku - 14, { x: 40, y: -350, z: 40, s: 1.5, t: 4, ry: 24, rz: -2 }], [S.laku, { x: 40, y: -330, z: 40, s: 2.1, t: 6, ry: 8, rz: -5 }], [S.sorak, { x: 40, y: -330, z: 40, s: 1.9, t: 5, ry: 2, rz: -2 }]] },
  { dari: S.sorak, k: [[S.sorak, { x: 0, y: -370, z: 330, s: 2.8, t: -12, rz: -14 }], [e(S.sorak, 7), { x: 0, y: -430, z: 330, s: 1.45, t: -15, ry: -12, rz: 8 }], [e(S.sorak, 24), { x: 0, y: -430, z: 330, s: 1.55, t: -13, ry: 12, rz: -8 }], [S.bentar, { x: 0, y: -430, z: 330, s: 1.72, t: -13, ry: -6, rz: 7 }]] },
  { dari: S.bentar, k: [[S.bentar, { x: 250, y: -370, z: 200, s: 1.12, t: 6, ry: -8 }], [S.rebut, { x: 330, y: -350, z: 200, s: 1.42, t: 3, ry: -14, rz: 3 }], [S.kenapa, { x: 400, y: -350, z: 200, s: 1.5, t: 3, ry: -10, rz: 2 }]] },
  { dari: S.kenapa, k: [[S.kenapa, { x: 480, y: -400, z: 240, s: 1.75, t: 0, ry: 30, rz: 5 }], [a("kenapa"), { x: 480, y: -390, z: 240, s: 2.0, t: -4, ry: 8, rz: -4 }], [S.oh, { x: 480, y: -470, z: 240, s: 1.12, t: -17, ry: -4, rz: 3 }]] },
  { dari: S.oh, k: [[S.oh, { x: 480, y: -330, z: 240, s: 3.0, t: 0, rz: -5 }], [S.bukan, { x: 480, y: -330, z: 240, s: 3.3, t: 0, rz: -2 }]] },
  { dari: S.bukan, masuk: -1, k: [[S.bukan, { x: 0, y: -480, s: 1.02, t: -5, ry: -30, rz: -4 }], [S.papanJatuh, { x: 0, y: -520, s: 1.4, t: -6, ry: -10, rz: 3 }], [S.butuh, { x: 0, y: -430, s: 1.16, t: 4, ry: 6, rz: -3 }]] },
  { dari: S.butuh, k: [[S.butuh, { x: 240, y: -370, z: 260, s: 2.1, t: -4, ry: 24, rz: -4 }], [S.mekar + 5, { x: 240, y: -450, z: 260, s: 1.42, t: 3, ry: 0, rz: 5 }], [S.lihat, { x: 240, y: -520, z: 260, s: 1.7, t: 26, ry: -14, rz: -6 }]] },
  { dari: S.lihat, k: [[S.lihat, { x: 700, y: -340, z: 240, s: 1.35, t: 4, ry: -24, rz: -4 }], [S.hujan, { x: 700, y: -330, z: 240, s: 2.0, t: 0, ry: -6, rz: 3 }]] },
  { dari: S.hujan, masuk: 1, k: [[S.hujan, { x: X.bocah - 40, y: -250, z: 60, s: 1.75, t: 4, ry: -16, rz: -3 }], [S.sepatu, { x: X.bocah + 60, y: -250, z: 60, s: 2.0, t: 3, ry: 6, rz: 3 }]] },
  { dari: S.sepatu, masuk: 1, k: [[S.sepatu, { x: X.sepatu, y: -120, z: 100, s: 2.0, t: 12, ry: 12, rz: 4 }], [S.motor, { x: X.sepatu + 20, y: -110, z: 100, s: 2.5, t: 6, ry: -8, rz: -4 }]] },
  { dari: S.motor, masuk: 1, k: [[S.motor, { x: X.motor - 30, y: -270, z: 80, s: 1.3, t: 5, ry: -20, rz: -4 }], [S.kardus, { x: X.motor, y: -270, z: 80, s: 1.42, t: 2, ry: 8, rz: 3 }]] },
  { dari: S.kardus, masuk: 1, k: [[S.kardus, { x: X.kakek - 150, y: -430, z: 80, s: 1.12, t: 6, ry: -30, rz: 4 }], [m("kardus") + 34, { x: X.kakek - 90, y: -450, z: 80, s: 1.42, t: 0, ry: 0, rz: -3 }], [S.mana, { x: X.kakek + 20, y: -470, z: 80, s: 1.6, t: -4, ry: 14, rz: 3 }]] },
  { dari: S.mana, k: [[S.mana, { x: X.kakek + 90, y: -330, z: 100, s: 1.05, t: 8, ry: 16 }], [e(S.mana, 14), { x: X.kakek + 20, y: -350, z: 160, s: 1.3, t: 4, ry: 6, rz: -4 }], [S.nah, { x: X.kakek + 60, y: -350, z: 160, s: 1.42, t: 3, ry: -8, rz: 2 }]] },
  { dari: S.nah, k: [[S.nah, { x: X.kakek + 620, y: -330, z: 240, s: 1.5, t: 2, ry: -26, rz: -5 }], [m("nah") + 34, { x: X.kakek + 620, y: -320, z: 240, s: 2.35, t: 0, ry: 0, rz: 4 }], [S.semua, { x: X.kakek + 620, y: -300, z: 240, s: 3.3, t: 0, ry: 4, rz: 8 }]] },
  { dari: S.semua, k: [[S.semua, { x: X.ladang, y: -40, z: 300, s: 2.1, t: 62, ry: -30, rz: 0 }], [e(S.semua, 16), { x: X.ladang, y: 0, z: 370, s: 1.06, t: 50, ry: -12 }], [S.punya, { x: X.ladang, y: 0, z: 370, s: 0.98, t: 44, ry: 4 }]] },
  { dari: S.punya, mulus: true, k: [[S.punya, { x: X.ladang, y: 0, z: 370, s: 0.98, t: 44, ry: 4 }], [m("punya") + 26, { x: X.ladang, y: -60, z: 330, s: 1.02, t: 32, ry: 22, rz: 2 }], [S.bayar, { x: X.ladang - 60, y: -100, z: 350, s: 1.35, t: 24, ry: 30, rz: -3 }], [S.bayar + 12, { x: X.ladang - 100, y: -300, z: 350, s: 1.05, t: 5, ry: 14, rz: 4 }], [S.satu, { x: X.ladang - 100, y: -330, z: 350, s: 1.2, t: 2, ry: -14, rz: -3 }]] },
  { dari: S.satu, k: [[S.satu, { x: 0, y: -430, s: 0.98, t: 10, ry: 36, rz: 4 }], [S.ganti, { x: 0, y: -430, s: 1.3, t: 2, ry: 6, rz: -4 }], [S.ganti + 9, { x: 0, y: -470, s: 1.0, t: 5, ry: -10, rz: 3 }], [S.siapa, { x: 0, y: -470, s: 1.12, t: 4, ry: -24, rz: 0 }]] },
  { dari: S.siapa, k: [[S.siapa, { x: 0, y: -300, z: 100, s: 0.9, t: 20, ry: -24 }], [e(S.siapa, 18), { x: 0, y: 0, z: 470, s: 0.86, t: 54, ry: -8, rz: 0 }], [S.berapa, { x: 0, y: 0, z: 470, s: 0.94, t: 48, ry: 18 }]] },
  { dari: S.berapa, masuk: -1, k: [[S.berapa, { x: 0, y: -360, z: -40, s: 1.9, t: 2, ry: 20, rz: 5 }], [e(S.berapa, 15), { x: 0, y: -420, z: -40, s: 1.42, t: 3, ry: 8, rz: -3 }], [S.untung, { x: 0, y: -420, z: -40, s: 1.55, t: 2, ry: -10, rz: 2 }]] },
  { dari: S.untung, k: [[S.untung, { x: 0, y: -400, z: 0, s: 1.5, t: 0, ry: -20, rz: -4 }], [m("untung") + 28, { x: 0, y: -460, z: 0, s: 1.08, t: 8, ry: -4, rz: 3 }], [S.balik, { x: 0, y: -450, z: 0, s: 1.16, t: 5, ry: 10, rz: -2 }], [S.balik + 9, { x: 0, y: -400, z: 0, s: 1.62, t: 1, ry: 2, rz: -5 }], [S.roda, { x: 0, y: -400, z: 0, s: 1.5, t: 2, ry: -8, rz: 1 }]] },
  { dari: S.roda, k: [[S.roda, { s: 2 }], [S.ramai, { s: 1 }]] },
  { dari: S.ramai, k: [[S.ramai, { x: 0, y: -330, z: 100, s: 1.5, t: 3, ry: -34, rz: -6 }], [e(S.ramai, 14), { x: 0, y: -350, z: 100, s: 1.02, t: 14, ry: -12, rz: 3 }], [S.reda, { x: 0, y: -350, z: 100, s: 1.14, t: 10, ry: 14, rz: -2 }], [S.reda + 8, { x: 0, y: -420, z: 100, s: 0.98, t: -2, ry: 6, rz: 0 }], [S.pulang, { x: 0, y: -420, z: 100, s: 1.02, t: -2, ry: 4 }], [e(S.pulang, 26), { x: 0, y: -330, z: 100, s: 0.76, t: 16, ry: -10, rz: -4 }], [S.dadak, { x: 0, y: -330, z: 100, s: 0.8, t: 16, ry: -10 }]] },
  { dari: S.dadak, k: [[S.dadak, { x: 0, y: -290, z: 0, s: 1.3, t: 26, ry: 10 }], [e(S.dadak, 11), { x: 0, y: -290, z: 0, s: 0.78, t: 30, ry: 6 }], [S.lho, { x: 0, y: -290, z: 0, s: 0.7, t: 32, ry: -4 }]] },
  { dari: S.lho, k: [[S.lho, { x: 0, y: -340, z: -210, s: 2.1, t: 0, fok: 5200 }], [S.lho + 5, { x: 0, y: -340, z: -210, s: 2.35, t: 0, rz: -3, fok: 5000 }], [S.henti, { x: 0, y: -340, z: -210, s: 2.6, t: 0, rz: 5, fok: 1150 }]] },
  { dari: S.henti, k: [[S.henti, { s: 1 }], [S.macet, { s: 1.12 }], [S.macet + 6, { s: 1.24 }], [S.baru, { s: 1.16 }]] },
  { dari: S.baru, k: [[S.baru, { x: -60, y: -350, z: 330, s: 1.75, t: 2, ry: -24, rz: -4 }], [e(S.baru, 13), { x: -40, y: -360, z: 330, s: 1.42, t: 3, ry: -8, rz: 2 }], [S.solusi, { x: -20, y: -370, z: 330, s: 1.62, t: 1, ry: 12, rz: -3 }]] },
  { dari: S.solusi, k: [[S.solusi, { x: 40, y: -400, z: 330, s: 1.9, t: -10, ry: 16, rz: 6 }], [e(S.solusi, 14), { x: 40, y: -450, z: 330, s: 1.5, t: -12, ry: 2, rz: -4 }], [S.cuma, { x: 40, y: -450, z: 330, s: 1.7, t: -10, ry: -12, rz: 3 }]] },
  { dari: S.cuma, masuk: 1, k: [[S.cuma, { x: 0, y: -420, z: 0, s: 0.98, t: 6, ry: -24, rz: -3 }], [e(S.cuma, 36), { x: 0, y: -440, z: 0, s: 1.1, t: 4, ry: 10, rz: 2 }], [e(S.cuma, 60), { x: 0, y: -440, z: 0, s: 1.02, t: 6, ry: -8, rz: -2 }], [S.lama, { x: 0, y: -440, z: 0, s: 1.26, t: 2, ry: 8, rz: 3 }]] },
  { dari: S.lama, k: [[S.lama, { x: X.peta, y: 0, z: 0, s: 2.6, t: 74, ry: 40, rz: 0 }], [e(S.lama, 24), { x: X.peta, y: -60, z: 0, s: 0.92, t: 46, ry: 8, rz: -3 }], [S.jangan, { x: X.peta, y: -90, z: 0, s: 1.06, t: 34, ry: -24, rz: 2 }]] },
  { dari: S.jangan, k: [[S.jangan, { x: X.peta - 20, y: -330, z: 260, s: 1.7, t: 6, ry: 22, rz: 5 }], [e(S.jangan, 16), { x: X.peta - 20, y: -400, z: 260, s: 1.3, t: 8, ry: 10, rz: -3 }], [S.tanya, { x: X.peta - 20, y: -400, z: 260, s: 1.42, t: 7, ry: -6, rz: 2 }]] },
  { dari: S.tanya, mulus: true, k: [[S.tanya, { x: X.peta - 20, y: -400, z: 260, s: 1.42, t: 7, ry: -6, rz: 2 }], [S.selalu, { x: X.peta - 20, y: -330, z: 260, s: 2.35, t: 0, ry: 0, rz: -3 }]] },
  { dari: S.selalu, k: [[S.selalu, { x: X.peta - 520, y: -160, z: 60, s: 1.55, t: 18, ry: -46, rz: -6 }], [m("selalu") + 42, { x: X.peta, y: -160, z: -40, s: 1.1, t: 30, ry: -8, rz: 3 }], [S.muncul, { x: X.peta + 60, y: -160, z: -20, s: 0.96, t: 40, ry: 26, rz: -2 }]] },
  { dari: S.muncul, k: [[S.muncul, { x: X.peta, y: -250, z: 120, s: 1.1, t: 14, ry: 14, rz: 4 }], [S.muncul + 9, { x: X.peta, y: -420, z: 120, s: 1.5, t: -12, ry: -8, rz: -6 }], [S.hening, { x: X.peta, y: -420, z: 120, s: 1.75, t: -11, ry: 8, rz: 4 }]] },
  { dari: S.hening, k: [[S.hening, { x: X.peta - 20, y: -350, z: 300, s: 1.22, t: 3, ry: 0 }], [S.rapat, { x: X.peta - 34, y: -335, z: 300, s: 1.5, t: 0, ry: 0 }], [S.tutup + 1, { x: X.peta - 40, y: -330, z: 300, s: 1.6, t: 0, ry: 0 }]] },
];
/** benturan yang mengguncang kamera: [frame, kekuatan px] */
const GUNCANG: [number, number][] = [
  [S.jatuh, 34], [S.nol, 24], [S.cv, 20], [S.menara, 26], [S.puncak, 30], ...S.rakit.map((r): [number, number] => [r + 7, 22]), [S.promo + 5, 32], [S.khawatir + 8, 12], [S.laku, 20], [S.sorak + 4, 26],
  [S.rebut, 14], [S.petir1, 22], [S.petir2, 34], [S.papanJatuh, 24], [S.mekar, 20], [S.sepatu + 8, 16], [S.motor + 12, 12], [S.ganti, 30], [S.balik, 20], [S.macet, 34], [S.lho + 4, 20], ...S.tepuk.map((r): [number, number] => [r, 17]), [S.solusi + 6, 16], [S.coret, 28], [S.muncul + 5, 28],
];
/** tinggi menara kepercayaan diri */
export const tinggiMenara = (f: number) => kf(f, [[S.menara + 2, 0], [S.puncak, 8600]], (q) => (q < 0.5 ? 4 * q * q * q : 1 - (-2 * q + 2) ** 3 / 2));
const tenang = (f: number) => (f > S.hening ? 0.12 : 1);
export const shotKe = (f: number) => { let i = 0; while (i < SHOT.length - 1 && f >= SHOT[i + 1].dari) i++; return i; };
/** Kamera TIBA dulu (cepat), lalu melayang pelan supaya gambar & kata sempat dibaca. */
const waktuKamera = (f: number, k: Shot["k"]) => {
  let i = 0;
  while (i < k.length - 2 && f >= k[i + 1][0]) i++;
  const [a0, b0] = [k[i][0], k[i + 1][0]];
  const n = b0 - a0;
  const q = Math.min(1, Math.max(0, (f - a0) / n));
  if (n <= 20) return a0 + halus(q) * n;
  const tiba = halus(Math.min(1, (q * n) / 17));
  return a0 + (tiba * 0.86 + q * 0.14) * n;
};
const mentah = (i: number, f: number): Kam => {
  const s = SHOT[i];
  const o = { ...KAM0 };
  (Object.keys(o) as (keyof Kam)[]).forEach((n) => {
    let kini = KAM0[n];
    const k: [number, number][] = s.k.map(([t, v]) => { kini = v[n] ?? kini; return [t, kini]; });
    o[n] = kf(waktuKamera(f, s.k), k, (q) => q);
  });
  // naik mengikuti puncak menara
  if (f > S.menara + 6 && f < S.puncak + 12) o.y += (-620 - tinggiMenara(f) + 330 / o.s - o.y) * kf(f, [[S.menara + 6, 0], [S.menara + 13, 1], [S.puncak, 1], [S.puncak + 12, 0]]);
  const w = tenang(f);
  // napas kamera: tidak pernah benar-benar diam
  o.ry += Math.sin(f * 0.041) * 0.8 * w; o.t += Math.sin(f * 0.057 + 1) * 0.4 * w; o.rz += Math.sin(f * 0.049 + 2) * 0.35 * w;
  o.x += Math.sin(f * 0.063) * 5 * w; o.y += Math.sin(f * 0.077 + 1) * 4 * w; o.s *= 1 + Math.sin(f * 0.05) * 0.008 * w;
  // sapuan cepat masuk & keluar adegan
  if (s.masuk) { const p = 1 - kf(f, [[s.dari, 0], [s.dari + 8, 1]], lepas); o.x -= (s.masuk * p * 1500) / o.s; }
  const n = SHOT[i + 1];
  if (n?.masuk) { const p = kf(f, [[n.dari - 5, 0], [n.dari, 1]], (q) => q * q * q); o.x += (n.masuk * p * 1150) / o.s; }
  return o;
};
export const kamera = (f: number): { k: Kam; bx: number; by: number; gx: number; gy: number } => {
  const i = shotKe(f);
  const k = mentah(i, f);
  const l = mentah(i, Math.max(SHOT[i].dari, f - 1));
  const r = buatRuang(l).p([k.x, k.y, k.z]);
  const v = (n: number) => Math.min(24, Math.max(0, Math.abs(n) - 16) * 0.2);
  const zoom = Math.min(9, Math.max(0, Math.abs(Math.log(k.s / l.s)) - 0.05) * 60);
  let gx = 0;
  let gy = 0;
  GUNCANG.forEach(([t, u]) => { const q = f - t; if (q >= 0 && q < 15) { const e1 = u * Math.exp(-q * 0.28); gx += (random(`gx${t}${q}`) - 0.5) * 2 * e1; gy += Math.cos(q * 2.1) * e1; } });
  return { k, bx: (r ? v(r[0] - 540) : 0) + zoom, by: (r ? v(r[1] - 960) : 0) + zoom, gx, gy };
};
