import { NASKAH, REKAMAN } from "./naskah";
import type { Potongan } from "../seri/Subtitle";

export const FPS = 30;
const KATA_PER_DETIK = 2.3; // kecepatan bicara pemilik di seri Bagaimana & Mengapa Ep 01 (Ep01 Di Balik: ±2,3)
const JEDA_POTONGAN = 0.2;
const JEDA_ADEGAN = 0.9;
/** Detik setelah suara terakhir: kartu penutup (pertanyaan + "Komen: PRASARA") lalu layar hitam. */
export const EKOR = 7;

const kata = (t: string) => t.replace(/\*/g, "").split(/\s+/).filter(Boolean).length;

/** Waktu global [mulai, selesai] per potongan, dari rekaman bila ada, selain itu perkiraan. */
const global: [number, number][][] = (() => {
  if (REKAMAN) return REKAMAN;
  let t = 0.4;
  return NASKAH.map((adegan, ai) => {
    const hasil = adegan.map((teks, pi) => {
      const d = Math.max(1.3, kata(teks) / KATA_PER_DETIK);
      // jeda dramatis: sebelum "Gimana kalau jawabannya…" & sebelum "Komen satu kata"
      if (ai === 6 && (pi === 8 || pi === 12)) t += 0.8;
      const r: [number, number] = [t, t + d];
      t += d + JEDA_POTONGAN;
      return r;
    });
    t += JEDA_ADEGAN;
    return hasil;
  });
})();

/** Awal tiap adegan (detik global): adegan pertama mulai 0, lainnya sedikit sebelum suara pertamanya,
 *  tapi tidak sebelum kalimat terakhir adegan sebelumnya selesai (di rekaman antaradegan kadang tanpa jeda). */
export const MULAI_ADEGAN = global.map((g, i) =>
  i === 0 ? 0 : Math.max(global[i - 1].at(-1)![1], g[0][0] - 0.35),
);
const akhirSuara = global[global.length - 1].at(-1)![1];
export const DURASI_DETIK = Math.ceil(akhirSuara + EKOR);

export const fr = (detik: number) => Math.round(detik * FPS);

/** Info satu adegan: subtitle (detik lokal), frame awal tiap potongan t(k), durasi (frame). */
export function adegan(i: number) {
  const mulai = MULAI_ADEGAN[i];
  const akhir = i + 1 < MULAI_ADEGAN.length ? MULAI_ADEGAN[i + 1] : DURASI_DETIK;
  const g = global[i];
  const potongan: Potongan[] = NASKAH[i].map((teks, k) => ({
    teks,
    dari: g[k][0] - mulai,
    // subtitle bertahan sampai potongan berikutnya (tanpa kedip kosong di jeda pendek)
    sampai: k + 1 < g.length ? Math.min(g[k + 1][0] - mulai, g[k][1] - mulai + 0.6) : g[k][1] - mulai + 0.4,
  }));
  return {
    potongan,
    durasi: fr(akhir) - fr(mulai),
    /** frame lokal awal potongan k */
    t: (k: number) => fr(g[Math.min(k, g.length - 1)][0] - mulai),
    /** frame lokal akhir potongan k */
    s: (k: number) => fr(g[Math.min(k, g.length - 1)][1] - mulai),
  };
}
