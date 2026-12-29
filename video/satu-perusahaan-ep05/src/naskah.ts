/**
 * SATU sumber waktu film (Episode 05). Gambar, kamera, efek, dan musik mengikuti berkas ini.
 * REKAMAN = [awal, akhir] tiap kalimat di rekaman (dtk), kecepatan asli (pilihan pemilik). *kata* = kata kunci besar. `jeda` = waktu sebelum kalimat.
 */
export const FPS = 30;
const SELA = 0.3;
type Siapa = "P" | "H";
type B = [id: string, teks: string, rekam: [number, number], jeda?: number];
const B: B[] = [
  ["curiga", "Gue curiga, Indonesia ini sebenarnya cuma *satu perusahaan.*", [0.11, 3.92], 0.45],
  ["keluar", "Coba lu *keluar rumah.*", [4.12, 5.33], 0.1],
  ["makanan", "Ada yang nganter *makanan.*", [5.71, 7.06], 0.05],
  ["barang", "Ada yang nganter *barang.*", [7.29, 8.4]],
  ["orang", "Ada yang nganter *orang.*", [8.8, 10.34]],
  ["lah", "*Lah…* ini negara atau *jasa pengiriman?!*", [10.52, 13.0], 0.15],
  ["aneh", "Yang lebih aneh, mereka semua pakai *kendaraan yang sama.*", [13.3, 16.32], 0.25],
  ["motor", "*Motor.*", [16.7, 17.68], 0.35],
  ["geprek", "Motor yang kemarin dipakai nganter lu, besok bisa nganter *ayam geprek.*", [17.87, 21.48], 0.25],
  ["paket", "Besoknya lagi nganter *paket.*", [21.94, 23.43], 0.1],
  ["cita", "Motor ini sebenarnya punya *cita-cita apa?*", [23.96, 25.94], 0.2],
  ["dulu", "Dulu, masalahnya *sederhana.*", [26.34, 28.73], 0.5],
  ["butuh", "Orang *butuh kendaraan,* tapi nggak punya.", [29.07, 31.36]],
  ["punya", "Orang *punya motor,* tapi belum tentu punya *penumpang.*", [31.73, 34.64], 0.1],
  ["lihat", "Terus ada yang melihat *dua masalah* ini…", [34.93, 37.02], 0.15],
  ["satu", "dan bukannya menyelesaikan *satu-satu…*", [37.34, 39.36]],
  ["jodoh", "mereka malah *menjodohkan* keduanya.", [39.64, 41.63], 0.1],
  ["tahun", "Tahun *2010,*", [41.97, 43.25], 0.5],
  ["layanan", "muncul sebuah *layanan ojek*", [43.44, 45.94]],
  ["duapuluh", "yang awalnya punya sekitar *20 pengemudi*", [46.27, 49.38]],
  ["call", "dan *satu call center.*", [49.62, 50.96]],
  ["canggih", "Belum ada *aplikasi canggih.*", [51.32, 52.88], 0.15],
  ["tombol", "Belum ada *tombol pesan makanan.*", [53.31, 55.04]],
  ["telepon", "Kalau mau naik ojek, ya *telepon.*", [55.2, 57.48]],
  ["mutakhir", "Teknologi paling *mutakhir* waktu itu?", [57.9, 59.58], 0.2],
  ["capek", "Orang yang nggak *capek* angkat telepon.", [60.13, 61.97], 0.15],
  ["nama", "Namanya…", [62.28, 63.32], 0.7],
  ["gojek", "*GOJEK.*", [63.77, 64.55], 0.6],
  ["app", "Dan ketika aplikasinya diluncurkan pada *2015,*", [64.97, 68.2], 1.0],
  ["ubah", "sesuatu mulai *berubah.*", [68.48, 69.93]],
  ["tadinya", "Yang tadinya cuma mempertemukan *penumpang* dan *pengemudi…*", [70.35, 73.43], 0.15],
  ["pelan", "pelan-pelan berubah jadi tempat orang memesan *banyak hal.*", [73.8, 76.62]],
  ["bayang", "Bayangin lu punya *satu jaringan* pengemudi.", [76.86, 79.25], 0.5],
  ["manusia", "Daripada mereka cuma mengantar *manusia…*", [79.55, 81.58]],
  ["makan", "kenapa nggak sekalian *makanan?*", [81.91, 83.57]],
  ["kirim", "*Barang?*", [83.9, 84.68], 0.05],
  ["harian", "*Kebutuhan harian?*", [85.05, 86.13], 0.05],
  ["layani", "Satu jaringan bisa melayani *banyak kebutuhan.*", [86.46, 89.26], 0.1],
  ["pengguna", "Dan semakin banyak *pengguna,* semakin menarik bagi *mitra pengemudi.*", [89.54, 93.48], 0.2],
  ["pengemudi", "Semakin banyak *pengemudi,* semakin mudah orang menemukan *layanan.*", [93.91, 97.62]],
  ["efek", "Ini namanya *efek jaringan.*", [97.84, 99.29], 0.1],
  ["bangun", "Jadi yang sebenarnya dibangun *bukan sekadar* aplikasi ojek.", [99.64, 102.69], 0.9],
  ["jaring", "Tapi *jaringan* yang mempertemukan orang yang punya *kebutuhan…*", [103.16, 106.35]],
  ["penuhi", "dengan orang yang bisa *memenuhi* kebutuhan itu.", [106.73, 108.93]],
  ["jual", "Gojek bukan cuma *menjual perjalanan.*", [109.36, 111.38], 0.2],
  ["akses", "Mereka membangun *akses.*", [111.68, 113.11]],
  ["sebentar", "*Sebentar…*", [113.27, 114.64], 0.8],
  ["kalau", "Kalau semua kebutuhan bisa *dipesan* lewat aplikasi…", [114.95, 118.0], 0.1],
  ["nemenin", "Berarti gue bisa pesan orang buat *nemenin mikir?*", [118.35, 120.75], 0.1],
  ["kambing", "Jangan-jangan *kambing ini* udah punya *akun mitra.*", [121.12, 123.73], 1.9],
];
export type Baris = { id: string; teks: string; siapa?: Siapa; jeda: number; mulai: number; akhir: number };
export const BARIS: Baris[] = (() => {
  let t = 0;
  return B.map(([id, teks, r, jeda = 0]) => {
    t += jeda;
    const mulai = Math.round(t * FPS);
    t += r[1] - r[0] + SELA;
    return { id, teks, jeda, mulai, akhir: Math.round(t * FPS) };
  });
})();
const cari = (id: string) => {
  const b = BARIS.find((x) => x.id === id);
  if (!b) throw new Error(`baris ${id} tidak ada`);
  return b;
};
export const m = (id: string) => cari(id).mulai;
export const a = (id: string) => cari(id).akhir;
/** frame saat sebuah kata diucapkan (perkiraan menurut panjang kalimat) */
export const kata = (id: string, k: string) => { const b = cari(id); const t = b.teks.replace(/\*/g, ""); const i = t.indexOf(k); if (i < 0) throw new Error(`${id}: ${k}`); return Math.round(b.mulai + (i / t.length) * (b.akhir - b.mulai - 9)); };
export const TUTUP = a("kambing") + 45;
export const DURASI = TUTUP + Math.round(5.5 * FPS);
export const POTONG = B.map(([, , r], i) => [Math.max(0, r[0] - 0.05), r[1] + 0.07, Math.max(0, BARIS[i].mulai / FPS - 0.05)]);
export const bicara = (f: number, siapa?: Siapa) => {
  const b = BARIS.find((x) => x.siapa === siapa && f >= x.mulai && f < x.akhir - 7);
  return b ? Math.abs(Math.sin((f - b.mulai) * 0.52)) * (0.65 + 0.35 * Math.sin(f * 0.23)) : 0;
};
