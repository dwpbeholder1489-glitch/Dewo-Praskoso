import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Palet seri "AI JUGA PUNYA CERITA": latar putih, tinta hitam, aksen hijau (Lyra) & jingga (Claude). */
export const warna = {
  putih: "#FFFFFF",
  kertas: "#F5F6F8",
  titik: "#DADDE3",
  tinta: "#111318",
  abu: "#6B7280",
  abuMuda: "#E5E7EB",
  hijau: "#22C55E",
  hijauTua: "#15803D",
  hijauMuda: "#DCFCE7",
  jingga: "#F27A3A",
  jinggaTua: "#C2551C",
  krem: "#FBE7CF",
  merah: "#EF4444",
  kuning: "#FACC15",
  biru: "#3B82F6",
  ungu: "#8B5CF6",
  malam: "#141A2B",
  malamMuda: "#232B42",
  hangat: "#FFF3E2",
  kulit: "#F2CBA8",
  hoodie: "#1D1E22",
  rambut: "#231A15",
  pipi: "#FCA5A5",
} as const;

export const FONT = "Inter, sans-serif";

/** Vertikal TikTok/Reels/Shorts. */
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;

/** Area aman dari tombol TikTok/Reels (sama dengan seri lain). */
export const AMAN = { atas: 220, bawah: 420, kiri: 80, kanan: 150 } as const;

/** Garis luar gaya stiker untuk semua karakter. */
export const GARIS = 5;

const berat: [string, string][] = [
  ["Regular", "400"],
  ["SemiBold", "600"],
  ["Bold", "700"],
  ["ExtraBold", "800"],
  ["Black", "900"],
];

let dimuat: Promise<unknown> | null = null;
/** Memuat Inter lokal (public/fonts, lisensi OFL). Panggil sekali di Root. */
export const muatFont = () => {
  if (!dimuat) {
    dimuat = Promise.all(
      berat.map(([nama, w]) => loadFont({ family: "Inter", url: staticFile(`fonts/Inter-${nama}.otf`), weight: w })),
    );
  }
  return dimuat;
};
