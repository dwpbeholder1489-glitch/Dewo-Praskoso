import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Tema seri "TOKO SUBUR — Bagaimana dan Mengapa?" (dipakai semua episode)
export const W = {
  hijau: "#1E8E3E", // hijau TOKO SUBUR
  hijauTua: "#0F5A28",
  hijauMuda: "#DDF5E3",
  krem: "#FFF7E8", // latar
  kuning: "#FFC72C", // label harga
  oranye: "#F28C28",
  merah: "#D64541",
  biru: "#3C7DD9",
  coklat: "#C98B4E", // kardus
  coklatTua: "#A06A35",
  teks: "#1F2A24",
  abu: "#6B7A72",
  kulit: "#F1C27D",
  rambut: "#3A2A20",
  putih: "#FFFFFF",
};

export const FONT = "Inter, sans-serif";

// Inter (SIL OFL 1.1) dari @fontsource/inter
for (const w of ["400", "500", "600", "700", "800"]) {
  loadFont({ family: "Inter", url: staticFile(`fonts/inter-latin-${w}-normal.woff2`), weight: w });
}

// Area aman TikTok/Reels: hindari 280 px bawah & 160 px kanan (tombol aplikasi)
export const AMAN = { atas: 140, bawah: 420, kiri: 70, kanan: 180 };
