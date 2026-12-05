# TOKO SUBUR — Bagaimana dan Mengapa? · Episode 01

Video edukasi vertikal 1080×1920, 30 fps, ±88 detik: *kenapa beli satu dus bisa lebih murah per bungkus?*
Episode pertama dari seri 10 episode.

## Status
- [x] Contoh gaya (3D dus + karakter + label harga) → menunggu persetujuan pemilik
- [x] Tangkapan layar mentah PRASARA (Barang & stok, Kas, Analisis Bisnis) → menunggu persetujuan
- [ ] 9 gambar pratinjau (satu per adegan)
- [ ] Render MP4 (hanya setelah disetujui; MP4 TIDAK di-commit)
- [ ] Sinkron dengan rekaman narasi pemilik (MP3/M4A)

## Struktur
| Folder | Isi |
|---|---|
| `src/seri/` | Komponen dipakai ulang semua episode: `tema.ts` (warna, font, area aman), `Karakter.tsx` (kartun 2D: kedip, angguk, tunjuk), `Objek3D.tsx` (gerak gambar 3D), `LabelHarga.tsx` (+ penanda **Ilustrasi harga**), `Angka.tsx`, `Subtitle.tsx`, `Latar.tsx` |
| `src/ep01/` | Adegan khusus episode 01 |
| `blender/objek3d.py` | Pembuat objek 3D (satu fungsi per objek). Hasil PNG + `.blend` di `public/3d/` |
| `prasara-layar/` | Harness render layar PRASARA dari kode **asli** repo kos-hunian (hanya dibaca) dengan DATA CONTOH |

## Perintah
```bash
npm i
# gambar 3D (Cycles CPU, ±30 dtk per gambar 1080², 48 sampel)
blender -b -t 4 -P blender/objek3d.py -- dus_tertutup dus_terbuka
# gambar diam
npx remotion still ContohGaya out/contoh-gaya.png
# layar PRASARA (butuh repo kos-hunian di ../../../kos-hunian atau env KOS_HUNIAN)
cd prasara-layar && npm i && node bangun.mjs && node potret.mjs /barang /kas "/analisis?p=bulan_lalu#1540"
```

## Layar PRASARA (adegan 8)
- Dirender dari komponen asli kos-hunian (`KosProvider`, layout aplikasi, halaman, `app/globals.css`) dengan esbuild.
  Yang ditiru hanya `@/lib/supabase` (klien palsu berisi DATA CONTOH, `prasara-layar/data-contoh.js`) dan `next/*`.
- Tidak login ke akun mana pun; semua permintaan ke luar localhost diblokir saat memotret. Toko di layar = "Toko Contoh" (fiktif).
- Label "DATA CONTOH" ditampilkan di video di atas tangkapan layar.

## Aset & lisensi
| Aset | Sumber | Lisensi |
|---|---|---|
| Font Inter (`public/fonts/`) | paket Ubuntu `fonts-inter` (github.com/rsms/inter) | SIL OFL 1.1 — `public/fonts/LISENSI-Inter.txt` |
| Gambar 3D (`public/3d/`) | dibuat sendiri dengan Blender (`blender/objek3d.py`) | milik pemilik |
| Karakter, label, grafik | digambar dengan kode (SVG/React) | milik pemilik |
| Logo & layar PRASARA | repo kos-hunian milik pemilik | milik pemilik |
| Musik & efek suara | **belum ada** — belum ditemukan sumber bebas lisensi yang bisa diunduh dari sesi ini | — |

Kemasan di video generik ("MI INSTAN"), tanpa merek pihak lain. Semua harga = **ilustrasi**.

## Lisensi Remotion
Gratis untuk perorangan/perusahaan sampai 3 orang (cek skill `remotion-license` sebelum dipakai untuk klien).
