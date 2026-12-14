# Video promosi PRASARA (60 detik, 1080×1920)

Komposisi: `PrasaraPromo` (1800 frame, 30 fps, tanpa musik).

## Cara pakai
```bash
npm install
npx remotion still PrasaraPromo out/cek.png --frame=470 --browser-executable=/opt/pw-browsers/chromium
npx remotion render PrasaraPromo out/prasara-promo.mp4 --browser-executable=/opt/pw-browsers/chromium
```
(`--browser-executable` dipakai karena unduhan browser bawaan Remotion diblokir jaringan sesi cloud; disetujui pemilik.)

## Sumber aset
| Aset | Sumber |
|---|---|
| `public/layar/*.png` | Tangkapan layar halaman ASLI PRASARA (repo `kos-hunian`, komponen asli + `app/globals.css`) yang dirender di Chromium dengan **DATA CONTOH**: database PostgreSQL lokal dari migrasi PRASARA, diisi lewat fungsi resmi untuk 4 bisnis fiktif (Toko Sumber Rejeki, Kos Melati, Laundry Bersih Wangi, Warung Bu Tini) dan akun fiktif "Rina Contoh". Bukan data pelanggan. Diambil 5 Des 2026. |
| Logo P | SVG dari `components/Logo.jsx` (repo `kos-hunian`), warna versi terang. Milik PRASARA. |
| `public/fonts/inter-*.woff2` | Font Inter dari paket npm `@fontsource/inter`, lisensi SIL Open Font License 1.1 (`public/fonts/LICENSE-Inter.txt`). |
| Ikon adegan "masalah" | Digambar sendiri sebagai SVG di `src/PrasaraPromo.tsx`. |

Alamat `localhost` pada layar Bagikan & QR ditutup karena hanya alamat uji.
Fakta yang ditampilkan dicek dari repo `kos-hunian`: ketersediaan jenis bisnis (`components/cine/Explorer.jsx`), masa coba 14 hari tanpa kartu kredit (`lib/plan.js`, `app/page.jsx`), QR per meja & halaman bisnis publik = Paket Pro.
