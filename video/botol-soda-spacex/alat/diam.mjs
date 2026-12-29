// node alat/diam.mjs <folder> <skala> <gerak 0|1> <frame> ... : gambar diam banyak frame sekaligus (satu bundel, 3 tab)
import { bundle } from "@remotion/bundler"; import { openBrowser, renderStill, selectComposition } from "@remotion/renderer"; import path from "path";
const [dir, sk, g, ...fr] = process.argv.slice(2); const exe = process.env.CHROME || undefined;
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public"), symlinkPublicDir: true, onProgress: () => {} });
const b = await openBrowser("chrome", { browserExecutable: exe }); const inputProps = { teks: true, suara: false, gerak: g === "1" };
const c = await selectComposition({ serveUrl, id: process.env.KOMP || "Film", inputProps, puppeteerInstance: b }); const q = [...fr];
await Promise.all([0, 1, 2].map(async () => { while (q.length) { const f = q.shift(); await renderStill({ serveUrl, composition: c, frame: +f, scale: +sk, output: `${dir}/${String(f).padStart(5, "0")}.png`, inputProps, puppeteerInstance: b }); } })); await b.close({ silent: true }); process.exit(0);
