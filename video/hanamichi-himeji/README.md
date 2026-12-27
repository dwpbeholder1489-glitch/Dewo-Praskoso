# Hanamichi — Kastel Himeji (contoh gambar)

Calon latar undangan digital "Hanamichi" (jalan bunga). Tahap ini **baru empat gambar diam** untuk menilai kemiripan dan suasana; film drone, halaman undangan, dan integrasi Studio belum dibuat.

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

## Berkas
- `mesin.js`, `model.js`, `render.mjs`, `index.html`: turunan `video/terbang-majalengka` (PR #25).
- `olah_peta.py` → `peta.js`: ekstrak OpenStreetMap (diunduh 27 Des 2026) menjadi meter.
- `dunia.js`: medan, parit, dinding batu, kota, pohon, air. `himeji.js`: menara, gerbang, jembatan, sakura. `film.js`: empat gambar.

## Sumber & batas
- Data peta **© OpenStreetMap contributors, lisensi ODbL** — atribusi wajib tampil di produk akhir.
- **Dari peta:** letak menara, parit, gerbang, jembatan, kolam, tapak bangunan, titik pohon, tinggi menara 46,4 m.
- **Tafsiran:** kontur & tinggi bukit, dinding teras, bentuk rinci bangunan, jenis pohon (peta tidak menyebut sakura), pohon tambahan, gunung latar. Altar, bunga, dan jalan kayu = tambahan kreatif, tidak ada di lokasi asli.
- Bukan salinan foto atau citra Google Maps. Tidak ada kerja sama dengan pengelola Kastel Himeji.
