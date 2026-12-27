# PRASARA Bisnis: video promosi, fokus toko (ritel)

Video tegak 1080×1920, 30 fps, 82 detik. Gaya mengikuti "Si Revisi": dunia kertas 3D, kamera bergerak di ketukan, maskot, teks kata demi kata, musik dan efek dari kode. Isinya dari landing page PRASARA (bagian toko/ritel).

## Alur
| Detik | Adegan | Pesan |
|---|---|---|
| 0–12 | Meja kasir malam hari | Catatan dan uang di laci tidak cocok |
| 12–24 | Rak dan tumpukan catatan | Stok tidak ketahuan, kasbon tersebar |
| 24–32 | Toko terang | Maskot merapikan nota ke satu ponsel |
| 32–44 | Kasir | Pindai, eceran/grosir, tunai/transfer/kasbon/campuran, struk |
| 44–54 | Stok | Berkurang sendiri, 1 dus = 24 botol, pengingat menipis |
| 54–66 | Uang | Kasir, stok, kas, laba terhubung; barang terlaris |
| 66–72 | Toko tutup | Rekap sudah jadi |
| 72–82 | Penutup | Coba gratis 14 hari |

## Cara membuat ulang
```
npm ci
npx tsc -p .                              # cek kode
node diam.mjs cek 5.8 38 52               # gambar diam: st/cek.png
python3 suara/suara.py cek                # musik + efek; "cek" = daftar efek yang kalah dari musik
node render.mjs 0 82 output/gambar.mp4    # gambar tanpa suara (tambah .5 di akhir = draf)
```
Lalu gabungkan `output/gambar.mp4` dengan `campur-musik-mentah.wav` atau `campur-tanpa-musik-mentah.wav` lewat ffmpeg. Render memakai Chromium bawaan sesi cloud (`/opt/pw-browsers`).

Mengubah kalimat: `naskah.json`. Mengubah gambar: `src/adegan/`. Mengubah bunyi: `suara/suara.py`.

## Suara
Tidak ada suara orang. Maskot memakai bunyi "blip" dari kode. Naskah narasi bila ingin ditambah suara: `arahan-suara.md`. Sumber suara narasi belum diputuskan pemilik.

## Sumber aset
- Mesin kamera, gerak maskot, dan sebagian alat musik: proyek "Si Revisi" milik sendiri.
- Maskot: digambar ulang dengan kode dari maskot PRASARA milik sendiri.
- Barang, ponsel, toko, ikon: digambar kode, tanpa merek.
- Musik dan efek: sintesis Python, tanpa sampel.
- Font Inter: SIL Open Font License (`public/fonts/LICENSE-Inter.txt`).
- Tekstur kertas: dibuat kode (`alat/kertas.py`).

## Angka
Semua angka adalah contoh dan diberi label "Angka simulasi" atau "Ilustrasi harga" di layar. Nama toko mengikuti contoh di landing page.
