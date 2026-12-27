# Hanamichi — Kastel Himeji (contoh gambar)

Calon latar undangan digital "Hanamichi" (jalan bunga). Sudah ada: empat gambar diam, film drone tiga perhentian (32 dtk), dan halaman contoh `halaman/index.html`. Belum: perhentian taman/altar, musik, RSVP, integrasi Studio.

| T | Gambar | Jenis shot & alasan |
|---|---|---|
| 1 | Menara muncul dari lautan awan, fajar | wide, kamera tinggi: memperkenalkan tempat, bawah lapang untuk teks sampul |
| 2 | Jembatan Sakuramon, Gerbang Otemon, menara di kejauhan | wide rendah di atas parit: mengajak masuk |
| 3 | Menara di antara sakura dari lapangan Sannomaru | low angle: megah |
| 4 | Altar bunga di kolam Taman Koko-en, sore | medium, sumbu lurus ke altar: pusat acara |

## Menjalankan
```
npm i --prefix /tmp/m three@0.180.0
MODUL=/tmp/m/node_modules GL=mesa W=1080 H=1920 node render.mjs foto 1,2,3,4 out_%.jpg 10
```
`GL=mesa` butuh paket Mesa (lihat CLAUDE.md); tanpa itu memakai SwiftShader. Hasil render tidak di-commit.

## Film & halaman
```
FILM=1 ... node render.mjs gerak                          # kecepatan & kemiringan kamera (batas miring 8 derajat)
FILM=1 W=720 H=1280 ... node render.mjs bingkai <folder> 0 32.0334 5 0/4   # jalankan 0/4..3/4 bersamaan; bisa dilanjutkan
```
Bingkai 0-195 = `film1.mp4`, 196-420 = `film2.mp4`, 421-960 = `film3.mp4` (30 fps, H.264, tanpa suara), `awal.jpg` = bingkai 0. Di `halaman/index.html`, ganti `/*UKURAN*/` dengan ukuran byte film1 dan `henti1.jpg` dengan `awal.jpg`. Titik henti = `HENTI` di `film.js`. Render penuh sekitar satu jam di 4 CPU.

## Berkas
- `mesin.js`, `model.js`, `render.mjs`, `index.html`: turunan `video/terbang-majalengka` (PR #25).
- `olah_peta.py` → `peta.js`: ekstrak OpenStreetMap (diunduh 27 Des 2026) menjadi meter.
- `dunia.js`: medan, parit, dinding batu, kota, pohon, air. `himeji.js`: menara, gerbang, jembatan, sakura. `film.js`: empat gambar.

## Sumber & batas
- Data peta **© OpenStreetMap contributors, lisensi ODbL** — atribusi wajib tampil di produk akhir.
- **Dari peta:** letak menara, parit, gerbang, jembatan, kolam, tapak bangunan, titik pohon, tinggi menara 46,4 m.
- **Tafsiran:** kontur & tinggi bukit, dinding teras, bentuk rinci bangunan, jenis pohon (peta tidak menyebut sakura), pohon tambahan, gunung latar. Altar, bunga, dan jalan kayu = tambahan kreatif, tidak ada di lokasi asli.
- Bukan salinan foto atau citra Google Maps. Tidak ada kerja sama dengan pengelola Kastel Himeji.
