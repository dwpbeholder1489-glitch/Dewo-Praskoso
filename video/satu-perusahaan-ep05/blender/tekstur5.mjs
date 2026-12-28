// Papan toko dan marka Episode 05 → PNG. Semua digambar sendiri, nama toko umum (bukan merek).
import fs from "fs"; import { createRequire } from "module";
const { chromium } = createRequire(import.meta.url)(process.env.PW ?? "playwright");
const d = new URL("./tekstur/", import.meta.url).pathname, F = new URL("../public/fonts/", import.meta.url).pathname; const b64 = (p) => fs.readFileSync(p).toString("base64");
const gaya = `<style>*{margin:0}@font-face{font-family:J;font-weight:800;src:url(data:font/woff2;base64,${b64(F + "plus-jakarta-sans-latin-800-normal.woff2")})}@font-face{font-family:P;font-style:italic;src:url(data:font/woff2;base64,${b64(F + "playfair-display-latin-600-italic.woff2")})}</style>`;
const T = (x, y, s, w, t, f = "J", k = "") => `<text x="${x}" y="${y}" font-family="${f}" font-weight="${f === "J" ? 800 : 600}" font-style="${f === "P" ? "italic" : "normal"}" font-size="${s}" fill="${w}" text-anchor="middle" ${k}>${t}</text>`;
const P = (a, w, t, u, wu, f = "J", s = 170, hias = "") => [1400, 380, `<rect width="1400" height="380" fill="${a}"/>${hias}<rect x="14" y="14" width="1372" height="352" fill="none" stroke="${w}" stroke-width="9" opacity=".7"/>` + T(700, 205, s, w, t, f) + `<rect x="330" y="248" width="740" height="84" rx="42" fill="${wu}"/>` + T(700, 309, 56, a, u)];
const garis = (c) => Array.from({ length: 14 }, (_, i) => `<path d="M${i * 110 - 40} 380L${i * 110 + 60} 0h48L${i * 110 + 8} 380Z" fill="${c}" opacity=".18"/>`).join("");
const G = {
  geprek: P("#C6281E", "#FFE27A", "AYAM GEPREK", "PEDAS LEVEL 1 - 5", "#FFE27A", "J", 160, garis("#000")), kopi: P("#3B2417", "#F4DDB4", "Warung Kopi", "NGOPI DULU", "#F4DDB4", "P", 190), soto: P("#F2B21C", "#7A1E12", "SOTO &amp; SATE", "BUKA SAMPAI MALAM", "#7A1E12", "J", 165, garis("#fff")),
  bengkel: P("#14305C", "#FFFFFF", "BENGKEL MOTOR", "GANTI OLI · TAMBAL BAN", "#FFD23F", "J", 140), laundry: P("#1E8FC6", "#FFFFFF", "LAUNDRY", "KILOAN · SATUAN", "#FFFFFF", "J", 200, garis("#fff")), sembako: P("#1F6E4A", "#FFFFFF", "SEMBAKO", "GROSIR DAN ECERAN", "#FFD23F", "J", 200),
  fotokopi: P("#F4F1E8", "#1B1D24", "FOTOKOPI", "CETAK · JILID", "#C6281E", "J", 190), pulsa: P("#6A2C91", "#FFFFFF", "PULSA &amp; DATA", "SEMUA OPERATOR", "#FFD23F", "J", 165, garis("#fff")), salon: P("#D9477E", "#FFFFFF", "Salon Ayu", "POTONG RAMBUT", "#FFFFFF", "P", 200),
  tenda: [2000, 300, `<rect width="2000" height="300" fill="#FBF4DF"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 100}" width="50" height="300" fill="#D8322C"/>`).join("")}`], tendab: [2000, 300, `<rect width="2000" height="300" fill="#FBF4DF"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 100}" width="50" height="300" fill="#1E6FB8"/>`).join("")}`],
  spanduk: [2000, 360, `<rect width="2000" height="360" fill="#FFD23F"/><rect y="300" width="2000" height="60" fill="#C6281E"/>` + T(1000, 215, 175, "#1B1D24", "NASI GORENG GILA")],
  jendela: [600, 600, `<rect width="600" height="600" fill="#2C4A5E"/><path d="M0 420L420 0H600V60L60 600H0Z" fill="#6FA3BE" opacity=".6"/><path d="M0 0H190V600H0Z" fill="#E9E1CF" opacity=".85"/>${[30, 75, 120, 165].map((x) => `<rect x="${x}" width="9" height="600" fill="#B9AE95"/>`).join("")}<path d="M300 0V600M0 300H600" stroke="#F1EEE6" stroke-width="26"/><rect width="600" height="600" fill="none" stroke="#F1EEE6" stroke-width="44"/>`],
};
const b = await chromium.launch(); const p = await b.newPage();
for (const [n, [w, h, isi]] of Object.entries(G)) { await p.setViewportSize({ width: w, height: h }); await p.setContent(`${gaya}<svg width="${w}" height="${h}" style="display:block">${isi}</svg>`); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: d + n + ".png" }); }
await b.close(); console.log(Object.keys(G).length, "tekstur");
