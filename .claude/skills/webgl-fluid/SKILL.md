---
name: webgl-fluid
description: Membuat klip asap, uap, kabut, atau tinta berwarna yang bergerak realistis (simulasi fluida WebGL) untuk video seri — latar penuh atau lapisan transparan. Pakai saat butuh uap kopi, asap mesin, semburan warna merek, atau transisi tinta di video Dewo-Praskoso.
---

# WebGL Fluid untuk video

`vendor/script.js` + `vendor/LICENSE` = salinan asli [PavelDoGreat/WebGL-Fluid-Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation)
versi `a2d2929` (12 Nov 2024), **MIT © 2017 Pavel Dobryakov** — jangan diubah. `fluida.html` (tambahan kita) memuatnya,
mengganti Google Analytics & panel dat.GUI dengan tiruan kosong, membuang percikan acak awal, dan memberi fungsi `fluida.*`.
Rekam dengan `alat/rekam-kanvas.mjs` (jam palsu → setiap frame dihitung, hasil sama persis tiap kali).

## Cara cepat

```sh
# Uap kopi naik, latar hijau tua, 9:16
node alat/rekam-kanvas.mjs ".claude/skills/webgl-fluid/fluida.html?adegan=uap&latar=%23064E3B" \
  --lebar 540 --tinggi 960 --skala 2 --durasi 4 --out out/uap.mp4

# Tinta warna PRASARA, TRANSPARAN untuk ditumpuk
node alat/rekam-kanvas.mjs ".claude/skills/webgl-fluid/fluida.html?adegan=tinta&transparan=1" \
  --lebar 540 --tinggi 960 --skala 2 --durasi 4 --transparan --out out/tinta.webm

# Semprotan sendiri
node alat/rekam-kanvas.mjs ".claude/skills/webgl-fluid/fluida.html?latar=%23F7FAF8" --lebar 540 --tinggi 960 --skala 2 \
  --durasi 3 --aksi "0.2:fluida.ledak(0.5,0.4,'#15803D',10,1.2,1100)" --out out/ledak.mp4
```

## Fungsi

Posisi `x, y` = 0..1 dari **kiri-atas**. Warna hex.

- `fluida.semprot(x, y, dx, dy, warna, kuat, radius)` — satu semprotan. `dx/dy` dorongan (±300 pelan, ±1000 kencang; `dy` negatif = naik). `kuat` 0.15 tipis … 1.5 pekat.
- `fluida.ledak(x, y, warna, n, kuat, gaya)` — semburan ke segala arah.
- `fluida.kepul(x, y, warna, kuat)` — satu kepulan naik; panggil dengan `setInterval` untuk aliran uap/asap.
- `fluida.reset()`, `fluida.config` (nama kunci = `config` di `vendor/script.js`, mis. `CURL` pusaran, `DENSITY_DISSIPATION` cepat hilangnya tinta).
- `?cfg={"CURL":30,"BLOOM":true}` mengubah setelan dari URL. Bawaan kita: tanpa bloom/sunrays/warna acak (lebih tenang dari demo aslinya).

## Batas & catatan (diuji 11 Des 2026)

- Di sesi cloud WebGL berjalan di CPU (SwiftShader): **±10 dtk per detik video** pada 1080×1920. Coba gerak dulu di ukuran kecil (`--lebar 270 --tinggi 480 --skala 2`), render penuh terakhir.
- Benih sama → MD5 video sama (diuji dua kali). Hasil di GPU lain bisa sedikit beda piksel.
- Muncul pesan "Failed to load resource" = tekstur dithering `LDR_LLL1_0.png` yang sengaja tidak disalin (lisensinya belum diperiksa); tanpanya simulasi tetap jalan, hanya gradasi gelap sedikit lebih berpita.
- Ini simulasi, bukan gambar: bentuknya tidak bisa diatur persis. Untuk asap bergaya gambar/anime pakai `sakuga-vfx` (`efek.asap`).
- Periksa dengan `motion-qa` sebelum render final.
