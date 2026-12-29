// node alat/jalur.mjs <keluar.json> : kamera dari src/jalur.ts + waktu kata → JSON untuk Blender & alat/antara.py
import { createRequire } from "module"; import fs from "fs";
const r = createRequire(import.meta.url), T = new URL("../out/jalur.cjs", import.meta.url).pathname;
r("esbuild").buildSync({ stdin: { contents: 'export * from "./src/jalur"; export * from "./src/naskah";', resolveDir: new URL("..", import.meta.url).pathname }, bundle: true, platform: "node", format: "cjs", outfile: T });
const { SHOT, kam, kunciPada, BARIS } = r(T);
fs.writeFileSync(process.argv[2], JSON.stringify(SHOT.map((s) => ({ nama: s.nama, set: s.set, f0: s.f0, f1: s.f1, kunci: kunciPada(s).map((f) => ({ f, ...kam(s, f) })), semua: Array.from({ length: s.f1 - s.f0 }, (_, i) => kam(s, s.f0 + i)) }))));
fs.writeFileSync(process.argv[2].replace(".json", "-kata.json"), JSON.stringify(Object.fromEntries(BARIS.map((b) => [b.id, { kata: b.kata, pot: b.pot, akhir: b.akhir }]))));
for (const s of SHOT) console.log(s.nama, s.set, s.f0, s.f1, "kunci", kunciPada(s).length);
