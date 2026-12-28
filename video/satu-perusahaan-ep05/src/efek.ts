import { SHOT } from "./jalur";
import { a, kata, m, DURASI, TUTUP } from "./naskah";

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
  w(s("geprek"), "ikut motor yang sama", "fast", 1), e(kata("geprek", "geprek") + 2, "pop", "cork", 1, "ayam geprek"), w(s("geprek2"), "narator tertinggal", "fast"), e(s("paket") + 2, "tap", "thump", 3, "mendarat di peta"), ...[0, 1, 2, 3, 4].map((i) => e(s("paket") + 14 + i * 9, "tick", "ui", i * 0.6, `rute ${i + 1}`)),
  e(s("cita") + 3, "bubble", "bubbles", 0, "awan pikiran"), ...[0, 1, 2].map((i) => e(kata("cita", "cita-cita") + 2 + i * 15, "pop", "pop", i * 0.5, `cita-cita ${i + 1}`)),
  w(s("dulu"), "masuk gang", "soft", 1), e(kata("butuh", "kendaraan") - 3, "bubble", "bubbles", 0, "butuh motor"), e(kata("butuh", "tapi") + 3, "scratch", "marker", 2, "tidak ada", 0.3), e(kata("punya", "tapi") + 3, "press", "thock", 0, "KOSONG"),
  e(kata("lihat", "dua") + 3, "press", "confirm", 1, "MASALAH 1"), e(kata("lihat", "dua") + 15, "press", "confirm", 2, "MASALAH 2"), e(kata("satu", "satu"), "impact", "soft", 2, "satu perusahaan?"), w(s("jodoh") + 20, "motor menghampiri", "fast", 1), e(s("jodoh") + 57, "chime", "sparkle", 3, "bertemu"),
  w(s("tahun"), "mundur ke 2010", "deep", 2), e(kata("tahun", "2010"), "impact", "bloom", 5, "2010"), e(kata("layanan", "layanan") + 2, "chime", "bell", 0, "layanan ojek"), ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => e(s("duapuluh") + 13 + i * 8, "tick", "ui", i * 0.4, `pengemudi ${Math.min(20, 1 + Math.round(i * 2.7))}`)),
  e(kata("canggih", "aplikasi") + 1, "pop", "pop", 0, "ikon aplikasi"), e(kata("canggih", "aplikasi") + 20, "scratch", "marker", 2, "belum ada", 0.35), e(kata("tombol", "tombol") - 2, "pop", "cork", 0, "tombol"), e(kata("tombol", "tombol") + 26, "impact", "soft", 3, "tombol dicoret"),
  e(kata("telepon", "telepon") + 2, "pop", "pop", 1, "Halo, Bang?"), e(kata("mutakhir", "mutakhir"), "chime", "sparkle", 2, "telepon berkilau"), ...[0, 1, 2, 3, 4].map((i) => e(s("capek") + 6 + i * 8, "pop", i % 2 ? "cork" : "pop", i * 0.4, `penelepon ${i + 1}`)),
  e(s("nama") + 7, "press", "thock", 4, "lampu sorot"), e(m("gojek") - 5, "riser", "tonal", 0, "menjelang nama", 0.9), e(m("gojek"), "impact", "bloom", 7, "GOJEK"),
  w(s("app"), "terbang ke layar", "deep", 1), e(kata("app", "2015") + 6, "press", "confirm", 3, "tombol ditekan"), e(m("ubah"), "impact", "boom", 6, "kota muncul"), e(kata("tadinya", "penumpang") - 1, "pop", "pop", 0, "penumpang"), e(kata("tadinya", "pengemudi") - 1, "pop", "cork", 1, "pengemudi"),
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => e(s("pelan") + 8 + i * 11, "pop", i % 2 ? "cork" : "pop", i * 0.4, `layanan ${i + 1}`)), e(kata("bayang", "satu"), "chime", "glint", 1, "satu jaringan"),
  w(s("manusia"), "mengantar manusia", "fast"), w(s("makan"), "mengantar makanan", "fast"), w(s("kirim"), "mengantar barang", "fast"), w(s("harian"), "kebutuhan harian", "fast"), w(s("layani"), "kamera naik", "deep", 2),
  ...[0, 1, 2, 3, 4, 5].map((i) => e(m("pengguna") + 6 + i * 9, "tick", "ui", i * 0.4, `pengguna ${i + 1}`)), e(kata("pengguna", "mitra") + 2, "chime", "glint", 1, "mitra naik"), w(m("pengemudi") + 6, "motor makin banyak", "fast", 1), e(kata("pengemudi", "layanan"), "chime", "sparkle", 1, "layanan makin dekat"), e(kata("efek", "efek"), "impact", "bloom", 6, "EFEK JARINGAN"),
  w(s("bangun"), "malam turun", "deep", 1), e(kata("bangun", "dibangun") + 2, "chime", "sparkle", 1, "lingkaran menyala"), ...[0, 1, 2, 3, 4].map((i) => e(kata("jaring", "jaringan") + 4 + i * 9, "tick", "ui", i * 0.5, `garis ${i + 1}`)),
  e(kata("jual", "menjual") + 16, "scratch", "marker", 3, "tiket dicoret", 0.35), e(m("akses"), "impact", "bloom", 6, "AKSES"), e(m("sebentar"), "scratch", "marker", 1, "sebentar", 0.25), ...[0, 1, 2, 3, 4, 5].map((i) => e(s("kalau") + 12 + i * 8, "pop", i % 2 ? "cork" : "pop", -1 + i * 0.3, `pesanan ${i + 1}`)),
  e(kata("nemenin", "nemenin"), "bubble", "bubbles", 0, "nemenin mikir"), ...[0, 1, 2, 3].map((i) => e(m("kambing") - 56 + i * 11, "tap", "thump", -1 + i * 0.7, `langkah kambing ${i + 1}`)), e(kata("kambing", "akun") + 9, "pop", "cork", 3, "angkat kaki"), w(TUTUP + 6, "layar penutup", "soft"),
];
export const EFEK = [...E].sort((x, y) => x.f - y.f);
const d_ = (n: string) => s(n) / 30;
/** suara mesin motor lewat: [awal dtk, akhir dtk, kiri(-1)..kanan(1) awal, akhir, nada Hz, keras dB] */
export const MESIN: [number, number, number, number, number, number][] = [
  [0, m("keluar") / 30, -0.7, 0.7, 72, -4], ...[0, 0.45, 0.95].map((q, i): [number, number, number, number, number, number] => [s("keluar") / 30 + q, s("keluar") / 30 + q + 1.1, i % 2 ? 0.9 : -0.9, i % 2 ? -0.9 : 0.9, 84 + i * 13, 0]),
  [s("makanan") / 30, s("barang") / 30, -0.8, 0.8, 88, 0], [s("barang") / 30, s("orang") / 30, 0.8, -0.8, 66, 0], [s("orang") / 30, s("lah") / 30, 0, 0.3, 76, 1], [s("lah") / 30, s("aneh") / 30, -0.4, 0.4, 80, -1], [s("aneh") / 30, s("aneh") / 30 + 2.6, -0.3, 0.2, 70, -1], [s("motor") / 30 - 0.1, a("motor") / 30, -0.8, 0, 90, 2], [d_("geprek"), d_("geprek2"), -0.2, 0.2, 92, 0], [d_("geprek2"), d_("paket"), 0, 0.8, 84, 0], [d_("jodoh"), d_("jodoh") + 2, 0.8, -0.3, 74, 0], [d_("pengemudi"), d_("pengemudi") + 3.4, -0.8, 0.8, 82, -4], [d_("efek"), d_("bangun"), 0.7, -0.7, 90, -5],
];
/** telepon berdering (bel ganda buatan kode): [awal dtk, akhir dtk, dB] */
export const DERING: [number, number, number][] = [[s("call") / 30, m("call") / 30 + 1.4, 0], [s("mutakhir") / 30, s("mutakhir") / 30 + 0.7, -3], [s("capek") / 30, s("nama") / 30 - 0.05, 1]];
/** kambing mengembik (buatan kode): [detik, dB] */
export const EMBIK: [number, number][] = [[(m("kambing") - 12) / 30, 0], [(TUTUP - 24) / 30, 1]];
type Potong = { lagu: string; mulai: number; sampai: number; dari: number; pudar?: number };
const b = (bpm: number, n: number) => (n * 240) / bpm;
export const LETAK: Potong[] = [
  { lagu: "intel", mulai: 0, sampai: d_("geprek"), dari: Math.max(0, 12 - m("lah") / 30), pudar: 0.1 },
  { lagu: "kejar", mulai: d_("geprek"), sampai: d_("dulu"), dari: 0, pudar: 0.3 },
  { lagu: "gang", mulai: d_("dulu"), sampai: d_("tahun"), dari: 0, pudar: 0.25 },
  { lagu: "telepon", mulai: d_("tahun"), sampai: d_("nama"), dari: 0, pudar: 0.05 },
  { lagu: "jaring", mulai: Math.max(d_("nama"), m("gojek") / 30 - b(118, 1)), sampai: d_("bangun"), dari: Math.max(0, b(118, 1) - m("gojek") / 30 + d_("nama")), pudar: 0.5 },
  { lagu: "langit", mulai: d_("bangun"), sampai: m("sebentar") / 30 - 0.05, dari: 0, pudar: 0.1 },
  { lagu: "kambing", mulai: d_("sebentar") + 0.9, sampai: TUTUP / 30 - 0.7, dari: 0, pudar: 0.2 },
  { lagu: "kambing", mulai: TUTUP / 30 + 1.2, sampai: DURASI / 30, dari: b(100, 7), pudar: 0.5 },
];
export const ANGIN: [number, number][] = [];
export const HUJAN = Array.from({ length: DURASI }, () => 0);
