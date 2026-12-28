/**
 * SATU sumber waktu film (Episode 03). Gambar, kamera, efek, dan musik mengikuti berkas ini.
 * REKAMAN = [awal, akhir] tiap kalimat di rekaman (dtk); suara pemilik warung ditempel mulai detik 96; null = belum direkam.
 * Kecepatan asli (pilihan pemilik). *kata* = kata kunci besar. `jeda` = waktu sebelum kalimat. "W" = pemilik warung.
 */
export const FPS = 30;
export const LAJU = 1;
const SELA = 0.3;
export const REKAMAN: ([number, number] | null)[] = [[0.0, 1.92], [2.12, 3.77], [3.94, 6.35], [6.74, 9.24], [9.52, 10.93], [11.22, 13.95], [14.13, 15.78], [16.12, 18.89], [19.22, 21.7], [21.94, 23.87], [24.16, 27.32], [27.58, 31.78], [31.96, 33.21], [33.55, 37.74], [38.03, 42.94], [43.11, 44.84], [45.18, 48.41], [48.79, 54.22], [54.47, 60.35], [60.65, 64.45], [64.96, 66.07], [66.46, 68.74], [69.15, 70.29], [70.65, 74.68], [75.03, 76.98], [77.24, 81.53], [81.97, 88.96], [89.39, 93.68], [96.29, 98.3], [93.87, 94.68]];
type B = [id: string, teks: string, jeda?: number, siapa?: "K"];
const B: B[] = [
  ["eh", "*Eh,* kamu pernah *kepikiran* nggak?", 0.35],
  ["kenapa", "Kenapa Indomaret ada *di mana-mana?*", 0.1],
  ["bumi", "Ini minimarket, apa misi *penjajahan bumi?*", 0.5],
  ["mars", "Jangan-jangan, nanti kalau kita *ke Mars…*", 0.2],
  ["kasir", "yang nyambut kita *kasir.*", 0.15],
  ["dekat", "Terus, kenapa ada yang jaraknya *deket banget?*", 0.9],
  ["rebut", "Mereka nggak takut *rebutan pembeli?*"],
  ["depan", "Bayangin, dua toko berdiri *depan-depanan…*"],
  ["mantan", "kayak *mantan* yang *belum selesai* urusan.", 0.2],
  ["sisi", "Tapi coba lihat dari *sisi pembeli.*", 0.8],
  ["gampang", "Orang itu biasanya cari yang *gampang dijangkau.*"],
  ["ekspedisi", "Kalau belanja air mineral aja harus *ekspedisi tiga hari,* ya *capek* juga."],
  ["lokasi", "*Lokasi* itu penting.", 0.5],
  ["datang", "Bukan cuma jual barang, tapi bikin orang *gampang datang.*"],
  ["ternyata", "Dan ternyata, yang bikin jaringan toko sebesar ini jalan, *bukan cuma papan nama.*", 0.4],
  ["sistem", "Ada *sistem distribusi* di belakangnya."],
  ["kirim", "Barang dikirim dari *pusat distribusi* ke *toko-toko.*"],
  ["data", "*Data stok* dan kebutuhan toko juga *dipantau,* supaya pengisian barang bisa *lebih teratur.*"],
  ["tambah", "Bahkan sepanjang 2025, jaringan Indomaret *bertambah* sembilan ratus empat puluh empat toko.", 0.4],
  ["total", "Totalnya sudah *lebih dari* dua puluh empat ribu toko."],
  ["ribu", "Dua puluh empat *RIBU!*", 0.2],
  ["pikiran", "Gue aja punya dua puluh empat ribu *pikiran…*", 0.3],
  ["benar", "belum tentu *satu pun benar.*"],
  ["jadi", "Jadi, yang dijual *bukan cuma* mi instan, sabun, atau kopi.", 0.7],
  ["mudah", "Mereka juga menjual *kemudahan.*"],
  ["praktis", "Lokasi yang *dekat,* *pilihan* barang, dan pengalaman belanja yang *praktis.*"],
  ["efisien", "Kalau jaringan dan distribusinya *makin besar,* perusahaan juga punya peluang mengatur operasional dengan *lebih efisien.*"],
  ["warung", "Kalau begitu, kenapa *warung sebelah* nggak bikin dua puluh empat ribu cabang juga?", 0.6],
  ["galon", "“Modalnya baru cukup buat *beli galon,* Mas.”", 0.7, "K"],
  ["fair", "*Fair enough.*", 0.7],
];
const lama = (t: string) => 0.32 + 0.05 * t.replace(/\*/g, "").length;
export type Baris = { id: string; teks: string; siapa?: "K"; jeda: number; mulai: number; akhir: number };
export const BARIS: Baris[] = (() => {
  let t = 0;
  return B.map(([id, teks, jeda = 0, siapa], i) => {
    const r = REKAMAN[i];
    t += jeda;
    const mulai = Math.round(t * FPS);
    t += r ? (r[1] - r[0]) / LAJU + SELA : lama(teks);
    return { id, teks, siapa, jeda, mulai, akhir: Math.round(t * FPS) };
  });
})();
const cari = (id: string) => {
  const b = BARIS.find((x) => x.id === id);
  if (!b) throw new Error(`baris ${id} tidak ada`);
  return b;
};
export const m = (id: string) => cari(id).mulai;
export const a = (id: string) => cari(id).akhir;
export const TUTUP = a("fair") + 75;
export const DURASI = TUTUP + Math.round(3 * FPS);
export const POTONG = REKAMAN.flatMap((r, i) => (r ? [[Math.max(0, r[0] - 0.05) / LAJU, (r[1] + 0.07) / LAJU, Math.max(0, BARIS[i].mulai / FPS - 0.05 / LAJU)]] : []));
export const bicara = (f: number, siapa?: "K") => {
  const b = BARIS.find((x) => x.siapa === siapa && f >= x.mulai && f < x.akhir - 7);
  return b ? Math.abs(Math.sin((f - b.mulai) * 0.52)) * (0.65 + 0.35 * Math.sin(f * 0.23)) : 0;
};
