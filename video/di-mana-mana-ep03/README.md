# Kenapa Indomaret Ada di Mana-Mana? · Episode 03 "Lho, Kok Gitu?"

Video cerita vertikal 1080×1920, 30 fps, 1 menit 50 detik. Latar 3D dari Blender (Cycles), tokoh dan tulisan dari Remotion.

## Status
- [x] Narasi: suara CapCut rekaman pemilik (narator + pemilik warung, dikonfirmasi pemilik 28 Des 2026), kecepatan asli → **wajib label "Konten yang dihasilkan AI" saat posting**
- [x] 28 adegan, 7 lagu asli, 87 efek suara (`musik/efek-suara.md`)
- [x] Render final dan pemeriksaan (28 Des 2026: 1 menit 50 detik, −14 LUFS, tanpa gambar macet)
- [ ] Pemilik mencocokkan angka 944 dan 24.000+ dengan Laporan Tahunan Indoritel 2025 (dokumennya belum bisa dibuka dari sesi ini)

## Merek
Tampilan Indomaret digambar ulang atas permintaan pemilik karena videonya membahas Indomaret. Tulisan "Ilustrasi. Bukan iklan, tidak berafiliasi dengan Indomaret" tampil sepanjang video dan di sampul. Merek barang di rak rekaan. Kota, layar stok, dan titik lampu di peta berlabel ilustrasi.

## Cara kerja
- `src/naskah.ts` waktu tiap kalimat → `src/jalur.ts` satu sumber kamera (dipakai Blender DAN Remotion, jadi tokoh menempel di lantai 3D)
- `blender/set_*.py` tempat; `blender/render.py` merender gambar kunci + kedalaman tiap ±12 frame
- `alat/antara.py` menyusun semua frame di antaranya dari gambar kunci + kedalaman (jauh lebih hemat daripada merender tiap frame)
- `src/pembuka.tsx`, `src/isi.tsx`, `src/akhir.tsx` akting; `src/efek.ts` isyarat suara dan musik; `src/Sampul.tsx` sampul

## Perintah
```bash
npm ci     # Python: bpy 5, numpy, numba, scipy, opencv, OpenEXR
alat/render.sh <python> <kerja> <set> 1080 8           # gambar kunci satu set, masuk ke <kerja>/kunci
<python> alat/antara.py <kerja>/jalur.json <kerja>/kunci public/latar
alat/narasi.sh <python> <kerja>                        # public/audio/narasi.wav
PYTHON=<python> musik/buat.sh <salinan-anidoodle> <narasi.wav> <kerja>
npx remotion render Film out/final.mp4 --crf=18        # tanpa musik: --props='{"musik":false}'
npx remotion still Sampul out/sampul.jpeg
```

## Aset
Gambar, musik, dan efek suara dibuat dari kode. Garis pantai: Natural Earth (domain publik) lewat paket `world-atlas`. Font Plus Jakarta Sans dan Playfair Display (SIL OFL 1.1). Mesin musik: skill `anidoodle` (Apache-2.0).
