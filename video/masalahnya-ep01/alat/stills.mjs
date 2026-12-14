// Gambar diam dari komposisi Ep01: node alat/stills.mjs <folder> <frame...> [--skala 0.25]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
const a = process.argv.slice(2);
const si = a.indexOf("--skala");
const skala = si >= 0 ? Number(a.splice(si, 2)[1]) : 0.25;
const [out, ...frames] = a;
fs.mkdirSync(out, { recursive: true });
const serve = await bundle({ entryPoint: "src/index.ts" });
const comp = await selectComposition({ serveUrl: serve, id: "Ep01" });
for (const f of frames.map(Number)) {
  await renderStill({ serveUrl: serve, composition: comp, frame: f, output: `${out}/f${String(f).padStart(5, "0")}.jpg`, imageFormat: "jpeg", scale: skala });
}
console.log("ok", comp.durationInFrames);
