// Menggambar papan nama & poster (gambar ulang sendiri, bukan berkas logo resmi) → PNG untuk Blender.
import { createRequire } from "module"; import fs from "fs";
const { chromium } = createRequire(import.meta.url)(process.env.PW ?? "playwright");
const d = new URL("./tekstur/", import.meta.url).pathname;
const b64 = (p) => fs.readFileSync(p).toString("base64");
const gaya = `<style>*{margin:0}@font-face{font-family:Molle;font-style:italic;src:url(data:font/woff2;base64,${b64(d + "molle-latin-400-italic.woff2")})}@font-face{font-family:J;font-weight:800;src:url(data:font/woff2;base64,${b64(new URL("../../jualan-apa-ep02/public/fonts/plus-jakarta-sans-latin-800-normal.woff2", import.meta.url).pathname)})}</style>`;
const [M, B, K] = ["#D81828", "#0A66B2", "#FFCB1F"];
const lencana = (cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${s})">
<path d="M-372 -78Q0 -168 372 -78Q392 -72 392 -50V50Q392 72 372 78Q0 168 -372 78Q-392 72 -392 50V-50Q-392 -72 -372 -78Z" fill="#fff"/>
<path d="M-358 -66Q0 -150 358 -66Q376 -61 376 -44V44Q376 61 358 66Q0 150 -358 66Q-376 61 -376 44V-44Q-376 -61 -358 -66Z" fill="${M}"/>
<path d="M-340 -50Q0 -124 340 -50Q354 -46 354 -34V34Q354 46 340 50Q0 124 -340 50Q-354 46 -354 34V-34Q-354 -46 -340 -50Z" fill="#fff"/>
<g font-family="Molle" font-style="italic" font-size="146" fill="${B}" stroke="${B}" stroke-width="2"><text x="-322" y="42" textLength="248" lengthAdjust="spacingAndGlyphs">Ind</text><text x="-8" y="42" textLength="318" lengthAdjust="spacingAndGlyphs">maret</text></g>
<g fill="#fff" stroke="${M}" stroke-width="6"><circle cx="-42" cy="8" r="38"/><circle cx="-42" cy="8" r="27"/><circle cx="-42" cy="8" r="16"/></g></g>`;
const garis = (w, h) => `<rect width="${w}" height="${h}" fill="#fff"/><rect width="${w}" height="${h * 0.32}" fill="${M}"/><rect y="${h * 0.345}" width="${w}" height="${h * 0.31}" fill="${B}"/><rect y="${h * 0.68}" width="${w}" height="${h * 0.32}" fill="${K}"/>`;
const T = (x, y, s, w, t, a = "middle") => `<text x="${x}" y="${y}" font-family="J" font-weight="800" font-size="${s}" fill="${w}" text-anchor="${a}">${t}</text>`;
const G = {
  papan: [3200, 400, garis(3200, 400) + lencana(1600, 200, 1.42)],
  totem: [1000, 700, garis(1000, 700) + lencana(500, 350, 1.2)],
  promo: [600, 1500, `<rect width="600" height="1500" fill="${K}"/><path d="M0 0H600V520L0 660Z" fill="${M}"/>${T(300, 210, 138, "#fff", "PROMO")}${T(300, 400, 140, K, "HEMAT")}<circle cx="300" cy="930" r="215" fill="#fff"/>${T(300, 1032, 290, M, "%")}<rect y="1290" width="600" height="210" fill="${B}"/>${T(300, 1380, 52, "#fff", "ILUSTRASI")}${T(300, 1448, 38, "#CFE6FF", "bukan promo asli")}`],
  poster: [700, 1000, `<rect width="700" height="1000" fill="${B}"/><circle cx="350" cy="430" r="260" fill="${K}"/>${T(350, 400, 110, M, "MINUM")}${T(350, 520, 110, M, "DINGIN")}<rect y="780" width="700" height="220" fill="${M}"/>${T(350, 920, 96, "#fff", "SEGAR!")}`],
  dorong: [500, 200, `<rect width="500" height="200" rx="26" fill="${M}"/>${T(250, 135, 104, "#fff", "DORONG")}`],
  buka: [900, 260, `<rect width="900" height="260" fill="#fff"/><rect x="14" y="14" width="872" height="232" fill="${B}"/>${T(450, 172, 120, "#fff", "BUKA 24 JAM")}`],
};
// 64 kemasan rekaan (8 × 8, merek karangan) untuk isi rak
let acak = 11; const R = () => ((acak = (acak * 16807) % 2147483647) / 2147483647), P = (a) => a[Math.floor(R() * a.length)];
const NM = ["KRIUK", "LEZATI", "MIKRIT", "SUSUKU", "WANGI", "BUSA", "KOPIAH", "TEHJO", "GURIH", "MANISO", "SEGARO", "KINCLO", "ROTIKA", "CIKICIK", "NYAMI", "SARIO"];
const WR = [["#D62839", "#FFD23F", "#fff"], ["#0F6FB8", "#fff", "#FFD23F"], ["#1F9D55", "#FFF3C4", "#fff"], ["#F58A1F", "#7A1F1F", "#fff"], ["#6C3FB4", "#FFD6F0", "#fff"], ["#F7F3E8", "#D62839", "#1F2A44"], ["#FFCB1F", "#D62839", "#7A1F1F"], ["#12A3A8", "#fff", "#063B4A"], ["#E85D8E", "#fff", "#7A1040"], ["#2B2438", "#FFB02E", "#fff"]];
const kemasan = (i) => { const [a, b, c] = P(WR), n = NM[(i * 5 + Math.floor(R() * 3)) % 16], g = i % 4; const x = (i % 8) * 256, y = Math.floor(i / 8) * 256;
  const hias = [`<circle cx="128" cy="176" r="58" fill="${b}"/><circle cx="110" cy="166" r="20" fill="${a}" opacity=".5"/><circle cx="146" cy="186" r="15" fill="${a}" opacity=".6"/>`, `<path d="M0 130Q64 90 128 130T256 130V256H0Z" fill="${b}"/><path d="M0 160Q64 120 128 160T256 160V176Q192 200 128 176T0 176Z" fill="${a}" opacity=".6"/>`, `<path d="M60 236L96 130H160L196 236Z" fill="${b}"/><path d="M96 130Q128 96 160 130Z" fill="${c}"/>`, `${[0, 1, 2, 3, 4].map((q) => `<rect x="${q * 56 - 8}" y="120" width="28" height="136" fill="${b}" transform="skewX(-14) translate(40 0)"/>`).join("")}<circle cx="128" cy="186" r="42" fill="${c}"/>`][g];
  return `<svg x="${x}" y="${y}" width="256" height="256" viewBox="0 0 256 256"><rect width="256" height="256" fill="${a}"/>${hias}<rect y="0" width="256" height="16" fill="${b}"/><rect x="14" y="36" width="228" height="62" rx="12" fill="${c}"/><text x="128" y="83" font-family="J" font-weight="800" font-size="46" fill="${c === "#fff" ? a : b}" text-anchor="middle" textLength="${Math.min(206, n.length * 36)}" lengthAdjust="spacingAndGlyphs">${n}</text><rect x="196" y="222" width="46" height="24" fill="#fff"/>${[0, 1, 2, 3, 4, 5].map((q) => `<rect x="${200 + q * 7}" y="225" width="${2 + (q % 3)}" height="18" fill="#111"/>`).join("")}</svg>`; };
