export const FPS = 30;
/** Naskah final yang disetujui pemilik. *…* = kata kunci besar, | = jeda napas di rekaman.
 * `rek` = [mulai, selesai] tiap potongan di public/audio/narasi-asli.m4a (dibaca dari hening + teks bawaan CapCut). Kecepatan asli, tidak dipercepat. */
type B = [id: string, teks: string, rek: [number, number][], jeda?: number, sela?: number];
const B: B[] = [
  ["soda", "Kalau kamu ikat pot tanaman ke *botol soda,* | lalu kamu kocok, | tanamanmu *bisa terbang.*", [[0.22, 2.77], [3.11, 4.2], [4.59, 5.87]], 0.25],
  ["habis", "Tapi sodanya *cepat habis,* | dan tanamanmu *jatuh lagi.*", [[6.1, 7.66], [7.98, 9.55]], 0.35],
  ["tabung", "Jadi kamu rakit *tabung besar* dengan mesin.", [[9.92, 12.61]], 0.35],
  ["bocor", "Sekarang naiknya tinggi, tapi tabungnya *bocor* dan *terbakar.*", [[12.92, 16.42]], 0.35],
  ["uang", "Jadi kamu perbaiki, sampai uangmu cukup untuk *satu kali lagi.*", [[16.8, 20.48]], 0.4],
  ["nyala", "Kamu nyalakan… | dan tanamanmu *tidak jatuh lagi.*", [[20.81, 21.76], [22.12, 24.15]], 0.4, 0.75],
  ["laut", "Tapi tabungnya *jatuh ke laut,* | dan kamu harus *bikin lagi.*", [[24.42, 26.06], [26.52, 28.22]], 1.3],
  ["kaki", "Jadi | kamu *pasang kaki,* supaya tabungnya *bisa pulang.*", [[28.55, 28.94], [29.2, 31.9]], 0.35],
  ["gedung", "Sekarang tabungnya bisa dipakai lagi, | jadi kamu bikin yang *sebesar gedung.*", [[32.16, 34.26], [34.63, 36.43]], 0.35],
  ["berat", "Tapi kakinya jadi *terlalu berat.*", [[36.78, 38.47]], 0.35],
  ["sumpit", "Jadi kamu copot kakinya, dan kamu tangkap pakai *sumpit raksasa.*", [[38.75, 42.23]], 0.4],
  ["spacex", "Sekarang, | kamu punya *SpaceX.*", [[42.63, 43.23], [43.53, 44.81]], 0.9],
  ["bohong", "Sodanya *bohong.* | Tapi sisanya terinspirasi *kisah nyata.*", [[45.19, 46.36], [46.61, 48.69]], 1.2],
  ["mars", "Tanamannya? | Elon Musk memang ingin mengirim *rumah kaca kecil* ke *Mars.*", [[49.11, 49.82], [50.26, 53.45]], 0.45],
  ["rusia", "Ia sampai ke *Rusia,* | mau membeli rudal untuk dijadikan roket.", [[53.78, 55.01], [55.18, 57.4]], 0.35],
  ["sendiri", "Harganya tidak cocok, | jadi ia *membuat roket sendiri.*", [[57.6, 58.9], [59.08, 61.26]], 0.35],
  ["mur", "Tabung yang terbakar? | Roket pertamanya gagal, | gara-gara *satu mur berkarat.*", [[61.66, 62.96], [63.25, 64.93], [65.47, 67.44]], 0.5],
  ["gagal", "Roket kedua dan ketiga *juga gagal.*", [[67.81, 70.2]], 0.35],
  ["sisa", "Roket keempat dirakit dari *suku cadang sisa,* hanya sekitar *enam minggu.*", [[70.4, 75.33]], 0.4],
  ["tutup", "Kalau gagal lagi, perusahaannya *bisa tutup.*", [[75.69, 77.96]], 0.35],
  ["nasa", "Ternyata *berhasil.* | Tiga bulan kemudian, NASA memberi kontrak *1,6 miliar dolar.*", [[78.31, 79.59], [79.82, 84.31]], 0.6],
  ["julukan", "Dan *sumpit raksasa?* | Itu memang julukannya.", [[84.71, 86.12], [86.44, 87.6]], 0.5],
  ["tangkap", "Tahun 2024, | dua lengan menara benar-benar *menangkap roket* yang turun dari langit.", [[87.86, 89.23], [89.51, 93.35]], 0.35],
  ["akhir", "Semua berawal dari *satu tanaman* yang tidak pernah *sampai ke Mars.*", [[93.66, 97.54]], 0.6],
];
export type Baris = { id: string; teks: string; mulai: number; akhir: number; pot: number[]; kata: number[] };
/** potongan rekaman → [awal di rekaman, akhir di rekaman, detik di video] */
export const POTONG: [number, number, number][] = [];
export const BARIS: Baris[] = (() => {
  let t = 0;
  return B.map(([id, teks, rek, jeda = 0.35, sela]) => {
    t += jeda;
    const mulai = Math.round(t * FPS);
    const pot: number[] = [];
    const kata: number[] = [];
    const bagian = teks.split("|").map((x) => x.trim());
    if (bagian.length !== rek.length) throw new Error(`potongan ${id} tidak cocok`);
    rek.forEach(([a, b], i) => {
      if (i) t += sela ?? rek[i][0] - rek[i - 1][1];
      pot.push(Math.round(t * FPS));
      POTONG.push([a - 0.05, b + 0.07, t - 0.05]);
      const w = bagian[i].replace(/\*/g, "").split(/\s+/);
      const total = w.join(" ").length + 1;
      let n = 0;
      w.forEach((x) => { kata.push(Math.round((t + (n / total) * (b - a)) * FPS)); n += x.length + 1; });
      t += b - a;
    });
    return { id, teks: teks.replace(/\s*\|\s*/g, " "), mulai, akhir: Math.round((t + 0.12) * FPS), pot, kata };
  });
})();
export const cari = (id: string) => {
  const b = BARIS.find((x) => x.id === id);
  if (!b) throw new Error(`baris ${id} tidak ada`);
  return b;
};
export const m = (id: string) => cari(id).mulai;
export const a = (id: string) => cari(id).akhir;
/** frame mulai potongan ke-i sebuah baris */
export const p = (id: string, i: number) => cari(id).pot[i];
/** frame mulai kata ke-i (0 = pertama; negatif = dari belakang) */
export const k = (id: string, i: number) => { const w = cari(id).kata; return w[i < 0 ? w.length + i : i]; };
export const TUTUP = a("akhir") + 40;
export const DURASI = TUTUP + Math.round(3.4 * FPS);
