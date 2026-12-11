# Contoh anidoodle — "Kopi pagi di warung"

Contoh pertama skill `anidoodle` (dibuat 11 Des 2026). Gambar pensil warna yang **menggambar dirinya sendiri** dalam 10 detik: kertas kosong → garis bantu → dinding → meja kayu → kopi → pisang goreng → lapis kedua → gelap → garis tepi → uap. Selesai di detik 8,5, lalu gambar jadi ditahan 1,5 detik.

- Sumber: `kopi-warung.ts` (satu file; semua coretan dihitung dari kode, tanpa gambar/aset luar).
- Hasil akhir: `hasil-akhir.jpg`.
- Tanpa suara. Skill anidoodle mewajibkan **bertanya ke pemilik dulu** sebelum membuat musik.

## Cara menjalankan ulang

```bash
SK=.claude/skills/anidoodle/engine
node $SK/tools/scaffold.mjs /tmp/ad --film contoh --format 1x1 --duration 10
cp video/contoh-anidoodle/kopi-warung.ts /tmp/ad/src/canvas-core/contoh.ts
cd /tmp/ad && npm install          # JANGAN `npx playwright-core install`: Chromium sesi cloud (/opt/pw-browsers) terdeteksi otomatis
node tools/still.mjs contoh --frame 299 --out out/akhir.png
node tools/render.mjs contoh --out out/contoh.mp4 --poster-frame 299   # ±26 detik di sesi cloud
node tools/gate.mjs contoh          # pemeriksaan bawaan; hasil 11 Des: PASS 14/14
```

Versi 9:16 dibuat dengan ffmpeg: video 1:1 ditempel di tengah kanvas 1080×1920 + judul (`pad` + `drawtext`).

## Catatan
- Mesin replay pensil warna (`colouredPencilKit`) memetakan kanvas desain persegi ke ukuran film, jadi gaya ini dibuat 1:1 lalu ditempel ke 9:16 (kalau langsung 9:16, gambar ikut melar).
- Tanpa merek asli: gelas belimbing, kopi, pisang goreng generik.
