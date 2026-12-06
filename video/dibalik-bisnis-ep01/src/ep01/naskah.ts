/**
 * Naskah Episode 01 "Toko Rame, Kok Malah Bokek?" dipecah jadi potongan subtitle (≤ ±8 kata).
 * Teks = NASKAH.md. Setelah rekaman suara pemilik masuk, teks disesuaikan dengan kata yang BENAR-BENAR diucapkan
 * dan waktu diambil dari rekaman (REKAMAN di bawah). Sebelum itu waktu = PERKIRAAN dari jumlah kata.
 * Animasi setiap adegan memakai nomor potongan (t(k)), jadi otomatis ikut bergeser saat waktu rekaman dipasang.
 */
export const NASKAH: string[][] = [
  // 01 — Kas kosong
  [
    "Omzet *lima puluh juta* sebulan,",
    "tapi nggak punya duit buat *bayar supplier*.",
    "Lah, ini bisnis atau *sulap*?",
    "Setiap hari pelanggan antre, barang keluar,",
    "kasir bunyi terus.",
    "Tapi begitu *tagihan* datang,",
    "pemiliknya mendadak jadi *ahli matematika*.",
    "Kok bisa? *Ke mana duitnya?*",
  ],
  // 02 — Tersangka pertama
  [
    "*Plot twist*-nya, duitnya belum tentu hilang.",
    "Bisa jadi ada *tepat di depan mata*.",
    "Cuma bentuknya udah *bukan duit*.",
    "Sebagian jadi *kardus mi instan*,",
    "sebagian jadi *minyak goreng*,",
    "dan sebagian lagi jadi *janji pelanggan*:",
    "“besok saya bayar, ya.”",
    "Besoknya kapan? Nah, itu *misteri berikutnya*.",
    "Kardus bisa dijual,",
    "tapi nggak bisa langsung dipakai *bayar listrik*, kan?",
  ],
  // 03 — Angka yang menipu mata
  [
    "Coba bedah *satu transaksi*.",
    "Penjualan *sepuluh juta*.",
    "Modal barangnya *delapan juta*,",
    "jadi laba kotornya *dua juta*.",
    "Tapi *empat juta* masih kasbon.",
    "Berarti uang yang masuk baru *enam juta*,",
    "padahal modal yang sudah keluar *delapan juta*.",
    "Di atas kertas untung,",
    "tapi kasnya malah *kurang dua juta*.",
    "Itu pun belum dipotong *biaya operasional*.",
    "Jadi omzet sepuluh juta",
    "*bukan berarti* punya uang sepuluh juta.",
    "Terus, gimana cara melacak semuanya",
    "tanpa jadi *detektif* setiap malam?",
  ],
  // 04 — Setiap rupiah punya jejak
  [
    "Bayangin setiap rupiah punya *jejak digital*.",
    "Kayak paket belanja online yang bisa kamu *tracking*.",
    "Bedanya, yang kamu lacak adalah *modal bisnis sendiri*.",
    "Barang terjual, *stok berkurang*.",
    "Pelanggan kasbon, *piutang bertambah*.",
    "Saat dibayar, piutang berkurang dan *kas bertambah*.",
    "Semua terhubung lewat *satu transaksi*.",
    "Mekanisme ini disebut",
    "*sistem manajemen bisnis terintegrasi*.",
    "Tapi tunggu.",
    "Kalau sistem tahu apa yang *sudah terjadi*,",
    "bisakah dia membantu membaca apa yang *bakal terjadi*?",
  ],
  // 05 — Masalah dari masa depan
  [
    "Stok tinggal *dua belas bungkus*.",
    "Sehari laku *empat*.",
    "Supplier butuh *lima hari* buat kirim.",
    "Artinya *tiga hari lagi* rak kosong.",
    "Pesan hari ini pun, rak tetap *kosong dua hari*,",
    "dan pelanggan keburu belanja *di sebelah*.",
    "Harusnya pesan waktu stok masih *dua puluh*:",
    "empat sehari, kali lima hari.",
    "Dengan membandingkan stok, laju penjualan,",
    "dan waktu pengiriman,",
    "sistem bisa menandai *kapan harus pesan*.",
    "Ini prinsip *reorder point*.",
    "Belum habis, tapi sudah *perlu bertindak*.",
  ],
  // 06 — Bukan cuma alarm
  [
    "Sekarang bayangin ada *tiga masalah* sekaligus.",
    "*Stok kritis*,",
    "*kasbon telat*,",
    "*tagihan supplier* besok jatuh tempo.",
    "Kalau semuanya cuma bunyi alarm, malah *bikin pusing*.",
    "Tapi data bisa dipakai buat *mengurutkan* mana yang mendesak,",
    "lalu mengarahkan pemilik ke *barang yang perlu dibeli*,",
    "*pelanggan yang perlu ditagih*,",
    "atau *transaksi yang perlu diperiksa*.",
    "Ini konsep *decision support system*.",
    "Bukan sistem yang mengambil keputusan buat kamu.",
    "Sistem membantu kamu melihat *alasan* di balik keputusan itu.",
  ],
  // 07 — Misteri berikutnya
  [
    "Jadi, dari aktivitas jualan biasa,",
    "ternyata kita bisa *membaca kondisi bisnis*,",
    "*mendeteksi masalah*,",
    "bahkan *memperkirakan risiko*.",
    "Ini bagian dari *business intelligence*.",
    "Kalau semua aktivitas toko bisa terhubung,",
    "apa lagi yang sebenarnya bisa diketahui pemiliknya?",
    "Dan kalau kamu punya toko,",
    "masalah apa yang paling pengin kamu *deteksi sebelum terlambat*?",
  ],
];

