# Perang yang Tidak Ada Pemenangnya · Episode 01

Video cerita vertikal 1080×1920, 30 fps, tentang dilema tahanan (Prisoner's Dilemma) lewat dua penjual nasi goreng dan es teh gratis. Gaya: diorama kertas 3D dengan kamera bergerak, dikerjakan dengan Remotion.

## Status
- [x] Rancangan tokoh: kartu tokoh, ekspresi, dan uji gerak 15 detik tanpa suara
- [ ] **Persetujuan pemilik atas tokoh**
- [ ] Judul seri (jangan dipasang di gambar sebelum diputuskan pemilik)
- [ ] Sumber narasi: suara pemilik atau CapCut
- [ ] Papan cerita, musik, efek suara, video penuh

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
- `src/Panggung.tsx` kamera 3D · `src/Desa.tsx` dunia tetap episode · `src/UjiGerak.tsx` uji gerak

**Penting:** tokoh digambar di `LapisDatar` (posisi 3D dihitung rumus, gambarnya 2D). Jangan kembalikan ke elemen CSS-3D: Chrome membuang sebagian tokoh di tengah render.

## Perintah
```bash
npm ci
npx remotion still Keluarga out/Keluarga.png     # juga: Narator, Kamu, Tetangga, TukangEs, Pelanggan
bash alat/lembar.sh 14 out/lembar.jpg            # lembar cek uji gerak (butuh ImageMagick)
npx remotion render UjiGerak out/uji-gerak.mp4
```

## Aset
Semua gambar dibuat dari kode; uang dan tampilan HP rekaan. Font Plus Jakarta Sans dan Playfair Display (SIL OFL 1.1). Belum ada musik atau suara.
