import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
const [out, ...frames] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const serve = await bundle({ entryPoint: "src/index.ts" });
const comp = await selectComposition({ serveUrl: serve, id: "TernyataEp01" });
for (const f of frames) await renderStill({ serveUrl: serve, composition: comp, frame: Number(f), output: `${out}/f${f.padStart(5, "0")}.jpg`, imageFormat: "jpeg", scale: 0.5 });
console.log("ok");
