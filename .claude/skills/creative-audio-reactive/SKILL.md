---
name: creative-audio-reactive
description: "Visual synth, waveform, beat dan pola audiovisual. Gunakan saat membuat adegan video yang membutuhkan teknik Hydra."
---

# Hydra — Studio Animasi Dewo

Skill lokal integrasi, ditulis khusus untuk workflow Remotion repo ini; bukan salinan atau instalasi penuh upstream.

## Sumber dan lisensi
- Upstream: https://github.com/hydra-synth/hydra
- Commit referensi: `523e0feaf3f49899b759ce0e7afabe0114ddfe2b` (diperiksa 11 Desember 2026).
- Lisensi repositori terdeteksi: AGPL-3.0. Periksa LICENSE, NOTICE, aset dan dependensi sebelum menyalin kode atau mendistribusikan hasil.
- Panduan: https://github.com/hydra-synth/hydra/blob/523e0feaf3f49899b759ce0e7afabe0114ddfe2b/README.md

## Gunakan untuk
Visual synth, waveform, beat dan pola audiovisual.

## Alur kerja
1. Baca CLAUDE.md, skill Remotion terkait, dan resep seri video jika ada. Tulis brief, fps, durasi, aspek rasio dan timecode narasi; gunakan aset lokal berizin.
2. Bila perlu kode asli, jalankan dari root repo `bash tools/creative-skills/fetch-source.sh audio-reactive` untuk mengambil sumber commit yang dipatok ke direktori cache eksternal (memerlukan jaringan; tidak memasang dependensi). Jangan jalankan perintah tersebut sebelum ada persetujuan lisensi pemilik. Jangan mengganti versi dependency proyek lama atau menginstal layanan/API berbayar tanpa izin.
3. Hydra hanya referensi sampai pemilik menyetujui penggunaan AGPL setelah menilai kewajiban lisensinya. Default: gunakan sfx/gen.py atau audio berlisensi lokal, analisis envelope/FFT offline, lalu animasikan parameter visual per frame dengan Remotion/Canvas. Jangan mengunduh atau memasukkan Hydra ke proyek tanpa persetujuan.
4. Simpan kode/komposisi baru di `video/<nama-proyek>/`. Jadikan waktu frame/fps sebagai clock utama; gunakan still atau image sequence/MP4 lokal sebagai input Remotion jika engine tidak bisa seek dengan deterministik. Dokumentasikan sumber, lisensi, perintah dan pengaturan pada README proyek.
5. Render still pada beat penting untuk diperiksa pemilik; gunakan SFX buatan studio dan cue narasi. Render video final hanya jika diminta. Jangan commit output MP4 besar.

## Pemeriksaan wajib
Periksa sinkron beat dengan cue sheet, tidak ada microphone permission, dan hasil tetap sama saat dirender ulang.

Status awal: panduan lokal tersedia; dependensi, integrasi engine, dan render belum diuji. Laporkan kegagalan dan gunakan fallback yang telah diuji, bukan hasil mock atau klaim sukses.
