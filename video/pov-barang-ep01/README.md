# POV BARANG — Ep 01 "Gue Produk Paling Laris, Tapi Bos Gue Rugi" (vertikal 1080×1920, 30 fps, ±165 dtk)

Dokumen produksi pemilik (12 Des 2026) → ringkasan di `naskah/pov-barang-ep01/naskah.md`.
Gaya: animasi 2D vektor (stickman + mi instan berwajah) + motion graphics, palet krem/charcoal/kuning/merah/hijau. TANPA 3D/AI.

## Status
- [x] Rig 2D: `src/rig.tsx` (Mi 6 ekspresi + mulut bicara + tangan, Stickman 14 pose, rak, meja kasir, keranjang, panci, dompet, kardus)
- [x] 10 adegan sesuai storyboard: `src/adegan1.tsx` (01–05), `src/adegan2.tsx` (06–10)
- [x] Musik orisinal (`musik/buat_musik.py`) + SFX (`alat/buat_sfx.py`: conveyor, kardus, bip, gelembung, fanfare, scratch …)
- [x] Pratinjau tanpa suara (waktu PERKIRAAN)
- [x] Narasi suara CapCut pemilik (12 Des 2026, 123,8 dtk) → `public/audio/narasi.m4a`; waktu di `src/waktu.ts` dari jeda suara + caption CapCut; DURASI 126,5 dtk (tahan PRASARA ±3,5 dtk)
- [x] Draf setengah resolusi dengan suara (−17,5 LUFS, puncak −1,1 dBFS; macet hanya di tahan akhir)
- [ ] Final (crf 18) setelah disetujui pemilik

## Cara kerja waktu
Setiap potongan subtitle punya id (`src/waktu.ts`). Adegan, isyarat visual, efek suara, dan bagian musik memakai id itu (`T("bentar")`),
jadi saat rekaman datang cukup mengganti angka mulai/akhir; semua ikut bergeser. Waktu awal dibuat `alat/waktu_awal.py`.

## Aset
Semua dibuat dari kode di repo ini. Kemasan, toko, aplikasi chat = fiktif tanpa merek ("WhatsApp" hanya di narasi). Angka = SIMULASI/ILUSTRASI/ANALOGI (tertulis di layar).
Font Inter, Anton, Space Grotesk (OFL, `public/fonts`).

## Perintah
```bash
python3 alat/waktu_awal.py            # hanya untuk waktu perkiraan
python3 musik/buat_musik.py && python3 alat/buat_sfx.py
npx remotion still src/index.ts Video out/x.png --frame=N --scale=0.4
npx remotion render src/index.ts Video out/pov-barang-ep01-pratinjau.mp4 --scale=0.5 --crf=26 --concurrency=4   # ±1,5 menit
npx remotion render src/index.ts Video out/pov-barang-ep01-final.mp4 --crf=18 --concurrency=4
```

## Saat posting
Video mi instan versi lama pernah dihapus TikTok (6 Des 2026) — ini file baru, jangan unggah ulang yang lama.
Suara CapCut → "Konten yang dihasilkan AI"; menyebut PRASARA → "promosi bisnis sendiri". Daftar cek lengkap di `CLAUDE.md` repo.
