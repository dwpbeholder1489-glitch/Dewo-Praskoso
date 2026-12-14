import { NASKAH, REKAMAN } from "./naskah";
import type { Potongan } from "../seri/Subtitle";

export const FPS = 30;
const KATA_PER_DETIK = 2.15; // kecepatan bicara pemilik di rekaman Di Balik Ep02 (±2,1 kata/dtk)
const JEDA_POTONGAN = 0.2;
const JEDA_ADEGAN = 0.9;
/** Detik setelah suara terakhir: layar hitam + tipografi "Komen PRASARA". */
export const EKOR = 3;

const kata = (t: string) => t.replace(/\*/g, "").split(/\s+/).filter(Boolean).length;

/** Waktu global [mulai, selesai] per potongan, dari rekaman bila ada, selain itu perkiraan. */
const global: [number, number][][] = (() => {
  if (REKAMAN) return REKAMAN;
  let t = 0.4;
  return NASKAH.map((adegan, ai) => {
    const hasil = adegan.map((teks, pi) => {
      const d = Math.max(1.3, kata(teks) / KATA_PER_DETIK);
      // jeda dramatis sebelum punchline (perkiraan; rekaman pemilik yang menentukan)
      const JEDA: Record<string, number> = { "0-4": 0.5, "0-8": 0.4, "1-8": 0.5, "1-9": 0.5, "3-7": 0.4, "5-3": 0.4, "5-8": 0.8 };
      t += JEDA[`${ai}-${pi}`] ?? 0;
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
  const potongan: Potongan[] = NASKAH[i].flatMap((teks, k) => {
    const a = g[k][0] - mulai;
    const b = g[k][1] - mulai;
    // subtitle bertahan sampai potongan berikutnya (tanpa kedip kosong di jeda pendek)
    const akhirTampil = k + 1 < g.length ? Math.min(g[k + 1][0] - mulai, b + 0.6) : b + 0.4;
    const bag = teks.split("|");
    const pj = bag.map((x) => x.replace(/\*/g, "").length);
    const total = pj.reduce((x, y) => x + y, 0);
    let t0 = a;
    return bag.map((x, j) => {
      const dari = t0;
      t0 += ((b - a) * pj[j]) / total;
      return { teks: x.trim(), dari, sampai: j === bag.length - 1 ? akhirTampil : t0 };
    });
  });
  return {
    potongan,
    durasi: fr(akhir) - fr(mulai),
    /** frame lokal awal potongan k */
    t: (k: number) => fr(g[Math.min(k, g.length - 1)][0] - mulai),
    /** frame lokal akhir potongan k */
    s: (k: number) => fr(g[Math.min(k, g.length - 1)][1] - mulai),
  };
}
