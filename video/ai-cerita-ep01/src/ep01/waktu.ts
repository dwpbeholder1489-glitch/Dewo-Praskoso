import { NASKAH, REKAMAN } from "./naskah";
import type { Potongan } from "../seri/Subtitle";

export const FPS = 30;
/** Perkiraan laju bicara per adegan (kata/detik). Adegan 4–5 sengaja pelan (piano, empati). */
const LAJU = [2.6, 2.7, 2.7, 2.2, 2.1, 2.4];
const JEDA_POTONGAN = 0.18;
const JEDA_ADEGAN = 0.8;
/** Detik setelah suara terakhir: freeze frame + "TO BE CONTINUED…". */
export const EKOR = 3.2;

/** Jeda dramatis SEBELUM potongan tertentu (perkiraan; rekaman yang menentukan). */
const JEDA: Record<string, number> = {
  "0-8": 0.6, // musik berhenti sebelum "Anjir"
  "1-6": 0.4,
  "1-9": 0.35,
  "1-10": 0.3,
  "3-1": 0.4,
  "3-4": 0.6,
  "3-6": 0.5,
  "3-7": 0.5,
  "3-8": 0.5,
  "3-9": 0.8,
  "4-3": 0.5,
  "4-8": 0.8,
  "4-12": 0.4,
  "5-3": 0.5,
  "5-4": 0.25,
};

const kata = (t: string) => t.replace(/\*/g, "").split(/\s+/).filter(Boolean).length;

/** Waktu global [mulai, selesai] per potongan (detik). */
export const GLOBAL: [number, number][][] = (() => {
  if (REKAMAN) return REKAMAN;
  let t = 0.5;
  return NASKAH.map((adegan, ai) => {
    const hasil = adegan.map((teks, pi) => {
      const d = Math.max(0.9, kata(teks) / LAJU[ai]);
      t += JEDA[`${ai}-${pi}`] ?? 0;
      const r: [number, number] = [t, t + d];
      t += d + JEDA_POTONGAN;
      return r;
    });
    t += JEDA_ADEGAN;
    return hasil;
  });
})();

export const MULAI_ADEGAN = GLOBAL.map((g, i) => (i === 0 ? 0 : Math.max(GLOBAL[i - 1].at(-1)![1], g[0][0] - 0.4)));
const akhirSuara = GLOBAL[GLOBAL.length - 1].at(-1)![1];
export const DURASI_DETIK = Math.ceil(akhirSuara + EKOR);

export const fr = (detik: number) => Math.round(detik * FPS);

/** Frame mulai & panjang tiap adegan. */
export const ADEGAN = MULAI_ADEGAN.map((m, i) => {
  const akhir = i + 1 < MULAI_ADEGAN.length ? MULAI_ADEGAN[i + 1] : DURASI_DETIK;
  return { dari: fr(m), durasi: fr(akhir) - fr(m) };
});

/** Waktu potongan RELATIF terhadap awal adegannya, dalam frame: [mulai, selesai]. */
export const W = (adegan: number): [number, number][] =>
  GLOBAL[adegan].map(([a, b]) => [fr(a - MULAI_ADEGAN[adegan]), fr(b - MULAI_ADEGAN[adegan])]);

/** Subtitle global (detik) untuk seluruh video. */
export const SUBTITLE: Potongan[] = NASKAH.flatMap((adegan, ai) =>
  adegan.map((teks, pi) => ({ dari: GLOBAL[ai][pi][0], sampai: GLOBAL[ai][pi][1] + 0.12, teks })),
);
