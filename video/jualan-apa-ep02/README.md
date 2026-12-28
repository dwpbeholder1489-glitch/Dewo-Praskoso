# Kamu Jualan Apa? Kok yang Beli Malah Nggak Ada? · Episode 02

Video cerita vertikal 1080×1920, 30 fps, tentang kebutuhan pasar: orang tidak membeli karena tokonya bagus, tetapi karena sedang punya masalah. Dikerjakan dengan Remotion.

## Status
- [x] Narasi narator: 42 kalimat suara CapCut yang direkam pemilik (dipercepat 15%, nada tetap) → **wajib label "Konten yang dihasilkan AI" saat posting**
- [ ] Suara calon pengusaha: 6 kalimat **belum direkam**; sementara diisi gumaman kartun buatan kode (`gumam` di `musik/campur.py`)
- [x] Film penuh 1 menit 54 detik, 74 efek suara, 6 lagu asli, dan versi tanpa musik
- [ ] Pemilik menonton & mendengarkan (suara baru diukur dengan alat, belum didengar orang)
- [ ] Judul seri (jangan dipasang di gambar sebelum diputuskan pemilik)

## Memasang suara calon pengusaha
1. Sambungkan rekamannya di belakang `public/audio/narasi-asli.m4a`.
2. Ganti enam `null` di `REKAMAN` (`src/naskah.ts`) dengan `[awal, akhir]` kalimatnya. Gambar, kamera, efek, musik, dan suara ikut menyesuaikan; gumaman hilang sendiri.
3. Jalankan `musik/buat.sh`, lalu periksa lembar pratinjau.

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
bash musik/buat.sh <salinan-mesin> public/audio/narasi-asli.m4a <folder-kerja>
```

## Aset
Semua gambar dibuat dari kode; toko, koin, dan angkot rekaan. Font Plus Jakarta Sans dan Playfair Display (SIL OFL 1.1). Musik & efek suara dibuat kode dengan mesin skill `anidoodle` (Apache-2.0), tanpa sampel atau unduhan. Angka uang berlabel "Angka simulasi".
