import { SHOT } from "./jalur";
import { k, m, p, TUTUP } from "./naskah";

/** Lembar isyarat efek suara: SATU bunyi untuk satu kejadian di layar. `f` = frame puncak gambar. */
export type Efek = { f: number; bunyi: string; varian?: string; keras: number; untuk: string; lama?: number };
const e = (f: number, bunyi: string, varian: string | undefined, keras: number, untuk: string, lama?: number): Efek => ({ f, bunyi, varian, keras, untuk, lama });
const w = (f: number, untuk: string, varian = "soft", keras = -1) => e(f + 2, "whoosh", varian, keras, untuk);
const s = (n: string) => SHOT.find((x) => x.nama === n)!.f0;
const u = (n: string) => SHOT.find((x) => x.nama === n)!.f1;
const berat = k("berat", 3) + 4, tangkap1 = k("sumpit", -2) + 4, tangkap2 = k("tangkap", 8) + 6, koin = k("nasa", -3);
export const EFEK: Efek[] = [
  e(k("soda", 5), "tap", "thump", 1, "pot terikat ke botol"), ...[2, 14, 26, 38].map((d, i) => e(p("soda", 1) + d, "bubble", i % 2 ? "splash" : "bubbles", -2 + i, `kocokan ${i + 1}`)),
  e(s("soda") + 5, "pop", "cork", 5, "tutup lepas"), w(s("soda") + 14, "botol melesat", "deep", 2),
  e(k("habis", 2) + 4, "bubble", "splash", -1, "busa habis"), e(p("habis", 1) + 14, "swish", "out", 1, "botol jungkir balik"), e(u("habis") - 26, "tap", "thump", 3, "jatuh ke pelukan"),
  e(s("tabung") + 20, "impact", "soft", 2, "mesin mendarat di palet"), e(k("tabung", 4) + 2, "impact", "boom", 3, "tabung menumpuk"), e(k("tabung", -1) + 12, "brick", "clack", 2, "pot di puncak"),
  w(s("bocor"), "tabung menanjak", "deep", 2), e(k("bocor", 5) + 2, "ink", "plip", 3, "bocor"), e(k("bocor", -1) + 2, "impact", "bloom", 5, "terbakar"),
  ...[8, 24, 40].map((d, i) => e(m("uang") + d, "tap", "tock", -1 + i, `memutar kunci ${i + 1}`)), e(k("uang", 5) + 6, "paper", "rustle", 0, "koin melayang pergi"), e(k("uang", 6) + 16, "chime", "glint", 1, "koin terakhir"),
  e(k("nyala", 1) + 2, "impact", "boom", 7, "mesin menyala"), e(s("nyala") + 30, "chime", "sparkle", -2, "melayang di orbit"),
  e(k("laut", 2) + 8, "impact", "boom", 5, "menghantam laut"), e(k("laut", 2) + 20, "bubble", "splash", 3, "cipratan jatuh"), e(p("laut", 1) + 18, "bubble", "bubbles", 0, "tenggelam"),
  e(k("kaki", 2) + 6, "swish", "in", 1, "kaki membuka"), e(k("kaki", 2) + 20, "press", "thock", 3, "kaki terkunci"), e(k("kaki", -1) + 6, "impact", "soft", 5, "mendarat"),
  e(k("gedung", 7) - 4, "riser", "tonal", 0, "tabung membesar", 1), e(k("gedung", 7) + 16, "impact", "boom", 6, "sebesar gedung"),
  e(berat, "brick", "tumble", 4, "kaki amblas"), e(berat + 16, "brick", "snap", 3, "tanah retak"),
  ...[0, 6, 12].map((d, i) => e(k("sumpit", 2) + d, "brick", "clack", i, `kaki lepas ${i + 1}`)), e(tangkap1 - 9, "swish", "in", 1, "lengan menutup"), e(tangkap1 + 1, "impact", "boom", 7, "sumpit menangkap"),
  w(s("spacex"), "kamera menanjak", "deep", 1), e(k("spacex", -1) + 2, "impact", "bloom", 7, "SpaceX"),
  w(s("bohong"), "kembali ke halaman", "fast", 0), e(k("bohong", 1) + 5, "press", "thock", 5, "cap BOHONG"), e(k("bohong", -2) + 5, "press", "thock", 5, "cap KISAH NYATA"),
  w(s("mars"), "melompat ke Mars", "deep", 1), ...[24, 48, 72].map((d, i) => e(s("mars") + d, "tap", "thump", i, `lompatan ${i + 1}`)), e(k("mars", 6), "chime", "bell", 0, "rumah kaca"),
  w(s("rusia"), "angin salju", "soft", 0), ...[14, 28, 42].map((d) => e(s("rusia") + d, "tap", "tock", -3, "langkah di salju")), e(s("mahal") + 9, "pop", "pop", 3, "label MAHAL"),
  e(s("sendiri") + 14, "tap", "thump", 2, "mesin"), e(s("sendiri") + 34, "impact", "soft", 3, "badan"), e(s("sendiri") + 54, "brick", "clack", 3, "pot"),
  ...[6, 24, 42].map((d) => e(p("mur", 1) + d, "ink", "plip", 1, "bensin menetes")), e(k("mur", -3) + 2, "brick", "snap", 4, "mur retak"), e(k("mur", -1) + 6, "impact", "boom", 7, "terbakar"),
  e(k("gagal", 1) + 8, "impact", "boom", 4, "roket kedua jatuh"), e(k("gagal", 3) + 14, "impact", "boom", 6, "roket ketiga jatuh"),
  e(s("sisa") + 22, "tap", "thump", 1, "mesin"), ...[0, 1, 2, 3, 4].map((i) => e(s("sisa") + 38 + i * 9, "brick", "clack", -2 + i * 0.6, `suku cadang ${i + 1}`)), ...[0, 1, 2, 3, 4, 5].map((i) => e(k("sisa", 7) + i * 7, "tick", "ui", i * 0.5, `minggu ${i + 1}`)),
  e(k("tutup", -2) + 6, "brick", "clack", 5, "papan TUTUP jatuh"),
  w(s("berhasil") + 2, "roket melesat ke orbit", "deep", 4), e(k("nasa", 1) + 8, "chime", "sparkle", 3, "berhasil"),
  ...[0, 1, 2].map((i) => e(m("nasa") + 45 + i * 16, "tick", "ui", i * 0.5, `bulan ${i + 1}`)), e(koin, "pop", "pop", 1, "papan kontrak"), ...[0, 1, 2, 3, 4].map((i) => e(koin + 26 + i * 8, "chime", "glint", -1 + i * 0.5, `koin jatuh ${i + 1}`)),
  ...[10, 30].map((d, i) => e(k("julukan", 1) + d, "brick", "clack", 2 + i, "lengan menjepit")), e(p("julukan", 1) + 8, "pop", "pop", 2, "cap CHOPSTICKS"),
  w(s("tangkap"), "turun dari langit", "deep", 1), e(tangkap2 - 9, "swish", "in", 1, "lengan menutup"), e(tangkap2 + 1, "impact", "boom", 7, "tangkapan sungguhan"),
  e(k("akhir", 3) + 14, "ink", "plip", 2, "daun baru tumbuh"), e(k("akhir", -3) + 4, "chime", "bell", 0, "titik Mars"),
  e(TUTUP + 10, "impact", "bloom", 3, "judul seri"), e(TUTUP + 20, "pop", "pop", 0, "pertanyaan penutup"),
].sort((x, y) => x.f - y.f);
/** gemuruh mesin selama api menyala: [detik mulai, detik selesai, keras dB] */
export const GEMURUH: [number, number, number][] = ([
  ["bocor", s("bocor"), u("bocor"), -27], ["api", k("nyala", 1), u("api"), -19], ["kaki", s("kaki"), k("kaki", -1) + 6, -29], ["sumpit", s("sumpit"), u("sumpit"), -28], ["mur", k("mur", -1) + 4, u("mur"), -22], ["berhasil", s("berhasil"), u("berhasil"), -27], ["tangkap", s("tangkap"), u("tangkap"), -28],
] as const).map(([, x, y, d]) => [x / 30, y / 30, d]);
export const ANGIN: [number, number][] = [[s("nyala") / 30, u("laut") / 30], [s("mars") / 30, u("mahal") / 30], [s("gagal") / 30, u("gagal") / 30], [s("tutup") / 30, u("tutup") / 30], [s("akhir") / 30, TUTUP / 30 + 1]];
