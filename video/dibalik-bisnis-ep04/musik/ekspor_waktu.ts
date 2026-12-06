// Menulis musik/waktu.json (awal adegan + awal tiap potongan kalimat, detik global) dari src/ep04/waktu.ts,
// supaya musik (buat_musik.py) mengikuti waktu narasi yang sama dengan animasi.
// Pakai: npx tsx musik/ekspor_waktu.ts
import fs from "node:fs";
import path from "node:path";
import { adegan, DURASI_DETIK, MULAI_ADEGAN, FPS } from "../src/ep04/waktu";

const data = {
  durasi: DURASI_DETIK,
  adegan: MULAI_ADEGAN.map((m, i) => {
    const a = adegan(i);
    return { mulai: m, potongan: a.potongan.map((_, k) => m + a.t(k) / FPS), akhirSuara: a.potongan.map((_, k) => m + a.s(k) / FPS) };
  }),
};
fs.writeFileSync(path.join(__dirname, "waktu.json"), JSON.stringify(data, null, 1));
console.log("musik/waktu.json", data.durasi, "dtk");
