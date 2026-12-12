import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
const out = process.argv[2]; const frames = process.argv.slice(3).map(Number);
const serve = await bundle({ entryPoint: "src/index.ts" });
const comp = await selectComposition({ serveUrl: serve, id: process.env.KOMP || "Video" });
for (const f of frames) await renderStill({ serveUrl: serve, composition: comp, frame: f, output: `${out}/f${String(f).padStart(5, "0")}.jpg`, imageFormat: "jpeg", scale: 0.5 });
console.log("ok");
