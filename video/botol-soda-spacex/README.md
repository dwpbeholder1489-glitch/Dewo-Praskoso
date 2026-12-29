# Berawal dari Botol Soda

Video cerita vertikal 1080×1920, 30 fps, target ±2 menit: 12 langkah cerita, lalu 4 fun fact tentang SpaceX. Nama SpaceX baru disebut di langkah 12.

## Status
- [x] Naskah disetujui pemilik (`src/naskah.ts`)
- [x] Gambar pratinjau baris 1, 6, dan 11
- [ ] Pemilik menyetujui gaya gambar dan pemakaian tokoh Si Tanda Tanya
- [ ] Narasi (waktu di `src/naskah.ts` masih perkiraan 2,1 kata/detik)
- [ ] 21 adegan lain, musik, efek suara, render final
- [ ] Cocokkan ke sumber resmi sebelum rekaman: rakitan sekitar enam minggu, dan kontrak NASA 1,6 miliar dolar

## Cara kerja
Mesin kamera, tata teks, dan tokoh diambil dari Episode 03 "Lho, Kok Gitu?" (`di-mana-mana-ep03`, PR #30).
- `src/jalur.ts`: satu jalur kamera untuk Blender dan Remotion, jadi tokoh menempel di lantai 3D
- `blender/benda.py`: pot, botol soda, tabung, api, asap; `blender/set_*.py`: tempat
- `src/adegan.tsx`: akting tokoh; `src/Teks.tsx`: tulisan

```bash
npm ci     # Python 3.13: pip install bpy==5.3.1
alat/pratinjau.sh <python> halaman 209   # baris 1  → out/halaman.png
alat/pratinjau.sh <python> orbit 860     # baris 6
alat/pratinjau.sh <python> menara 1541   # baris 11
```

## Aset & merek
Semua gambar dibuat dari kode, tanpa logo SpaceX, NASA, atau merek minuman. Font Plus Jakarta Sans dan Playfair Display (SIL OFL 1.1). Tulisan "Cerita disederhanakan. Tidak berafiliasi dengan SpaceX atau NASA" baru tampil sejak langkah 12 supaya namanya tidak bocor; sebelumnya "Ilustrasi. Cerita disederhanakan".
