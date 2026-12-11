---
name: creative-motion-styles
description: "Referensi 15 gaya motion design dan eksperimen visual. Gunakan saat membuat adegan video yang membutuhkan teknik MG Styles 15."
---

# MG Styles 15 — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/Vincentwei1021/mg-styles-15
- Commit referensi: `16afcb761f071b735852cdbb7de1231239123766` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: MIT. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/Vincentwei1021/mg-styles-15/blob/16afcb761f071b735852cdbb7de1231239123766/README.md

## Gunakan untuk
Referensi 15 gaya motion design dan eksperimen visual.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh motion-styles` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Baca panduan upstream dan tinjau skrip sebelum mengeksekusinya. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Baca katalog dan contoh kode upstream; ini kumpulan contoh, bukan satu engine terpasang. Pilih satu gaya yang sesuai brief dan identifikasi komposisi, tipografi, easing, warna serta struktur transisinya. Implementasikan ulang dengan Remotion tanpa menyalin aset tak berlisensi; jangan mengasumsikan seluruh gaya butuh AI.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Bandingkan still awal/tengah/akhir dengan brief; pastikan teks terbaca dan gaya konsisten tanpa meniru merek atau aset pihak ketiga.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
