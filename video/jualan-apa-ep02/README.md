# Kamu Jualan Apa? Kok yang Beli Malah Nggak Ada? · Episode 02

Video cerita vertikal 1080×1920, 30 fps, tentang kebutuhan pasar: orang tidak membeli karena tokonya bagus, tetapi karena sedang punya masalah. Dikerjakan dengan Remotion.

## Status
- [x] Film penuh 1 menit 48 detik dengan teks, 74 efek suara, dan 6 lagu asli (juga versi tanpa musik)
- [ ] Narasi: **belum direkam**. Waktu tiap kalimat masih perkiraan. Naskah siap baca ada di `naskah/arahan-suara.md`
- [ ] Pemilik menonton & mendengarkan (suara baru diukur dengan alat, belum didengar orang)
- [ ] Judul seri (jangan dipasang di gambar sebelum diputuskan pemilik)

## Memasang rekaman narasi
1. Isi `REKAMAN` di `src/naskah.ts` dengan awal tiap kalimat di rekaman (detik, urut 48 kalimat). Gambar, kamera, efek, dan musik ikut bergeser.
2. Isi `POTONG` di `musik/efek.entry.ts` (sekarang kosong): `[awal di rekaman, akhir di rekaman, posisi di film]` per kalimat.
3. Jalankan `musik/buat.sh` dengan berkas rekaman; musik turun sendiri saat ada suara orang. Periksa lagi birama yang jatuh di adegan penting (`LETAK` di `src/efek.ts`).

## Isi kode
- `src/naskah.ts` satu sumber waktu → `src/adegan.ts` saat penting, cuaca, dan kamera → `src/Film.tsx` akting → `src/Teks.tsx` kata besar
- `src/ruang.tsx` mesin 3D: posisi dihitung rumus, semua digambar di SATU SVG (tidak memakai CSS-3D, supaya Chrome tidak membuang lapisan)
- `src/Dunia.tsx` kota, hujan, toko, kerumunan · `src/benda.tsx` properti · `src/fx.tsx` ledakan, asap, konfeti
- `src/Orang.tsx`, `src/Tanya.tsx`, `src/tokoh.tsx` tokoh dari Episode 01, ditambah calon pengusaha
- `musik/` lagu, efek, dan campuran suara · `src/Sampul.tsx` gambar sampul

## Perintah
```bash
npm ci
bash alat/draf.sh 14                  # lembar pratinjau seluruh film (butuh ImageMagick)
npx remotion render Film out/final.mp4 --crf=18    # tanpa musik: --props='{"musik":false}'
npx remotion still Sampul out/sampul.jpeg
# menyusun ulang suara (mesin = salinan .claude/skills/anidoodle yang sudah `npm ci`; butuh numpy)
bash musik/buat.sh <salinan-mesin> - <folder-kerja>    # "-" = tanpa narasi
```

## Aset
Semua gambar dibuat dari kode; toko, koin, dan angkot rekaan. Font Plus Jakarta Sans dan Playfair Display (SIL OFL 1.1). Musik & efek suara dibuat kode dengan mesin skill `anidoodle` (Apache-2.0), tanpa sampel atau unduhan. Angka uang berlabel "Angka simulasi".
