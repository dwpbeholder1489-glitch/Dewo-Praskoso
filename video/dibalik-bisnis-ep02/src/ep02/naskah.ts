/**
 * Naskah Episode 02 "Semua Orang Mengejar Cuan, tapi Siapa yang Mengendalikan Permainan?"
 * dipecah jadi potongan subtitle. Teks = kata yang BENAR-BENAR diucapkan di rekaman pemilik (5 Des 2026, naskah versi brief:
 * "algoritma TikTok", penutup "Tulis di komentar"). Waktu REKAMAN = batas kalimat caption CapCut dirapatkan ke jeda suara (silencedetect −38 dB).
 * Penutup PRASARA ("Gimana kalau semua sistem…") BELUM direkam: bila rekaman tambahannya masuk, tambahkan 4 potongan di adegan 7 (lihat Adegan7).
 * Animasi setiap adegan memakai nomor potongan t(k), jadi ikut bergeser otomatis.
 */
export const NASKAH: string[][] = [
  // 01 — Hook (fenomena viral, berita nyata)
  [
    "Manusia itu *unik*.",
    "Pas barang belum viral, *nggak ada yang peduli*.",
    "Begitu masuk *FYP*, semua pengen beli,",
    "semua pedagang *pengen jualan*.",
    "Coba lihat berita ini.",
    "Awal April, *Dubai chewy cookie*",
    "udah mulai kegeser *butter tteok*.",
    "Desember, *ube* sama *mochi crepes* ikut rame.",
    "Semua berlomba *ngejar cuan*.",
    "Tapi, kalau semua orang mengejar *peluang yang sama*,",
    "siapa yang sebenarnya *mengambil keuntungan dari siapa*?",
  ],
  // 02 — Realitas di balik tren (SIMULASI)
  [
    "Bayangin, dua pedagang lihat produk yang sama lagi *viral*.",
    "Yang satu *borong 500 pcs*,",
    "yang satu ambil *100*.",
    "Minggu pertama, dua-duanya *laku keras*.",
    "Minggu ketiga, orang mulai *pindah tren*.",
    "Yang satu udah *muter modal*,",
    "yang satunya masih berharap *algoritma TikTok berbaik hati*.",
    "Niatnya jadi *pengusaha*,",
    "malah jadi *kolektor barang viral*.",
  ],
  // 03 — Membongkar cara berpikir
  [
    "Kita sering mengira, bisnis itu soal *keberanian mengambil risiko*.",
    "Padahal, *berani* sama *nggak tahu risiko*",
    "itu dua hal yang *berbeda*.",
    "Kalau barang laku *50 pcs* minggu ini,",
    "minggu depan cuma *30*,",
    "lalu turun jadi *15*,",
    "itu bukan sekadar angka.",
    "Ada sesuatu yang *sedang berubah*.",
    "Masalahnya, banyak orang baru sadar",
    "ketika barang *udah numpuk*.",
    "Padahal, tanda-tandanya udah muncul *jauh sebelum itu*.",
  ],
  // 04 — Solusi sebelum nama sistem
  [
    "Sekarang, bayangin setiap barang yang terjual *ninggalin jejak*.",
    "Jejak itu *dikumpulin*, *dibandingin*,",
    "terus *dibaca polanya*.",
    "Dari situ, kita bisa memperkirakan kapan permintaan *naik*,",
    "kapan *turun*,",
    "dan kapan sebaiknya *mengurangi belanja*.",
    "Cara kayak gini namanya *Demand Forecasting*.",
    "Bukan *meramal masa depan*,",
    "tapi belajar dari *masa lalu*,",
    "supaya nggak buta menghadapi *hari esok*.",
    "Tapi, bentar. Kalau punya *ribuan produk*,",
    "masa iya *dihitung satu-satu*?",
  ],
  // 05 — Plot twist
  [
    "Gimana kalau setiap transaksi langsung menghasilkan *informasi baru*?",
    "Barang terjual, *stok berkurang*,",
    "pola penjualan *diperbarui*,",
    "kebutuhan pembelian *dihitung ulang*.",
    "Ketika ada sesuatu yang *nggak normal*,",
    "sistem bisa ngasih *peringatan* berdasarkan data.",
    "Ini bagian dari *Business Intelligence*.",
    "Menariknya, dua toko bisa punya *data yang sama*,",
    "tapi mengambil *keputusan berbeda*.",
    "Karena, *punya* informasi dan *memahami* informasi",
    "bukanlah hal yang sama.",
  ],
  // 06 — Pertanyaan yang lebih besar
  [
    "Kalau pergerakan barang bisa dibaca,",
    "gimana sama *duitnya*?",
    "Gimana kalau semua informasi itu *nyambung*,",
    "dalam *satu sistem*?",
  ],
  // 07 — Ending: tantangan buat penonton
  [
    "Sekarang, coba deh. Kalau lo punya usaha,",
    "buka catatan penjualan *30 hari terakhir*.",
    "Lo tahu nggak, barang mana yang paling banyak *menghasilkan untung*?",
    "Mana yang bikin *modal lo nganggur*?",
    "Kapan harus *belanja lagi*?",
    "Kalau susah dijawab,",
    "mungkin lo sibuk *menjalankan bisnis*,",
    "tapi belum benar-benar *mengendalikannya*.",
    "Gimana kalau jawabannya bisa muncul *otomatis dari transaksi*?",
    "Kalau punya sistem kayak gitu,",
    "apa yang pertama kali pengen lo ketahui?",
    "Tulis di *komentar*.",
  ],
];

