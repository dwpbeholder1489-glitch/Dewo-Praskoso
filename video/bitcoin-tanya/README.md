# Tanya — motion grafik dari buku "Bitcoin untuk Semua Orang"

Status: **uji gaya** (±17 detik, tanpa narasi) untuk disetujui pemilik sebelum video penuh ±85 detik dibuat.

- Acuan gaya: pratinjau "Si Revisi Ep 3" milik pemilik — diorama 3D, kamera mengorbit, teks kinetik tegas + miring, masuk lewat portal. Hanya tekniknya; tokoh dan aset di sini digambar baru dengan kode.
- Tokoh: **Tanya** (balon obrolan berambut "?"), dirancang supaya bisa dipakai di topik lain. `src/Tanya.tsx` berdiri sendiri: ekspresi, tangan, kaki, dan arah hadap diatur lewat props.

| Detik | Adegan | Sumber |
|---|---|---|
| 0–6,5 | Warung: bakso sama, harga berganti | Bab 1 (harga di layar = ilustrasi) |
| 6,5–9,5 | Masuk ke dalam mangkuk | transisi |
| 9,5–17 | Ember bocor: Rp10 juta → daya beli ±Rp4,6 juta | Bab 1: inflasi rata-rata 4%, 20 tahun, `10 / 1,04^20` |

## Menjalankan
```bash
npm install
python3 -I ../../sfx/gen.py public/sfx   # efek suara
python3 alat/musik.py                    # musik latar
npx remotion render UjiGaya out/uji-gaya.mp4
bash alat/lembar.sh 16 out/lembar.jpg    # lembar pratinjau
```
Semua waktu ada di `src/waktu.ts`; sesuaikan dengan narasi bila sudah ada.

## Aset & lisensi
Font Plus Jakarta Sans dan Playfair Display (SIL OFL 1.1, lewat Fontsource). Gambar, musik, dan efek suara dibuat dengan kode di repo ini.

## Batasan isi
Edukasi, bukan ajakan membeli. Bitcoin tidak digambarkan sebagai penambal ember yang pasti berhasil. Angka simulasi selalu diberi label.
