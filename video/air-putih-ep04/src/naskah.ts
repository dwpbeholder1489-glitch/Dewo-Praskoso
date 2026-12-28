/**
 * SATU sumber waktu film (Episode 04). Gambar, kamera, efek, dan musik mengikuti berkas ini.
 * REKAMAN = [awal, akhir] tiap kalimat di rekaman (dtk); null = belum direkam (lamanya dikira-kira dari panjang teks).
 * Kecepatan asli (pilihan pemilik). *kata* = kata kunci besar. `jeda` = waktu sebelum kalimat. P = pembeli, H = penjual air hujan.
 */
export const FPS = 30;
export const LAJU = 1;
const SELA = 0.3;
type Siapa = "P" | "H";
export const REKAMAN: ([number, number] | null)[] = [[0.17, 1.23], [1.58, 2.89], [3.13, 6.02], [6.36, 10.96], [11.38, 13.21], [13.53, 14.64], [14.98, 16.14], null, [16.5, 17.22], null, [17.57, 20.53], [20.75, 24.48], [24.98, 25.67], [25.91, 28.2], [28.58, 31.09], [31.38, 32.39], [32.74, 33.97], [34.24, 37.63], [37.97, 40.96], [41.24, 42.44], [42.75, 44.82], [45.17, 46.6], [47.05, 51.81], [52.07, 57.27], [57.57, 59.35], [59.69, 63.27], [63.65, 68.38], [68.56, 70.81], [71.04, 75.16], [75.34, 75.99], [76.44, 77.58], [77.87, 80.56], [80.89, 81.93], [82.2, 89.53], [89.88, 91.12], [91.49, 93.78], [94.0, 96.81], [97.18, 98.81], [99.06, 101.64], [102.06, 103.15], [103.48, 105.65], [105.88, 111.14], [111.39, 114.95], [115.45, 118.05], [118.48, 124.03], [124.31, 126.73], [127.1, 131.39], [131.71, 134.54], [134.85, 140.75], null, [141.1, 143.46], [143.79, 146.25]];
type B = [id: string, teks: string, jeda?: number, siapa?: Siapa];
const B: B[] = [
  ["eh", "*Eh,* bentar.", 1.3],
  ["pernah", "Kamu pernah *kepikiran* nggak?", 0.1],
  ["bisnis", "Kenapa ada orang yang bisa membangun *bisnis besar…*", 0.15],
  ["gratis", "cuma dengan menjual sesuatu yang hampir semua manusia bisa dapatkan secara *gratis?*"],
  ["emas", "Ini air putih, bukan *emas cair.*", 0.4],
  ["coba", "Oke, gue mau *coba.*", 0.7],
  ["jual", "Gue jual *air putih.*"],
  ["berapa", "“Airnya *berapa?*”", 0.7, "P"],
  ["ribu", "*Lima ribu.*", 0.15],
  ["hah", "“*HAH?* Air?”", 0.25, "P"],
  ["iya", "Iya, mau sekalian saya kasih *sertifikat keaslian* H₂O?", 0.2],
  ["krisis", "Yah. Hari pertama, bisnis gue sudah mengalami *krisis identitas.*", 1.1],
  ["tunggu", "Tapi *tunggu dulu.*", 0.6],
  ["rumah", "Orang mungkin nggak mau bayar air *di rumahnya.*"],
  ["jalan", "Tapi bagaimana kalau dia *sedang di jalan?*"],
  ["kerja", "Sedang *bekerja.*", 0.1],
  ["pergi", "Sedang *bepergian.*", 0.1],
  ["haus", "Atau *tiba-tiba haus,* dan nggak punya akses ke air minum?", 0.1],
  ["nah", "*Nah!* Berarti masalahnya *bukan airnya.*", 0.4],
  ["masalah", "Masalahnya adalah…", 0.15],
  ["kapan", "*kapan* dan *di mana* orang membutuhkannya.", 0.2],
  ["bayang", "Sekarang *bayangkan.*", 0.7],
  ["kemas", "Kalau kamu bisa membuat air minum yang *dipercaya* orang, dikemas dengan *praktis,*"],
  ["sedia", "lalu tersedia di *warung,* *toko,* *supermarket,* sampai tempat *perjalanan…*"],
  ["beda", "Bisnisnya mulai kelihatan *berbeda,* kan?"],
  ["siapa", "Tapi *siapa* orang pertama yang kepikiran menjadikan ini *bisnis besar* di Indonesia?", 0.4],
  ["tahun", "Ternyata, jawabannya sudah ada sejak tahun *1973.*", 0.8],
  ["tirto", "Seorang pengusaha bernama *Tirto Utomo,*", 0.2],
  ["dirikan", "mendirikan perusahaan air minum dalam kemasan yang kemudian dikenal sebagai…"],
  ["aqua", "*AQUA.*", 0.9],
  ["selama", "Jadi selama ini…", 1.2],
  ["sejarah", "kita sedang menyaksikan *sejarah* bisnis air putih?", 0.1],
  ["pikir", "Tapi *coba pikir.*", 0.7],
  ["sulit", "Jualan air dalam botol itu ternyata *nggak sesederhana* mengambil air, memasukkannya ke botol, lalu menjualnya."],
  ["sumber", "Harus ada *sumber air,*", 0.2],
  ["proses", "*proses produksi,* *standar kualitas,*"],
  ["kirim", "*kemasan,* *transportasi,* dan *distribusi.*"],
  ["sederhana", "Airnya mungkin *sederhana.*", 0.3],
  ["sistem", "Tapi *sistem* yang membuatnya sampai ke tangan pembeli?"],
  ["lain", "Itu *cerita lain.*", 0.1],
  ["kecil", "Dan mereka juga nggak berhenti di *botol kecil.*", 0.7],
  ["galon", "Tahun *1983,* AQUA memperkenalkan kemasan *galon guna ulang.*", 0.1],
  ["ulang", "Bayangkan, wadahnya bisa dipakai *berulang kali,*", 0.2],
  ["jaring", "dan kembali masuk ke dalam *jaringan distribusi.*"],
  ["biasa", "Jadi bukan cuma menjual produk, tapi membangun *kebiasaan* konsumsi yang *berulang.*", 0.2],
  ["ajar", "Dan di sinilah *pelajaran bisnisnya.*", 0.7],
  ["peluang", "Kadang *peluang terbesar* bukan datang dari barang yang *belum pernah ada.*"],
  ["butuh", "Tapi dari sesuatu yang *sudah dibutuhkan* semua orang…"],
  ["mudah", "lalu kita membuatnya *lebih mudah didapat,* *lebih dipercaya,* dan tersedia di *tempat yang tepat.*", 0.15],
  ["hujan", "“Kalau begitu, gue mau jual *air hujan.*”", 0.9, "H"],
  ["langit", "Bagus. Tinggal tunggu pelanggan *datang dari langit.*", 0.35],
  ["siap", "Ya ampun. Bahkan *operasionalnya* belum siap.", 2.2],
];
const lama = (t: string) => 0.32 + 0.05 * t.replace(/\*/g, "").length;
export type Baris = { id: string; teks: string; siapa?: Siapa; jeda: number; mulai: number; akhir: number };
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
export const TUTUP = a("siap") + 40;
export const DURASI = TUTUP + Math.round(3 * FPS);
export const POTONG = REKAMAN.flatMap((r, i) => (r ? [[Math.max(0, r[0] - 0.05) / LAJU, (r[1] + 0.07) / LAJU, Math.max(0, BARIS[i].mulai / FPS - 0.05 / LAJU)]] : []));
export const bicara = (f: number, siapa?: Siapa) => {
  const b = BARIS.find((x) => x.siapa === siapa && f >= x.mulai && f < x.akhir - 7);
  return b ? Math.abs(Math.sin((f - b.mulai) * 0.52)) * (0.65 + 0.35 * Math.sin(f * 0.23)) : 0;
};
