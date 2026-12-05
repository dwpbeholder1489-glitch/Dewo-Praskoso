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
 * Waktu rekaman (detik global) per potongan: [mulai, selesai]. Diisi setelah rekaman suara pemilik masuk
 * (ukur dengan ffmpeg silencedetect + dengar ulang). null = pakai perkiraan.
 */
export const REKAMAN: [number, number][][] | null = null;
