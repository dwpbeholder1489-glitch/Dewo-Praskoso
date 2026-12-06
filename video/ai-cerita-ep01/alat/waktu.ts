// Cetak tabel waktu (perkiraan atau rekaman): npx tsx alat/waktu.ts
import { ADEGAN, DURASI_DETIK, GLOBAL } from "../src/ep01/waktu";
import { NASKAH } from "../src/ep01/naskah";
console.log("durasi", DURASI_DETIK, "dtk");
ADEGAN.forEach((a, i) => {
  console.log(`Adegan ${i + 1}: frame ${a.dari}–${a.dari + a.durasi} (${(a.durasi / 30).toFixed(1)} dtk)`);
  NASKAH[i].forEach((t, k) => console.log(`   ${k} ${GLOBAL[i][k][0].toFixed(1)}–${GLOBAL[i][k][1].toFixed(1)}  ${t}`));
});
