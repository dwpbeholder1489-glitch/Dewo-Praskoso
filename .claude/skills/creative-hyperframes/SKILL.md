---
name: creative-hyperframes
description: "Animasi HTML/CSS, overlay, title card dan komposisi video. Gunakan saat membuat adegan video yang membutuhkan teknik HyperFrames."
---

# HyperFrames — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/heygen-com/hyperframes
- Commit referensi: `3069f96df02f9edb341619387c39e9876accb265` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: Apache-2.0. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/heygen-com/hyperframes/blob/3069f96df02f9edb341619387c39e9876accb265/skills/hyperframes/SKILL.md

## Gunakan untuk
Animasi HTML/CSS, overlay, title card dan komposisi video.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh hyperframes` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Baca skill, references/format.md dan references/plugin-installation.md. Periksa CLI, izin, telemetry, akun, kuota dan lisensi sebelum menjalankan; jangan kirim usage beacon, login atau gunakan layanan berbayar tanpa persetujuan. Untuk workflow lokal, root index.html memuat komposisi dan timeline pause; set data-start/data-duration, seek deterministik, tanpa Date.now atau random tak berseed. Render aset HTML secara terisolasi dan masukkan ke Remotion bila cocok.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Jalankan pemeriksaan CLI hanya setelah persetujuan dan verifikasi versi; cek frame awal/akhir, font lokal, alpha, timing dan tidak ada network fetch saat render.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
