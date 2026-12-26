# Terbang Keliling Majalengka — drone FPV 3D

Film 92,5 detik, 1920×1080, 30 fps (2775 frame); awalnya 60 detik, diperpanjang karena pemilik menilai geraknya terlalu cepat. Semua gambar dibuat dari kode (Three.js + shader sendiri), semua musik & efek suara dari `suara.py`. Tidak ada foto, video, model 3D, atau lagu orang lain.

| Detik | Tempat | Berkas |
|---|---|---|
| 0–17,5 | Bundaran Munjul (bola dunia) → Taman Raharja | `adegan_1.js` |
| 17,5–27,5 | Alun-Alun & Masjid Al-Imam | `adegan_2.js` |
| 27,5–37,5 | Bundaran Cigasong (tugu gedong gincu) | `adegan_2.js` |
| 37,5–50 | BIJB Kertajati | `adegan_2.js` |
| 50–60 | Situ Cipanten | `adegan_3.js` |
| 60–70 | Curug Muara Jaya | `adegan_3.js` |
| 70–92,5 | Terasering Panyaweuyan → Gunung Ciremai | `adegan_4.js` |

Pendukung: `mesin.js` (cahaya, kabut, awan), `tengara.js` (bangunan khas), `rinci.js` (rumah, ruko, kendaraan, orang), `model.js`, `daratan.js`, `kota.js` + `peta.js` (jalan & bangunan dari data peta), `susunan.js` (urutan, transisi, tulisan). `film.js` = gabungan `adegan_*.js` + `susunan.js`.

## Cara render
```bash
npm i three@0.180.0 @fontsource/barlow @fontsource/cormorant-garamond   # atau MODUL=<folder node_modules>
cat adegan_*.js susunan.js > film.js
GL=mesa W=1920 H=1080 node render.mjs foto 6.5,14 cek_%.jpg 8            # gambar diam
GL=mesa W=1920 H=1080 node render.mjs film potong.mp4 0 5 5              # detik 0–5
node kamera.mjs                                                         # cek kehalusan gerak kamera
python3 suara.py musik.wav && python3 narasi.py musik.wav rekaman.wav bernarasi.wav
```

## Sumber & izin
- **Tata letak jalan dan bangunan** Munjul, Alun-Alun, dan Cigasong: © kontributor OpenStreetMap, lisensi ODbL (openstreetmap.org/copyright) — cantumkan di keterangan video. Diolah `olah_peta.py`.
- Font: Barlow (SIL OFL 1.1).
- Foto lapangan & citra satelit hanya dilihat sebagai acuan bentuk; tidak dipakai di dalam film.
- Narasi: rekaman pemilik dari CapCut (suara buatan) → **wajib label "Konten yang dihasilkan AI"** saat posting. Rekaman tidak disimpan di repo.

## Yang tidak persis sama dengan aslinya
- Jarak antar tempat dipadatkan supaya muat 92,5 detik; landasan Kertajati didekatkan ke terminal.
- Rumah, warna, kendaraan, dan pohon adalah tafsiran, bukan salinan bangunan tertentu.
- Situ, curug, dan terasering dibentuk mengikuti foto, bukan data ketinggian.

## Hasil akhir (26 Des 2026)
Final 1920×1080, 30 fps, 92,5 detik (2.775 bingkai, 8 sampel/bingkai), suasana pagi cerah; ±3,75 jam render dengan 2 proses, dipecah 37 potongan 2,5 detik. Diperiksa: tidak ada bingkai macet/meloncat, suara -14,1 LUFS (narasi) dan -14,5 LUFS (tanpa narasi). MP4 dikirim ke pemilik, tidak di-commit.