/** Waktu rekaman [mulai, selesai] (detik global) per potongan; null = belum ada rekaman (pakai perkiraan). */
export const REKAMAN: [number, number][][] | null = [
  [[0.0, 1.3], [1.56, 4.62], [4.9, 7.86], [8.15, 9.88], [10.15, 11.6], [11.86, 14.75], [14.8, 16.43], [16.69, 20.3], [20.54, 22.41], [22.69, 26.06], [26.34, 29.44]],
  [[29.69, 33.49], [33.75, 35.95], [36.32, 37.96], [38.22, 41.39], [41.64, 44.36], [44.6, 46.4], [46.66, 50.4], [50.68, 52.52], [52.84, 54.92]],
  [[55.21, 60.12], [60.39, 63.1], [63.2, 64.51], [64.77, 67.64], [67.91, 69.76], [70.02, 71.77], [72.22, 73.78], [74.04, 75.96], [76.23, 78.85], [78.9, 80.28], [80.55, 84.97]],
  [[85.24, 88.86], [89.15, 91.69], [91.96, 93.27], [93.52, 97.38], [97.65, 98.43], [98.85, 101.34], [101.6, 104.09], [104.35, 105.97], [106.42, 108.26], [108.52, 110.74], [111.01, 113.99], [114.47, 116.12]],
  [[116.39, 120.26], [120.53, 122.75], [123.02, 124.6], [125.02, 126.97], [127.23, 129.36], [129.74, 132.62], [132.88, 135.39], [135.65, 139.09], [139.96, 141.96], [142.23, 145.05], [145.1, 146.66]],
  [[146.91, 149.02], [149.67, 150.85], [151.13, 153.65], [154.12, 155.18]],
  [[155.44, 158.5], [158.8, 161.73], [162.0, 165.97], [166.24, 168.07], [168.33, 169.67], [169.94, 171.04], [171.48, 173.68], [173.93, 176.16], [176.45, 180.14], [180.41, 182.14], [182.6, 184.57], [184.85, 186.09]],
];

/** Judul adegan (kiri atas) — kosong untuk hook. */
export const JUDUL: string[] = ["", "Realitas di balik tren", "Membongkar cara berpikir", "Jejak setiap penjualan", "Plot twist", "Pertanyaan yang lebih besar", "Giliran lo"];
