# TOKO SUBUR — Di Balik Sebuah Bisnis · Episode 04 "Menang Perang Harga, Kalah Cari Cuan"

Video edukasi vertikal 1080×1920, 30 fps, target ±3 menit (perkiraan sekarang 179 dtk). Struktur proyek sama dengan Ep02. Gaya visual = pilihan pemilik **A** (5 Des 2026): pipeline Blender + Remotion, tokoh 3D bergaya mainan dengan ekspresi.

## Status
- [x] Naskah (`NASKAH.md`, naskah pemilik apa adanya) & naskah sutradara (`NARASI_SUTRADARA.md`)
- [x] Aset 3D baru (`blender/objek3d.py`): tokoh `tokoA` (Toko Maju Sama-Sama: topi merah, kumis, celemek merah), `tokoB` (Toko Jaya Abadi: ikat kepala, celemek biru), `bocil`; ekspresi wajah (marah/sedih/kaget/senyum/mikir); pose lipat tangan, tunjuk, kertas; warung dua toko fiktif, papan catur, menara game generik, koin
- [x] 6 adegan Remotion (`src/ep04`), tata letak diaudit tiap 2,5 dtk (tanpa elemen bertumpuk; konten y 220–1300)
- [x] Musik latar disintesis kode (`musik/buat_musik.py` → `public/musik/musik-ep04.m4a`): jenaka-tegang → makin cepat & DIAM di "Pemilik toko?" → tenang → reflektif → optimis → memudar sebelum "PRASARA"
- [x] Efek suara (sintesis kode, sama dengan Ep02; penempatan `src/ep04/efek.ts`)
- [ ] Rekaman narasi pemilik → `public/audio/narasi-ep04.m4a`, sinkron `REKAMAN` di `src/ep04/naskah.ts`
- [ ] Render MP4 (setelah rekaman)

## Aturan isi
Lihat `NASKAH.md`: game generik (tanpa aset Mobile Legends), toko & angka fiktif berlabel "Angka simulasi", tanpa saran kesepakatan harga antarpesaing, panel keputusan generik tanpa merek, penutup hitam "Komen PRASARA" tanpa logo.

## Setelah rekaman narasi masuk
1. Sinkron: teks subtitle = kata yang diucapkan, `REKAMAN` = waktu per potongan (caption CapCut + silencedetect, sama dengan Ep02).
2. `npx tsx musik/ekspor_waktu.ts && python3 musik/buat_musik.py`.
3. Ukur volume, audit gambar diam, render.

## Aset
Font Inter (OFL). 3D = skrip sendiri. Musik & efek suara = buatan kode sendiri (numpy). Narasi = suara pemilik.

## Perintah
```bash
npm i
blender -b -t 4 -P blender/objek3d.py -- tokoA_lipat_marah tokoA_lipat_marah_kedip ... --sampel 32 --ukuran 900   # 3D → public/3d
npx tsx musik/ekspor_waktu.ts && python3 musik/buat_musik.py   # musik → public/musik
node alat/stills.mjs pratinjau/a 75                  # audit gambar diam tiap 2,5 dtk
node alat/satu.mjs pratinjau/b 1050 1275             # gambar diam tertentu (½ resolusi)
npx remotion render src/index.ts Ep04 out/dibalik-ep04.mp4
```
