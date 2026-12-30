# Dari Lubang Jadi Rumah di Dalam Bukit

Video vertikal 1080×1920, 30 fps, ±2 menit 8 detik. Animasi 3D dari kode (Blender Cycles lewat Python, tanpa AI gambar/video), narasi suara CapCut/Dreamina kiriman pemilik (kecepatan asli), efek suara dari kode, **tanpa musik**. Naskah: `naskah/rumah-bukit/naskah.md`.

## Enam teknik yang diminta
| Teknik | Dipakai di mana | Berkas |
|---|---|---|
| Procedural instancing | rumput, bunga, daun, bulu kambing, kerikil — salinan dari sedikit contoh lewat Geometry Nodes; rumput "tumbuh" lewat satu angka | `dasar.py` `sebar`, `alam.py` |
| PBR textures | tanah, bata, kayu, kain, logam: warna + kekasaran + tonjolan dihitung dari rumus (tanpa foto) | `dasar.py` |
| Planar reflections | permukaan kolam datar; pantulannya dilacak sinar (ray tracing), bukan trik cermin | `alam.py` `kolam` |
| Emissive bloom | nyala lampu gantung, lentera, layar HP | `render.py` `siap` |
| Volumetric light | kabut volume sungguhan di adegan pintu terbuka & ruang pengap | `adegan.py` `kabut_ruang` |
| Color grading | tiap adegan punya resep warna (siang, hujan, dalam ruang, terik, senja) + grain & vignette | `alat/susun.py` `GRADE` |

Dibuat 2D saat penyusunan (bukan 3D): garis hujan, asap cerobong, garis bau, getar panas, panah beban, "z" tidur, subtitle, kartu fakta.

## Susunan
- `blender/waktu.py` = SATU sumber waktu (batas 34 shot + hening tambahan sesudah candaan).
- `blender/adegan.py` = isi tiap shot; `orang.py`, `kambing.py`, `rumah.py`, `alam.py`, `perabot.py` = bahan-bahannya.
- `blender/film.py` = merender satu shot: latar diam sekali, lalu hanya daerah yang bergerak (15 gambar/dtk; gambar antara dibuat dengan aliran optik).
- `suara/suara.py` = efek suara + narasi. `alat/susun.py` = hasil akhir.

## Cara membuat ulang
Python 3.13 dengan `bpy==5.3.1 numpy pillow opencv-python-headless scipy`, dan `ffmpeg`.
```bash
PY=python; O=out
bash alat/render_semua.sh $PY $O 2              # bisa dilanjutkan bila terputus
$PY suara/suara.py <rekaman-narasi.mov> $O/suara.wav
$PY alat/susun.py $O $O/suara.wav $O/rumah-bukit.mp4
```
Pratinjau satu gambar: `$PY blender/film.py kambing $O 360 8 15 2.4`. Hasil render tidak di-commit.

## Aset
- Font Plus Jakarta Sans (SIL Open Font License). Model, tekstur, dan bunyi seluruhnya dari kode.

## Sumber fakta (dari naskah pemilik; tidak diperiksa ulang di sesi ini)
Rumah berumput Islandia (Wikipedia: Icelandic turf house) · Coober Pedy (NASA Earth Observatory) · daun palsu, tampil 11 detik (NZ Herald) · International Traveller · Hobbiton Movie Set (Wikiwand).

## Status
Film penuh selesai dirender 30 Des 2026: 34 shot, 128,6 dtk, 1080×1920 30 fps, −14,2 LUFS. Narasi = suara buatan (wajib label AI saat posting), tanpa musik.
Menyusun ulang tanpa menghitung semua bagian: `LANJUT=1 $PY alat/susun.py …` (hapus dulu `<keluar>.bagian/<shot>.mp4` yang berubah).
Noda hitam di lengan kursi shot `tanya` ditambal langsung di gambar hasil render; bila shot itu dirender ulang, tambal lagi atau perbaiki modelnya.
Fakta di layar memakai sumber dalam naskah pemilik; belum diperiksa ulang.
