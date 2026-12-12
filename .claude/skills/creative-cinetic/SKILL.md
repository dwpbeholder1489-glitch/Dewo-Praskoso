---
name: creative-cinetic
description: "Video sinematik, launch film, kinetic typography dan motion design. Gunakan saat membuat adegan video yang membutuhkan teknik Cinetic."
---

# Cinetic — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/Leonxlnx/cinetic
- Commit referensi: `95252313ff821e8c450455e13bdf013acb557369` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: MIT. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/Leonxlnx/cinetic/blob/95252313ff821e8c450455e13bdf013acb557369/skills/cinetic/SKILL.md

## Gunakan untuk
Video sinematik, launch film, kinetic typography dan motion design.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh cinetic` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Baca skill serta references/film-grammar.md; tinjau kit/package.json (Node 22+, FFmpeg 6+, Remotion 4 menurut upstream). Tetapkan cerita, beat, satu dunia visual, transisi carried-object dan payoff. Ambil komponen yang diperlukan saja; jangan impor logo, musik atau footage tanpa lisensi terpisah. Pertahankan proyek Remotion yang sudah ada.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Uji continuity antar cut, hierarki teks, safe area, cue narasi, dan still 540x960 sebelum render final.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
