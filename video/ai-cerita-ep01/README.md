# AI JUGA PUNYA CERITA · Ep 01 "Manusia yang Tidak Pernah Merasa Cukup"

Motion graphics vertikal 1080×1920, 30 fps. Naskah, arahan suara & cue efek: `naskah/ai-juga-punya-cerita-ep01/`.
Durasi sekarang = PERKIRAAN dari naskah utuh (±142 dtk); panjang akhir mengikuti rekaman narasi.

## Status
- [x] Proyek Remotion + komponen seri `src/seri/` (Mascot Lyra/Claude/Dewo dengan ekspresi, KineticText, AnimatedCounter, ChatBubble, ProjectCard, CalendarGrid, Notification, Subtitle, SceneTransition, Laptop, JamPasir, JamDinding, Ikon)
- [x] 6 adegan (`src/ep01/`), lapisan latar/tengah/depan dengan parallax, pergantian sapu (komedi) & silang-pudar (adegan 4–5)
- [x] Thumbnail (komposisi `Thumbnail`)
- [x] Audit gambar diam tiap 1,5 dtk (tanpa elemen bertumpuk; konten di area aman)
- [ ] Keputusan durasi: naskah utuh (±2:20) atau versi padat (±90 dtk) — lihat NASKAH.md
- [ ] Rekaman narasi → `public/audio/narasi-ep01.m4a`, isi `REKAMAN` di `src/ep01/naskah.ts`
- [ ] Musik & efek (buatan kode), render MP4

## Sinkron setelah rekaman masuk
1. `ffmpeg -i narasi -af silencedetect=noise=-35dB:d=0.4 -f null -` → isi `REKAMAN` (detik per potongan subtitle).
2. Semua animasi memakai nomor potongan (`W(adegan)[k]`), jadi otomatis ikut. Cek dengan `npx tsx alat/waktu.ts`.

## Aset
Font Inter (OFL). Karakter, ikon, UI = SVG/CSS buatan sendiri (maskot Claude tanpa logo perusahaan). Semua angka/proyek fiktif, berlabel "Ilustrasi fiktif".

## Perintah
```bash
npm ci
npx tsx alat/waktu.ts                      # tabel waktu
node alat/stills.mjs pratinjau/a 45        # audit gambar diam
node alat/satu.mjs pratinjau/b 300 900     # frame tertentu (½ resolusi)
python3 alat/lembar.py pratinjau/a pratinjau/lembar.jpg 8
npx remotion still src/index.ts Thumbnail out/thumbnail.png
npx remotion render src/index.ts Ep01 out/ai-cerita-ep01.mp4   # setelah rekaman & persetujuan
```
