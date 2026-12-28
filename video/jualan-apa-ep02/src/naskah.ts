/**
 * SATU sumber waktu film. Semua gambar, kamera, efek suara, dan musik mengikuti berkas ini.
 * Narasi belum direkam: lama tiap kalimat DIPERKIRAKAN dari kecepatan suara Episode 01 (dipercepat ±12%).
 * Setelah rekaman ada, isi REKAMAN dengan awal tiap kalimat (dtk) lalu seluruh film ikut menyesuaikan.
 * *kata* = kata kunci besar. `jeda` = waktu untuk lelucon/gambar SEBELUM kalimat (dtk). siapa "K" = calon pengusaha.
 */
export const FPS = 30;
export const REKAMAN: number[] | null = null;
type B = [id: string, teks: string, jeda?: number, siapa?: "K"];
const B: B[] = [
  ["eh", "*Eh,* kamu pernah *kepikiran* nggak?", 0.35],
  ["mulai", "Kalau mau jadi pengusaha, sebenarnya harus *mulai dari mana?*"],
  ["orang", "Orang ini mau *buka bisnis.*", 0.1],
  ["modal", "Modalnya *nol.*", 0.7],
  ["alam", "Pengalamannya *nol.*"],
  ["pede", "Tapi *kepercayaan dirinya…*"],
  ["seribu", "*SERIBU PERSEN.*", 0.9],
  ["jualan", "Akhirnya dia *memutuskan jualan.*", 1.3],
  ["masalah", "Masalahnya, dia sendiri *nggak tahu* mau jual apa.", 0.5],
  ["gratis", "“Beli apa aja, *gratis* apa aja!”", 0.2, "K"],
  ["wah", "*Wah.*", 3.1],
  ["strategi", "Strategi marketing-nya mulai *mengkhawatirkan.*"],
  ["tiga", "*Tiga hari* berlalu.", 0.2],
  ["sepi", "Nggak ada *pembeli.*", 0.7],
  ["empat", "Hari keempat, dia akhirnya menjual *satu barang.*", 0.4],
  ["sorak", "“AKHIRNYA! *SAYA PENGUSAHA!”*", 0.1, "K"],
  ["bentar", "*Sebentar.*", 0.9],
  ["kenapa", "Kenapa ibu itu membeli *payung?*", 0.3],
  ["oh", "*Oh.*", 1.1],
  ["bukan", "Ternyata bukan karena *tokonya bagus.*"],
  ["butuh", "Orang itu memang *sedang butuh* payung."],
  ["lihat", "*Lihat.*", 0.4],
  ["hujan", "Ada orang *kehujanan.*"],
  ["sepatu", "Ada yang sepatunya *basah.*"],
  ["motor", "Ada yang motornya *mogok.*"],
  ["kardus", "Ada yang bahkan rela memakai *kardus* buat melindungi kepala."],
  ["mana", "“Lho, itu kardus *dari mana?”*", 0.5, "K"],
  ["nah", "Nah, sekarang kamu mulai *melihat sesuatu.*", 0.7],
  ["semua", "*Bukan semua orang* butuh produkmu."],
  ["punya", "Tapi ada orang yang *punya masalah* dan *bersedia membayar* untuk menyelesaikannya."],
  ["satu", "Kamu mulai dari *satu kebutuhan.*", 0.3],
  ["siapa", "Lalu cari tahu *siapa* yang membutuhkannya."],
  ["berapa", "*Berapa* yang sanggup mereka bayar?"],
  ["untung", "Dan apakah uang yang kamu keluarkan bisa *kembali* dengan *keuntungan?*"],
  ["usaha", "Ternyata membangun usaha *bukan sekadar* punya barang untuk dijual.", 0.2],
  ["pulang", "Semua pelanggan *pulang.*", 2.3],
  ["dadak", "Toko *mendadak sepi.*"],
  ["lho", "*LHO?!*", 0.9, "K"],
  ["henti", "“Kok bisnisnya *ikut berhenti?”*", 0.3, "K"],
  ["baru", "Nah, sekarang kamu punya *masalah baru.*", 0.5],
  ["solusi", "Kamu *berhasil* menjual solusi."],
  ["cuma", "Tapi ternyata kebutuhan pelangganmu cuma muncul *saat hujan.*"],
  ["lama", "Jadi, kalau kamu mau membangun bisnis yang *bertahan lama…*", 0.4],
  ["jangan", "Jangan cuma bertanya, “Apa yang *mau saya jual?”*"],
  ["tanya", "Tapi *tanyakan juga…*"],
  ["selalu", "“Masalah apa yang akan *selalu* membuat orang *membutuhkan saya?”*"],
  ["hujanaja", "“Berarti saya jual *hujan* aja?”", 0.8, "K"],
  ["rapat", "“Ini orang perlu *diajak rapat.”*", 3.2],
];
const lama = (t: string) => 0.32 + 0.043 * t.replace(/\*/g, "").length;
export type Baris = { id: string; teks: string; siapa?: "K"; jeda: number; mulai: number; akhir: number };
export const BARIS: Baris[] = (() => {
  let t = 0;
  let geser = 0;
  return B.map(([id, teks, jeda = 0, siapa], i) => {
    if (REKAMAN) {
      geser += jeda;
      const akhirR = REKAMAN[i + 1] ?? REKAMAN[i] + lama(teks);
      return { id, teks, siapa, jeda, mulai: Math.round((REKAMAN[i] + geser) * FPS), akhir: Math.round((akhirR + geser) * FPS) };
    }
    t += jeda;
    const mulai = Math.round(t * FPS);
    t += lama(teks);
    return { id, teks, siapa, jeda, mulai, akhir: Math.round(t * FPS) };
  });
})();
const cari = (id: string) => {
  const b = BARIS.find((x) => x.id === id);
  if (!b) throw new Error(`baris ${id} tidak ada`);
  return b;
};
/** frame awal / akhir kalimat */
export const m = (id: string) => cari(id).mulai;
export const a = (id: string) => cari(id).akhir;
export const TUTUP = a("rapat") + 4; // potong ke hitam
export const DURASI = TUTUP + Math.round(3.6 * FPS);
/** mulut bergerak hanya saat kalimatnya sendiri terdengar */
export const bicara = (f: number, siapa?: "K") => {
  const b = BARIS.find((x) => x.siapa === siapa && f >= x.mulai && f < x.akhir - 7);
  return b ? Math.abs(Math.sin((f - b.mulai) * 0.52)) * (0.65 + 0.35 * Math.sin(f * 0.23)) : 0;
};
