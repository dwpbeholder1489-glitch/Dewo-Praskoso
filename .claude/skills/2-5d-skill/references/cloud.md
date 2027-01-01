# Catatan sesi cloud (diuji 1 Jan 2027)

## Memasang
```
sh .claude/skills/2-5d-skill/scripts/pasang_cloud.sh
```
Selesai ±15 detik, ±1,8 GB di `~/.2-5d-skill` (di luar repo, hilang bersama container, jadi jalankan lagi tiap sesi baru). Setelah itu pakai Python yang dicetak skrip (`~/.2-5d-skill/venv/bin/python`) untuk semua perintah `short.py`.

`download.blender.org` diblokir di sesi cloud dan Blender bawaan hanya 4.0.2, sedangkan mesin ini butuh 5+. Karena itu Blender 5.2.6 diambil dari PyPI (`bpy`) dan dipanggil lewat `scripts/blender_shim.py`. Blender 4 untuk skill lain tidak berubah.

## Pratinjau dan waktu render (4 CPU)
| Perintah | Hasil | Terukur |
|---|---|---|
| `proof` | gambar diam | 10–17 detik per adegan |
| `draft` | tiap frame ke-3, 540×960, **patah-patah ±10 gambar/detik** | 4 menit untuk film 9 detik |
| `smooth` | semua frame, 1080×1920, latar kasar | 16 menit untuk film 9 detik; 30 fps, tanpa frame macet |
| `final` | semua frame, latar lebih halus | latar ±8 detik/frame (diukur dari 6 frame); film 60 detik ±4 jam untuk latar saja, perkiraan ±5 jam dengan tokoh. Belum pernah dijalankan penuh |

`draft` hanya untuk pemeriksaan sendiri. Ke pemilik kirim `proof` atau `smooth`: pada 1 Jan 2027 pemilik menilai draf "lag".

## Aturan studio yang menang
- Proyek di `video/<nama>`. Hasil render (`_draft/`, `_smooth/`, `_final/`, `_prova/`, `*.mp4`) tidak di-commit.
- Narasi, label AI, angka, merek, dan daftar cek posting: ikuti `CLAUDE.md`. Kecepatan narasi tetap 1×.
- Untuk narasi Indonesia pakai `voice ... --lang id` (**belum diuji**; mengunduh model ±500 MB, tanyakan pemilik dulu).
- Periksa juga dengan skill `motion-qa` dan `sinematografi`.
- Tokoh dan latar contoh bergaya pedesaan Australia. Suasana Indonesia harus dibuat sendiri di `mundo.py`.

## Yang berbeda dari zip asli
Ditambah: `blender_shim.py`, `pasang_cloud.sh`, berkas ini, perintah `smooth`, dan pencarian Blender di `~/.2-5d-skill/bin`. `SKILL.md` ditambah satu bagian penunjuk. Selain itu sama dengan zip pemilik. Mesin LABS tidak disalin ke repo; diunduh pada versi terkunci `684de45`.

## Potongan langsung tanpa transisi (1 Jan 2027)
`EMENDAS = []` di `plano.py` sekarang boleh. Mesin asli berhenti di tahap penggabungan bila tidak ada transisi; `short.py` (fungsi `join`) mengatasinya pada salinan skrip, bukan pada berkas mesin. Terbukti di `video/kloset-ep05` shot 5.
