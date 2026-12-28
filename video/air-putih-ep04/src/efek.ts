import { kata } from "./adegan1";
import { HENTI } from "./adegan2";
import { SHOT } from "./jalur";
import { m, DURASI, TUTUP } from "./naskah";

/** Lembar isyarat efek suara: SATU bunyi untuk satu kejadian di layar. `f` = frame puncak gambar. */
export type Efek = { f: number; bunyi: string; varian?: string; keras: number; untuk: string; lama?: number };
const w = (f: number, untuk: string, varian = "air", keras = -1): Efek => ({ f: f + 2, bunyi: "whoosh", varian, keras, untuk });
const e = (f: number, bunyi: string, varian: string | undefined, keras: number, untuk: string, lama?: number): Efek => ({ f, bunyi, varian, keras, untuk, lama });
const s = (n: string) => SHOT.find((x) => x.nama === n)!.f0;
const E: Efek[] = [
  e(7, "chime", "glint", 1, "gelas bergoyang"), e(m("eh") - 2, "pop", "cork", 1, "narator nongol"), e(kata("bisnis", "bisnis besar") + 5, "bubble", "bubbles", 0, "awan bisnis"), e(kata("gratis", "gratis") + 3, "press", "thock", 1, "cap Rp0"),
  e(kata("emas", "emas"), "impact", "bloom", 4, "emas berkilau"), e(kata("emas", "emas") + 11, "brick", "clack", 1, "cap BUKAN"),
  e(s("coba") + 3, "impact", "soft", 3, "kios muncul"), e(s("coba") + 18, "pop", "pop", 0, "penjual nongol"), e(m("jual") + 1, "chime", "sparkle", 1, "konfeti"),
  e(m("ribu") + 3, "chime", "bell", 1, "Rp5.000"), e(m("hah"), "impact", "boom", 4, "HAH"), e(kata("iya", "sertifikat") - 1, "paper", "rustle", 2, "sertifikat"), w(s("krisis") + 4, "pembeli kabur", "fast"), e(kata("krisis", "krisis") + 16, "swish", "out", 1, "grafik turun"),
  e(m("tunggu") + 1, "tap", "thump", 3, "narator mendarat"), e(kata("rumah", "di rumahnya") + 3, "pop", "pop", 0, "cap GRATIS"),
  w(s("jalan"), "ke jalan terik", "deep", 1), w(s("kerja"), "ke proyek", "fast"), w(s("pergi"), "ke terminal", "fast"), e(kata("haus", "tiba-tiba"), "impact", "boom", 2, "tiba-tiba haus"), e(kata("haus", "nggak punya") + 16, "ink", "plip", 3, "AIR…"),
  e(m("nah"), "impact", "bloom", 4, "NAH"), e(kata("nah", "bukan") + 3, "scratch", "marker", 2, "silang gelas", 0.3), e(m("kapan") + 3, "tick", "ui", 2, "jam"), e(kata("kapan", "di mana") + 3, "press", "thock", 2, "pin lokasi"),
  e(kata("kemas", "membuat") - 2, "riser", "tonal", -2, "gelas bergetar", 0.8), e(kata("kemas", "membuat") + 5, "pop", "cork", 4, "jadi botol"), e(kata("kemas", "dipercaya") + 3, "chime", "glint", 0, "DIPERCAYA"), e(kata("kemas", "praktis") + 3, "chime", "glint", 1, "PRAKTIS"),
  ...["warung", "toko", "supermarket", "perjalanan"].map((k, i) => e(kata("sedia", k) + 3, "tap", "thump", 1 + i * 0.5, `botol di ${k}`)), e(s("beda") + 19, "impact", "boom", 5, "botol raksasa mendarat"),
  e(m("siapa") + 2, "press", "thock", 1, "sorot siluet"), w(s("tahun"), "mesin waktu", "deep", 3), e(kata("tahun", "1973"), "impact", "bloom", 5, "1973"), e(kata("tirto", "Tirto") + 7, "press", "confirm", 0, "cap PENDIRI"), e(kata("dirikan", "kemasan") - 3, "swish", "in", 1, "botol berkain"),
  e(m("aqua") - 8, "riser", "tonal", 0, "menjelang tirai", 0.7), e(m("aqua"), "impact", "bloom", 7, "tirai terbuka"), ...[0.1, 0.35, 0.62, 0.85].map((q, i) => e(Math.round(m("sejarah") + q * 70) + 1, "tick", "ui", 2, `jepretan ${i + 1}`)),
  ...["mengambil", "memasukkannya", "menjualnya"].map((k, i) => e(kata("sulit", k) + 3, "bubble", "splash", i - 1, `langkah ${i + 1}`)), e(kata("sulit", "menjualnya") + 30, "swish", "out", 2, "ketiganya jatuh"),
  w(s("sumber"), "ke mata air", "soft", 1), e(s("sumber") + 15, "bubble", "bubbles", 1, "SUMBER AIR"), e(kata("proses", "proses") + 4, "press", "confirm", 1, "PROSES"), e(kata("proses", "standar") + 3, "press", "confirm", 2, "STANDAR"), ...["kemasan", "transportasi", "distribusi"].map((k, i) => e(kata("kirim", k) + 3, "press", "thock", i, k.toUpperCase())),
  e(s("sederhana") + 4, "chime", "glint", 0, "gelas lagi"), ...[0, 1, 2, 3, 4, 5].map((i) => e(s("sistem") + 13 + i * 9, "tick", "ui", i * 0.5, `titik ${i + 1}`)),
  e(s("galon") + 6, "pop", "pop", 0, "botol kecil"), e(kata("galon", "1983") + 4, "press", "thock", 2, "1983"), e(kata("galon", "galon") + 2, "impact", "boom", 7, "galon mendarat"),
  w(s("ulang"), "ke kota", "soft", 0), ...[0, 2, 4, 6, 8].map((i) => e(kata("ulang", "berulang") + i * 9 + 2, "bubble", "splash", i * 0.4 - 1, `putaran ${i + 1}`)), e(kata("jaring", "jaringan") + 3, "press", "confirm", 1, "DISTRIBUTOR"),
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => e(kata("biasa", "kebiasaan") + 9 + i * 8, "tick", "ui", i * 0.4, `hari ${i + 1}`)),
  e(s("ajar") + 8, "chime", "sparkle", 2, "lampu ide"), ...[0, 1, 2].map((i) => e(m("peluang") + 13 + i * 13, "bubble", "bubbles", 0, `barang aneh ${i + 1}`)), ...[0, 1, 2].map((i) => e(kata("peluang", "belum pernah") + 12 + i * 8, "scratch", "marker", 1, `silang ${i + 1}`, 0.2)), e(kata("butuh", "sudah") + 1, "chime", "bell", 2, "gelas bersinar"),
  ...["lebih mudah", "lebih dipercaya", "tempat yang"].map((k, i) => e(kata("mudah", k) + 8, "press", "thock", i + 1, `kartu ${i + 1}`)),
  e(s("hujan") + 1, "impact", "soft", 4, "guntur"), e(m("hujan") + 17, "pop", "pop", 1, "papan AIR HUJAN"), e(kata("langit", "datang dari") + 14, "swish", "in", 1, "pelanggan jatuh"), e(kata("langit", "datang dari") + 24, "tap", "thump", 5, "mendarat di genangan"),
  e(kata("siap", "operasionalnya") - 7, "bubble", "splash", 3, "ember bocor"), e(HENTI, "tick", "ui", 4, "gambar berhenti"), e(TUTUP + 10, "impact", "bloom", 3, "judul seri"),
];
export const EFEK = [...E].sort((a, b) => a.f - b.f);
type Potong = { lagu: string; mulai: number; sampai: number; dari: number; pudar?: number };
const b = (bpm: number, n: number) => (n * 240) / bpm;
const d = (n: string) => s(n) / 30;
export const LETAK: Potong[] = [
  { lagu: "tetes", mulai: 0, sampai: m("tunggu") / 30 - 0.6, dari: 0, pudar: 0.4 },
  { lagu: "terik", mulai: d("jalan"), sampai: d("nah") - 0.1, dari: 0, pudar: 0.3 },
  { lagu: "kilau", mulai: m("nah") / 30, sampai: d("siapa"), dari: 0, pudar: 0.3 },
  { lagu: "tempo", mulai: d("siapa"), sampai: m("aqua") / 30 - 0.25, dari: Math.max(0, b(108, 8) - (m("aqua") / 30 - d("siapa"))), pudar: 0.06 },
  { lagu: "megah", mulai: m("aqua") / 30, sampai: d("sulit"), dari: 0, pudar: 0.5 },
  { lagu: "pabrik", mulai: d("sulit"), sampai: m("lain") / 30 - 0.05, dari: Math.max(0, b(110, 4) - (d("sumber") - d("sulit"))), pudar: 0.1 },
  { lagu: "putar", mulai: d("galon"), sampai: d("ajar"), dari: Math.max(0, b(120, 3) - (kata("galon", "galon") - s("galon")) / 30), pudar: 0.4 },
  { lagu: "terang", mulai: d("ajar"), sampai: d("hujan"), dari: 0, pudar: 0.3 },
  { lagu: "gerimis", mulai: d("hujan") + 0.3, sampai: HENTI / 30, dari: 0, pudar: 0.05 },
  { lagu: "gerimis", mulai: TUTUP / 30 + 0.2, sampai: DURASI / 30, dari: b(90, 5), pudar: 0.5 },
];
export const ANGIN: [number, number][] = [[m("krisis") / 30 - 0.4, m("tunggu") / 30 - 0.5], [d("jalan"), d("nah")]];
export const HUJAN = Array.from({ length: DURASI }, (_, f) => (f < s("hujan") - 10 || f > HENTI ? 0 : Math.min(1, (f - s("hujan") + 10) / 40)));
