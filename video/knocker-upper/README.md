# Knocker-Upper — "Bisnis gangguin orang tidur" (vertikal 1080×1920, ±214 dtk)

Naskah pemilik (12 Des 2026, `naskah/knocker-upper/naskah.md`): bisnis membangunkan orang di Inggris abad ke-19 → bayar mingguan (langganan) → jam alarm makin murah → kompetitornya bukan manusia → pengusaha zaman sekarang yang masih manual → "Lah, Bang…" → pelajaran: pasar bukan grup alumni → layar tiruan DATA CONTOH → penutup hitam "Komen satu kata: PRASARA".
Gaya sama dengan `video/nanas-viral` (motion graphic + tokoh 3D gaya mainan, opsi B: PRASARA hanya di akhir).

## Status
- [x] Narasi: suara CapCut dari pemilik (`public/audio/narasi.m4a`, diambil dari .mov 212,3 dtk). Waktu kalimat di `src/waktu.ts` (jeda suara + caption CapCut).
- [x] 47 adegan (`src/adegan/bagian1-3.tsx`), urutan & efek suara di `src/Video.tsx`
- [x] Draf ½ resolusi → menunggu masukan pemilik
- [ ] Render final 1080×1920

## Aset (semua dibuat sendiri / berlisensi terbuka)
- 3D: `blender/objek3d.py` (salinan skrip nanas-viral + blok "Episode Knocker-Upper": tokoh knocker/buruh/penidur, pose galah & peniup kacang, jalan Inggris, pabrik tenun, kamar tidur, jam weker, buku utang). Semua fiktif, tanpa merek.
- Layar ponsel di adegan akhir = TIRUAN bergaya PRASARA (`src/LayarPrasara.tsx`), berlabel DATA CONTOH. Aplikasi ojek & paket langganan di video = fiktif, tanpa logo asli (Netflix/TikTok/WhatsApp hanya disebut di narasi).
- Musik: `musik/buat_musik.py` (disintesis dari kode). Efek suara: `alat/buat_sfx.py` (+ ketuk, tiup, mimpi, kaca, dengkur).
- Font: Inter, Anton, Playfair Display, Space Grotesk (OFL, lisensi di `public/fonts`).
- Angka di grafik = ANGKA SIMULASI / ILUSTRASI (tertulis di layar).

## Perintah
```bash
npm ci
blender -b -t 4 -P blender/objek3d.py -- jalan_inggris knocker_galah_senyum ... --sampel 32 --ukuran 1080   # → public/3d
python3 musik/buat_musik.py && python3 alat/buat_sfx.py ketuk tiup mimpi kaca dengkur
node alat/satu.mjs <folder> <frame...>                                   # gambar diam (½ resolusi)
npx remotion render src/index.ts Video out/knocker-draf.mp4 --scale=0.5 --crf=26 --concurrency=4
npx remotion render src/index.ts Video out/knocker-final.mp4 --crf=18 --concurrency=4
```

## Saat posting
Label "Konten yang dihasilkan AI" (suara CapCut) + "promosi bisnis sendiri" (menyebut PRASARA). Lihat daftar cek di `CLAUDE.md` repo.
