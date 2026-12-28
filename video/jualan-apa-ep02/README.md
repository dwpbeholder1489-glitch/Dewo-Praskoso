# Kamu Jualan Apa? Kok yang Beli Malah Nggak Ada? · Episode 02

Video cerita vertikal 1080×1920, 30 fps, tentang kebutuhan pasar: orang tidak membeli karena tokonya bagus, tetapi karena sedang punya masalah. Dikerjakan dengan Remotion.

## Status
- [x] Narasi: suara CapCut rekaman pemilik, narator 42 kalimat dan calon pengusaha 6 kalimat (kecepatan asli; versi dipercepat 15% dinilai pemilik terlalu cepat) → **wajib label "Konten yang dihasilkan AI" saat posting**
- [x] Film penuh 2 menit 16 detik, 74 efek suara, 6 lagu asli, dan versi tanpa musik
- [ ] Pemilik menonton & mendengarkan (suara baru diukur dengan alat, belum didengar orang)
- [x] Nama seri: **"Lho, Kok Gitu?"** (dipilih pemilik 28 Des 2026, sesudah film ini dirender; belum tampil di gambar)

## Mengganti suara
`REKAMAN` di `src/naskah.ts` berisi `[awal, akhir]` tiap kalimat di `public/audio/narasi-asli.m4a` (suara calon pengusaha ditempel mulai detik 101). Ubah angkanya, jalankan `musik/buat.sh`, lalu periksa lembar pratinjau: gambar, kamera, efek, dan musik ikut menyesuaikan. Kalimat yang diisi `null` diganti gumaman kartun buatan kode.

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
