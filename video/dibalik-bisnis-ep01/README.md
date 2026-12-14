# TOKO SUBUR — Di Balik Sebuah Bisnis · Episode 01 "Toko Rame, Kok Malah Bokek?"

Video edukasi vertikal 1080×1920, 30 fps, 193 detik (rekaman narasi 188,6 dtk + 4 dtk penutup).
Seri baru: gaya investigasi, 7 adegan, hanya identitas TOKO SUBUR — **tanpa nama/logo aplikasi**.

## Status
- [x] Naskah final (`NASKAH.md`, 4 perbaikan disetujui pemilik 5 Des 2026)
- [x] Layar sistem nyata TANPA MEREK (keputusan pemilik: opsi A): Kas & kasbon, Saran Belanja, Pusat Tindak Lanjut, Analisis Bisnis — dirender dari kode asli kos-hunian (hanya dibaca) dengan DATA CONTOH, nama toko netral "Toko Contoh" (bukan TOKO SUBUR), logo disembunyikan di harness; `potret.mjs` menolak tangkapan bila ada teks/logo merek terlihat
- [x] Objek 3D baru: mesin kasir (laci hampir kosong), nota kasbon, tagihan, tagihan listrik, botol minyak goreng, kalender, lampu alarm; pose pemilik "bingung" & "kaget"
- [x] 7 adegan Remotion + pratinjau gambar diam
- [x] Sinkron dengan rekaman narasi pemilik: `public/audio/narasi-ep01.m4a` (suara dari unggahan .mov CapCut 5 Des 2026, 188,6 dtk, tanpa logo penutup; fade 0,1 dtk di ujung). Kata yang diucapkan = naskah (420 kata cocok dengan teks otomatis CapCut). Waktu potongan subtitle `REKAMAN` = batas kalimat teks CapCut dirapatkan ke jeda suara (silencedetect −38 dB); adegan tidak mulai sebelum kalimat adegan sebelumnya selesai.
- [x] Render MP4 dengan narasi
- [x] Efek suara (permintaan pemilik 5 Des 2026): 17 bunyi DISINTESIS KODE di `sfx/buat_sfx.py` (numpy: sinus, derau, filter; seed tetap) → `public/sfx/*.wav`; 97 penempatan di `src/ep01/efek.ts` per nomor potongan kalimat (ikut rekaman). Volume diukur: efek tidak lebih keras dari suara pemilik saat bicara (pengali `ATUR`).
- [ ] Musik latar: belum ada

## Waktu
`src/ep01/waktu.ts`: animasi memakai nomor potongan subtitle (`t(k)`), jadi saat waktu rekaman dipasang semuanya ikut bergeser.

## Aset
Font Inter (OFL). Objek & tokoh 3D = skrip sendiri `blender/objek3d.py` (kemasan generik, uang generik). Layar sistem = tangkapan kode sendiri (DATA CONTOH). Narasi = suara pemilik sendiri. Efek suara = buatan sendiri dari kode (`sfx/buat_sfx.py`), tanpa rekaman/sampel pihak lain. Tanpa musik.

## Perintah
```bash
npm i
python3 sfx/buat_sfx.py                                              # efek suara → public/sfx
blender -b -t 4 -P blender/objek3d.py -- mesin_kasir nota_kasbon ...   # gambar 3D (public/3d)
cd prasara-layar && node bangun.mjs && node potret.mjs /tindak-lanjut "/belanja/saran#3330" "/kas?tab=kasbon" "/analisis?p=bulan_lalu"
npx remotion still Ep01 out/a.png --frame=200
npx remotion render Ep01 out/dibalik-ep01.mp4
```
