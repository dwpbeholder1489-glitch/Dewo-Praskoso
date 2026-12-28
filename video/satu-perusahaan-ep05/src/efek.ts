import { SHOT } from "./jalur";
import { a, kata, m, DURASI } from "./naskah";

/** Lembar isyarat efek suara: SATU bunyi untuk satu kejadian di layar. `f` = frame puncak gambar. */
export type Efek = { f: number; bunyi: string; varian?: string; keras: number; untuk: string; lama?: number };
const e = (f: number, bunyi: string, varian: string | undefined, keras: number, untuk: string, lama?: number): Efek => ({ f, bunyi, varian, keras, untuk, lama });
const w = (f: number, untuk: string, varian = "air", keras = -1): Efek => e(f + 2, "whoosh", varian, keras, untuk);
const s = (n: string) => SHOT.find((x) => x.nama === n)!.f0;
const E: Efek[] = [
  w(20, "kamera mulai berputar", "deep", 1), e(kata("curiga", "satu"), "impact", "bloom", 5, "SATU PERUSAHAAN"),
  w(s("keluar"), "motor dari segala arah", "fast", 1), w(s("makanan"), "kurir makanan", "fast"), e(kata("makanan", "makanan") + 3, "pop", "pop", 0, "MAKANAN"), w(s("barang"), "kurir paket", "fast"), e(kata("barang", "barang") + 3, "press", "thock", 1, "BARANG"), w(s("orang"), "ojek menuju kamera", "fast"), e(kata("orang", "orang") + 3, "pop", "cork", 1, "ORANG"),
  e(m("lah"), "impact", "boom", 5, "LAH"), w(s("lah") + 34, "kamera terbang naik", "deep", 1), e(kata("lah", "jasa") + 2, "press", "thock", 2, "JASA PENGIRIMAN"),
  w(s("aneh"), "motor berjajar", "soft", 1), e(kata("aneh", "kendaraan") + 2, "chime", "glint", 0, "kendaraan yang sama"),
  e(m("motor"), "impact", "bloom", 6, "MOTOR"),
];
export const EFEK = [...E].sort((x, y) => x.f - y.f);
/** suara mesin motor lewat: [awal dtk, akhir dtk, kiri(-1)..kanan(1) awal, akhir, nada Hz, keras dB] */
export const MESIN: [number, number, number, number, number, number][] = [
  [0, m("keluar") / 30, -0.7, 0.7, 72, -4], ...[0, 0.45, 0.95].map((q, i): [number, number, number, number, number, number] => [s("keluar") / 30 + q, s("keluar") / 30 + q + 1.1, i % 2 ? 0.9 : -0.9, i % 2 ? -0.9 : 0.9, 84 + i * 13, 0]),
  [s("makanan") / 30, s("barang") / 30, -0.8, 0.8, 88, 0], [s("barang") / 30, s("orang") / 30, 0.8, -0.8, 66, 0], [s("orang") / 30, s("lah") / 30, 0, 0.3, 76, 1], [s("lah") / 30, s("aneh") / 30, -0.4, 0.4, 80, -1], [s("aneh") / 30, s("aneh") / 30 + 2.6, -0.3, 0.2, 70, -1], [s("motor") / 30 - 0.1, a("motor") / 30, -0.8, 0, 90, 2],
];
type Potong = { lagu: string; mulai: number; sampai: number; dari: number; pudar?: number };
export const LETAK: Potong[] = [{ lagu: "intel", mulai: 0, sampai: a("motor") / 30 + 0.4, dari: Math.max(0, 12 - m("lah") / 30), pudar: 0.4 }];
export const ANGIN: [number, number][] = [];
export const HUJAN = Array.from({ length: DURASI }, () => 0);
