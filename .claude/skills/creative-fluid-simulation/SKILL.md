---
name: creative-fluid-simulation
description: "Asap, tinta, cairan, aliran warna dan latar abstrak. Gunakan saat membuat adegan video yang membutuhkan teknik WebGL Fluid Simulation."
---

# WebGL Fluid Simulation — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/PavelDoGreat/WebGL-Fluid-Simulation
- Commit referensi: `a2d292931f19d9b3b9f564e23e6c32729d2121c3` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: MIT. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/a2d292931f19d9b3b9f564e23e6c32729d2121c3/README.md

## Gunakan untuk
Asap, tinta, cairan, aliran warna dan latar abstrak.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh fluid-simulation` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Baca konfigurasi simulasi WebGL dan periksa GPU/headless. Buat input yang eksplisit: palet, posisi injeksi dye, kecepatan, radius, durasi. Gunakan fixed timestep dan seed tetap, bukan mouse real-time. Simulasikan dari frame 0 dan bake PNG sequence jika seek acak tidak stabil.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Cek bahwa frame yang dirender dua kali identik; uji tanpa GPU dan sediakan fallback SVG/PNG bila WebGL gagal.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
