---
name: creative-motion-canvas
description: "Motion graphic, diagram, explainer, tipografi kinetik dan visualisasi data. Gunakan saat membuat adegan video yang membutuhkan teknik Motion Canvas."
---

# Motion Canvas — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/motion-canvas/motion-canvas
- Commit referensi: `7b91435c301d530351dcf5ebb91dd139c002e405` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: MIT. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/motion-canvas/motion-canvas/blob/7b91435c301d530351dcf5ebb91dd139c002e405/README.md

## Gunakan untuk
Motion graphic, diagram, explainer, tipografi kinetik dan visualisasi data.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh motion-canvas` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Baca dokumentasi upstream; gunakan proyek terisolasi dengan versi package @motion-canvas/core dan @motion-canvas/2d yang kompatibel. Bangun scene makeScene2D, signals, tween dan generator timeline. Render sebagai aset video atau frame untuk komposisi Remotion, bukan mengganti editor utama.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Uji nilai data, timing, easing, teks dan frame akhir; cek alpha channel bila overlay dibutuhkan.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
