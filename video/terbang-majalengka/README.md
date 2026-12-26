# Terbang Keliling Majalengka — drone FPV 3D

Film 90 detik, 1920×1080, 30 fps (2700 frame); awalnya 60 detik, diperpanjang karena pemilik menilai geraknya terlalu cepat. Semua gambar dibuat dari kode (Three.js + shader sendiri), semua musik & efek suara dari `suara.py`. Tidak ada foto, video, model 3D, atau lagu orang lain.

| Detik | Tempat | Berkas |
|---|---|---|
| 0–15 | Bundaran Munjul (bola dunia) → Taman Raharja | `adegan_1.js` |
| 15–25 | Alun-Alun & Masjid Al-Imam | `adegan_2.js` |
| 25–35 | Bundaran Cigasong (tugu gedong gincu) | `adegan_2.js` |
| 35–47,5 | BIJB Kertajati | `adegan_2.js` |
| 47,5–57,5 | Situ Cipanten | `adegan_3.js` |
| 57,5–67,5 | Curug Muara Jaya | `adegan_3.js` |
| 67,5–90 | Terasering Panyaweuyan → Gunung Ciremai | `adegan_4.js` |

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
- Jarak antar tempat dipadatkan supaya muat 90 detik; landasan Kertajati didekatkan ke terminal.
- Rumah, warna, kendaraan, dan pohon adalah tafsiran, bukan salinan bangunan tertentu.
- Situ, curug, dan terasering dibentuk mengikuti foto, bukan data ketinggian.
