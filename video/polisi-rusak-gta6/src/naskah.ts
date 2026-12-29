export const FPS = 30;
/** Naskah final yang disetujui pemilik. *…* = kata kunci besar, | = jeda napas di rekaman.
 * `rek` = [mulai, selesai] tiap potongan di public/audio/narasi-asli.m4a (dibaca dari hening + teks bawaan CapCut). Kecepatan asli, tidak dipercepat. */
type B = [id: string, teks: string, rek: [number, number][], jeda?: number, sela?: number];
const B: B[] = [
  ["lantai", "Kalau kamu main mobil-mobilan di lantai, | lalu mobil polisinya *rusak,* | dia akan *menabrakmu terus.*", [[0.2, 1.93], [2.0, 3.49], [3.69, 5.09]], 0.25],
  ["seru", "Harusnya kamu buang, tapi ternyata, | *dikejar* itu *seru.*", [[5.38, 7.52], [7.72, 8.75]]],
  ["tembok", "Jadi kamu kabur, tapi baru sebentar sudah *mentok tembok.*", [[9.11, 12.19]]],
  ["bobol", "Jadi kamu *bobol* temboknya, dan kamu bikin jalan sampai *ke halaman.*", [[12.53, 16.82]]],
  ["kardus", "Tapi jalannya sepi, | jadi kamu bikin *rumah dari kardus.*", [[17.25, 18.6], [18.87, 20.8]]],
  ["orang", "Rumahnya kosong, | jadi kamu isi *orang-orangan.*", [[21.18, 22.2], [22.59, 24.07]]],
  ["utang", "Tapi mereka cuma berdiri, jadi kamu kasih *pekerjaan,* | *pacar,* dan *utang.*", [[24.42, 27.59], [27.97, 29.26]]],
  ["kampung", "Sekarang mereka sibuk sendiri, | dan kotamu *menelan satu kampung.*", [[29.51, 30.9], [31.16, 32.84]]],
  ["antre", "Tetangga mulai antre mau ikut main, | tapi kamu bilang, | *sebentar lagi.*", [[33.16, 35.34], [35.67, 36.69], [36.98, 38.14]]],
  ["tunggu", "Mereka menunggu *tiga belas tahun.*", [[38.57, 40.1]], 0.5],
  ["gta", "Lalu kamu buka pagarnya. | Sekarang, | kamu punya *GTA 6.*", [[40.37, 41.92], [42.14, 42.89], [43.09, 44.98]], 0.6],
  ["masih", "Dan mobil polisinya? | *Masih menabrakmu.*", [[45.33, 46.9], [47.23, 48.57]], 1.0, 0.8],
  ["nyata", "Mobil-mobilannya *bohong.* | Tapi polisi rusaknya, | *kisah nyata.*", [[49.06, 50.42], [50.87, 52.39], [52.63, 53.42]], 1.1],
  ["bosan", "Dulu, game pertamanya *membosankan,* | dan *hampir dibatalkan.*", [[53.87, 55.93], [56.2, 57.62]]],
  ["salah", "Lalu ada | *kesalahan program.* | Polisinya bukan menangkap, | malah *menabrak pemain.*", [[57.86, 58.37], [58.62, 59.96], [60.29, 61.73], [61.98, 63.57]]],
  ["biar", "Semua orang ketagihan, jadi kesalahannya *dibiarkan.*", [[63.8, 66.87]]],
  ["mau", "Awalnya, kamu juga bisa jadi polisi. | Tapi *tidak ada yang mau.*", [[67.21, 69.62], [70.11, 71.28]]],
  ["jarak", "Tiga belas tahun? | Itu jarak dari *GTA 5* ke *GTA 6.*", [[71.71, 72.57], [73.09, 75.92]], 0.45],
  ["jual", "Dan di hari pertama, penjualannya diperkirakan *hampir empat miliar dolar.*", [[76.33, 81.85]]],
  ["akhir", "Semua berawal dari satu mobil polisi, | yang *tidak pernah diperbaiki.*", [[82.2, 84.71], [85.07, 86.72]], 0.6],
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
