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
    "Sekarang coba bayangin sebelum nurunin harga,",
    "lo bisa *menghitung dampaknya* terlebih dahulu.",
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

/** Waktu rekaman [mulai, selesai] (detik global) per potongan; null = belum ada rekaman (pakai perkiraan). */
export const REKAMAN: [number, number][][] | null = null;

/** Judul adegan (kiri atas) — kosong untuk hook. */
export const JUDUL: string[] = ["", "Perang harga dimulai", "Ternyata mereka terjebak", "Sebenarnya siapa yang menang?", "Membaca permainan", "Tantangan buat lo"];
