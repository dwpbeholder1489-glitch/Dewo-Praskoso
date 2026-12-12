import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Palet video "Nanas & Barang Viral" (satir, gelap, aksen kuning/magenta; hijau hanya untuk PRASARA). */
export const W = {
  malam: "#0E1424",
  kuning: "#FFD23F",
  magenta: "#FF3D7F",
  putih: "#F8FAFC",
  abu: "#94A3B8",
  hijau: "#22C55E",
  hijauTua: "#064E3B",
  hijauAksi: "#15803D",
} as const;
export const FONT = "Inter, sans-serif";
/** Judul besar (huruf kapital, rapat) — Anton, OFL. */
export const DISPLAY = "Anton, Inter, sans-serif";
/** Aksen emosional & bagian sejarah — Playfair Display Italic, OFL. */
export const SERIF = "'Playfair Display', Georgia, serif";
/** Angka & label data — Space Grotesk, OFL. */
export const DATA = "'Space Grotesk', Inter, sans-serif";
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;
export const AMAN = { atas: 220, bawah: 420, kiri: 80, kanan: 150 } as const;

let dimuat: Promise<unknown> | null = null;
export const muatFont = () => {
  if (!dimuat) {
    dimuat = Promise.all(
      [["Regular", "400"], ["SemiBold", "600"], ["Bold", "700"], ["ExtraBold", "800"], ["Black", "900"]].map(([n, w]) =>
        loadFont({ family: "Inter", url: staticFile(`fonts/Inter-${n}.otf`), weight: w }),
      ).concat([
        loadFont({ family: "Anton", url: staticFile("fonts/Anton-Regular.woff2"), weight: "400" }),
        loadFont({ family: "Playfair Display", url: staticFile("fonts/PlayfairDisplay-Italic.woff2"), weight: "400 900", style: "italic" }),
        loadFont({ family: "Space Grotesk", url: staticFile("fonts/SpaceGrotesk.woff2"), weight: "300 700" }),
      ]),
    );
  }
  return dimuat;
};
