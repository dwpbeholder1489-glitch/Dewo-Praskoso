/** Membuat jalur efek + data letak lagu. Dibundel esbuild oleh musik/buat.sh (mesin: skill anidoodle). */
import { writeFileSync } from "node:fs";
import { mixSfx } from "MESIN/canvas-core/music";
import { hujanPada } from "../src/adegan";
import { ANGIN, EFEK, LETAK } from "../src/efek";
import { BARIS, DURASI, FPS, LAJU, POTONG, REKAMAN } from "../src/naskah";

const dir = process.argv[2];
const mix = mixSfx(null, {
  fps: FPS, frames: DURASI, sfxVersion: 2, seed: 202, key: "Cm", bpm: 152, bed: false,
  cues: EFEK.map((e) => ({ frame: e.f - 2, kind: e.bunyi, variant: e.varian, label: e.untuk, ...(e.lama ? { lengthS: e.lama } : {}) }) as never),
}, 48000);
// tiap bunyi disimpan sendiri supaya campur.py bisa menyetel kerasnya satu per satu
mix.placed.forEach((p) => {
  const { L, R } = p.sound;
  const buf = new Float32Array(L.length * 2);
  for (let i = 0; i < L.length; i++) { buf[2 * i] = L[i]; buf[2 * i + 1] = R[i]; }
  writeFileSync(`${dir}/efek-${p.i}.f32`, Buffer.from(buf.buffer));
});
writeFileSync(`${dir}/data.json`, JSON.stringify({ LETAK, ANGIN, HUJAN: Array.from({ length: DURASI }, (_, f) => hujanPada(f)), LAJU, REKAMAN, POTONG, DURASI, FPS, EFEK, BARIS, tempat: mix.placed.map((p) => ({ i: p.i, awal: p.start / 48000, kena: p.hitS })) }));
EFEK.slice(1).forEach((e, i) => { const d = (e.f - EFEK[i].f) / FPS; if (d < 0.25) console.log("TERLALU RAPAT", d.toFixed(2), EFEK[i].untuk, "→", e.untuk); });
console.log("efek:", EFEK.length, "jarak rata-rata", (DURASI / FPS / EFEK.length).toFixed(2), "dtk");
