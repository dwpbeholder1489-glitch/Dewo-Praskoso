import { bundle } from "@remotion/bundler";
import { getCompositions, renderStill } from "@remotion/renderer";
const out = process.argv[2] || "pratinjau";
const serve = await bundle({ entryPoint: "src/index.ts" });
const comps = await getCompositions(serve);
for (const c of comps) {
  await renderStill({ serveUrl: serve, composition: c, frame: 59, output: `${out}/${c.id}.jpg`, imageFormat: "jpeg", scale: 0.5 });
  console.log("ok", c.id);
}
