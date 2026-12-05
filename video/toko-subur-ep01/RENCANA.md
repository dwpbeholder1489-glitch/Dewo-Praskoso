# Rencana — TOKO SUBUR "Bagaimana dan Mengapa?" Episode 01

1080×1920 · 30 fps · ±70 detik (versi tanpa suara dulu; disesuaikan setelah rekaman narasi masuk).

## Komponen seri (`src/seri/`, dipakai ulang episode 02–10)
| Berkas | Isi | Status |
|---|---|---|
| `tema.ts` | Warna TOKO SUBUR (hijau #1E8E3E, hijau tua, krem latar, kuning label), font Inter, **area aman** TikTok/Reels | ✅ sketsa |
| `Karakter.tsx` | `Pelanggan`, `PemilikWarung` (celemek hijau "TOKO SUBUR"), `Pedagang`; gerak: berkedip, mengangguk, menunjuk, melambai, memegang benda; hadap kiri/kanan | ✅ sketsa |
| `Objek3D.tsx` | `Panggung3D` (kamera ortografis), `Dus` (bisa dibuka), `BungkusMi` (generik, tanpa merek), `Truk` | ✅ sketsa |
| `Rak.tsx` | Rak toko 2D/3D yang bisa diisi/dikosongkan bertahap | rencana |
| `Uang.tsx` | Lembar & tumpukan uang generik (bukan gambar uang asli) | rencana |
| `Angka.tsx` | `AngkaBerhitung` (angka naik bertahap), `Kalkulasi` (baris rumus muncul satu per satu) | rencana |
| `Harga.tsx` | `LabelIlustrasiHarga` + `TandaIlustrasi` (label "Ilustrasi harga" WAJIB menempel di setiap angka simulasi), `rupiah()` | ✅ sketsa |
| `Subtitle.tsx` | Subtitle besar maks. 2 baris, di atas area tombol aplikasi; data potongan waktu | ✅ sketsa |
| `PapanToko.tsx` | Papan nama TOKO SUBUR (branding di adegan) | ✅ sketsa |
| `PenutupTokoSubur.tsx` | Penutup berbranding + slogan episode | rencana |
| `Ikon.tsx` | Panah alur, jam/stopwatch, pabrik, gudang | rencana |

## Episode (`src/ep01/`)
- `naskah.ts` — teks narasi per adegan + waktu (satu sumber untuk adegan & subtitle).
- `Adegan1.tsx` … `Adegan7.tsx`, `Episode01.tsx` (menyusun adegan).
- Setelah rekaman masuk: waktu di `naskah.ts` diubah mengikuti rekaman; adegan ikut bergeser otomatis.

## Subtitle
Narasi dipotong jadi kalimat pendek (±6–9 kata) per potongan, tiap potongan ≥1,5 detik.

## Suara
- Situs efek suara bebas lisensi (Freesound, Pixabay, OpenGameArt, Kenney) **tidak bisa dijangkau** dari sesi cloud ini (jaringan diblokir).
- Usul: efek suara sederhana (dengung truk, "duk" kardus, "ting" kasir) **dibuat sendiri dengan kode** (bunyi sintesis), jadi tidak ada masalah lisensi. Atau tanpa efek suara sama sekali. Musik: tidak ada dulu.
