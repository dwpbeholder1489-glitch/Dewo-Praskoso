# MASALAHNYAAA… · Episode 01 — "Kenapa Lemari yang Lebih Besar Nggak Bikin Kamar Lebih Rapi?"

Seri baru (gaya disetujui pemilik 11 Des 2026). 9:16 · 1080×1920 · 30 fps · **150,1 dtk** (narasi 147,6 + tahan PRASARA ±4,5 dtk).
Status: **draf setengah resolusi (540×960) menunggu persetujuan pemilik** — belum render final. Jangan digabung sebelum pemilik bilang "tayangkan".

## Sumber & lisensi
| Bagian | Sumber |
|---|---|
| Naskah | Google Drive pemilik → `naskah/masalahnya-ep01/NASKAH.md` |
| Narasi | **Suara CapCut (teks-ke-suara)** — WAJIB label "Konten yang dihasilkan AI" saat posting. `public/audio/narasi-capcut.m4a` → `alat/narasi.sh` (hening di bunyi aneh 28,9–29,6 dtk + jeda 0,4/0,6 dtk, keputusan pemilik) → `narasi-ep01.wav` |
| Gambar 3D | Blender buatan studio (`blender/set3d.py` set & tokoh, `blender/plat.py` plat/lapisan tokoh/orbit) |
| Efek komedi | `sakuga-vfx` (MIT, J. Finkelman) direkam `alat/rekam-kanvas.mjs` → `public/efek/*.webm` |
| Musik | sintesis kode `musik/buat_musik.py` |
| Efek suara | `sfx/gen.py` (buatan kode); cue sheet `naskah/masalahnya-ep01/sfx-cue.md` |
| Font | Anton & Inter (SIL OFL, lisensi di `public/fonts`) |
Tanpa merek, tanpa uang asli (simbol Rp = ilustrasi, tanpa angka), tanpa tampilan aplikasi PRASARA.

## Membuat ulang (dari folder ini)
```sh
npm ci
bash alat/narasi.sh                                   # narasi final
python3 musik/buat_musik.py                           # musik
bash alat/efek.sh                                     # efek sakuga (public/efek, .webm tidak di-commit)
python3 -I ../../sfx/gen.py public/sfx                # efek suara
blender -b -P blender/plat.py -- --tanpa-tokoh --sampel 24 --out public/plat   # plat (draf 540)
blender -b -P blender/plat.py -- --lapisan --sampel 24 --out public/plat       # tokoh berlatar tembus
blender -b -P blender/plat.py -- --orbit 138 --ukuran 360 --sampel 16 --out public/orbit   # S08 3D bergerak
python3 alat/bbox.py                                  # titik kaki tokoh → src/ep01/bbox.ts
npx remotion render Ep01 out/draf.mp4 --scale=0.5     # draf
```
Shot list: `naskah/masalahnya-ep01/shot-list.md` · kode shot: `src/ep01/shots.tsx` · waktu kata: `src/ep01/kata.ts` (whisper + naskah).

## Waktu render terukur (4 CPU, 11 Des 2026)
- Remotion draf 540×960: 10 dtk pertama = 13 dtk; video penuh = ±95 dtk.
- Blender draf: plat 540 @24 sampel ±20 dtk/plat; lapisan tokoh 2–15 dtk; orbit 360 @16 sampel ±5 dtk/frame.
