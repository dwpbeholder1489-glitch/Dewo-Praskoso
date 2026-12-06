// Menulis musik/waktu.json (awal adegan + waktu tiap potongan, detik global) dari src/ep01/waktu.ts,
// supaya musik (buat_musik.py) mengikuti narasi yang sama dengan animasi. Pakai: npx tsx musik/ekspor_waktu.ts
import fs from "node:fs";
import path from "node:path";
import { DURASI_DETIK, GLOBAL, MULAI_ADEGAN } from "../src/ep01/waktu";

const data = { durasi: DURASI_DETIK, adegan: MULAI_ADEGAN.map((m, i) => ({ mulai: m, potongan: GLOBAL[i] })) };
fs.writeFileSync(path.join(__dirname, "waktu.json"), JSON.stringify(data));
console.log("musik/waktu.json", data.durasi, "dtk");
