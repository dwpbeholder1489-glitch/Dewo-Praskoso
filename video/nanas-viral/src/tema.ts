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
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;
export const AMAN = { atas: 220, bawah: 420, kiri: 80, kanan: 150 } as const;

let dimuat: Promise<unknown> | null = null;
export const muatFont = () => {
  if (!dimuat) {
    dimuat = Promise.all(
      [["Regular", "400"], ["SemiBold", "600"], ["Bold", "700"], ["ExtraBold", "800"], ["Black", "900"]].map(([n, w]) =>
        loadFont({ family: "Inter", url: staticFile(`fonts/Inter-${n}.otf`), weight: w }),
      ),
    );
  }
  return dimuat;
};
