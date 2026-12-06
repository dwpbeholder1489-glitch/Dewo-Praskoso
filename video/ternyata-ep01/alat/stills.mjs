import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
const out = process.argv[2]; const step = Number(process.argv[3] || 75);
const from = Number(process.argv[4] || 0), to = Number(process.argv[5] || 1e9);
fs.mkdirSync(out, { recursive: true });
const serve = await bundle({ entryPoint: "src/index.ts", publicDir: process.env.PUBDIR || undefined });
const comp = await selectComposition({ serveUrl: serve, id: "TernyataEp01" });
for (let f = from; f < Math.min(comp.durationInFrames, to); f += step) {
  await renderStill({ serveUrl: serve, composition: comp, frame: f, output: `${out}/f${String(f).padStart(5, "0")}.jpg`, imageFormat: "jpeg", scale: 0.25 });
}
console.log("ok", comp.durationInFrames);
