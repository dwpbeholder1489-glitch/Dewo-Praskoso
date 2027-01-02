# Rumah yang Dibelah Gang

Video vertikal 1080×1920, 30 fps, 124 detik. Bangunan 3D (Blender), warga kartun datar (skill `2-5d-skill`).
Sumber: dokumen pemilik "Rumah yang Dibelah Gang (Shot List Detail)", 45 shot. Narasi sudah ACC.

## Status
| Tahap | Keadaan |
|---|---|
| Model bangunan sesuai tabel ukuran | selesai |
| Gambar diam shot 1 | disetujui pemilik 2 Jan 2027 |
| Gambar uji shot 12, 37, 45 | disetujui pemilik 2 Jan 2027 (`gambar/`) |
| Narasi CapCut, sesuaikan waktu | selesai 2 Jan 2027: 45 kalimat dicocokkan lewat jeda suara (`som/frasa.tsv`), belum didengar orang |
| Adegan shot lainnya (41 shot) | belum |
| Draf, lalu final | belum |

## Keputusan pemilik (2 Jan 2027)
- **Dikunci:** model bangunan, warna, cahaya siang, dan ukuran orang (`U_ = .74`, anak `.60`). Jangan diubah tanpa persetujuan.
- **Shot 3:** taman atap dibuat transparan sebentar supaya kedua kontrakan terlihat jelas saat berkedip biru. Belum dikerjakan; bahan tembus pandang sudah ada (`bening`, `hantu` di `mundo.py`).
- **Shot 36:** jembatan salah diberi tangga turun. Sudah ada di model (`jembatan_salah`), dipakai juga di shot 37.
- **Lelucon dibaca dari gerak badan**, karena wajah kecil.
- **Suara:** CapCut, kecepatan 1x. Saat posting wajib label "Konten yang dihasilkan AI".
- Jangan render video dan jangan merge dulu.

## Perubahan dari dokumen
- **Kamera shot 37** dipindah dari (1,8; -13; 11,7) ke (6,3; -13,6; 10,2), arah (7,1; 4,6; 1,5). Dari posisi asli, kolong jembatan tertutup atap warung. Disetujui pemilik 2 Jan 2027.
- **Teks akhir** muncul 2,8 detik setelah shot 45 mulai, di bawah label. Di tempat subtitle kartunya menutupi papan harga dan calon pembeli.

## Berkas
- `gambar/`: gambar diam ukuran penuh untuk persetujuan (shot 1, 12, 37, 45).
- `shot.tsv`: waktu, kamera, arah, label, narasi tiap shot. `*kata*` = kata dalam kotak warna di subtitle.
- `plano.py`: satu jalur kamera menerus tanpa potongan, pindah 0,6 detik antar-shot. Dibagi per adegan (A1 sampai A11) supaya keadaan bangunan bisa berganti; kamera di sambungan sama persis.
- `mundo.py`: bangunan dan kampung. Tiap bagian satu induk di `GRUP` (warung, kontrakan1/2, deck, jembatan, rumah_lt1/2, dll.) supaya bisa digerakkan per shot.
- `pemain.py`: warga, kucing, sepeda. `pemain_dasar.py` dan `alam.py`: salinan dari Eps 5 Kloset.
- `cena2d.py`: pemain per shot (shot 1, 12, 37, 45), label atas, subtitle bawah.
- `roteiro.tsv`: narasi satu kalimat per baris.

## Waktu
- `som/narasi.m4a` = suara CapCut dari pemilik, 121,3 detik, kecepatan asli. Layar rekamannya tidak disimpan di repo.
- Tiap shot mulai 0,2 detik sebelum kalimatnya. Film berakhir di 124 detik supaya teks akhir sempat dibaca.
- Shot 37 memendek jadi 3 detik, jadi gerak tukang balon dimajukan 16 frame. Gambarnya tetap sama.

## Aturan dari dokumen
- Papan harga hanya panah naik/turun, tanpa nominal rupiah.
- Ini cerita, bukan gambar kerja. Status gang, izin, struktur jembatan, dan beban atap perlu ahli.
- Desain sendiri; tidak meniru logo, merek, atau bangunan dari video acuan.

## Yang perlu diingat
- Sebelum `smooth`/`final`: butuh perbaikan `short.py` untuk film tanpa `EMENDAS` (ada di PR #35).
- Adegan 11 malam hari sesuai dokumen; peralihan siang ke malam di shot 42 belum dibuat.

## Sumber aset
Mesin gambar: "historias em codigo" oleh LABS (github.com/paullabs/historias-em-codigo), gratis termasuk video monetisasi, tidak boleh dijual, kredit dan lisensi wajib ikut.
Huruf: Plus Jakarta Sans (SIL OFL). Semua bangunan dan tokoh dibuat dari kode.
