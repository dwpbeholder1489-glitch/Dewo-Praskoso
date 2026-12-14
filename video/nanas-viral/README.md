# Nanas & Barang Viral — video cerita (vertikal 1080×1920)

Naskah pemilik (12 Des 2026): nanas di Inggris abad ke-18 (simbol pamer) → kini jadi rujak → pelajaran kelangkaan → pemilik toko borong barang viral → 30 kardus "museum" → pertanyaan penjualan/margin/stok → layar PRASARA tiruan (DATA CONTOH) → penutup hitam "Komen satu kata: PRASARA".

## Status
- [x] Pratinjau 13 gambar diam (`src/Adegan.tsx`, komposisi `P01…P13`) — menunggu masukan pemilik
- [ ] Narasi: suara CapCut (wajib label "Konten yang dihasilkan AI" + "promosi bisnis sendiri" saat posting) — belum diterima
- [ ] Sinkron gerak & subtitle, efek (usulan: Sakuga VFX di PAMER/WOI/KURATOR), musik dari kode, render

## Aset
- 3D: `blender/objek3d.py` (salinan skrip Ep04 + tokoh bangsawan/nyonya/tamu/abang/juragan, nanas, meja pesta, istana, gerobak rujak, barang viral, gudang museum). Semua fiktif, tanpa merek.
- Layar PRASARA di adegan 12 = TIRUAN bergaya desain PRASARA (`src/LayarPrasara.tsx`), bukan tangkapan layar; berlabel DATA CONTOH.
- Font Inter (OFL).

## Perintah
```bash
npm ci
blender -b -t 4 -P blender/objek3d.py -- latar_istana nanas_sombong ... --sampel 24 --ukuran 720   # → public/3d
node alat/pratinjau.mjs pratinjau      # gambar diam semua adegan (½ resolusi)
```
