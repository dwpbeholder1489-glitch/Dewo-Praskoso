---
name: creative-sakuga-vfx
description: "Impact burst, smoke puff, speed lines, slash, spring dan efek reaksi anime. Gunakan saat membuat adegan video yang membutuhkan teknik Sakuga VFX."
---

# Sakuga VFX — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/finktheartist/sakuga-vfx
- Commit referensi: `7528b254aad27dbb60273ad37961457139da6680` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: MIT. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/finktheartist/sakuga-vfx/blob/7528b254aad27dbb60273ad37961457139da6680/skills/sakuga-vfx/SKILL.md

## Gunakan untuk
Impact burst, smoke puff, speed lines, slash, spring dan efek reaksi anime.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh sakuga-vfx` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Baca SKILL.md, core.js, starter.html, look.mjs. Pilih beat anticipation, impact, follow-through, settle. Adaptasi Spring, burst, puff, slash atau lines ke adegan, bukan menyalin kontrol interaktif secara mentah. Core ini berfokus pada reaksi kontrol UI; untuk film, bake frame atau adaptasikan clock menjadi frame deterministik.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Tampilkan still sebelum hit, tepat saat hit, dan saat settle. Periksa bentuk, timing, tidak ada clipping dan flash berlebihan.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
