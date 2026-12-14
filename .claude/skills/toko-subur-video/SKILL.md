---
name: toko-subur-video
description: Resep seri video edukasi TOKO SUBUR — nama seri sekarang "Di Balik Sebuah Bisnis" (Ep02, Ep04; ±3 menit, 6 bagian, penutup hitam "Komen PRASARA"), dengan format lama "Bagaimana & Mengapa?" (Ep01 versi pertama; ±90 dtk, 9 adegan, layar asli PRASARA). Vertikal 1080×1920, Remotion + Blender 3D, narasi suara pemilik atau suara CapCut berlabel AI. Pakai setiap kali pemilik meminta episode TOKO SUBUR berikutnya atau perubahan pada seri ini. BUKAN untuk seri "TERNYATA ADA ALASANNYA".
---

# Seri TOKO SUBUR

## 0. Dua format — pilih dulu (dicatat 6 Des 2026)
Nama seri yang dipakai pemilik sekarang: **"TOKO SUBUR — Di Balik Sebuah Bisnis"**. Ada dua format di repo:

| | **Di Balik Sebuah Bisnis** (bawaan episode baru) | **Bagaimana & Mengapa?** (format lama) |
|---|---|---|
| Contoh | `video/dibalik-bisnis-ep04` (Ep04, PR #10); Ep02 dibuat pemilik di aplikasi lain, kodenya tidak ada di repo | `video/toko-subur-ep01` |
| Durasi | ±3 menit (panjang rekaman) | ±85–90 dtk |
| Struktur | 6 bagian: Hook · Konflik · Pengungkapan ilmu · Filosofi · Mekanisme solusi · Action trigger | 9 adegan (bagian 1 di bawah) |
| Tampilan | latar investigasi hijau sangat tua `#0B2A20` + kisi (`LatarSelidik`), kartu istilah, label "Angka simulasi" | latar mint terang |
| PRASARA | TIDAK ada layar/dashboard/logo; penutup = potong ke hitam, "Komen" + "PRASARA" | adegan 8 layar asli + adegan 9 logo |
| Musik/efek | buatan kode (`musik/buat_musik.py`, `sfx/buat_sfx.py` di folder episode) | belum ada musik |
| Tanda seri | "Di Balik Sebuah Bisnis · Ep NN" | "Bagaimana & Mengapa? · Ep NN" |

Aturan: naskah pemilik berstruktur 6 bagian (Hook…Action trigger) atau bertanda "Di Balik Sebuah Bisnis" → format Di Balik; salin kerangka dari Ep04 (README & `NASKAH.md` Ep04 = acuan aturan isi). Naskah yang meminta layar PRASARA/tagline "Bangun sistem, bukan sekadar usaha. Bersama PRASARA." (mis. naskah final Ep01 "Toko Rame, Kok Malah Bokek?", cue di `naskah/toko-subur-ep01/`) → TANYAKAN pemilik format mana yang dipakai sebelum mulai. Jangan memasang tanda seri lama "Bagaimana & Mengapa?" pada episode Di Balik.
Bagian 1–3 di bawah menjelaskan format lama secara rinci; aturan umumnya (gaya 3D mainan, tokoh, area aman, subtitle, sinkron narasi, render, simpan) berlaku untuk kedua format. Aturan wajib bagian 4 berlaku untuk keduanya.

# Format lama: TOKO SUBUR — Bagaimana dan Mengapa?

Acuan gaya = **Ep 01 versi pertama** (`video/toko-subur-ep01`, commit "Ep01: kembali ke versi pertama", 5 Des 2026) — versi yang DIPILIH pemilik.
Ep 01 juga pernah dibuat versi "bikin penasaran" (layar PRASARA dibuat buram + judul pertanyaan + 4 ajakan penutup);
pemilik TIDAK memilihnya. Jangan pakai gaya itu kecuali pemilik memintanya lagi.

Sebelum mulai, baca `video/toko-subur-ep01/README.md` dan buka kode Ep 01 sebagai contoh hidup. Bila ragu soal Remotion → `remotion-best-practices`; Blender → `3d-animation-studio` + sudut kamera → `sinematografi` (shot list & lembar kontak sebelum render); cek draf sebelum render final → `motion-qa` + catatan Blender di `CLAUDE.md`.

## 1. Format tetap (jangan diubah tanpa persetujuan)
- 1080×1920, 30 fps, ±85–90 detik (panjang akhir = panjang narasi + ±2 dtk penutup).
- 9 adegan, alur cerita:
  1. **Kait** (±8 dtk): tokoh 3D di warung + pertanyaan sehari-hari + label harga.
  2–3. **Kenapa/proses** (±10 dtk tiap adegan): rantai sebab-akibat dengan objek 3D, panah, pil biaya, atau dua jalur dibandingkan.
  4–5. **Hitungan** (±10 dtk): angka berhitung (`AngkaBerhitung`), kartu rumus, label **Ilustrasi harga**.
  6. **Hati-hati / sisi lain** (±11 dtk): dua panel kontras, lalu tokoh pemilik menunjuk + pesan bijak.
  7. **Penerapan di TOKO SUBUR** (±11 dtk): latar luar 3D, warung TOKO SUBUR, 3 tokoh, slogan.
  8. **PRASARA** (±10 dtk): HP kecil + potongan layar ASLI melayang + chip ✓ + label DATA CONTOH.
  9. **Penutup** (±6 dtk): sapuan hijau tua, logo TOKO SUBUR, "Bangun sistem, bukan sekadar usaha.", "Bersama" + logo PRASARA. Tanpa subtitle.
- TOKO SUBUR = identitas utama. PRASARA HANYA di adegan 8–9.
- Pojok kiri atas adegan 1: `TandaSeri` "Bagaimana & Mengapa? · Ep NN".

## 2. Gaya visual
- Warna/font/area aman HANYA dari `src/seri/tema.ts`: hijau tua `#064E3B`, hijau `#15803D`, kuning `#F5B82E`, latar mint `#EEF6F1`/`#F2F8F4`, font Inter (lokal, OFL).
- Area aman TikTok/Reels: atas 220, bawah 420, kiri 80, kanan 150 px. Subtitle di kotak hijau tua tepat di atas 420 px bawah (±1300–1490 px) — konten penting harus di atas ±1280 px.
- Subtitle besar (58 px; adegan 8 50 px), 1–2 baris, kata kunci diberi `*bintang*` → warna hijau muda.
- 3D gaya "boneka/mainan" bersih: dus kardus, bungkus mi, rak, truk, pabrik, gudang, warung TOKO SUBUR, uang generik (BUKAN uang rupiah asli).
- Tokoh 3D (4 orang: `pemilik` kemeja putih + celemek TOKO SUBUR, `pembeli` jilbab oranye, `pedagang` biru, `pembeli2` biru muda rambut panjang) = gambar diam per pose, "dihidupkan" di Remotion (`Tokoh3D`): kedip, ganti pose dengan pegas, angguk, napas.
- Gerak: `spring`/`interpolate`, muncul bertahap (`Muncul`, `Pil`, `Panah` digambar). Tidak ada efek norak/gradien mencolok.
- Layar PRASARA tampil JELAS (tidak dibuat buram), judul berupa pernyataan dua baris (baris 2 hijau), chip ✓ menyebut fitur yang memang ada.

## 3. Cara kerja episode baru
1. **Folder baru** `video/toko-subur-epNN` (satu episode = satu folder; jangan campur aset). Salin dari Ep 01: konfigurasi proyek (`package.json` dengan versi Remotion yang sama, `tsconfig`, `remotion.config.ts`, `src/Root.tsx`, `src/index.ts`), `src/seri/` (utuh), `public/fonts/`, `blender/objek3d.py`, `prasara-layar/` (tanpa `node_modules`, `dist`, `mentah`). Salin `public/3d/*.png` yang dipakai ulang (tokoh, latar, objek). Adegan baru di `src/epNN/` (`EpNN.tsx` berisi daftar `ADEGAN` {mulai (detik, boleh desimal), C} + `<Audio>`).
2. **Naskah**: minta/terima naskah pemilik (9 adegan + teks narasi). Cek angka: semua harga = simulasi → wajib label **Ilustrasi harga**; bandingkan harga PER SATUAN; jangan menyiratkan grosir selalu lebih murah; tanpa merek pihak lain.
3. **Gambar 3D**: tambah objek baru sebagai fungsi di `blender/objek3d.py` (daftarkan di `SCENES`). Pasang Blender bila belum ada; Cycles CPU, `use_denoising = False`, AgX; draf sampel rendah ke folder lain (`OBJEK3D_OUT=...`), final 48 sampel 1080. Jebakan: `transform_apply(scale=True)` ikut menerapkan lokasi → buat benda di titik asal dulu, baru pindahkan. Pose tokoh baru = tambah ke kamus pose di bawah `SCENES` (buat juga versi `_kedip`). Sebutkan perkiraan waktu render ke pemilik sebelum render banyak gambar.
4. **Layar PRASARA** (adegan 8): render dari kode ASLI repo kos-hunian (HANYA DIBACA — jangan ubah/commit/push di sana) lewat harness `prasara-layar`: ubah `data-contoh.js` (DATA CONTOH, `NAMA_TOKO = 'TOKO SUBUR'`, tanpa data pelanggan asli, tanpa login), `node bangun.mjs`, lalu `node potret.mjs /halaman[#gulir] ...` (Chromium 390×844, dsf 2). Halaman yang tidak bisa dirender tanpa database → LAPORKAN, jangan digambar ulang lalu diaku asli. Potong kartu penting jadi `potong-*.png`. Pilih layar yang sesuai topik episode; jangan klaim fitur yang belum ada.
5. **Pratinjau dulu**: render 1 gambar diam per adegan (`npx remotion still EpNN out/... --frame=N`), gabungkan jadi montase, kirim ke pemilik. Pemilik tidak bisa membuka Remotion Studio.
6. **Narasi = suara pemilik sendiri ATAU suara buatan CapCut** (aturan & label AI di `CLAUDE.md` bagian Narasi dan Cek sebelum posting; TTS dari kode tidak dipakai). Bila pemilik mengunggah video (mis. rekaman CapCut .mov), ambil suaranya saja: `ffmpeg -i in.mov -vn -t <akhir_ucapan+0,3> -af "afade=t=out:st=<akhir>:d=0.3" -c:a aac -b:a 160k public/audio/narasi-epNN.m4a` — buang logo/penutup aplikasi. Bila rekaman bersumber dari aplikasi yang punya fitur suara buatan, tanyakan ke pemilik apakah itu suaranya sendiri atau suara CapCut, dan catat di README episode.
7. **Sinkron**: ukur jeda dengan `ffmpeg -i narasi -af silencedetect=noise=-35dB:d=0.35 -f null -` (+ teks caption di video bila ada) → buat tabel waktu kalimat. Batas adegan = jeda antarkalimat; subtitle = kata yang BENAR-BENAR diucapkan (bukan naskah), dipecah 2–4 dtk per potongan; angka/label/slogan muncul tepat saat diucapkan.
8. **Render**: sebutkan perkiraan dulu (±2–2,5 menit untuk 86 dtk di sesi cloud), lalu `npx remotion render EpNN out/toko-subur-epNN.mp4`. Periksa `ffprobe` (durasi, video h264 1080×1920 + audio aac) dan `volumedetect` (suara ada). Kirim MP4 sebagai berkas; MP4/`out/` TIDAK di-commit.
9. **Kirim + cek posting**: bersama MP4 final, kirim daftar "Cek sebelum posting" dari `CLAUDE.md` (label AI, label promosi, musik, merek).
10. **Simpan**: commit kode + aset (PNG/.blend 3D, audio narasi, layar PRASARA) ke cabang kerja + PR draf; README episode diperbarui (status, sumber aset). Gabung (merge) HANYA bila pemilik bilang "tayangkan".

## 4. Aturan wajib (diulang karena sering terlewat)
- **Tata letak rapi, TIDAK ADA YANG BERTUMPUK** (permintaan pemilik 5 Des 2026, Di Balik Sebuah Bisnis Ep 01): kotak istilah, kartu, pil, label, simpul, dan subtitle tidak boleh saling menutupi. Area konten = y 220 s.d. ±1300 (atas subtitle); ±430 px terbawah = area UI TikTok/Reels/Shorts — JANGAN diisi. Bila sempit, ATUR ULANG posisi (naikkan, perkecil, geser ke sisi) — jangan menumpuk. Konten lama yang ditutup lapisan baru berhenti dirender (bukan hanya diredupkan) agar tidak muncul "bayangan". Sebelum render MP4: render gambar diam setiap ±2,5 dtk (`--scale=0.3`), gabungkan jadi montase, periksa tumpukan satu per satu.
- Tanpa tampilan/branding AI; tanpa merek pihak lain; tanpa uang asli.
- Label **DATA CONTOH** selalu tampil di layar PRASARA; **Ilustrasi harga** selalu tampil saat ada angka simulasi.
- Musik/efek suara hanya dari sumber yang lisensinya jelas bebas, dicatat di README. Bila belum ada, katakan ke pemilik (Ep 01: belum ada musik).
- Logo PRASARA = path SVG yang sama dengan `components/Logo.jsx` kos-hunian (`LogoPrasara` di `src/seri/Merek.tsx`).
- Laporan ke pemilik: Bahasa Indonesia sederhana, langkah yang bisa dilakukan dari HP, sebut yang belum selesai/belum terverifikasi.

## 5. Bila pemilik meminta perubahan gaya
Catat keputusan baru di skill ini (bagian 1–2) pada commit yang sama, supaya episode berikutnya ikut. Versi yang tidak dipilih pemilik dicatat sebagai "jangan dipakai" di bagian atas.
