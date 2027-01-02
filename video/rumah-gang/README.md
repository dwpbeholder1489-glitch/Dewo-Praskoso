# Rumah yang Dibelah Gang

Video vertikal 1080×1920, 30 fps, ±118 detik. Bangunan 3D (Blender), warga kartun datar (skill `2-5d-skill`).
Sumber: dokumen pemilik "Rumah yang Dibelah Gang (Shot List Detail)", 45 shot. Narasi sudah ACC.

## Status
| Tahap | Keadaan |
|---|---|
| Model bangunan sesuai tabel ukuran | selesai |
| Gambar diam shot 1 | menunggu persetujuan pemilik |
| Gambar uji shot 12, 37, 45 | belum |
| Rekam narasi, sesuaikan waktu | belum (waktu sekarang masih perkiraan 150 kata/menit) |
| Draf, lalu final | belum |

## Berkas
- `shot.tsv`: waktu, kamera, arah, label, narasi tiap shot. `*kata*` = kata dalam kotak warna di subtitle.
- `plano.py`: satu kamera menerus tanpa potongan, pindah 0,6 detik antar-shot.
- `mundo.py`: bangunan dan kampung. Tiap bagian satu induk di `GRUP` (warung, kontrakan1/2, deck, jembatan, rumah_lt1/2, dll.) supaya bisa digerakkan per shot.
- `pemain.py`: warga, kucing, sepeda. `pemain_dasar.py` dan `alam.py`: salinan dari Eps 5 Kloset.
- `cena2d.py`: pemain per shot (baru shot 1), label atas, subtitle bawah.
- `roteiro.tsv`: narasi satu kalimat per baris.

## Aturan dari dokumen
- Papan harga hanya panah naik/turun, tanpa nominal rupiah.
- Ini cerita, bukan gambar kerja. Status gang, izin, struktur jembatan, dan beban atap perlu ahli.
- Desain sendiri; tidak meniru logo, merek, atau bangunan dari video acuan.

## Yang perlu diingat
- Sebelum `smooth`/`final`: butuh perbaikan `short.py` untuk film satu klip tanpa `EMENDAS` (ada di PR #35).
- Jembatan salah (bawah 2,2 m) lebih rendah dari pintu lantai 2 (3,5 m), jadi perlu anak tangga turun.

## Sumber aset
Mesin gambar: "historias em codigo" oleh LABS (github.com/paullabs/historias-em-codigo), gratis termasuk video monetisasi, tidak boleh dijual, kredit dan lisensi wajib ikut.
Huruf: Plus Jakarta Sans (SIL OFL). Semua bangunan dan tokoh dibuat dari kode.
