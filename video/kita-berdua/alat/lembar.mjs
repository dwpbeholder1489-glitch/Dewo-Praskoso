// Lembar pratinjau: node alat/lembar.mjs keluar_folder ketukan...
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
const [out, ...b] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: "src/index.ts" });
const puppeteerInstance = await openBrowser("chrome", { browserExecutable: process.env.CHROME });
const composition = await selectComposition({ serveUrl, id: "Kita", puppeteerInstance });
let i = 0;
await Promise.all([0, 1, 2].map(async () => {
  while (i < b.length) {
    const n = i++;
    await renderStill({ serveUrl, composition, puppeteerInstance, frame: Math.min(1175, Math.round((0.15 + Number(b[n]) * 0.4138) * 30)), output: `${out}/${String(n).padStart(3, "0")}.jpeg`, imageFormat: "jpeg", scale: Number(process.env.SKALA ?? 0.3) });
  }
}));
await puppeteerInstance.close({ silent: true });
