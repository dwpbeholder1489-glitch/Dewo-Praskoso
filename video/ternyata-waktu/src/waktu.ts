import { Potongan } from "./Teks";

/**
 * Batas adegan (detik) = storyboard pemilik. PERKIRAAN: setelah rekaman narasi masuk,
 * ganti dengan waktu dari waveform (silencedetect) dan geser SUB sesuai kata yang diucapkan.
 */
export const ADEGAN = [0, 20, 44, 66, 89, 114, 138, 163, 170] as const;

/** Subtitle = kata yang diucapkan (naskah pemilik), maks. 2 baris. Waktu perkiraan ±2 kata/dtk. */
export const SUB: Potongan[] = [
  // 01 Jumat sampai Minggu
  { dari: 0.2, sampai: 2.3, teks: "Tugas dikumpulin *Senin*." },
  { dari: 2.4, sampai: 4.9, teks: "Jumat lo bilang, “Masih tiga hari.”" },
  { dari: 5.0, sampai: 6.5, teks: "Sabtu mabar." },
  { dari: 6.6, sampai: 8.3, teks: "Minggu pagi rebahan." },
  { dari: 8.4, sampai: 12.0, teks: "Minggu malem, mendadak jadi manusia paling produktif di bumi." },
  { dari: 12.1, sampai: 15.4, teks: "Empat jam ditemenin kopi, *panik* dan *penyesalan*." },
  { dari: 15.5, sampai: 17.4, teks: "Habis itu janji nggak ngulang." },
  { dari: 17.5, sampai: 18.4, teks: "Minggu depan?" },
  { dari: 18.7, sampai: 19.9, teks: "Season dua." },
  // 02 Versi kita besok
  { dari: 20.2, sampai: 22.6, teks: "Kok bisa ngulang padahal udah tahu?" },
  { dari: 22.7, sampai: 25.0, teks: "Salah satunya *planning fallacy*:" },
  { dari: 25.1, sampai: 28.4, teks: "kita suka ngeremehin waktu yang dibutuhkan." },
  { dari: 28.5, sampai: 30.4, teks: "Pas bikin rencana, semuanya mulus." },
  { dari: 30.5, sampai: 34.4, teks: "Nggak ada gangguan, nggak ada temen ngajak mabar." },
  { dari: 34.5, sampai: 37.9, teks: "Dan diri lo besok pasti rajin banget." },
  { dari: 38.0, sampai: 40.9, teks: "Padahal orangnya masih sama." },
  { dari: 41.6, sampai: 43.8, teks: "Cuma beda tanggal." },
  // 03 Menunda bukan estimasi
  { dari: 44.2, sampai: 46.6, teks: "Ngeremehin waktu beda dari *menunda*." },
  { dari: 46.7, sampai: 51.0, teks: "Kadang lo tahu tugasnya berat, makanya lo pilih yang bikin nyaman dulu." },
  { dari: 51.1, sampai: 52.6, teks: "Sofa menang." },
  { dari: 53.4, sampai: 57.9, teks: "Masalahnya, waktu tetep jalan, meskipun lo belum siap." },
  { dari: 58.0, sampai: 63.8, teks: "Dan semua *hal kecil* yang lo tinggalin nggak ikut rebahan bareng lo." },
  // 04 Final boss
  { dari: 66.2, sampai: 69.4, teks: "Bayangin tiap masalah yang lo abaikan berubah jadi *monster kecil*." },
  { dari: 69.5, sampai: 71.4, teks: "Satu, masih lucu." },
  { dari: 71.6, sampai: 73.4, teks: "Besok nambah satu." },
  { dari: 73.6, sampai: 75.6, teks: "Lusa udah bertiga." },
  { dari: 76.0, sampai: 79.8, teks: "Lo mikir, nanti aja, masih bisa diurus." },
  { dari: 80.0, sampai: 82.4, teks: "Sampai pintu kamar kebuka," },
  { dari: 84.6, sampai: 88.6, teks: "dan ternyata lo udah masuk arena *final boss*." },
  // 05 Tokonya juga punya monster
  { dari: 89.4, sampai: 91.4, teks: "Di toko, bentuknya beda." },
  { dari: 91.6, sampai: 93.4, teks: "*Stok* mau habis." },
  { dari: 93.6, sampai: 95.6, teks: "*Piutang* belum masuk." },
  { dari: 95.8, sampai: 98.6, teks: "*Tagihan supplier* mendekati tempo." },
  { dari: 98.8, sampai: 101.4, teks: "Barang hampir *kedaluwarsa*." },
  { dari: 101.6, sampai: 103.8, teks: "Masing-masing kelihatan kecil." },
  { dari: 104.0, sampai: 109.4, teks: "Pas muncul barengan, pemilik bolak-balik dari gudang ke kasir ke HP." },
  { dari: 109.6, sampai: 113.6, teks: "Yang harusnya bikin toko maju malah ditunda lagi." },
  // 06 Urus saat masih kecil
  { dari: 114.4, sampai: 117.6, teks: "Kadang produktif itu bukan bisa ngurus empat krisis sekaligus." },
  { dari: 117.7, sampai: 121.6, teks: "Tapi bisa nyadar pas masalahnya masih kecil, dan _ngerjain satu dulu_." },
  { dari: 121.8, sampai: 127.6, teks: "Lo bisa _ngecek stok_ sebelum kosong, atau _ingetin tagihan_ sebelum telat." },
  { dari: 128.0, sampai: 131.6, teks: "Hidup bukan game yang punya tombol restart." },
  { dari: 132.0, sampai: 137.4, teks: "Toko juga nggak punya fitur respawn." },
  // 07 Sebelum menumpuk
  { dari: 138.4, sampai: 140.8, teks: "Sekarang, gimana dengan bisnis lo?" },
  { dari: 141.0, sampai: 145.4, teks: "Udah punya sistem buat tahu stok mana yang perlu dibeli," },
  { dari: 145.5, sampai: 149.6, teks: "tagihan mana yang udah telat, dan mana yang mesti ditangani dulu?" },
  { dari: 149.8, sampai: 155.8, teks: "Atau baru nyari daftar pas semua masalahnya udah jadi *final boss*?" },
  { dari: 156.4, sampai: 159.6, teks: "Penasaran cara beresinnya?" },
];
