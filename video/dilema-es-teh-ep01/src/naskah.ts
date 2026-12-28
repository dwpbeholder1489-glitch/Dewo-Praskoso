/**
 * SATU sumber waktu film. `r` = awal kalimat di rekaman (dtk), dibaca dari teks CapCut yang terekam di video.
 * *kata* = kata kunci besar. `jeda` = hening tambahan SEBELUM kalimat itu (arahan jeda di naskah).
 */
export const FPS = 30;
export const AKHIR_REKAMAN = 126.15;
const B: [number, string, number?][] = [
  [0.2, "Kalau kamu buka warung *nasi goreng* di sebuah desa yang punya *seratus pelanggan…*"],
  [4.4, "Dan kamu *satu-satunya* penjual nasi goreng di sana…"],
  [7.6, "*Selamat.*"],
  [8.6, "Kamu *menguasai pasar.*"],
  [10.43, "Sampai *suatu hari…*"],
  [11.83, "Tetangga kamu membeli sebuah *gerobak.*"],
  [14.07, "Dan *entah kenapa…*"],
  [15.9, "Dari sekian banyak *makanan di dunia…*"],
  [18.27, "Dia juga jualan *nasi goreng.*", 0.6],
  [20.07, "Sekarang pelanggan kalian *terbagi dua.*"],
  [22.3, "*Lima puluh* ke kamu."],
  [23.7, "*Lima puluh* ke dia."],
  [24.9, "Harga seporsi *sepuluh ribu.*"],
  [26.9, "Modalnya *tujuh ribu.*"],
  [28.47, "Masing-masing untung *seratus lima puluh ribu* sehari."],
  [31.5, "Hidup terasa *damai.*"],
  [32.9, "Sampai kamu mendapatkan *sebuah ide.*"],
  [35.53, "Gimana kalau *gratis es teh?*"],
  [37.5, "Modal es teh cuma *seribu.*"],
  [39.5, "Kalau semua pelanggan pindah ke kamu, keuntunganmu naik jadi *dua ratus ribu.*"],
  [44.13, "Jadi kamu pasang *spanduk.*"],
  [45.93, "*Benar saja.*", 1.1],
  [47.37, "Semua pelanggan *pindah.*"],
  [49.2, "Tetangga kamu *melihatnya.*"],
  [51.0, "Dia *berpikir.*"],
  [52.2, "Dia *menghitung.*"],
  [53.6, "Dia membeli *gula.*", 0.5],
  [55.2, "*Besoknya…*"],
  [56.6, "Pelanggan kembali *terbagi dua.*", 1.5],
  [58.4, "Tapi sekarang keuntungan kalian masing-masing *tinggal seratus ribu.*"],
  [62.0, "*Loh?*"],
  [63.2, "Jumlah pelanggan *sama.*"],
  [64.8, "Kerjaan *nambah.*"],
  [66.0, "Keuntungan malah *berkurang.*"],
  [67.83, "Ya udah, *berhenti* kasih es teh."],
  [70.6, "Tapi kalau *kamu* berhenti…"],
  [72.6, "Sementara tetanggamu *tetap memberikannya…*"],
  [75.2, "Semua pelanggan *pindah ke dia.*"],
  [77.6, "Tetanggamu juga *berpikir demikian.*"],
  [80.0, "Akhirnya kalian berdua *tetap membuat es teh.*"],
  [82.8, "*Setiap hari.*"],
  [84.2, "Dengan penuh *keterpaksaan.*"],
  [86.2, "Selamat datang di *Game Theory.*"],
  [88.17, "Dalam *simulasi* ini,"],
  [90.0, "kalian terjebak dalam situasi yang disebut *Prisoner’s Dilemma.*"],
  [95.0, "Masing-masing mengambil keputusan yang paling *menguntungkan dirinya sendiri.*"],
  [99.2, "Tapi ketika keputusan itu dilakukan *bersama…*"],
  [102.63, "Keduanya justru mendapatkan hasil yang *lebih buruk.*"],
  [106.03, "Sekarang *pertanyaannya…*"],
  [107.43, "Siapa yang sebenarnya *menang?*"],
  [108.92, "*Di sana…*", 5.5],
  [110.03, "Ada seseorang yang sejak awal *tidak pernah ikut* perang harga."],
  [114.27, "Tidak pernah memasang *spanduk.*"],
  [116.23, "Tidak pernah memberikan *diskon.*"],
  [118.07, "Bahkan tidak pernah memasak *nasi goreng.*"],
  [120.67, "*Tukang es batu.*", 1.2],
  [122.0, "Tiba-tiba HP-nya *berbunyi.*", 2.4],
  [124.05, "“Bang, sebelah sekarang gratis *es jeruk.”*", 0.6],
];
const KURANG = 0.05; // rekaman mulai sedikit lebih awal
export const BARIS = (() => {
  let geser = -KURANG;
  return B.map(([r, teks, jeda = 0], i) => {
    geser += jeda;
    const rAkhir = B[i + 1]?.[0] ?? AKHIR_REKAMAN;
    return { r, rAkhir, jeda, teks, mulai: Math.round((r + geser) * FPS), akhir: Math.round((rAkhir + geser) * FPS) };
  });
})();
/** frame awal / akhir kalimat ke-i */
export const m = (i: number) => BARIS[i].mulai;
export const a = (i: number) => BARIS[i].akhir;
export const EKOR = 6.6;
export const DURASI = Math.round(a(BARIS.length - 1) + EKOR * FPS);
/** Potongan rekaman untuk penyusun suara: [dariRekaman, sampaiRekaman, mulaiDiFilm] dalam detik. */
export const POTONG = (() => {
  const p: [number, number, number][] = [];
  let dari = KURANG;
  let film = 0;
  BARIS.forEach((b) => {
    if (!b.jeda) return;
    p.push([dari, b.r, film]);
    film += b.r - dari + b.jeda;
    dari = b.r;
  });
  p.push([dari, AKHIR_REKAMAN, film]);
  return p;
})();
