/**
 * Naskah Episode 04 "Menang Perang Harga, Kalah Cari Cuan" (Game Theory — Prisoner's Dilemma),
 * dipecah jadi potongan subtitle. Teks = naskah pemilik (5 Des 2026) apa adanya; angka ditulis dengan digit agar terbaca.
 * Sebelum rekaman suara pemilik masuk, waktu = PERKIRAAN dari jumlah kata (waktu.ts).
 * Setelah rekaman masuk: sesuaikan teks dengan kata yang BENAR-BENAR diucapkan dan isi REKAMAN.
 * Animasi setiap adegan memakai nomor potongan t(k), jadi ikut bergeser otomatis.
 * Toko, tokoh, dan angka = SIMULASI FIKTIF (bukan berita nyata).
 */
export const NASKAH: string[][] = [
  // 01 — Hook (00:00–±00:25)
  [
    "Orang Indonesia kalau udah *saingan*,",
    "kadang suka *lupa tujuan awalnya*.",
    "Kayak bocil *Mobile Legends*",
    "yang ngejar kill sampai *masuk turret musuh*.",
    "*Kill dapet*, mati juga.",
    "Di dunia bisnis *ternyata sama*.",
    "Ada orang yang rela *nggak untung*,",
    "asal *toko sebelah nggak laku*.",
    "Ini dagang apa *dendam pribadi*?",
  ],
  // 02 — Konflik: perang harga (SIMULASI)
  [
    "Bayangin ada dua toko yang jual *barang sama*",
    "dengan harga *Rp10.000*.",
    "Modalnya *Rp8.000*.",
    "Tiba-tiba toko pertama jual *Rp9.500*.",
    "Toko kedua nggak terima, jual *Rp9.000*.",
    "Yang pertama nurunin lagi jadi *Rp8.500*.",
    "Akhirnya dua-duanya *rame*.",
    "Pelanggan *bahagia*, supplier *bahagia*.",
    "Pemilik toko?",
    "*Kerja bakti* berkedok bisnis.",
  ],
  // 03 — Pengungkapan ilmu
  [
    "Yang menarik, kedua pemilik toko ini",
    "sebenarnya sedang berusaha mengambil *keputusan terbaik*",
    "buat *dirinya sendiri*.",
    "Tapi ketika keduanya *melakukan hal yang sama*,",
    "hasil akhirnya justru bisa *merugikan mereka berdua*.",
    "Dalam ilmu ekonomi, situasi seperti ini,",
    "dengan struktur keuntungan tertentu,",
    "bisa dijelaskan melalui *Game Theory*,",
    "khususnya sebuah konsep yang disebut *Prisoner's Dilemma*.",
    "Ternyata keputusan yang terlihat *rasional secara individu*",
    "belum tentu menghasilkan *kondisi terbaik secara keseluruhan*.",
  ],
  // 04 — Filosofi
  [
    "Manusia itu *unik*.",
    "Kadang kita lebih takut *melihat orang lain menang*",
    "daripada melihat *diri sendiri kalah*.",
    "Sampai akhirnya kita *mengorbankan sesuatu*",
    "yang sebenarnya *ingin kita dapatkan*.",
    "Padahal tujuan lo buka toko",
    "bukan buat bikin *toko sebelah bangkrut*.",
    "Tujuan lo *cari uang*.",
    "Jangan sampai *kompetitor* menentukan",
    "setiap keputusan *dalam hidup lo*.",
  ],
  // 05 — Mekanisme solusi
  [
    "Sekarang, coba bayangin.",
    "Sebelum nurunin harga, lo bisa *menghitung dampaknya* terlebih dahulu.",
    "Berapa *barang tambahan* yang harus terjual?",
    "Berapa *keuntungan* yang tersisa?",
    "Apakah *biaya operasional* masih tertutup?",
    "Kalau keuntungan per barang turun",
    "dari *Rp2.000* menjadi *Rp500*,",
    "lo harus menjual *4× lebih banyak* barang",
    "cuma buat mendapatkan *laba kotor yang sama*.",
    "Dengan informasi itu, lo bisa mempertimbangkan *strategi lain*",
    "tanpa asal *ikut perang harga*.",
    "Mekanisme untuk membandingkan berbagai skenario keputusan ini",
    "dikenal sebagai *Decision Support System*.",
  ],
  // 06 — Action trigger
  [
    "Sekarang coba buka *catatan bisnis lo*.",
    "Ada nggak produk yang *laris banget*,",
    "tapi sebenarnya hampir *nggak menghasilkan keuntungan*?",
    "Jangan-jangan selama ini",
    "lo bukan sedang *membangun bisnis*.",
    "Lo cuma sedang memenangkan *kompetisi yang salah*.",
    "Kalau lo penasaran gimana caranya punya sistem",
    "yang membantu lo *membaca permainan bisnis* sendiri…",
    "Komen satu kata: *PRASARA*.",
  ],
];

/** Waktu rekaman narasi pemilik (unggahan .mov CapCut 5 Des 2026, 166,2 dtk) [mulai, selesai] per potongan = caption CapCut dirapatkan ke jeda suara (silencedetect −38 dB d 0,12; pemisah dalam kalimat −32 dB d 0,06). */
export const REKAMAN: [number, number][][] | null = [
  [[0.31, 2.32], [2.51, 4.34], [4.91, 6.96], [7.08, 8.7], [9.16, 10.83], [11.4, 13.19], [13.63, 15.49], [15.63, 17.26], [17.83, 20.02]],
  [[20.46, 23.37], [23.63, 24.98], [25.47, 26.71], [27.32, 30.44], [30.92, 33.69], [34.13, 37.49], [37.93, 39.66], [40.17, 42.58], [43.23, 44.06], [44.67, 46.65]],
  [[47.28, 49.73], [49.94, 52.73], [53.34, 54.48], [54.97, 57.65], [58.0, 60.68], [61.21, 63.72], [64.23, 66.17], [66.65, 68.75], [69.31, 72.51], [73.13, 76.56], [77.09, 80.32]],
  [[80.69, 81.64], [82.12, 84.9], [85.36, 87.08], [87.58, 90.16], [90.25, 92.28], [92.75, 94.39], [94.51, 96.72], [97.37, 98.94], [99.36, 101.85], [101.96, 103.72]],
  [[104.19, 105.65], [106.22, 109.86], [110.4, 112.63], [113.22, 114.81], [115.23, 117.35], [117.89, 119.33], [119.41, 121.55], [122.1, 124.68], [125.11, 127.55], [128.14, 131.9], [132.36, 133.98], [134.39, 138.24], [138.76, 141.26]],
  [[141.83, 144.16], [144.61, 146.25], [146.84, 149.78], [150.28, 151.0], [151.22, 153.63], [154.1, 156.63], [157.1, 160.19], [160.59, 163.45], [164.04, 165.99]],
];

/** Judul adegan (kiri atas) — kosong untuk hook. */
export const JUDUL: string[] = ["", "Perang harga dimulai", "Ternyata mereka terjebak", "Sebenarnya siapa yang menang?", "Membaca permainan", "Tantangan buat lo"];
