# TOKO SUBUR — Di Balik Sebuah Bisnis · Episode 02 "Semua Orang Mengejar Cuan, tapi Siapa yang Mengendalikan Permainan?"

Video edukasi vertikal 1080×1920, 30 fps. Durasi 194 dtk (rekaman narasi 186,1 dtk + kartu penutup). Struktur proyek sama dengan Ep01.

## Status
- [x] Naskah final (`NASKAH.md`; perbaikan 2a/2b + penutup "Komen satu kata: PRASARA", disetujui pemilik 5 Des 2026) & naskah sutradara (`NARASI_SUTRADARA.md`)
- [x] Aset 3D baru (`blender/objek3d.py`): pose "hp" (memegang HP) untuk pemilik, pedagang, pembeli, pembeli2; tokoh baru `pedagang2`; pedagang bingung/kaget; kotak kue viral generik & tumpukannya (tanpa merek)
- [x] 7 adegan Remotion (`src/ep02`), tata letak diaudit tiap 2,5 dtk (tanpa elemen bertumpuk; area konten y 220–1300)
- [x] Berita nyata: sementara **KARTU SUMBER** (nama media, tanggal, ringkasan sendiri) — bukan screenshot. Ganti dengan screenshot asli: simpan di `public/berita/news_detik_april.png` & `news_idn_desember.png`, isi `gambar` di `BERITA` (`src/ep02/bagian2.tsx`)
- [x] Layar aplikasi seperti Ep01 (permintaan pemilik): Saran Belanja (perkiraan habis), Pusat Tindak Lanjut (stok menipis), Analisis Bisnis (skor) — tangkapan harness Ep01 (`../dibalik-bisnis-ep01/prasara-layar`, DATA CONTOH, tanpa logo di layar); nama PRASARA + logo HANYA di ajakan komentar penutup
- [x] Musik latar disintesis kode (`musik/buat_musik.py` → `public/musik/musik-ep02.m4a`), mengikuti suasana per adegan & berhenti setelah kalimat terakhir
- [x] Efek suara disintesis kode (`sfx/buat_sfx.py`, +notif, geser, kerumunan, glitch, ketik) — penempatan `src/ep02/efek.ts`
- [x] Rekaman narasi pemilik (unggahan .mov CapCut 5 Des 2026, 188,7 dtk) → `public/audio/narasi-ep02.m4a` (dipotong 186,6 dtk + fade 0,2). Pemilik membaca naskah VERSI BRIEF: "algoritma TikTok", "yang satu… yang satunya", penutup "Kalau punya sistem kayak gitu… Tulis di komentar." Subtitle = kata yang diucapkan; waktu `REKAMAN` = batas kalimat caption CapCut dirapatkan ke jeda suara (silencedetect −38 dB, d 0,12). Adegan 2 tetap memperjelas "yang satu/yang satunya" lewat label di layar (MODAL UDAH MUTER di pedagang 100 pcs).
- [x] Render MP4 versi rekaman ini (tanpa penutup PRASARA; kartu akhir "Tulis jawaban lo di komentar")
- [ ] Penutup PRASARA ("Gimana kalau semua sistem yang kita bahas tadi ternyata bisa lo miliki tanpa harus punya perusahaan gede? Penasaran gimana caranya? Komen satu kata: PRASARA.") BELUM direkam. Bila rekaman tambahannya masuk: sambung audio di belakang narasi, tambah 4 potongan (k12–k15) di adegan 7 di `NASKAH` & `REKAMAN` — Adegan7, efek, dan kartu akhir otomatis berganti ke versi PRASARA — lalu ulang musik & render.

## Setelah rekaman narasi masuk
1. Sinkron (sama dengan Ep01): teks subtitle = kata yang diucapkan, `REKAMAN` = waktu per potongan.
2. `npx tsx musik/ekspor_waktu.ts && python3 musik/buat_musik.py` (musik mengikuti waktu baru).
3. Ukur volume musik/efek vs suara (musik `VOL_MUSIK` di `Ep02.tsx`), audit gambar diam, render.

## Aset
Font Inter (OFL). 3D = skrip sendiri. Layar aplikasi = tangkapan kode sendiri (DATA CONTOH). Musik & efek suara = buatan kode sendiri (numpy), tanpa sampel/rekaman pihak lain. Berita = kartu sumber berisi ringkasan sendiri (tautan di keterangan video). Narasi = suara pemilik.

## Perintah
```bash
npm i
blender -b -t 4 -P blender/objek3d.py -- pemilik_hp pemilik_hp_kedip kotak_kue ...   # 3D → public/3d
python3 sfx/buat_sfx.py                                   # efek suara → public/sfx
npx tsx musik/ekspor_waktu.ts && python3 musik/buat_musik.py   # musik → public/musik
node alat/stills.mjs pratinjau/a 75                  # audit gambar diam tiap 2,5 dtk
npx remotion render src/index.ts Ep02 out/dibalik-ep02.mp4
```
