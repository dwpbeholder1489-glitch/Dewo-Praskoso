---
name: creative-three-3d
description: "Model 3D, kamera, objek, pencahayaan, material dan animasi. Gunakan saat membuat adegan video yang membutuhkan teknik Three.js."
---

# Three.js — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/mrdoob/three.js
- Commit referensi: `ab9d9c0d294a0c6dcd615af0fa552e56b60fc717` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: MIT. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/mrdoob/three.js/blob/ab9d9c0d294a0c6dcd615af0fa552e56b60fc717/README.md

## Gunakan untuk
Model 3D, kamera, objek, pencahayaan, material dan animasi.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh three-3d` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Baca skill lokal 3d-animation-studio dan aturan Blender di CLAUDE.md terlebih dahulu. Pilih Three.js atau React Three Fiber jika cocok dengan Remotion; cocokkan versi paket. Bangun scene/camera/light, gunakan waktu frame/fps untuk posisi dan mixer, set ukuran render, dan bersihkan GPU resources. Pakai Blender sebagai fallback bila headless WebGL tidak stabil.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Uji frame acak, material, tone mapping, rasio kamera, bayangan dan transparansi; jangan klaim model manusia realistis tanpa preview.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
