# TOKO SUBUR — Bagaimana dan Mengapa? · Episode 01

Video edukasi vertikal 1080×1920, 30 fps, 89 detik: *kenapa beli satu dus bisa lebih murah per bungkus?*
Episode pertama dari seri 10 episode.

## Status
- [x] Contoh gaya (3D dus + karakter + label harga) → disetujui pemilik (5 Des 2026)
- [x] Tangkapan layar PRASARA (Barang & stok, Kas, Analisis Bisnis), nama toko "TOKO SUBUR" → disetujui
- [x] Adegan 8 bergaya motion graphic (HP kecil + potongan layar asli melayang) → disetujui
- [x] 12 gambar 3D: dus tertutup/terbuka/potongan, bungkus mi, rak penuh/hampir kosong, tumpukan dus, truk, pabrik, gudang, warung TOKO SUBUR, uang (generik)
- [x] 9 gambar pratinjau (satu per adegan) → disetujui
- [x] Karakter & latar 3D (Blender: 4 tokoh bergaya boneka, latar warung & luar ruang) → disetujui pemilik
- [x] Render MP4 tanpa suara (88 dtk, ±2 menit render; MP4 TIDAK di-commit, dikirim ke pemilik)
- [x] Sinkron dengan rekaman narasi pemilik: `public/audio/narasi-ep01.m4a` (suara diambil dari unggahan .mov CapCut 5 Des 2026, dipotong 84,3 dtk tanpa logo penutup CapCut). Waktu adegan & subtitle mengikuti jeda kalimat rekaman (ffmpeg silencedetect); teks subtitle = kata yang diucapkan.
- [x] Render MP4 dengan narasi (86 dtk, ±2,2 menit render)
- [x] Versi "bikin penasaran" (permintaan pemilik 5 Des 2026): adegan 8 judul berupa pertanyaan + sebagian layar PRASARA dibuat buram bertanda "?"; adegan 9 diperpanjang 3 dtk: "Penasaran cara kerjanya?" + ajakan (Ikuti Episode 02, Link di bio, Komentar "PRASARA", prasara-id.vercel.app = alamat situs PRASARA saat ini). PRASARA tetap hanya di adegan 8–9.
- [ ] Musik/efek suara: belum ada (belum ada sumber bebas lisensi yang dipilih)

## Struktur
| Folder | Isi |
|---|---|
| `src/seri/` | Komponen dipakai ulang semua episode: `tema.ts` (warna, font, area aman), `Karakter.tsx` (kartun 2D: kedip, angguk, tunjuk), `Objek3D.tsx` (gerak gambar 3D), `LabelHarga.tsx` (+ penanda **Ilustrasi harga**), `Angka.tsx`, `Subtitle.tsx`, `Latar.tsx`, `Grafis.tsx` (panah, pil, jam), `Merek.tsx` (logo TOKO SUBUR & PRASARA), `LayarHP.tsx` (bingkai HP, potongan layar, chip, label DATA CONTOH), `Tokoh3D.tsx` (karakter 3D: kedip, ganti pose, angguk; `Latar3D`) |
| `src/ep01/` | Adegan khusus episode 01: `Ep01.tsx` (urutan & waktu 9 adegan), `Adegan1sd3.tsx`, `Adegan4sd9.tsx`, `Adegan8.tsx` |
| `blender/objek3d.py` | Pembuat objek 3D (satu fungsi per objek). Hasil PNG + `.blend` di `public/3d/` |
| `prasara-layar/` | Harness render layar PRASARA dari kode **asli** repo kos-hunian (hanya dibaca) dengan DATA CONTOH |

## Perintah
```bash
npm i
# gambar 3D (Cycles CPU, ±30 dtk per gambar 1080², 48 sampel)
blender -b -t 4 -P blender/objek3d.py            # semua objek (±2,5 menit, 4 CPU)
# pratinjau satu frame (detik × 30)
npx remotion still Ep01 out/pratinjau/1.png --frame=180
# video penuh (hanya setelah disetujui)
npx remotion render Ep01 out/ep01.mp4
# layar PRASARA (butuh repo kos-hunian di ../../../kos-hunian atau env KOS_HUNIAN)
cd prasara-layar && npm i && node bangun.mjs && node potret.mjs /barang /kas "/analisis?p=bulan_lalu#1540"
```

## Layar PRASARA (adegan 8)
- Dirender dari komponen asli kos-hunian (`KosProvider`, layout aplikasi, halaman, `app/globals.css`) dengan esbuild.
  Yang ditiru hanya `@/lib/supabase` (klien palsu berisi DATA CONTOH, `prasara-layar/data-contoh.js`) dan `next/*`.
- Tidak login ke akun mana pun; semua permintaan ke luar localhost diblokir saat memotret. Nama toko di layar = "TOKO SUBUR" (keputusan pemilik); semua angka = DATA CONTOH.
- Label "DATA CONTOH" ditampilkan di video di atas tangkapan layar.

## Aset & lisensi
| Aset | Sumber | Lisensi |
|---|---|---|
| Font Inter (`public/fonts/`) | paket Ubuntu `fonts-inter` (github.com/rsms/inter) | SIL OFL 1.1 — `public/fonts/LISENSI-Inter.txt` |
| Gambar 3D (`public/3d/`) | dibuat sendiri dengan Blender (`blender/objek3d.py`) | milik pemilik |
| Karakter, label, grafik | digambar dengan kode (SVG/React) | milik pemilik |
| Logo & layar PRASARA | repo kos-hunian milik pemilik | milik pemilik |
| Musik & efek suara | **belum ada** — belum ditemukan sumber bebas lisensi yang bisa diunduh dari sesi ini | — |

Kemasan di video generik ("MI INSTAN"), tanpa merek pihak lain. Uang kertas & koin = desain generik, bukan rupiah asli. Semua harga = **ilustrasi**.

## Lisensi Remotion
Gratis untuk perorangan/perusahaan sampai 3 orang (cek skill `remotion-license` sebelum dipakai untuk klien).
