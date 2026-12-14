/**
 * Naskah "TERNYATA ADA ALASANNYA" Ep 01 — "Kenapa Orang Rela Top Up Jutaan?" (Perceived Value).
 * Teks = kata yang BENAR-BENAR diucapkan pemilik di rekaman (6 Des 2026), angka ditulis digit.
 * `|` = titik potong tampilan subtitle (maks. 2 baris); waktu potongan dibagi sebanding panjang teks.
 * *bintang* = kata disorot. Tokoh, game, toko, dan angka = FIKTIF / ilustrasi.
 */
export const NASKAH: string[][] = [
  // 01 — Hook
  [
    "Lo pernah nggak, mikir dua kali|buat beli *nasi Padang Rp30.000*,",
    "tapi giliran *skin* Mobile Legends *Rp300.000*,|langsung *checkout*?",
    "*Perut* bisa diajak kompromi.",
    "*Skin collector*...",
    "*nggak bisa.*",
  ],
  // 02 — Konflik
  [
    "Lucunya, lo rela keluarin *uang beneran*,|buat barang yang bahkan *nggak bisa lo pegang*.",
    "Kenapa? Bayangin,|dua pemain pakai *hero yang sama*.",
    "Yang satu pakai *tampilan standar*,|yang satu pakai *skin keren*.",
    "*Belum tentu* yang punya skin lebih jago.",
    "Tapi, *pengalaman mainnya*|bisa terasa beda.",
    "Ada yang suka *desainnya*,|ada yang pengen *koleksi*,",
    "ada juga yang seneng *tampil beda* pas mabar.",
  ],
  // 03 — Fakta
  [
    "Jadi, sebenarnya mereka *beli apa*?",
    "Sekumpulan *piksel*,|atau *perasaan* yang muncul gara-gara piksel itu?",
    "Dalam bisnis, ada konsep|yang disebut *Perceived Value*,",
    "alias *nilai yang dirasakan* konsumen.",
    "Nilai itu bukan cuma soal *bahan*,|atau *biaya produksi*.",
    "Orang juga mempertimbangkan *pengalaman*,",
    "*kepuasan*, *waktu*,|dan *manfaat* yang mereka rasakan,",
    "dibandingkan dengan *pengorbanannya*.",
    "Makanya, *barang digital* pun|bisa punya *nilai ekonomi*.",
    "Bukan karena bisa dipegang,|tapi karena ada *manfaat yang dirasakan* pembelinya.",
  ],
  // 04 — Filosofi
  [
    "Tentunya, nilai itu *beda-beda*|buat setiap orang.",
    "Manusia nggak selalu membeli|apa yang mereka *butuhkan*.",
    "Kadang, mereka membeli",
    "sesuatu yang bikin mereka merasa",
    "menjadi *seseorang yang mereka inginkan*.",
    "Tapi, merasa sebuah barang berharga,|*bukan berarti kita harus membelinya*.",
    "Karena *kepuasan* bisa bertahan sebentar,",
    "sementara uang yang keluar,|tetap *uang beneran*.",
  ],
  // 05 — Solusi
  [
    "Sekarang, pindah ke *dunia bisnis*.",
    "Dua toko bisa menjual *produk yang sama*,|tapi pelanggan tetap *memilih salah satunya*.",
    "Mungkin karena *pelayanan*,|*kemudahan belanja*,",
    "atau karena barang favoritnya|*selalu tersedia*.",
    "Nah, daripada *nebak*,|coba lihat produk yang sering *dibeli ulang*,",
    "respons pelanggan terhadap *promo*,",
    "dan *kapan* mereka kembali berbelanja.",
    "Pola itu bisa membantu lo|menyusun *strategi yang lebih relevan*.",
    "Mekanisme ini, bagian dari|*Customer Analytics*.",
    "Tapi ingat, angka menunjukkan *pola*,",
    "bukan otomatis menjelaskan|*isi kepala pelanggan*.",
    "Kadang, lo tetap perlu *nanya langsung*.",
  ],
  // 06 — Trigger
  [
    "Sekarang, coba pikirin.",
    "Pelanggan datang ke bisnis lo|karena *produknya*,",
    "*harganya*, atau *pengalaman* yang lo kasih?",
    "Lo benar-benar *tahu jawabannya*,|atau selama ini cuma *nebak*?",
    "Kalau lo penasaran",
    "gimana caranya punya sistem buat",
    "memahami pelanggan bisnis lo sendiri...",
    "komen satu kata: *PRASARA*.",
  ],
];

/** Waktu [mulai, selesai] detik global per potongan, dari rekaman pemilik (caption CapCut + deteksi jeda). */
export const REKAMAN: [number, number][][] | null = [
  [[0.33, 3.89], [4.48, 7.93], [8.51, 9.98], [10.54, 11.39], [11.98, 12.6]],
  [[13.21, 17.95], [18.38, 21.9], [22.36, 25.55], [26.05, 27.8], [28.43, 30.75], [31.21, 33.86], [34.41, 36.46]],
  [[37.04, 39.04], [39.47, 42.9], [43.41, 46.54], [47.02, 49.34], [49.84, 53.08], [53.67, 55.43], [55.92, 59.18], [59.68, 61.31], [61.71, 64.82], [65.29, 69.38]],
  [[69.93, 72.76], [73.36, 76.02], [76.6, 77.99], [78.57, 80.31], [80.82, 82.8], [83.21, 87.36], [87.83, 89.74], [90.25, 92.88]],
  [[93.46, 95.47], [95.89, 100.21], [100.64, 103.16], [103.69, 106.33], [106.88, 110.44], [110.84, 112.52], [113.07, 114.77], [115.36, 118.29], [118.78, 121.67], [122.21, 124.53], [124.98, 127.52], [128.03, 130.09]],
  [[130.68, 132.03], [132.56, 134.78], [135.32, 137.66], [138.16, 141.4], [141.98, 142.94], [143.42, 145.33], [145.81, 147.59], [148.04, 150.01]],
];
