# AI JUGA PUNYA CERITA · Ep 01 "Manusia yang Tidak Pernah Merasa Cukup"

Motion graphics vertikal 1080×1920, 30 fps. Naskah, arahan suara & cue efek: `naskah/ai-juga-punya-cerita-ep01/`.
Durasi = 128 dtk (3840 frame): naskah utuh, mengikuti rekaman narasi apa adanya (keputusan pemilik 6 Des 2026: "durasi sesuaikan saja, jangan merusak alur dan audio").

## Status
- [x] Proyek Remotion + komponen seri `src/seri/` (Mascot Lyra/Claude/Dewo dengan ekspresi, KineticText, AnimatedCounter, ChatBubble, ProjectCard, CalendarGrid, Notification, Subtitle, SceneTransition, Laptop, JamPasir, JamDinding, Ikon)
- [x] 6 adegan (`src/ep01/`), lapisan latar/tengah/depan dengan parallax, pergantian sapu (komedi) & silang-pudar (adegan 4–5)
- [x] Thumbnail (komposisi `Thumbnail`)
- [x] Audit gambar diam tiap 1,5 dtk (tanpa elemen bertumpuk; konten di area aman)
- [x] Durasi: naskah utuh, ±2:08 mengikuti rekaman (versi padat tidak dipakai)
- [x] Narasi: suara **CapCut** (teks-ke-suara) pilihan pemilik → `public/audio/narasi-ep01.m4a` (diambil audionya saja dari unggahan .mov, utuh tanpa potongan, mono, −21 LUFS). WAJIB label "Konten yang dihasilkan AI" saat posting.
- [x] `REKAMAN` di `src/ep01/naskah.ts` ditulis `alat/rekaman.py` (batas = jeda suara + teks CapCut; potongan di dalam satu ruas dibagi per jumlah kata)
- [x] Musik buatan kode `musik/buat_musik.py` (jenaka adegan 1–3, diam sebelum "Anjir", piano adegan 4–5, berhenti mendadak di NEW PROJECT; otomatis turun saat narator bicara)
- [x] Efek `src/ep01/efek.ts` (WAV dari `sfx/gen.py`, cue di `naskah/.../sfx-cue.md`)
- [x] Render MP4 pertama (6 Des 2026) — menunggu pemilik mendengar campuran audio

## Sinkron bila rekaman diganti
1. `ffmpeg -i narasi -af silencedetect=noise=-36dB:d=0.12 -f null -` → ubah tabel `RUAS` di `alat/rekaman.py`, jalankan `python3 alat/rekaman.py`.
2. Semua animasi & efek memakai nomor potongan (`W(adegan)[k]`), jadi otomatis ikut. Cek dengan `npx tsx alat/waktu.ts`.
3. Musik: `npx tsx musik/ekspor_waktu.ts && python3 musik/buat_musik.py`. Efek: `python3 -I ../../sfx/gen.py public/sfx`.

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
