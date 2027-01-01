# Eps 5 "Kloset" (2.5D)

Tokoh kartun datar di panggung 3D, memakai skill `2-5d-skill`. Gaya 2.5D dipilih pemilik 1 Jan 2027 setelah melihat gambar uji shot 5, 17 dan 41.

## Isi
| Berkas | Isi |
|---|---|
| `pemain.py` | Tokoh: `kamu` (kaus oranye), `tetangga` (topi jerami), kambing, buntalan merah |
| `mundo.py` | Latar 3D: halaman belakang, potongan pipa S, bilik saat senja |
| `plano.py` | Waktu dan kamera tiap adegan |
| `cena2d.py` | Gerak tokoh dan efek tiap adegan |

Nama adegan = nomor shot + huruf, misalnya `s05a`. Penandaan waktu masih sementara dan akan digeser mengikuti rekaman narasi (kecepatan asli, 1×).

## Cara render
Pasang alatnya dulu: `.claude/skills/2-5d-skill/scripts/pasang_cloud.sh`, lalu dari folder ini:

```
SHOT=05 python .../short.py proof . s05a:30 s05c:118     # gambar diam
SHOT=05 python .../short.py smooth .                     # pratinjau halus
```

Tanpa `SHOT`, semua adegan dirender. Untuk pemilik kirim `proof` atau `smooth`, bukan `draft` (patah-patah).

## Status
- Shot 5: video halus 5,3 detik sudah dikirim 1 Jan 2027 (tanpa suara), menunggu penilaian pemilik. Di close-up kaus tokoh masih terlihat; naskah meminta hanya kepala yang tampak di atas semak.
- Shot 17 dan 41: baru susunan gambar uji; geraknya belum dinilai.
- Narasi (suara Brian, 2 menit 21 detik) dan efek suara: sudah ada di `som/`, menunggu didengar pemilik. Waktu di `plano.py` belum disesuaikan.
- Shot lain, subtitle dan musik: belum dibuat.
- Shot 38–39: tangki penuh masih bisa menyiram sekali saat air mati. Perbaiki lewat gambar: siraman pertama berhasil, tangki tidak terisi lagi, tekanan kedua kosong. Narasi tetap.
- Naskah dan arahan suara: `naskah/kloset-ep05/`. Tahun 1775 dan 1980 sudah dicek; fakta lain belum.

## Kredit
Mesin 2.5D "Histórias em código" oleh LABS (github.com/paullabs). Gratis termasuk untuk video monetisasi, tidak boleh dijual. Syarat lengkap ada di LICENSE skill. Semua tokoh dan latar episode ini digambar dengan kode; langit dan tekstur bawaan berasal dari mesin tersebut.
