---
name: creative-line-art-animation
description: "Ilustrasi tinta SVG, tokoh berjalan, lingkungan dan adegan hand-drawn. Gunakan saat membuat adegan video yang membutuhkan teknik Line Art Animation."
---

# Line Art Animation — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/JDhruv14/line-art-animation
- Commit referensi: `f9be468823ce9efa763be038dca1a90077d2404e` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: MIT. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/JDhruv14/line-art-animation/blob/f9be468823ce9efa763be038dca1a90077d2404e/skills/line-art-animation/SKILL.md

## Gunakan untuk
Ilustrasi tinta SVG, tokoh berjalan, lingkungan dan adegan hand-drawn.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh line-art-animation` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Baca references/style.md, references/motion.md dan examples/walker atau village di root upstream. Gunakan library TypeScript setelah menilai dependensi. Tetapkan stroke, proporsi, paper color, pose, gait dan contact point; gunakan key poses dan timing berbasis frame. Jangan mengandalkan sine bebas untuk gerak berjalan.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Periksa pose utama dan kontak kaki, ketebalan garis, identitas karakter, dan hasil SVG pada resolusi final.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
