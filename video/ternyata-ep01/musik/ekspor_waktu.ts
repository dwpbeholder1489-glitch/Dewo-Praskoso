// Menulis musik/waktu.json (awal adegan + awal tiap potongan kalimat, detik global) dari src/ep01/waktu.ts,
// supaya musik (buat_musik.py) mengikuti waktu narasi yang sama dengan animasi.
// Pakai: npx tsx musik/ekspor_waktu.ts
import fs from "node:fs";
import path from "node:path";
import { NASKAH } from "../src/ep01/naskah";
import { adegan, DURASI_DETIK, MULAI_ADEGAN, FPS } from "../src/ep01/waktu";

const data = {
  durasi: DURASI_DETIK,
  adegan: MULAI_ADEGAN.map((m, i) => {
    const a = adegan(i);
    return { mulai: m, potongan: NASKAH[i].map((_, k) => m + a.t(k) / FPS), akhirSuara: NASKAH[i].map((_, k) => m + a.s(k) / FPS) };
  }),
};
fs.writeFileSync(path.join(__dirname, "waktu.json"), JSON.stringify(data, null, 1));
console.log("musik/waktu.json", data.durasi, "dtk");
