import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Palet "AI Juga Punya Cerita": dunia UI putih, aksen per tokoh. */
export const warna = {
  latar: "#F4F7FA",
  putih: "#FFFFFF",
  garis: "#E1E7EE",
  teks: "#15202B",
  teksLembut: "#6B7785",
  lyra: "#10B981", // hijau Lyra
  lyraTua: "#065F46",
  kode: "#FF7A1A", // oranye Kode
  kodeKrem: "#F6E7C8",
  dewo: "#22C55E", // aksen hijau Mas Dewo
  dewoHitam: "#0B0D10",
  merah: "#EF4444",
  kuning: "#FACC15",
  biru: "#3B82F6",
} as const;

export const FONT = "Inter, sans-serif";
export const MONO = "'DejaVu Sans Mono', 'Liberation Mono', monospace";
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;

const berat: [string, string][] = [
  ["Regular", "400"],
  ["SemiBold", "600"],
  ["Bold", "700"],
  ["ExtraBold", "800"],
  ["Black", "900"],
];

let dimuat: Promise<unknown> | null = null;
/** Inter lokal (public/fonts, lisensi OFL). */
export const muatFont = () => {
  if (!dimuat) {
    dimuat = Promise.all(berat.map(([n, w]) => loadFont({ family: "Inter", url: staticFile(`fonts/Inter-${n}.otf`), weight: w })));
  }
  return dimuat;
};
