import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Palet episode "Kenapa Kita Selalu Merasa Punya Banyak Waktu?" (dokumen pemilik: flat 2D, krem/charcoal, ungu = masalah, hijau = tindakan). */
export const w = {
  krem: "#F4EFE6",
  abu: "#E4E1DA",
  abuTua: "#C9C4BA",
  dinding: "#EDE6D8",
  lantai: "#DCD3C3",
  kayu: "#C99B6D",
  kayuTua: "#9C7148",
  charcoal: "#2B2D31",
  badan: "#F3DFC1",
  kaki: "#3B6FD8",
  putih: "#FFFFFF",
  ungu: "#7C3AED",
  monster: "#8B5CF6",
  unguMuda: "#C4B5FD",
  hijau: "#16A34A",
  hijauMuda: "#86EFAC",
  prasara: "#22C55E",
  kuning: "#FACC15",
  malam: "#1E2A4A",
  malamDinding: "#27375E",
  jingga: "#F59E0B",
  merah: "#DC2626",
  hitam: "#000000",
} as const;

export const FONT = "Inter, sans-serif";
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;
/** 02:50 sesuai rencana pemilik (perkiraan; diganti panjang rekaman + hold akhir). */
export const DURASI = 170 * VIDEO.fps;
/** Area aman TikTok/Reels (sama dengan seri lain). */
export const AMAN = { atas: 220, bawah: 420, kiri: 80, kanan: 150 } as const;

const berat: [string, string][] = [
  ["Regular", "400"],
  ["SemiBold", "600"],
  ["Bold", "700"],
  ["ExtraBold", "800"],
  ["Black", "900"],
];
let dimuat: Promise<unknown> | null = null;
export const muatFont = () => {
  if (!dimuat) {
    dimuat = Promise.all(berat.map(([n, b]) => loadFont({ family: "Inter", url: staticFile(`fonts/Inter-${n}.otf`), weight: b })));
  }
  return dimuat;
};