G.kemasan = [2048, 2048, Array.from({ length: 64 }, (_, i) => kemasan(i)).join("")];
G.harga = [2048, 64, `<rect width="2048" height="64" fill="${K}"/>` + Array.from({ length: 22 }, (_, i) => `<rect x="${i * 93 + 8}" y="7" width="70" height="50" fill="#fff"/><rect x="${i * 93 + 14}" y="14" width="58" height="8" fill="${M}"/><rect x="${i * 93 + 14}" y="28" width="${34 + (i % 4) * 6}" height="16" fill="#222"/>`).join("")];
["MINUMAN", "CAMILAN", "SABUN", "ES KRIM"].forEach((n, i) => (G["gantung" + i] = [700, 200, `<rect width="700" height="200" fill="${B}"/><rect y="160" width="700" height="40" fill="${K}"/>${T(350, 118, 96, "#fff", n)}`]));
G.galon = [1024, 256, Array.from({ length: 2 }, (_, i) => `<g transform="translate(${i * 512} 0)"><rect width="512" height="256" fill="#0F6FB8"/><path d="M0 150Q128 90 256 150T512 150V256H0Z" fill="#7FD3F0"/>${T(256, 120, 96, "#fff", "TIRTA")}${T(256, 210, 44, "#063B4A", "AIR MINUM 19 L")}</g>`).join("")];
G.jam = [300, 420, `<rect width="300" height="420" fill="#fff"/><rect width="300" height="90" fill="${M}"/>${T(150, 64, 54, "#fff", "INFO")}${[150, 200, 250, 300, 350].map((y, i) => `<rect x="34" y="${y}" width="${150 + ((i * 47) % 80)}" height="16" fill="#445"/>`).join("")}`];
G.warung = [1000, 210, `<rect width="1000" height="210" fill="#F5E6B8"/><rect x="10" y="10" width="980" height="190" fill="none" stroke="#B5402E" stroke-width="8"/>${T(500, 128, 104, "#B5402E", "WARUNG BERKAH")}${T(500, 178, 34, "#2E6B4A", "kopi · sembako · galon")}`];
G.pusat = [900, 204, `<rect width="900" height="204" fill="#0A66B2"/><rect x="9" y="9" width="882" height="186" fill="none" stroke="#fff" stroke-width="7"/>${T(450, 128, 76, "#fff", "PUSAT DISTRIBUSI")}`];
G.plat = [400, 160, `<rect width="400" height="160" fill="#15161C"/><rect x="8" y="8" width="384" height="144" fill="none" stroke="#fff" stroke-width="5"/>${T(200, 104, 84, "#fff", "LHO 03")}`];
const br = await chromium.launch(); const p = await br.newPage();
for (const [n, [w, h, isi]] of Object.entries(G)) { await p.setViewportSize({ width: w, height: h }); await p.setContent(`${gaya}<svg width="${w}" height="${h}">${isi}</svg>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); await p.screenshot({ path: `${d}${n}.png` }); }
await br.close();
