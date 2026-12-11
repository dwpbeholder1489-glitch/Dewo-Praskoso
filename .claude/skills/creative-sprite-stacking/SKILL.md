---
name: creative-sprite-stacking
description: "Pixel art 2.5D, rotasi objek dan turntable. Gunakan saat membuat adegan video yang membutuhkan teknik Sprite Stacking."
---

# Sprite Stacking — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/danielwh2/sprite-stacking
- Commit referensi: `9cdad390731c235c1fab6f743f5e1c0d6647e23d` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: MIT. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/danielwh2/sprite-stacking/blob/9cdad390731c235c1fab6f743f5e1c0d6647e23d/skills/sprite-stacking/SKILL.md

## Gunakan untuk
Pixel art 2.5D, rotasi objek dan turntable.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh sprite-stacking` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Baca SKILL.md, references/engines.md dan skrip views_to_slices.py/articulate.py. Siapkan strip irisan PNG atau gambar top, side, front, back dengan skala sama. Uji irisan dalam viewer upstream sebelum digunakan. Gambar slice dari bawah ke atas dengan rotasi sama, pitch dan elevasi tetap; gunakan nearest-neighbor dan integer scale.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Render 0°, 90°, 180°, 270° dan putaran penuh; cek siluet, pivot, kaki/roda yang menapak, tidak ada blur.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
