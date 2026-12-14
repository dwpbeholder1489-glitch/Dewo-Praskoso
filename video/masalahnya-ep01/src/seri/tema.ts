import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/**
 * Identitas seri "MASALAHNYAAA…" (disetujui pemilik 11 Des 2026):
 * krem / kayu / zaitun; hijau #22C55E HANYA untuk kata PRASARA; penutup #080808.
 * Huruf: Anton (judul, OFL) + Inter (isi, OFL) — keduanya lokal di public/fonts.
 */
export const warna = {
  krem: "#F4E9D4",
  kremTua: "#E6D3B0",
  kayu: "#B9854F",
  kayuTua: "#7A5230",
  zaitun: "#6B7A3A",
  zaitunTua: "#4A5527",
  coklat: "#2B2118", // teks gelap
  putih: "#FFFFFF",
  gelap: "#080808", // latar penutup
  prasara: "#22C55E", // khusus kata PRASARA
} as const;

export const FONT = "Inter, sans-serif";
export const JUDUL = "Anton, Impact, sans-serif";

export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;

/** Area aman tombol TikTok/Reels (sama dengan seri lain). */
export const AMAN = { atas: 220, bawah: 420, kiri: 80, kanan: 150 } as const;

let dimuat: Promise<unknown> | null = null;
export const muatFont = () => {
  if (!dimuat) {
    const inter: [string, string][] = [
      ["Regular", "400"],
      ["SemiBold", "600"],
      ["Bold", "700"],
      ["ExtraBold", "800"],
      ["Black", "900"],
    ];
    dimuat = Promise.all([
      ...inter.map(([n, w]) => loadFont({ family: "Inter", url: staticFile(`fonts/Inter-${n}.otf`), weight: w })),
      loadFont({ family: "Anton", url: staticFile("fonts/Anton-Regular.ttf"), weight: "400" }),
    ]);
  }
  return dimuat;
};

export const FPS = VIDEO.fps;
/** detik → frame */
export const fr = (detik: number) => Math.round(detik * FPS);
