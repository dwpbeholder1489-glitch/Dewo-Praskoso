import { staticFile } from "remotion";
import GERAK from "./gerak.json"; // salinan public/3d/gerak.json (blender/aset.py --gerak)

/** Urutan gambar tokoh bergerak: 12 gambar/detik (gaya stop-motion), video 30 fps. */
const FPS_GERAK = 12;
type Info = { n: number; ulang: number | null };

/**
 * Berkas gambar untuk `src` pada frame lokal `f` (0 = awal gerak).
 * Tanpa urutan gerak → gambar diam 3d/<src>.png. Setelah urutan habis: ulang dari frame `ulang` (atau dari awal).
 */
export const sumber = (src: string, f: number, diam = false): string => {
  const g = (GERAK as Record<string, Info>)[src];
  if (!g || diam) return staticFile(`3d/${src}.png`);
  let i = Math.floor((Math.max(0, f) * FPS_GERAK) / 30);
  const u = g.ulang ?? 0;
  if (i >= g.n) i = u + ((i - u) % (g.n - u));
  return staticFile(`3d/gerak/${src}/${String(i + 1).padStart(4, "0")}.webp`);
};
