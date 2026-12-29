export const FPS = 30;
/** Naskah final yang disetujui pemilik. *…* = kata kunci besar. Waktu masih PERKIRAAN (2,1 kata/detik) sampai ada rekaman suara. */
type B = [id: string, teks: string, jeda?: number];
const B: B[] = [
  ["soda", "Kalau kamu ikat pot tanaman ke *botol soda,* lalu kamu kocok, tanamanmu *bisa terbang.*", 0.2],
  ["habis", "Tapi sodanya *cepat habis,* dan tanamanmu *jatuh lagi.*"],
  ["tabung", "Jadi kamu rakit *tabung besar* dengan mesin."],
  ["bocor", "Sekarang naiknya tinggi, tapi tabungnya *bocor* dan *terbakar.*"],
  ["uang", "Jadi kamu perbaiki, sampai uangmu cukup untuk *satu kali lagi.*"],
  ["nyala", "Kamu nyalakan… dan tanamanmu *tidak jatuh lagi.*", 0.4],
  ["laut", "Tapi tabungnya *jatuh ke laut,* dan kamu harus *bikin lagi.*", 1],
  ["kaki", "Jadi kamu *pasang kaki,* supaya tabungnya *bisa pulang.*"],
  ["gedung", "Sekarang tabungnya bisa dipakai lagi, jadi kamu bikin yang *sebesar gedung.*"],
  ["berat", "Tapi kakinya jadi *terlalu berat.*"],
  ["sumpit", "Jadi kamu copot kakinya, dan kamu tangkap pakai *sumpit raksasa.*"],
  ["spacex", "Sekarang, kamu punya *SpaceX.*", 0.6],
  ["bohong", "Sodanya *bohong.* Tapi sisanya terinspirasi *kisah nyata.*", 0.8],
  ["mars", "Tanamannya? Elon Musk memang ingin mengirim *rumah kaca kecil* ke *Mars.*", 0.4],
  ["rusia", "Ia sampai ke *Rusia,* mau membeli rudal untuk dijadikan roket."],
  ["sendiri", "Harganya tidak cocok, jadi ia *membuat roket sendiri.*"],
  ["mur", "Tabung yang terbakar? Roket pertamanya gagal, gara-gara *satu mur berkarat.*", 0.4],
  ["gagal", "Roket kedua dan ketiga *juga gagal.*"],
  ["sisa", "Roket keempat dirakit dari *suku cadang sisa,* hanya sekitar *enam minggu.*", 0.3],
  ["tutup", "Kalau gagal lagi, perusahaannya *bisa tutup.*"],
  ["nasa", "Ternyata *berhasil.* Tiga bulan kemudian, NASA memberi kontrak *1,6 miliar dolar.*", 0.4],
  ["julukan", "Dan *sumpit raksasa?* Itu memang julukannya.", 0.4],
  ["tangkap", "Tahun 2024, dua lengan menara benar-benar *menangkap roket* yang turun dari langit."],
  ["akhir", "Semua berawal dari *satu tanaman* yang tidak pernah *sampai ke Mars.*", 0.4],
];
export type Baris = { id: string; teks: string; mulai: number; akhir: number };
export const BARIS: Baris[] = (() => {
  let t = 0;
  return B.map(([id, teks, jeda = 0]) => {
    t += jeda;
    const mulai = Math.round(t * FPS);
    t += teks.split(/\s+/).length / 2.1 + 0.3;
    return { id, teks, mulai, akhir: Math.round(t * FPS) };
  });
})();
const cari = (id: string) => {
  const b = BARIS.find((x) => x.id === id);
  if (!b) throw new Error(`baris ${id} tidak ada`);
  return b;
};
export const m = (id: string) => cari(id).mulai;
export const a = (id: string) => cari(id).akhir;
export const DURASI = a("akhir") + 2 * FPS;
