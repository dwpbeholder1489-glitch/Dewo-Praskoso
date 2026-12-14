import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Palet & ukuran seri "TOKO SUBUR — Bagaimana dan Mengapa?" (dipakai semua episode). */
export const warna = {
  hijauTua: "#064E3B", // identitas (sama dengan PRASARA Forest Green)
  hijau: "#15803D", // aksi / celemek
  mint: "#D1FAE5",
  latar: "#F7FAF8",
  krem: "#FFF7E6",
  kardus: "#C8925A",
  teks: "#14251F",
  teksLembut: "#64746D",
  kuning: "#F5B82E",
  merah: "#DC2626",
  putih: "#FFFFFF",
  garis: "#DCE7E0",
} as const;

export const FONT = "Inter, sans-serif";

/** Ukuran video seri: vertikal TikTok/Reels/Shorts. */
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;

/**
 * Area aman dari tombol TikTok/Reels (perkiraan konservatif):
 * atas 220px (tab/judul), bawah 420px (nama akun, keterangan, musik), kanan 150px (tombol suka/komentar/bagikan).
 */
export const AMAN = { atas: 220, bawah: 420, kiri: 80, kanan: 150 } as const;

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
      berat.map(([nama, w]) =>
        loadFont({ family: "Inter", url: staticFile(`fonts/Inter-${nama}.otf`), weight: w }),
      ),
    );
  }
  return dimuat;
};

/** Format rupiah gaya Indonesia: 100000 → "Rp100.000". */
export const rupiah = (n: number) =>
  (n < 0 ? "−Rp" : "Rp") + String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
