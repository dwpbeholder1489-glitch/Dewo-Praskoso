# Perang yang Tidak Ada Pemenangnya · Episode 01

Video cerita vertikal 1080×1920, 30 fps, tentang dilema tahanan (Prisoner's Dilemma) lewat dua penjual nasi goreng dan es teh gratis. Gaya: diorama kertas 3D dengan kamera bergerak, dikerjakan dengan Remotion.

## Status
- [x] Tokoh disetujui pemilik (28 Des 2026)
- [x] Narasi: suara CapCut yang direkam pemilik → **wajib label "Konten yang dihasilkan AI" saat posting**
- [x] Film penuh 2 menit 26 detik, efek suara, musik asli, dan versi tanpa musik
- [ ] Pemilik menonton & mendengarkan (suara baru diukur dengan alat, belum didengar orang)
- [x] Nama seri: **"Lho, Kok Gitu?"** (dipilih pemilik 28 Des 2026, sesudah film ini dirender; belum tampil di gambar)

## Tokoh
| Tokoh | Peran | Ciri |
|---|---|---|
| Si Tanda Tanya | narator | balon kata oranye, rambut tanda tanya |
| Kamu | penjual pertama | celemek merah, ikat kepala, sutil |
| Tetangga | penjual kedua | rambut ikal, kacamata, pensil di telinga, nota |
| Tukang es batu | pemenang yang tidak ikut perang | topi ungu, handuk, sarung |
| Pelanggan | ibu, bocah, mas, kakek | mewakili seratus pelanggan |

## Isi kode
- `src/Orang.tsx` rangka manusia (siku & lutut dihitung otomatis), wajah, suasana hati
- `src/tokoh.tsx` baju & kepala tiap tokoh · `src/benda.tsx` properti & gerobak
- `src/Tanya.tsx` narator, dipakai apa adanya dari `video/bitcoin-tanya` (branch `claude/fervent-thompson-3fl14l`)
- `src/Panggung.tsx` kamera 3D · `src/Desa.tsx` rumah & uji tokoh · `src/UjiGerak.tsx` uji gerak
- **Film:** `src/naskah.ts` (satu sumber waktu: awal kalimat di rekaman + jeda tambahan) → `src/adegan.ts` (saat penting & kamera) → `src/Film.tsx` (akting) · `src/Dunia.tsx` (pasar sampai rumah tukang es) · `src/Grafis.tsx` (teks, nota, papan pilihan)
- **Suara:** `src/efek.ts` (lembar efek; daftar terbaca di `musik/efek-suara.md`) · `musik/lagu.ts` (6 lagu, semua not ditulis sendiri) · `musik/campur.py` (musik turun saat ada suara orang)

**Penting:** tokoh digambar di `LapisDatar` (posisi 3D dihitung rumus, gambarnya 2D). Jangan kembalikan ke elemen CSS-3D: Chrome membuang sebagian tokoh di tengah render.

## Perintah
```bash
npm ci
npx remotion still Keluarga out/Keluarga.png     # juga: Narator, Kamu, Tetangga, TukangEs, Pelanggan
bash alat/lembar.sh 14 out/lembar.jpg            # lembar cek uji gerak (butuh ImageMagick)
bash alat/draf.sh 36                             # lembar pratinjau seluruh film
npx remotion render Film out/final.mp4 --crf=18  # tanpa musik: tambah --props='{"musik":false}'
# menyusun ulang suara (mesin = salinan .claude/skills/anidoodle yang sudah `npm ci`; butuh numpy)
bash musik/buat.sh <salinan-mesin> public/audio/narasi-asli.m4a <folder-kerja>
```

## Aset
Semua gambar dibuat dari kode; uang dan tampilan HP rekaan. Font Plus Jakarta Sans dan Playfair Display (SIL OFL 1.1). Musik & efek suara dibuat kode dengan mesin skill `anidoodle` (Apache-2.0), tanpa sampel atau unduhan suara. Semua angka uang berlabel "Angka simulasi".
