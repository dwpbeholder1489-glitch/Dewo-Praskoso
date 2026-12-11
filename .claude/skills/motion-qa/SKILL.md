---
name: motion-qa
description: Review motion graphics and animation before final render. Use for Remotion, Blender, or HTML/Canvas drafts when checking framing, timing, camera movement, transitions, captions, or loops.
---

# Motion QA

1. Baca brief dan catat durasi, rasio, FPS, serta penanda narasi atau musik dari proyek. Periksa apakah ada gerak lambat, jeda, atau gambar diam yang disengaja.
2. Buat lembar pratinjau berisi satu frame per adegan (adegan 3D: pakai lembar kontak dari skill `sinematografi` bila sudah ada). Tambahkan frame sebelum, saat, dan sesudah potongan kamera atau perubahan penting. Periksa komposisi, keterbacaan teks, area aman, arah pandang, dan kesinambungan posisi. Prioritaskan koreksi yang terlihat dari gambar diam.
3. Render draf dengan alat proyek. Pertahankan rasio dan FPS sumber, serta gunakan resolusi setengah untuk draf. Untuk Remotion, pilih komposisi yang sama dengan ekspor final dan gunakan `--scale=0.5`. Untuk Blender, gunakan persentase resolusi 50%. Utamakan potongan yang sedang diperiksa jika render penuh mahal. Simpan hasil QA di lokasi output proyek.
4. Putar draf dengan suara jika tersedia. Periksa awal dan akhir perpindahan kamera, garis pandang antarshot, jeda yang tidak disengaja, serta sinkronisasi subtitle dan efek suara. Untuk pemeriksaan freeze, jalankan:

   ```bash
   ffmpeg -hide_banner -i qa/draft.mp4 -vf 'freezedetect=n=-60dB:d=0.5' -map 0:v:0 -an -f null -
   ```

   Baca pesan `freeze_start` dan `freeze_end`. Cocokkan waktunya dengan jadwal adegan sebelum mencatat masalah. Seri TOKO SUBUR & TERNYATA ADA ALASANNYA sengaja memakai gambar diam selama satu kalimat narasi: freeze yang lamanya sama dengan satu adegan/kalimat bukan masalah. Yang perlu dicatat: freeze di tengah gerak kamera/transisi, atau lebih lama dari kalimatnya.

5. Untuk loop, periksa sambungan akhir ke awal saat diputar berulang. Bandingkan perubahan posisi, cahaya, dan kecepatan di sambungan dengan perubahan antarframe di sekitarnya.
6. Ringkas maksimal 10 baris. Cantumkan waktu atau frame, masalah, dan koreksi. Tandai bagian yang baru diperiksa lewat gambar diam jika draf gerak belum tersedia. Jalankan ekspor final jika diminta melalui alur render proyek.

Lihat [daftar alat motion](references.md) jika perlu memilih teknik untuk koreksi atau adegan baru.

Diadaptasi dari [Fable 5.2 Motion Studio oleh woodxbt](https://x.com/i/article/2130682006224752640).
