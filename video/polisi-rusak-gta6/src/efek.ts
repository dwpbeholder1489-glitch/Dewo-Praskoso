import { SHOT } from "./jalur";
import { k, m, p, TUTUP } from "./naskah";

/** Lembar isyarat efek suara: SATU bunyi untuk satu kejadian di layar. `f` = frame puncak gambar. */
export type Efek = { f: number; bunyi: string; varian?: string; keras: number; untuk: string; lama?: number };
const e = (f: number, bunyi: string, varian: string | undefined, keras: number, untuk: string, lama?: number): Efek => ({ f, bunyi, varian, keras, untuk, lama });
const w = (f: number, untuk: string, varian = "soft", keras = -1) => e(f + 2, "whoosh", varian, keras, untuk);
const s = (n: string) => SHOT.find((x) => x.nama === n)!.f0;
const u = (n: string) => SHOT.find((x) => x.nama === n)!.f1;
const deret = (n: number, f: number, jarak: number, fn: (f: number, i: number) => Efek) => Array.from({ length: n }, (_, i) => fn(Math.round(f + i * jarak), i));
const T1 = k("lantai", 12) - 10, buang = k("seru", 3), mentok = k("tembok", 7) + 3, bobol = k("bobol", 2) + 4, jln = k("bobol", 7) - 8, hotel = k("kardus", 7) + 2, org = k("orang", 4) - 4;
const tumbuh = k("kampung", 4), pagar = k("gta", 2), tabrak = k("masih", 4) + 3, eror = k("salah", 2), hantam = k("salah", 8) + 3, koin = k("jual", 4) - 6, ulang = k("akhir", 9) + 10;
export const EFEK: Efek[] = [
  e(k("lantai", 3), "tap", "tock", -2, "mobil mainan digeser"), e(k("lantai", 9) + 1, "brick", "snap", 4, "mobil polisi rusak"), ...deret(2, T1 + 12, 26, (f, i) => e(f, "impact", "soft", 4 + i, `tabrakan ${i + 1}`)),
  e(m("seru") + 14, "swish", "in", -1, "digantung di atas tong"), e(buang + 2, "pop", "pop", 3, "melompat dari tong"), e(buang + 20, "tap", "thump", 2, "mendarat"), w(k("seru", 5) + 6, "dikejar", "fast", 0),
  w(m("tembok") + 8, "lari", "soft", -1), e(mentok, "impact", "boom", 5, "mentok tembok"), e(k("tembok", 8) + 8, "impact", "soft", 4, "ditabrak lagi"),
  e(bobol - 8, "swish", "in", 1, "ayunan palu"), e(bobol + 1, "brick", "tumble", 6, "tembok bobol"), ...deret(9, jln + 14, 7.5, (f, i) => e(f, "brick", "clack", -2 + i * 0.3, `potongan jalan ${i + 1}`)),
  e(s("kardus") + 22, "swish", "out", -4, "jerami berguling"), ...deret(4, k("kardus", 3) + 11, 7.5, (f, i) => e(f, "tap", "thump", i * 0.5, `kardus jatuh ${i + 1}`)), ...deret(4, hotel + 3, 7.5, (f, i) => e(f, "pop", "pop", 1 + i * 0.6, `jadi hotel ${i + 1}`)),
  ...deret(6, org + 10, 8, (f, i) => e(f, "tap", i % 2 ? "tock" : "thump", i * 0.3, `orang jatuh ${i + 1}`)),
  ...deret(3, k("utang", 7) + 9, 8, (f, i) => e(f, "press", "thock", i * 0.6, `helm ${i + 1}`)), e(k("utang", 8) + 2, "chime", "sparkle", 1, "hati"), e(k("utang", 10) + 6, "paper", "rustle", 3, "tagihan utang jatuh"),
  ...deret(5, tumbuh + 5, 9, (f, i) => e(f, i % 2 ? "pop" : "impact", i % 2 ? "pop" : "soft", i * 0.6, `gedung tumbuh ${i + 1}`)),
  ...deret(5, s("antre") + 10, 12, (f, i) => e(f, "tap", "tock", -1, `tetangga datang ${i + 1}`)), e(k("antre", 9), "pop", "pop", 0, "sebentar lagi"),
  ...deret(5, s("tunggu") + 8, 9, (f, i) => e(f, "tick", "ui", i * 0.6, `tahun berganti ${i + 1}`)), e(k("tunggu", 4) + 8, "chime", "bell", 0, "tiga belas"),
  e(pagar + 2, "brick", "clack", 4, "gembok lepas"), w(pagar + 10, "pagar terbuka", "deep", 2), e(k("gta", 7) - 4, "riser", "tonal", 0, "kamera naik", 1), e(k("gta", 7) + 3, "impact", "bloom", 7, "GTA 6"),
  w(tabrak - 14, "mobil polisi mendekat", "fast", 2), e(tabrak, "impact", "boom", 7, "masih menabrak"),
  e(k("nyata", 1) + 5, "press", "thock", 5, "cap BOHONG"), w(p("nyata", 1) + 2, "mobil lain pergi", "soft", 0), e(k("nyata", 5) + 5, "press", "thock", 5, "cap KISAH NYATA"),
  ...deret(3, s("bosan") + 26, 14, (f) => e(f, "tick", "ui", -2, "lampu merah menunggu")), e(s("batal") + 14, "brick", "clack", 3, "kotak game di bibir tong"),
  e(eror, "brick", "snap", 3, "program rusak"), e(eror + 16, "tick", "ui", 2, "ERROR"), e(k("salah", 4) + 4, "pop", "pop", -1, "aku bebas?"), e(hantam, "impact", "boom", 6, "menabrak pemain"), ...deret(2, hantam + 8, 8, (f, i) => e(f, "impact", "soft", 4 + i, `tabrakan beruntun ${i + 1}`)),
  ...deret(3, s("biar") + 12, 12, (f) => e(f, "tap", "thump", -1, "penonton melompat")), e(k("biar", 3), "pop", "pop", 2, "jangan diperbaiki"), e(k("biar", 5) + 14, "brick", "clack", 2, "kunci dijatuhkan"),
  e(m("mau") + 6, "tap", "tock", 1, "topi polisi"), e(p("mau", 1) - 4, "impact", "soft", 3, "papan buronan"), w(p("mau", 1) + 8, "semua pindah antrean", "fast", 0),
  e(m("jarak") + 4, "tick", "ui", 0, "kalender"), w(k("jarak", 3) + 4, "melaju", "deep", 2), ...deret(5, k("jarak", 4) + 4, 11, (f, i) => e(f, "tick", "ui", i * 0.5, `tonggak ${i + 1}`)), e(k("jarak", 9) + 6, "chime", "bell", 1, "sampai GTA 6"),
  ...deret(9, koin + 6, 10, (f, i) => e(f, "chime", "glint", -2 + i * 0.4, `koin ${i + 1}`)), e(k("jual", 6) + 8, "pop", "pop", 2, "label angka"),
  e(k("akhir", 7) + 12, "brick", "clack", 2, "kunci dijatuhkan"), e(ulang, "impact", "soft", 5, "ditabrak lagi"),
  e(TUTUP + 10, "impact", "bloom", 3, "judul seri"), e(TUTUP + 20, "pop", "pop", 0, "pertanyaan penutup"),
].sort((x, y) => x.f - y.f);
/** suara mesin mobil selama dikejar: [detik mulai, detik selesai, keras dB] */
export const GEMURUH: [number, number, number][] = ([
  [T1, u("lantai"), -30], [buang + 20, mentok, -29], [s("kampung"), u("kampung"), -30], [tabrak - 24, tabrak, -24], [eror, hantam + 16, -30], [k("jarak", 3), k("jarak", 9), -28], [ulang - 20, TUTUP, -30],
] as const).map(([x, y, d]) => [x / 30, y / 30, d]);
export const ANGIN: [number, number][] = [[s("bikin") / 30, k("kardus", 3) / 30], [s("tunggu") / 30, u("tunggu") / 30], [s("jarak") / 30, u("jarak") / 30]];
