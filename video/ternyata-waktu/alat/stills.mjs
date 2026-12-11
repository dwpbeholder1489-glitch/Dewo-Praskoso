// node alat/stills.mjs <folder> <frame,frame,...> [skala]  → gambar diam JPEG (pratinjau)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
const out = process.argv[2];
const frames = process.argv[3].split(",").map(Number);
const scale = Number(process.argv[4] || 0.5);
fs.mkdirSync(out, { recursive: true });
const serve = await bundle({ entryPoint: "src/index.ts" });
const comp = await selectComposition({ serveUrl: serve, id: "TernyataWaktu" });
for (const f of frames) {
  await renderStill({ serveUrl: serve, composition: comp, frame: f, output: `${out}/f${String(f).padStart(5, "0")}.jpg`, imageFormat: "jpeg", scale });
}
console.log("ok", comp.durationInFrames);