/**
 * Waktu rekaman (detik global) per potongan: [mulai, selesai]. Dari rekaman pemilik 5 Des 2026 (unggahan .mov CapCut, 188,6 dtk):
 * batas kalimat dari teks otomatis CapCut di video, dirapatkan ke jeda suara (ffmpeg silencedetect -38 dB). null = pakai perkiraan.
 */
export const REKAMAN: [number, number][][] | null = [
  [[0.29, 1.75], [2.05, 3.98], [3.98, 6.35], [6.35, 9.36], [9.64, 10.75], [10.75, 13.0], [13.25, 15.4], [15.4, 17.69]],
  [[17.69, 20.48], [20.48, 23.18], [23.18, 25.48], [25.48, 27.71], [27.71, 29.51], [29.51, 32.46], [32.46, 33.62], [33.62, 37.3], [37.81, 38.94], [38.94, 41.6]],
  [[41.6, 43.59], [43.59, 45.33], [45.92, 47.36], [47.69, 49.26], [49.26, 51.56], [51.56, 54.29], [54.29, 57.13], [57.13, 58.86], [58.86, 61.08], [61.08, 63.72], [64.23, 65.8], [65.85, 67.92], [68.48, 70.55], [70.83, 72.5]],
  [[73.09, 75.91], [76.53, 79.11], [79.11, 82.6], [83.17, 85.11], [85.11, 87.47], [87.47, 91.12], [91.12, 93.59], [94.19, 95.32], [95.37, 97.36], [97.99, 99.08], [99.66, 101.64], [101.64, 104.61]],
  [[104.61, 106.69], [107.3, 108.28], [108.28, 110.73], [110.73, 113.35], [113.35, 116.42], [116.98, 118.75], [118.75, 121.56], [121.62, 123.4], [123.99, 126.5], [126.72, 127.85], [128.44, 130.44], [130.44, 132.5], [132.5, 135.16]],
  [[135.16, 138.47], [138.47, 139.68], [139.68, 140.5], [140.5, 142.72], [142.72, 146.16], [146.16, 149.72], [149.72, 152.51], [152.51, 154.39], [154.39, 156.65], [156.65, 159.13], [159.68, 161.93], [162.51, 165.44]],
  [[165.94, 168.21], [168.74, 171.07], [171.07, 172.56], [172.92, 174.47], [174.47, 177.09], [177.62, 179.46], [180.06, 182.44], [183.06, 184.66], [185.31, 188.55]],
];
