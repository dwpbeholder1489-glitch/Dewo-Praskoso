import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Palet video "Lampu Sensor" = warna PRASARA (landing prasara-id.vercel.app): malam hijau-hutan, aksen hijau menyala,
 *  satir = amber, salah/error = koral. Nama kunci lama dipertahankan agar komponen bersama tetap jalan:
 *  kuning = aksen "aha" (hijau menyala), magenta = aksen satir (amber). */
export const W = {
  malam: "#03231B",
  hutan: "#064E3B",
  kuning: "#4ADE80",
  magenta: "#F5B83D",
  koral: "#F2928A",
  mint: "#E1F3E9",
  putih: "#F7FAF8",
  abu: "#9DB5AA",
  tinta: "#14251F",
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
