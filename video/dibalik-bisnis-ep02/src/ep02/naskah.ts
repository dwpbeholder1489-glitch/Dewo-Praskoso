/**
 * Naskah Episode 02 "Semua Orang Mengejar Cuan, tapi Siapa yang Mengendalikan Permainan?"
 * dipecah jadi potongan subtitle (≤ ±9 kata). Teks = NASKAH.md (sudah dengan perbaikan 2a/2b & penutup baru, 5 Des 2026).
 * Sebelum rekaman suara pemilik masuk, waktu = PERKIRAAN dari jumlah kata (waktu.ts).
 * Setelah rekaman masuk: sesuaikan teks dengan kata yang BENAR-BENAR diucapkan dan isi REKAMAN.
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
    "Tapi kalau semua orang mengejar *peluang yang sama*,",
    "siapa yang sebenarnya *untung dari siapa*?",
  ],
  // 02 — Realitas di balik tren (SIMULASI)
  [
    "Bayangin dua pedagang lihat produk yang sama lagi *viral*.",
    "Yang satu *borong 500 pcs*,",
    "yang satu ambil *100*.",
    "Minggu pertama, dua-duanya *laku keras*.",
    "Minggu ketiga, orang mulai *pindah tren*.",
    "Yang ambil 100 udah *muter modal*,",
    "yang borong 500 masih berharap *algoritma berbaik hati*.",
    "Niatnya jadi *pengusaha*,",
    "malah jadi *kolektor barang viral*.",
  ],
  // 03 — Membongkar cara berpikir
  [
    "Kita sering mengira bisnis itu soal *berani ambil risiko*.",
    "Padahal *berani* sama *nggak tahu risiko*",
    "itu dua hal yang *berbeda*.",
    "Kalau barang laku *50 pcs* minggu ini,",
    "minggu depan cuma *30*,",
    "lalu turun jadi *15*,",
    "itu bukan sekadar angka.",
    "Ada sesuatu yang *sedang berubah*.",
    "Masalahnya, banyak orang baru sadar",
    "ketika barang *udah numpuk*.",
    "Padahal tandanya udah muncul *jauh sebelum itu*.",
  ],
  // 04 — Solusi sebelum nama sistem
  [
    "Sekarang bayangin setiap barang yang terjual *ninggalin jejak*.",
    "Jejak itu *dikumpulin*, *dibandingin*,",
    "terus *dibaca polanya*.",
    "Dari situ kita bisa perkirakan kapan permintaan *naik*,",
    "kapan *turun*,",
    "dan kapan sebaiknya *mengurangi belanja*.",
    "Cara kayak gini namanya *Demand Forecasting*.",
    "Bukan *meramal masa depan*,",
    "tapi belajar dari *masa lalu*",
    "supaya nggak buta menghadapi *hari esok*.",
    "Tapi bentar, kalau punya *ribuan produk*,",
    "masa iya *dihitung satu-satu*?",
  ],
  // 05 — Plot twist
  [
    "Gimana kalau setiap transaksi langsung jadi *informasi baru*?",
    "Barang terjual, *stok berkurang*,",
    "pola penjualan *diperbarui*,",
    "kebutuhan pembelian *dihitung ulang*.",
    "Ketika ada sesuatu yang *nggak normal*,",
    "sistem bisa ngasih *peringatan* berdasarkan data.",
    "Ini bagian dari *Business Intelligence*.",
    "Menariknya, dua toko bisa punya *data yang sama*,",
    "tapi mengambil *keputusan berbeda*.",
    "Karena *punya* informasi dan *memahami* informasi",
    "bukanlah hal yang sama.",
  ],
  // 06 — Pertanyaan yang lebih besar
  [
    "Kalau pergerakan barang bisa dibaca,",
    "gimana sama *duitnya*?",
    "Gimana kalau semua informasi itu",
    "nyambung dalam *satu sistem*?",
  ],
  // 07 — Ending: tantangan buat penonton
  [
    "Sekarang coba deh, kalau lo punya usaha,",
    "buka catatan penjualan *30 hari terakhir*.",
    "Lo tahu nggak barang mana yang paling *bikin untung*?",
    "Mana yang bikin *modal lo nganggur*?",
    "Kapan harus *belanja lagi*?",
    "Kalau susah dijawab,",
    "mungkin lo sibuk *menjalankan bisnis*,",
    "tapi belum benar-benar *mengendalikannya*.",
    "Gimana kalau jawabannya muncul *otomatis dari transaksi*?",
    "Dan gimana kalau semua sistem yang kita bahas tadi",
    "bisa lo miliki *tanpa harus punya perusahaan gede*?",
    "Penasaran gimana caranya?",
    "Komen satu kata: *PRASARA*.",
  ],
];

/** Waktu rekaman [mulai, selesai] (detik global) per potongan; null = belum ada rekaman (pakai perkiraan). */
export const REKAMAN: [number, number][][] | null = null;

/** Judul adegan (kiri atas) — kosong untuk hook. */
export const JUDUL: string[] = ["", "Realitas di balik tren", "Membongkar cara berpikir", "Jejak setiap penjualan", "Plot twist", "Pertanyaan yang lebih besar", "Giliran lo"];
