# Kita Berdua — video foto pernikahan (39 dtk, 1080×1920)

Gaya kolase kertas dengan kamera yang melompat mengikuti ketukan (145 BPM). Foto dipakai apa adanya, tidak diubah AI.

**Foto dan lagu tidak ada di repo** (repo ini publik, foto pribadi, lagu milik Bruno Mars). Untuk merender ulang, isi dulu:
- `public/foto/`: `8483 8532 8684 8748 8801 8829 8831 8837 8841` (`.jpg`)
- `public/musik/campuran.wav`: `python3 alat/campur.py lagu.wav folder_sfx public/musik/campuran.wav`
  (lagu WAV 44,1 kHz stereo; efek dari `sfx/gen.py`; perlu `numpy`)

| Mau ubah | Buka |
|---|---|
| Tulisan | `src/teks.ts` |
| Gerak kamera & ketukan | `src/waktu.ts` |
| Adegan & foto | `src/Kita.tsx` |

Pratinjau: `node alat/lembar.mjs <folder> <ketukan...>`. Render: `npx remotion render Kita out/kita-berdua.mp4 --crf=19`.
Font (OFL, Fontsource): Inter Tight, Lobster, Playfair Display, JetBrains Mono, Outfit. Ikon WhatsApp: Simple Icons.
