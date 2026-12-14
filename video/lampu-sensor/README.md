# Lampu Sensor — "Manusia bantu alat" (vertikal 1080×1920, 170 dtk)

Naskah pemilik (12 Des 2026, `naskah/lampu-sensor/naskah.md`): bapak kesal tagihan listrik → pasang lampu sensor gerak → tagihan turun → lampu mati saat diam di kamar mandi, semua penghuni jadi rajin melambai → alat yang dibuat membantu malah dibantu manusia → di bisnis: 1 transaksi dicatat di 3 aplikasi → sistem yang baik mengurangi beban → penutup hitam "Komen satu kata: PRASARA".
Gaya: motion graphic + tokoh 3D gaya mainan (seperti `video/knocker-upper`), tipografi satir dengan warna PRASARA (hijau tua #064E3B/#03231B, hijau terang #4ADE80, amber #F5B83D, koral #F2928A). Papan gaya di komposisi `Gaya` (`src/Gaya.tsx`).

## Status
- [x] Narasi: suara CapCut dari pemilik (`public/audio/narasi.m4a`, diambil dari .mov 167,97 dtk). Waktu kalimat di `src/waktu.ts`.
- [x] 32 adegan (`src/adegan.tsx`), urutan, sapuan & efek suara di `src/Video.tsx`
- [x] Draf ½ resolusi dikirim
- [x] Render final 1080×1920 (pemilik: "render final")

## Aset (semua dibuat sendiri / berlisensi terbuka)
- 3D: `blender/objek3d.py` (blok "Video Lampu Sensor": tokoh bapak/anak/istri/tamu, pose lambaiA/B & baca, rumah potong 4 ruang, kamar mandi, lampu sensor plafon). Tokoh juragan & latar toko disalin dari knocker-upper. Semua fiktif, tanpa merek.
- Nama aplikasi di layar (StokKu, JualCepat, hitung_ulang.xls) = FIKTIF. "Elon Musk" hanya di narasi/subtitle, tanpa wajah/logo.
- Musik: `musik/buat_musik.py` (disintesis dari kode). Efek suara: `alat/buat_sfx.py` (+ saklar, padam, sorak).
- Font: Inter, Anton, Playfair Display, Space Grotesk (OFL, lisensi di `public/fonts`).
- Angka grafik tagihan = ANGKA SIMULASI / ILUSTRASI (tertulis di layar).

## Perintah
```bash
blender -b -t 4 -P blender/objek3d.py -- rumah_gelap rumah_nyala kamar_mandi_diam ... --sampel 40 --ukuran 1080 --realistis   # → OBJEK3D_OUT, salin ke public/3d
python3 musik/buat_musik.py && python3 alat/buat_sfx.py saklar padam sorak
npx remotion still src/index.ts Video out/x.png --frame=N --scale=0.4
npx remotion render src/index.ts Video out/lampu-sensor-draf.mp4 --scale=0.5 --crf=26 --concurrency=4
npx remotion render src/index.ts Video out/lampu-sensor-final.mp4 --crf=18 --concurrency=4
```

## Saat posting
Label "Konten yang dihasilkan AI" (suara CapCut) + "promosi bisnis sendiri" (menyebut PRASARA). Lihat daftar cek di `CLAUDE.md` repo.
