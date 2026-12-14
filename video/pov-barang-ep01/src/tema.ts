import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Palet POV BARANG (dokumen pemilik): krem, charcoal, kuning kemasan, merah = margin negatif, hijau = tindakan. */
export const C = {
  krem: "#F3EAD7",
  krem2: "#E7DBC0",
  krem3: "#D9CBA8",
  arang: "#2A2A2A",
  arang2: "#4A4744",
  abu: "#9A948A",
  kuning: "#F2C230",
  kemasan: "#F7E3A1",
  merah: "#D64545",
  merahMuda: "#F4C7C0",
  hijau: "#22C55E",
  hijauTua: "#15803D",
  zaitun: "#6B7A3A",
  abuBiru: "#7C8FA6",
  putih: "#FFFDF8",
  hitam: "#080808",
  kayu: "#C9A676",
  kayuTua: "#8E6F45",
} as const;
export const FONT = "Inter, sans-serif";
export const DISPLAY = "Anton, Inter, sans-serif";
export const DATA = "'Space Grotesk', Inter, sans-serif";
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;
/** Area aman dokumen: sisi 10%, atas 15%, bawah 20%. */
export const AMAN = { atas: 288, bawah: 384, kiri: 108, kanan: 108 } as const;

let dimuat: Promise<unknown> | null = null;
export const muatFont = () => {
  if (!dimuat) {
    dimuat = Promise.all(
      [["Regular", "400"], ["SemiBold", "600"], ["Bold", "700"], ["ExtraBold", "800"], ["Black", "900"]].map(([n, w]) =>
        loadFont({ family: "Inter", url: staticFile(`fonts/Inter-${n}.otf`), weight: w }),
      ).concat([
        loadFont({ family: "Anton", url: staticFile("fonts/Anton-Regular.woff2"), weight: "400" }),
        loadFont({ family: "Space Grotesk", url: staticFile("fonts/SpaceGrotesk.woff2"), weight: "300 700" }),
      ]),
    );
  }
  return dimuat;
};
