# Berawal dari Botol Soda

Video cerita vertikal 1080×1920, 30 fps, ±1 menit 47 detik: 12 langkah cerita, lalu 4 fun fact tentang SpaceX. Nama SpaceX baru disebut di langkah 12.

## Status
- [x] Naskah, gaya gambar, dan tokoh Si Tanda Tanya disetujui pemilik
- [x] Fakta dicek: kontrak NASA 1,6 miliar dolar, mur berkarat, rakitan sekitar enam minggu
- [x] Narasi: suara CapCut pilihan pemilik (`public/audio/narasi-asli.m4a`), kecepatan asli. Saat posting wajib label "Konten yang dihasilkan AI"
- [x] 28 shot, akting tokoh, efek suara
- [x] Render final 1080×1920, 106,8 detik, −14,1 LUFS, tanpa gambar macet. Belum didengar Claude; dinilai pemilik
- [ ] Musik (belum diminta)

## Cara kerja
Mesin kamera, tata teks, dan tokoh diambil dari Episode 03 "Lho, Kok Gitu?" (`di-mana-mana-ep03`, PR #30).
- `src/naskah.ts`: naskah + letak tiap potongan di rekaman; semua waktu gambar mengikuti ini
- `src/jalur.ts`: satu jalur kamera untuk Blender dan Remotion, jadi tokoh menempel di lantai 3D
- `blender/set_*.py`: tempat yang diam; `blender/aksi.py`: benda yang bergerak tiap shot; `blender/benda.py`: pot, botol, tabung, api
- `src/adegan.tsx`: akting tokoh dan stiker; `src/Teks.tsx`: tulisan
- `src/efek.ts`: satu bunyi untuk satu kejadian di layar, dibuat mesin skill `anidoodle`; gemuruh mesin dan angin dari `musik/campur.py`

Latar dirender hanya di beberapa titik kamera, lalu frame di antaranya disusun dari peta jarak. Benda bergerak dirender tiap frame dengan latar tembus pandang.

```bash
npm ci     # Python 3.13: pip install bpy==5.3.1 opencv-python-headless numba OpenEXR
alat/kontak.sh <python> out/k "halaman 176" "orbit 740"         # gambar uji kecil
alat/render3d.sh <python> out/final 1080 8 864 4                # latar + benda bergerak
<python> alat/antara.py out/final/jalur.json out/final/kunci public/latar
musik/buat.sh <salinan engine anidoodle, sudah npm ci> out/au   # audio (PYTHON=<python>)
npx remotion render Film out/final.mp4
```

## Aset & merek
Semua gambar dibuat dari kode, tanpa logo SpaceX, NASA, atau merek minuman. Font Plus Jakarta Sans dan Playfair Display (SIL OFL 1.1). Tulisan "Cerita disederhanakan. Tidak berafiliasi dengan SpaceX atau NASA" baru tampil sejak langkah 12 supaya namanya tidak bocor; sebelumnya "Ilustrasi. Cerita disederhanakan".
