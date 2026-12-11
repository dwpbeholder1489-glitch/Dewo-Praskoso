#!/usr/bin/env node
// rekam-kanvas.mjs — merekam halaman web beranimasi (canvas/WebGL) menjadi video, FRAME DEMI FRAME.
//
// Waktu halaman diganti jam palsu: requestAnimationFrame, performance.now, Date.now, setTimeout/setInterval
// hanya maju saat alat ini memajukannya, dan Math.random diberi benih tetap. Hasilnya mulus (tidak ada frame
// yang terlewat walau komputer lambat) dan SAMA PERSIS bila dijalankan ulang dengan benih yang sama.
//
//   node alat/rekam-kanvas.mjs <file.html|url> --out out/efek.mp4 [opsi]
//
// Opsi:
//   --fps 30          frame per detik video
//   --durasi 4        panjang video (detik)
//   --lebar 1080      lebar halaman (px)        --tinggi 1920   tinggi halaman (px)
//   --skala 1         kali piksel layar: --lebar 540 --tinggi 960 --skala 2 = video 1080x1920 dengan ukuran efek 2x
//   --sub 0           langkah animasi per frame (0 = otomatis: cukup agar tiap langkah ≤ 1/60 dtk)
//   --benih 1         benih Math.random
//   --transparan      latar transparan → .webm (VP9 + alpha) atau .mov (ProRes 4444) untuk ditumpuk di Remotion/CapCut
//   --pilih "css"     rekam elemen ini saja (bawaan: seluruh halaman)
//   --aksi "1.2:js"   jalankan js saat detik 1.2 (boleh diulang). Contoh: --aksi "0.5:efek.don(540,900)"
//   --frames dir      simpan juga PNG per frame di folder ini
// Butuh: Playwright + Chromium (sudah ada di sesi cloud), ffmpeg.
import { createRequire } from 'node:module';
import { mkdtempSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';

// Playwright dicari lewat require (NODE_PATH / folder global), karena import ESM tidak membaca NODE_PATH.
const { chromium } = createRequire(import.meta.url)('playwright');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const has = (n) => args.includes('--' + n);
const src = args.find((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--') && args[i - 1] !== '--transparan'));
if (!src) { console.error('pakai: node alat/rekam-kanvas.mjs <file.html|url> --out out/efek.mp4 [--durasi 4 --fps 30 --transparan --aksi "t:js"]'); process.exit(2); }
const fps = +opt('fps', 30), dur = +opt('durasi', 4), W = +opt('lebar', 1080), H = +opt('tinggi', 1920), seed = +opt('benih', 1);
const scale = +opt('skala', 1), out = resolve(opt('out', 'out/rekaman.mp4')), alpha = has('transparan'), pick = opt('pilih', '');
const frameMs = 1000 / fps, sub = +opt('sub', 0) || Math.max(1, Math.ceil(frameMs / (1000 / 60) - 1e-9)), N = Math.round(dur * fps);
const acts = args.flatMap((a, i) => (a === '--aksi' ? [args[i + 1]] : [])).map((v) => ({ t: parseFloat(v), js: v.slice(v.indexOf(':') + 1), done: false })).sort((a, b) => a.t - b.t);
const qi = src.search(/[?#]/), url = /^https?:|^file:/.test(src) ? src : pathToFileURL(resolve(qi < 0 ? src : src.slice(0, qi))).href + (qi < 0 ? '' : src.slice(qi));
const keep = opt('frames', ''), dir = keep ? resolve(keep) : mkdtempSync(join(tmpdir(), 'rekam-'));
mkdirSync(dir, { recursive: true }); mkdirSync(dirname(out), { recursive: true });

// Jam palsu: dipasang sebelum skrip halaman mana pun berjalan.
const clock = (SEED) => {
  let t = 0, s = SEED >>> 0, rid = 0, tid = 0; const T0 = 1767225600000;
  Math.random = () => { s = (s + 0x6D2B79F5) | 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const RD = Date; Date = class extends RD { constructor(...a) { a.length ? super(...a) : super(T0 + t); } static now() { return T0 + t; } };
  performance.now = () => t;
  const raf = new Map(), timers = new Map();
  window.requestAnimationFrame = (cb) => { raf.set(++rid, cb); return rid; };
  window.cancelAnimationFrame = (i) => raf.delete(i);
  window.setTimeout = (cb, ms = 0, ...a) => { timers.set(++tid, { at: t + Math.max(0, +ms || 0), cb, a, every: 0 }); return tid; };
  window.setInterval = (cb, ms = 0, ...a) => { const e = Math.max(1, +ms || 0); timers.set(++tid, { at: t + e, cb, a, every: e }); return tid; };
  window.clearTimeout = window.clearInterval = (i) => timers.delete(i);
  window.__maju = (ms) => {
    const end = t + ms;
    for (;;) { // jalankan timer yang jatuh tempo, berurutan
      let next = null; for (const [i, x] of timers) if (x.at <= end && (!next || x.at < next[1].at)) next = [i, x];
      if (!next) break; const [i, x] = next; t = Math.max(t, x.at);
      if (x.every) x.at += x.every; else timers.delete(i);
      try { typeof x.cb === 'function' ? x.cb(...x.a) : eval(x.cb); } catch (e) { console.error(e); }
    }
    t = end; const cbs = [...raf.values()]; raf.clear();
    for (const cb of cbs) { try { cb(t); } catch (e) { console.error(e); } }
  };
};

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: scale });
const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.addInitScript(clock, seed);
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts && document.fonts.ready);
const target = pick ? page.locator(pick).first() : page;
const shot = (p) => (pick ? target.screenshot({ path: p, omitBackground: alpha }) : page.screenshot({ path: p, omitBackground: alpha }));

const t0 = Date.now();
for (let f = 0; f < N; f++) {
  const now = f / fps;
  for (const a of acts) if (!a.done && a.t <= now + 1e-9) { a.done = true; await page.evaluate(a.js); }
  await shot(join(dir, `f${String(f).padStart(5, '0')}.png`));
  for (let k = 0; k < sub; k++) await page.evaluate((ms) => window.__maju(ms), frameMs / sub);
}
await browser.close();

const enc = out.endsWith('.webm') ? ['-c:v', 'libvpx-vp9', '-pix_fmt', alpha ? 'yuva420p' : 'yuv420p', '-b:v', '0', '-crf', '28']
  : out.endsWith('.mov') ? ['-c:v', 'prores_ks', '-profile:v', '4', '-pix_fmt', alpha ? 'yuva444p10le' : 'yuv422p10le']
  : out.endsWith('.gif') ? ['-vf', 'split[a][b];[a]palettegen[p];[b][p]paletteuse']
  : ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18'];
if (alpha && out.endsWith('.mp4')) console.error('PERINGATAN: MP4 tidak menyimpan transparansi; pakai .webm atau .mov');
const r = spawnSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(dir, 'f%05d.png'), ...enc, out], { stdio: 'inherit' });
if (!keep) rmSync(dir, { recursive: true, force: true });
if (errors.length) console.error('Galat di halaman:\n  ' + [...new Set(errors)].slice(0, 8).join('\n  '));
console.log(`${r.status === 0 ? 'SELESAI' : 'GAGAL'} ${out} · ${N} frame ${W * scale}x${H * scale} @${fps}fps · ${sub} langkah/frame · benih ${seed} · ${((Date.now() - t0) / 1000).toFixed(1)} dtk`);
process.exit(r.status === 0 && existsSync(out) ? 0 : 1);
