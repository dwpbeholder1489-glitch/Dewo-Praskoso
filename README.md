# Studio Animasi

Tempat membuat animasi dan video pendek dari kode bersama Claude, memakai [Remotion](https://www.remotion.dev) (React → video MP4).

## Cara pakai (dari HP)
1. Buka sesi Claude Code baru dengan repo ini.
2. Ceritakan video yang diinginkan, misalnya: *"Buat video 10 detik 1080×1920 untuk Instagram: logo muncul, lalu tulisan 'Promo Akhir Tahun' memantul."*
3. Claude membuat proyek di `video/<nama>`, mengirim gambar pratinjau, lalu merender MP4 setelah Anda setuju.

## Isi
- `.claude/skills/remotion-*` — skill resmi Remotion (tanpa skill Peta).
- `.claude/skills/3d-animation-studio` — skill 3D (Blender/Three.js) buatan sendiri; Blender dipasang di awal sesi (lihat `CLAUDE.md`).
- `sfx/` — efek suara buatan kode (`gen.py`) + aturan pemakaiannya.
- `naskah/` — naskah & cue sheet efek suara per episode.
- `CLAUDE.md` — aturan kerja untuk Claude di repo ini.
- `video/` — proyek video (dibuat saat dibutuhkan).

## Lisensi
- Remotion gratis untuk perorangan dan usaha sampai 3 orang; selebihnya perlu lisensi perusahaan (lihat remotion.dev/license).
- Skill disalin dari github.com/remotion-dev/skills (dipasang sama seperti `npx skills add remotion-dev/skills`).
