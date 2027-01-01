# Eps 4: Rice Cooker

Status: kode 42 shot dan efek suara lengkap; render final (720×1280, 24 fps, dinaikkan ke 1080×1920) SELESAI 1 Jan 2027, dikirim ke pemilik dan menunggu penilaian. Susun ulang: `alat/gabung.sh` lalu `alat/kirim.sh` (ubah folder kerja S). Naskah dan shot list dari dokumen pemilik (42 shot). Narasi diterima 30 Des 2026 (130 detik, dipakai 1x); film ±136 detik.

Sumber suara: rekaman kiriman pemilik (sumber pastinya belum dikonfirmasi; bila suara buatan CapCut, video wajib diberi label AI saat posting).

- `narasi/`: rekaman dan waktu per kata. `blender/waktu.py`: waktu tiap shot dan hening tambahan sesudah lelucon.
- `suara/suara.py`: narasi + efek suara dari rumus. `alat/teks.py`: subtitle 1-3 kata. `alat/uji.py`: penyusun klip uji.

- `blender/orang.py`: tokoh "Kamu" versi ekspresif, `rasa("kaget")` dan 10 perasaan lain.
- `blender/gerak.py`: gerak pegas.
- `blender/kambing.py`, `dasar.py`, `render.py`, `perabot.py`: disalin dari `video/rumah-bukit`.
- `blender/uji_rasa.py`: lembar ekspresi. `blender/uji_akting.py`: klip uji gerak.

- `blender/adegan.py` (shot 12, 26, 40), `adegan1.py` (1-13), `adegan2.py` (14-25 dan layar HP ibu), `adegan3.py` (27-42).
- `blender/uji.sh`: lembar gambar uji cepat. `blender/antre.sh`: antrean render final.

Urutan membuat ulang: render `ibu1`, `ibu2`, `ibu3` (12 fps, layar HP) lebih dulu, lalu semua shot lewat `antre.sh`, lalu `suara/suara.py`, lalu `alat/uji.py` untuk menyusun film.
