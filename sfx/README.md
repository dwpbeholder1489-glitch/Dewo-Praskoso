# Efek suara buatan kode

Semua efek dibuat dari rumus di `gen.py`: tidak ada rekaman atau aset pihak ketiga, jadi aman dari masalah lisensi (video tidak dibisukan TikTok/Instagram). Hasil selalu sama (seed tetap).

```bash
python3 -I sfx/gen.py video/<proyek>/public/sfx    # buat semua WAV ke folder proyek
```
`sfx/out/` dan WAV hasil tidak di-commit — buat ulang kapan saja dari `gen.py`.

## Daftar efek
| Nama | Durasi | Bunyi | Dipakai untuk |
|---|---|---|---|
| `kasir` | 0,8 dtk | "ting-ting" lonceng | transaksi terjual, mesin kasir |
| `koin` | 0,6 dtk | dua denting tinggi | uang masuk, laba, kas bertambah |
| `pop` | 0,12 dtk | letupan naik | angka/label/ikon MUNCUL di layar |
| `tik` | 0,05 dtk | ketukan pendek | hitungan, daftar diurutkan, hari berganti |
| `notif` | 0,55 dtk | dua nada naik | sistem mencatat / menandai sesuatu |
| `bip` | 0,22 dtk | satu bip | satu masalah muncul (peringatan ringan) |
| `alarm` | 0,66 dtk | bip ×3 | kondisi kritis (stok habis, kas minus) — hemat, maks. 2× per video |
| `whoosh` | 0,7 dtk | desir | pindah adegan / benda melintas |
| `kardus` | 0,4 dtk | dentum tumpul | dus diletakkan/jatuh |
| `truk` | 2,5 dtk | dengung mesin | pengiriman supplier (paling kurang meyakinkan, pakai pelan) |
| `desir` | 0,34 dtk | desir cepat | kartu/halaman terlempar, video bertempo cepat |
| `hantam` | 0,5 dtk | dentum + ketuk | judul/logo mendarat tepat di ketukan |
| `klik` | 0,12 dtk | klik tetikus | kursor menekan tombol |
| `kilau` | 0,9 dtk | empat denting naik | konfeti, logo, "selesai" |

Empat efek terakhir ditambahkan 28 Des 2026 untuk `video/promo-portofolio`; belum didengar pemilik.

Efek ini terdengar "digital" (bukan rekaman asli) — sudah diterima pemilik (5 Des 2026). Claude TIDAK bisa mendengar audio: setiap perubahan bunyi wajib didengar pemilik dulu.

## Aturan umum (berlaku di semua episode)
1. **Narasi nomor satu.** Volume `<Audio>` Remotion: narasi `1`; efek `0.2–0.4` (pakai angka di cue sheet episode); musik latar (bila ada) `0.08–0.12`, turun ke `0.05` selama narator bicara.
2. **Tepat di visual, bukan di kata.** Efek mulai 2 frame SEBELUM puncak visual (angka muncul, dus mendarat). Visual sendiri mengikuti kata di narasi.
3. **Jangan menimpa angka yang diucapkan.** Saat narator menyebut angka, efek maks. volume `0.25` dan yang pendek saja (`pop`/`tik`/`koin`).
4. **Tidak berdesakan.** Jarak antar efek minimal 0,25 dtk; paling banyak 2 efek berbunyi bersamaan. Rata-rata ≤ 1 efek per 2 detik.
5. **Sunyi itu efek juga.** Kalimat penting/pertanyaan kunci dibiarkan tanpa efek. Jeda "musik berhenti" = SEMUA audio mati (bukan efek).
6. **Pergantian adegan** = `whoosh` di dalam jeda "/ /", bukan di atas kata pertama adegan berikutnya.
7. **Uji di speaker HP.** Bunyi rendah (`truk`, `kardus`) sering tak terdengar di HP; naikkan sedikit bila pemilik bilang hilang, jangan menambah bass.
8. **Jangan** memakai efek dari `remotion.media` atau suara meme (lisensi tidak jelas, tidak cocok untuk konten usaha).

## Menyelaraskan dengan rekaman narasi
Waktu efek ditulis di cue sheet sebagai **kata pemicu**, bukan detik — karena detik baru diketahui setelah narasi direkam.
1. **Batas adegan**: cari jeda "/ /" (±1 dtk) di rekaman:
   `ffmpeg -i narasi.m4a -af silencedetect=noise=-35dB:d=0.7 -f null - 2>&1 | grep silence_`
   Bila pemilik merekam satu file per adegan, batas adegan = panjang tiap file (`ffprobe`).
   Bila jumlah jeda yang ditemukan ≠ jumlah pergantian adegan: turunkan/naikkan `d` (0,5–1,0) atau `noise`; jangan menebak — tanyakan pemilik.
2. **Posisi kata di dalam adegan**: (a) bila transkripsi Whisper (`remotion-captions`) berjalan, pakai waktu katanya; (b) bila tidak (Whisper WebGPU bisa gagal tanpa GPU di cloud), perkirakan sebanding urutan kata dalam adegan (laju bicara dianggap rata) — tulis bahwa ini perkiraan.
3. Simpan semua waktu di satu file data (mis. `src/ep01/cues.ts`: `{efek, frame, volume}`), jangan tersebar di komponen — supaya koreksi cukup di satu tempat.
4. Render pratinjau MP4 kecil (mis. 540×960) → pemilik mendengar → koreksi per efek dalam frame ("kasir telat 5 frame").
5. Bila narasi direkam ulang, ulangi langkah 1–4; jangan memakai waktu lama.
