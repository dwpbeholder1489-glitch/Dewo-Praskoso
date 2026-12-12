---
name: creative-babylon-3d
description: "Scene 3D, kamera, pencahayaan, material dan animasi objek. Gunakan saat membuat adegan video yang membutuhkan teknik Babylon.js."
---

# Babylon.js — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/BabylonJS/Babylon.js
- Commit referensi: `2c3be5fdd7b47864b5ac148acca262d921c07065` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: Apache-2.0. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/BabylonJS/Babylon.js/blob/2c3be5fdd7b47864b5ac148acca262d921c07065/readme.md

## Gunakan untuk
Scene 3D, kamera, pencahayaan, material dan animasi objek.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh babylon-3d` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Pilih Babylon hanya jika proyek membutuhkan fiturnya; jangan memasang bersama Three.js tanpa alasan. Periksa @babylonjs/core dan loader GLTF yang kompatibel. Tentukan kamera, lighting, material, animation groups dan waktu eksplisit; uji WebGL headless sebelum bake frame. Lepaskan engine dan scene setelah render.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Uji loading aset lokal, clipping kamera, warna, bayangan, fixed timestep dan disposal; cek fallback Blender.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
