# Eps 5 "Kloset" (2.5D)

Tokoh kartun datar di panggung 3D, memakai skill `2-5d-skill`. Gaya 2.5D dipilih pemilik 1 Jan 2027 setelah melihat gambar uji shot 5, 17 dan 41.

## Isi
| Berkas | Isi |
|---|---|
| `pemain.py` | Tokoh: `kamu` (kaus oranye), `tetangga` (topi jerami), kambing, buntalan merah |
| `mundo.py` | Latar 3D: halaman belakang, potongan pipa S, bilik saat senja |
| `plano.py` | Waktu dan kamera tiap adegan |
| `adegan.py` | Gerak tokoh dan efek shot 1–4, 6–16, 18–40 |
| `cena2d.py` | Gerak shot 5, 17, 41; menggabungkan `adegan.py` |
| `cena2d_dasar.py` | Alat gerak bersama: mata, pegas, waktu lokal |
| `alat.py` | Benda 2D: pipa, tangki, uap, tangan, sekop, gayung, dan lainnya |
| `waktu.py` | Awal dan panjang tiap shot |
| `som/narasi.mp3`, `som/kata.json` | Narasi dan waktu tiap kata |
| `som/campur.py`, `som/siapkan.py` | Efek suara; menyiapkan suara dan subtitle sebelum render |

Nama adegan = nomor shot + huruf, misalnya `s05a`. Waktu 41 shot mengikuti narasi (`waktu.py`, satu kalimat = satu shot, film 143,2 detik). Di dalam kode, frame ditulis lokal: 0 = awal shot.

## Cara render
Pasang alatnya dulu: `.claude/skills/2-5d-skill/scripts/pasang_cloud.sh`, lalu dari folder ini:

```
SHOT=05 python som/siapkan.py                           # suara + subtitle shot ini, wajib sebelum render
SHOT=05 python .../short.py proof . s05a:30 s05c:118     # gambar diam
SHOT=05 python .../short.py smooth .                     # pratinjau halus
```

Ganti shot atau waktunya? Hapus dulu `_smooth/`, karena frame lama dipakai ulang.

Tanpa `SHOT`, semua adegan dirender. Untuk pemilik kirim `proof` atau `smooth`, bukan `draft` (patah-patah).

## Status
- Shot 5: geraknya disetujui pemilik 1 Jan 2027. Versi kedua memakai suara, subtitle, dan semak lebih tinggi sehingga hanya kepala yang tampak.
- Semua 41 shot (64 potongan) sudah punya latar, kamera, dan gerak; tiap potongan dicek lewat gambar diam 1 Jan 2027. Geraknya belum dinilai pemilik selain shot 5.
- Narasi (suara Brian) dan efek suara: disetujui pemilik 1 Jan 2027. Waktu efek digeser lagi mengikuti gambar tiap shot.
- Film penuh 143,2 detik (4.296 frame) dirender `smooth` 1 Jan 2027: tidak ada frame macet atau gelap, suara −16,6 LUFS, narasi pas dengan gambar. Belum dinilai pemilik. Lama render 3 jam 12 menit; satu proses latar dibatasi 2 jam, jalankan lagi perintah yang sama untuk melanjutkan.
- Musik: belum dibuat.
- Shot 38–39: tangki penuh masih bisa menyiram sekali saat air mati. Sudah diatasi lewat gambar: siraman pertama berhasil, tangki tidak terisi lagi, tekanan berikutnya kosong. Narasi tetap.
- Naskah dan arahan suara: `naskah/kloset-ep05/`. Tahun 1775 dan 1980 sudah dicek; fakta lain belum.

## Kredit
Mesin 2.5D "Histórias em código" oleh LABS (github.com/paullabs). Gratis termasuk untuk video monetisasi, tidak boleh dijual. Syarat lengkap ada di LICENSE skill. Semua tokoh dan latar episode ini digambar dengan kode; langit dan tekstur bawaan berasal dari mesin tersebut.
