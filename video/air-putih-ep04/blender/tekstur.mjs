// Label AQUA digambar ulang sendiri dari bentuk (bukan berkas logo resmi) → PNG untuk Blender.
import fs from "fs"; import { createRequire } from "module";
const { chromium } = createRequire(import.meta.url)(process.env.PW ?? "playwright");
const d = new URL("./tekstur/", import.meta.url).pathname;
const J = fs.readFileSync(new URL("../../di-mana-mana-ep03/public/fonts/plus-jakarta-sans-latin-800-normal.woff2", import.meta.url)).toString("base64");
const gaya = `<style>*{margin:0}@font-face{font-family:J;font-weight:800;src:url(data:font/woff2;base64,${J})}text{font-family:J;font-weight:800}</style>`;
// huruf A Q U A dari garis tebal: kotak 0..100 tinggi
const A = (x) => `<path d="M${x} 100L${x + 34} 0H${x + 66}L${x + 100} 100H${x + 72}L${x + 66} 80H${x + 34}L${x + 28} 100ZM${x + 40} 59H${x + 60}L${x + 50} 25Z" fill-rule="evenodd"/>`;
const Q = (x) => `<path d="M${x + 54} -3C${x + 86} -3 ${x + 107} 20 ${x + 107} 50C${x + 107} 63 ${x + 103} 74 ${x + 96} 83L${x + 110} 97L${x + 94} 113L${x + 77} 97C${x + 70} 101 ${x + 62} 103 ${x + 54} 103C${x + 22} 103 ${x + 1} 80 ${x + 1} 50C${x + 1} 20 ${x + 22} -3 ${x + 54} -3ZM${x + 54} 24C${x + 39} 24 ${x + 29} 35 ${x + 29} 50C${x + 29} 65 ${x + 39} 76 ${x + 54} 76C${x + 69} 76 ${x + 79} 65 ${x + 79} 50C${x + 79} 35 ${x + 69} 24 ${x + 54} 24Z" fill-rule="evenodd"/>`;
const U = (x) => `<path d="M${x} 0H${x + 28}V56C${x + 28} 70 ${x + 35} 77 ${x + 47} 77C${x + 59} 77 ${x + 66} 70 ${x + 66} 56V0H${x + 94}V57C${x + 94} 87 ${x + 76} 103 ${x + 47} 103C${x + 18} 103 ${x} 87 ${x} 57Z"/>`;
export const logo = (cx, cy, s, w, tepi = "") => `<g transform="translate(${cx - 212 * s} ${cy - 50 * s}) scale(${s})" fill="${w}" ${tepi}>${A(0)}${Q(100)}${U(219)}${A(322)}</g>`;
const gunung = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-330 120L-150 -70L-90 -20L20 -150L130 -10L190 -60L340 120Z" fill="${a}"/><path d="M20 -150L62 -96L38 -84L18 -100L-4 -76L-32 -88ZM-150 -70L-112 -38L-140 -28L-160 -44L-186 -32ZM190 -60L224 -18L200 -14L186 -28L160 -36Z" fill="#fff"/><path d="M-360 120C-220 50 -90 78 0 102C120 60 250 66 370 120Z" fill="${b}"/></g>`;
const T = (x, y, s, w, t, sp = 0) => `<text x="${x}" y="${y}" font-size="${s}" fill="${w}" text-anchor="middle" letter-spacing="${sp}">${t}</text>`;
const kecil = (x, isi) => `<g transform="translate(${x * (1 - 0.653)} 0) scale(0.653)">${isi}</g>`; // label 4,08 : 1 = keliling : tinggi botol
const muka = (x) => kecil(x, `${gunung(x, 330, 1.05, "#1D7CC9", "#2C9B57")}${logo(x, 150, 1.12, "#0B4AA2", 'stroke="#fff" stroke-width="14" paint-order="stroke" stroke-linejoin="round"')}${T(x, 512, 40, "#fff", "AIR MINERAL", 6)}${T(x, 560, 25, "#CFEBFF", "ILUSTRASI", 4)}`);
const klasik = (x) => kecil(x, `${logo(x, 235, 1.35, "#0B4AA2")}${T(x, 400, 46, "#0B4AA2", "AIR MINUM", 10)}${T(x, 480, 30, "#C0392B", "ILUSTRASI", 6)}`);
const G = {
  label: [1600, 392, `<defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="#F4FBFF"/><stop offset=".5" stop-color="#9ED8F7"/><stop offset=".78" stop-color="#1673C6"/><stop offset="1" stop-color="#0B4AA2"/></linearGradient></defs><rect width="1600" height="392" fill="url(#g)"/><rect width="1600" height="12" fill="#0B4AA2"/>${muka(400)}${muka(1200)}`],
  klasik: [1600, 392, `<rect width="1600" height="392" fill="#F6F1E2"/><rect y="14" width="1600" height="17" fill="#0B4AA2"/><rect y="38" width="1600" height="6" fill="#3FA0DD"/><rect y="361" width="1600" height="17" fill="#0B4AA2"/><rect y="348" width="1600" height="6" fill="#3FA0DD"/>${klasik(400)}${klasik(1200)}`],
};
const b = await chromium.launch(); const p = await b.newPage();
for (const [n, [w, h, isi]] of Object.entries(G)) { await p.setViewportSize({ width: w, height: h }); await p.setContent(`${gaya}<svg width="${w}" height="${h}">${isi}</svg>`); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: d + n + ".png" }); }
await b.close();
