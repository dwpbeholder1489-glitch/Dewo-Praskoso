import { KATA } from "./kata";
import type { Potongan } from "../seri/Subtitle";

/**
 * Subtitle dari waktu kata. Dipecah di akhir kalimat, di koma bila sudah ≥3 kata, atau maks. 6 kata.
 * TIDAK ditampilkan: "Masalahnyaaa..." (tulisan besar), "Anjir." (keputusan pemilik: cukup terdengar),
 * kalimat yang tampil sebagai tipografi besar (mulai "Dan barang yang punya tempat") dan seluruh penutup.
 */
const SEMBUNYI = new Set(["Masalahnyaaa...", "Anjir."]);
export const SUBTITLE_SAMPAI = 126.2; // setelah ini teks tampil sebagai tipografi

export const POTONGAN: Potongan[] = (() => {
  const hasil: Potongan[] = [];
  let buf: [string, number, number][] = [];
  const tutup = () => {
    if (!buf.length) return;
    hasil.push({ teks: buf.map((b) => b[0]).join(" ").replace(/["“”]/g, ""), dari: buf[0][1], sampai: buf[buf.length - 1][2] });
    buf = [];
  };
  for (const k of KATA) {
    if (k[1] >= SUBTITLE_SAMPAI) break;
    if (SEMBUNYI.has(k[0])) {
      tutup();
      continue;
    }
    buf.push(k);
    const akhirKalimat = /[.?!]"?$/.test(k[0]);
    const koma = /,$/.test(k[0]) && buf.length >= 3;
    if (akhirKalimat || koma || buf.length >= 6) tutup();
  }
  tutup();
  // tahan sampai potongan berikutnya (maks. +0,5 dtk) agar tidak berkedip di jeda pendek
  return hasil.map((p, i) => ({
    ...p,
    sampai: Math.min(i + 1 < hasil.length ? hasil[i + 1].dari : p.sampai + 0.5, p.sampai + 0.5),
  }));
})();
