// Memotret halaman PRASARA (harness) dengan Chromium bawaan sesi: 390×844, deviceScaleFactor 2.
// Semua permintaan selain localhost diblokir → tidak ada login/akses data sungguhan.
// Pakai: node potret.mjs /barang [/kas ...]  → hasil di mentah/<nama>.png (+ catatan panggilan di mentah/<nama>.json)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const here = path.dirname(fileURLToPath(import.meta.url));
const KH = process.env.KOS_HUNIAN || path.resolve(here, '../../../../kos-hunian');
const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = path.join(here, 'mentah');
fs.mkdirSync(OUT, { recursive: true });

const MIME = { '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.json': 'application/json' };
const html = `<!doctype html><html lang="id" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="/dist/masuk.css"></head><body><div id="root"></div><script type="module" src="/dist/masuk.js"></script></body></html>`;
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const tries = u.startsWith('/dist/') ? [path.join(here, u)] : [path.join(KH, 'public', u)];
  for (const f of tries) if (fs.existsSync(f) && fs.statSync(f).isFile()) { res.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); return fs.createReadStream(f).pipe(res); }
  if (u.startsWith('/api/')) { res.writeHead(404, { 'content-type': 'application/json' }); return res.end('{"error":"harness"}'); }
  res.writeHead(200, { 'content-type': 'text/html' }); res.end(html);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'id-ID', timezoneId: 'Asia/Jakarta', colorScheme: 'light', serviceWorkers: 'block' });
await ctx.route('**/*', (r) => (new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()));
const args = process.argv.slice(2);
const full = args.includes('--penuh');
for (const arg of args.filter((a) => a.startsWith('/'))) {
  const [p, gulir] = arg.split('#');
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message + ' ' + (e.stack||'').split('\n').slice(1,4).join(' | ')));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 300)); });
  await page.goto(`http://127.0.0.1:${port}${p}`);
  await page.waitForTimeout(2500);
  if (gulir) { await page.evaluate((y) => window.scrollTo(0, y), Number(gulir)); await page.waitForTimeout(600); }
  const name = (p.replace(/^\//, '').replace(/[/?=&]/g, '_') || 'beranda') + (gulir ? '_y' + gulir : '');
  await page.screenshot({ path: path.join(OUT, name + '.png'), fullPage: full });
  const calls = await page.evaluate(() => window.__PANGGILAN__ || []);
  const merek = await page.evaluate(() => { const t = document.body.innerText; const m = t.match(/.{0,30}prasara.{0,30}/gi); return [m, document.querySelectorAll('.logomark').length, [...document.querySelectorAll('.logomark')].filter((e) => e.getBoundingClientRect().width > 0).length]; });
  if (merek[0] || merek[2]) errs.push('MEREK TERLIHAT: ' + JSON.stringify(merek));
  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]);
  fs.writeFileSync(path.join(OUT, name + '.json'), JSON.stringify({ errs, scroll: sw, calls }, null, 1));
  console.log(p, '→', name + '.png', 'scroll', sw.join('×'), 'galat', errs.length, 'panggilan', calls.length);
  for (const e of errs.slice(0, 8)) console.log('   ', e);
  await page.close();
}
await browser.close();
server.close();
