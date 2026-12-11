---
name: creative-manim
description: "Animasi matematika, diagram, grafik, rumus dan visualisasi edukasi. Gunakan saat membuat adegan video yang membutuhkan teknik Manim."
---

# Manim — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/ManimCommunity/manim
- Commit referensi: `637c86fd63af247eee6adde55fb9280a8e2ac422` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: MIT. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/ManimCommunity/manim/blob/637c86fd63af247eee6adde55fb9280a8e2ac422/README.md

## Gunakan untuk
Animasi matematika, diagram, grafik, rumus dan visualisasi edukasi.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh manim` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Gunakan environment Python terisolasi; cek dependensi Cairo/Pango/FFmpeg dan LaTeX hanya bila diperlukan. Buat Scene dengan objek, label dan Transform/Create; tentukan waktu eksplisit. Render preview rendah (misalnya manim -ql scene.py NamaScene setelah instalasi diverifikasi), lalu impor hasil ke Remotion.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Cocokkan nilai dan rumus dengan naskah; cek label tidak tumpang tindih, durasi, resolusi dan transparansi jika dipakai sebagai overlay.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
