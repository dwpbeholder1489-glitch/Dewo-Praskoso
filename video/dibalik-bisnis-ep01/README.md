# TOKO SUBUR — Di Balik Sebuah Bisnis · Episode 01 "Toko Rame, Kok Malah Bokek?"

Video edukasi vertikal 1080×1920, 30 fps, target ±180 detik (perkiraan sekarang ±211 dtk dari jumlah kata; disesuaikan dengan rekaman).
Seri baru: gaya investigasi, 7 adegan, hanya identitas TOKO SUBUR — **tanpa nama/logo aplikasi**.

## Status
- [x] Naskah final (`NASKAH.md`, 4 perbaikan disetujui pemilik 5 Des 2026)
- [x] Layar sistem nyata TANPA MEREK (keputusan pemilik: opsi A): Kas & kasbon, Saran Belanja, Pusat Tindak Lanjut, Analisis Bisnis — dirender dari kode asli kos-hunian (hanya dibaca) dengan DATA CONTOH, nama toko netral "Toko Contoh" (bukan TOKO SUBUR), logo disembunyikan di harness; `potret.mjs` menolak tangkapan bila ada teks/logo merek terlihat
- [x] Objek 3D baru: mesin kasir (laci hampir kosong), nota kasbon, tagihan, tagihan listrik, botol minyak goreng, kalender, lampu alarm; pose pemilik "bingung" & "kaget"
- [x] 7 adegan Remotion + pratinjau gambar diam
- [ ] Rekaman narasi pemilik → isi `REKAMAN` di `src/ep01/naskah.ts`, sesuaikan teks subtitle, pasang `<Audio>` di `Ep01.tsx`
- [ ] Render MP4
- [ ] Musik & efek suara (kasir, record scratch, detak jam): BELUM ADA sumber berlisensi jelas

## Waktu
`src/ep01/waktu.ts`: animasi memakai nomor potongan subtitle (`t(k)`), jadi saat waktu rekaman dipasang semuanya ikut bergeser.

## Aset
Font Inter (OFL). Objek & tokoh 3D = skrip sendiri `blender/objek3d.py` (kemasan generik, uang generik). Layar sistem = tangkapan kode sendiri (DATA CONTOH). Tanpa musik/SFX.

## Perintah
```bash
npm i
blender -b -t 4 -P blender/objek3d.py -- mesin_kasir nota_kasbon ...   # gambar 3D (public/3d)
cd prasara-layar && node bangun.mjs && node potret.mjs /tindak-lanjut "/belanja/saran#3330" "/kas?tab=kasbon" "/analisis?p=bulan_lalu"
npx remotion still Ep01 out/a.png --frame=200
npx remotion render Ep01 out/dibalik-ep01.mp4
```
