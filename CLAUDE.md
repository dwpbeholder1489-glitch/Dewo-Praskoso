# Studio Animasi — catatan untuk Claude

Repo pribadi Dewo untuk membuat **animasi/video berbasis kode** dengan Remotion (React → MP4). Tidak berhubungan dengan PRASARA.
Pemilik bekerja dari HP: semua penjelasan & instruksi dalam Bahasa Indonesia sederhana, langkah yang bisa diikuti dari HP.

## Skill
- Skill resmi Remotion ada di `.claude/skills/remotion-*` (sumber: github.com/remotion-dev/skills, versi 4.0.548, disalin 5 Des 2026). Mulai dari `remotion-best-practices` bila ragu.
- Skill **Peta** (`remotion-maps`: Mapbox/MapTiler/Cesium) SENGAJA tidak dipasang karena butuh kunci API pihak ketiga. Tautan ke `remotion-maps` di skill lain memang tidak ada berkasnya; pasang dulu (`npx skills add remotion-dev/skills`) bila pemilik meminta animasi peta.
- Perbarui skill hanya atas permintaan pemilik (lihat `remotion-upgrade`), lalu baca ulang isinya sebelum commit.

## Cara kerja
- Satu video = satu folder proyek di `video/<nama>` (dibuat dengan `remotion-create`). Jangan campur aset antar proyek.
- Sesi ini berjalan di cloud tanpa browser untuk pemilik: Remotion Studio tidak bisa dibuka pemilik. Untuk pratinjau, render **gambar diam** (`npx remotion still`) atau beberapa frame, kirim ke pemilik, baru render MP4 bila pemilik meminta.
- Render: ikuti `remotion-render`. Bila browser bawaan Remotion gagal diunduh karena jaringan, laporkan dulu ke pemilik; pemakaian Chromium lain (`/opt/pw-browsers/chromium` lewat `--browser-executable`) hanya dengan persetujuan pemilik.
- Hasil render (`out/`, `*.mp4`) jangan di-commit kecuali pemilik meminta (ukuran besar). Kirim ke pemilik sebagai berkas.
- Jangan memakai aset (musik, gambar, font, logo) milik orang lain tanpa lisensi jelas; sebutkan sumber setiap aset.

## Lisensi Remotion
Gratis untuk perorangan dan perusahaan sampai 3 orang; di atas itu perlu lisensi perusahaan. Ketentuan bisa berubah — cek `remotion-license` sebelum dipakai untuk usaha/klien.
