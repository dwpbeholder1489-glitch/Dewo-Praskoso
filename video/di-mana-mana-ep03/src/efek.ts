import { kata } from "./akhir";
import { SHOT } from "./jalur";
import { m, TUTUP } from "./naskah";

/** Lembar isyarat efek suara: SATU bunyi untuk satu kejadian di layar. `f` = frame puncak gambar. */
export type Efek = { f: number; bunyi: string; varian?: string; keras: number; untuk: string; lama?: number };
const w = (f: number, untuk: string, varian = "air", keras = -1): Efek => ({ f: f + 2, bunyi: "whoosh", varian, keras, untuk });
const e = (f: number, bunyi: string, varian: string | undefined, keras: number, untuk: string, lama?: number): Efek => ({ f, bunyi, varian, keras, untuk, lama });
const s = (n: string) => SHOT.find((x) => x.nama === n)!.f0;
const N = kata("tambah", "sembilan"), D = kata("total", "dua puluh"), R = m("ribu") + 26, L = [kata("jadi", "mi instan"), kata("jadi", "sabun"), kata("jadi", "kopi")], I = [kata("praktis", "dekat"), kata("praktis", "pilihan"), kata("praktis", "praktis")];
const lompat = m("ternyata") + 74, isi = m("data") + 78, kalk = m("fair") + 32;
export const EFEK: Efek[] = [
  e(m("eh") + 2, "pop", "pop", 0, "Eh"),
  e(s("naik") + 10, "bubble", "bubbles", -2, "cap SATU"), e(s("naik") + 27, "pop", "pop", 0, "cap DUA"), e(s("naik") + 37, "pop", "pop", 1, "cap TIGA"), e(s("naik") + 47, "cut-hit", undefined, 1, "LHO"),
  w(s("angkasa"), "melompat ke angkasa", "deep", 2), e(s("angkasa") + 30, "riser", "tonal", -4, "sinar UFO mengangkat toko", 1.2),
  w(s("mars"), "mendarat di Mars", "soft", 0), e(s("mars") + 22, "tap", "thump", 0, "lompatan 1"), e(s("mars") + 44, "tap", "thump", 0, "lompatan 2"), e(s("mars") + 66, "tap", "thump", 0, "lompatan 3"),
  e(s("kasir") + 5, "swish", "in", 1, "alien muncul"), e(s("kasir") + 17, "notification", "glass", 1, "Selamat datang, selamat belanja"),
  w(s("dekat"), "sapuan ke jalan duel", "fast"), e(s("dekat") + 20, "pop", "pop", 0, "cap INI"), e(s("dekat") + 34, "pop", "pop", 1, "cap INI JUGA"), e(s("dekat") + 50, "press", "thock", 1, "DEKET"),
  e(s("rebut") + 12, "brick", "clack", 0, "papan MURAH"), e(s("rebut") + 22, "brick", "clack", 1, "papan SENYUM"), e(s("rebut") + 32, "brick", "clack", 2, "papan AC DINGIN"), e(s("rebut") + 42, "brick", "clack", 3, "papan LEBIH AC"),
  e(s("koboi") + 3, "impact", "boom", 3, "duel dimulai"), e(s("koboi") + 17, "tap", "thump", 1, "topi koboi kiri"), e(s("koboi") + 26, "tap", "thump", 1, "topi koboi kanan"),
  e(s("mantan") + 16, "ink", "plip", 1, "balon kiri"), e(s("mantan") + 42, "ink", "plip", 1, "balon kanan"), e(s("mantan") + 66, "brick", "snap", 3, "hati retak"),
  w(s("sisi"), "terbang ke kota mini", "deep", 1), e(s("sisi") + 16, "tick", "ui", 0, "pin toko"), e(s("sisi") + 36, "tap", "thump", 0, "mendarat di tepi kota"),
  e(s("gampang") + 62, "chime", "sparkle", 1, "NYAMPE"),
  ...[0.12, 0.45, 0.76].map((h, i) => e(Math.round(s("ekspedisi") + 6 + ((h - 0.02) / 0.93) * 116), "press", "thock", i, `cap HARI ${i + 1}`)),
  ...[0, 1, 2, 3].map((i) => e(s("lokasi") + 22 + i * 8, "tap", "tock", i, `pin ${i + 1} menancap`)), e(m("datang") + 26, "bubble", "bubbles", -1, "warga berdatangan"),
  w(s("papan"), "sapuan ke papan nama", "fast"), e(s("papan") + 20, "pop", "cork", 0, "nongol di atas atap"), e(lompat + 2, "swish", "out", 1, "melompat turun"), e(lompat + 16, "tap", "thump", 3, "mendarat"),
  e(s("gudang") + 1, "impact", "bloom", 5, "gudang terbuka"), w(s("ban"), "masuk ke ban berjalan", "fast"), e(s("ban") + 26, "paper", "rustle", 0, "dus lewat"), w(s("truk"), "truk berangkat", "deep", 1),
  e(s("data") + 6, "notification", "bar", 0, "layar pantau menyala"), e(s("data") + 58, "tick", "ui", 1, "stok menipis"), ...[0, 1, 2, 3].map((i) => e(isi + 14 + i * 8, "press", "confirm", i - 1, `stok ${i + 1} terisi`)),
  w(s("peta"), "terbang ke peta", "deep", 2), e(N + 38, "impact", "bloom", 4, "angka 944 berhenti"),
  e(D - 18, "riser", "tonal", 0, "angka 24.000 berlari", 1.6), e(D + 34, "press", "thock", 2, "angka 24.000 berhenti"), e(R, "impact", "boom", 7, "DUA PULUH EMPAT RIBU"),
  ...[0, 1, 2, 3].map((i) => e(s("pikir") + 18 + i * 13, "bubble", "splash", -2, `pikiran ${i + 1}`)), ...[0, 1, 2, 3].map((i) => e(m("benar") + 9 + i * 8, "scratch", "marker", 1, `silang ${i + 1}`, 0.2)),
  w(s("lorong"), "masuk lorong toko", "soft", 0), ...L.map((t, i) => e(t + 13, "pop", i % 2 ? "cork" : "pop", 1, `barang ${i + 1} melayang`)),
  e(s("mudah") + 12, "chime", "bell", 1, "pintu toko"), w(s("praktis"), "meluncur dengan troli", "air", 1), ...I.map((t, i) => e(t + 3, "chime", "glint", i - 1, `ikon ${i + 1}`)),
  w(s("efisien"), "naik ke atas kota", "soft", 0), ...[0.13, 0.545, 0.985].map((h, i) => e(Math.round(s("efisien") + 18 + h * (m("efisien") + 176 - s("efisien") - 14)), "press", "confirm", i, `truk sampai toko ${i + 1}`)),
  w(s("warung"), "sapuan ke warung", "soft", 0), e(kata("warung", "warung") + 4, "pop", "pop", 0, "cap 1 CABANG"), e(kata("galon", "beli galon") + 4, "ink", "plip", 3, "lingkaran galon"),
  e(kalk, "impact", "soft", 4, "kepala jadi kalkulator"), e(kalk + 18, "tick", "ui", 1, "dibagi galon"), e(kalk + 32, "tick", "ui", 2, "sama dengan"), e(kalk + 47, "brick", "tumble", 3, "EROR dan berasap"),
  e(TUTUP + 10, "impact", "bloom", 3, "judul seri"),
].sort((x, y) => x.f - y.f);
/** Potongan lagu: `dari` = detik di dalam lagu. Sengaja hening saat "pikiran", jawaban pemilik warung, dan "fair enough". */
type Potong = { lagu: string; mulai: number; sampai: number; dari: number; pudar?: number };
const b = (bpm: number, n: number) => (n * 240) / bpm;
export const LETAK: Potong[] = [
  { lagu: "alien", mulai: 0, sampai: s("dekat") / 30, dari: Math.max(0, b(96, 2) - s("angkasa") / 30) },
  { lagu: "duel", mulai: s("dekat") / 30, sampai: s("sisi") / 30, dari: Math.max(0, b(143, 3) - (s("koboi") - s("dekat")) / 30), pudar: 0.3 },
  { lagu: "jalan", mulai: s("sisi") / 30, sampai: s("papan") / 30, dari: 0, pudar: 0.3 },
  { lagu: "gudang", mulai: s("papan") / 30, sampai: s("peta") / 30, dari: b(110, 3) - (s("gudang") - s("papan")) / 30 },
  { lagu: "megah", mulai: s("peta") / 30, sampai: R / 30 + 0.05, dari: Math.max(0, b(104, 5) - (R - s("peta")) / 30) },
  { lagu: "terang", mulai: s("lorong") / 30, sampai: s("warung") / 30, dari: 0, pudar: 0.5 },
  { lagu: "warung", mulai: s("warung") / 30, sampai: s("galon") / 30 + 0.2, dari: 0, pudar: 0.4 },
  { lagu: "warung", mulai: TUTUP / 30 + 0.2, sampai: TUTUP / 30 + 3, dari: b(94, 2), pudar: 0.5 },
];
export const ANGIN: [number, number][] = [[s("koboi") / 30, s("mantan") / 30], [m("fair") / 30 + 0.5, TUTUP / 30]];
