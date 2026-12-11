# Studio Animasi

Tempat membuat animasi dan video pendek dari kode bersama Claude, memakai [Remotion](https://www.remotion.dev) (React → video MP4).

## Cara pakai (dari HP)
1. Buka sesi Claude Code baru dengan repo ini, environment **Studio Animasi** (Blender + Mesa terpasang otomatis).
2. Ceritakan video yang diinginkan, misalnya: *"Buat video 10 detik 1080×1920 untuk Instagram: logo muncul, lalu tulisan 'Promo Akhir Tahun' memantul."*
   Untuk seri: lampirkan naskah lalu tulis, misalnya, *"Ini naskah TOKO SUBUR Ep05. Ikuti skill toko-subur-video. Cek naskah dulu dan kirim pratinjau gambar diam per adegan; jangan render MP4 sebelum saya kirim rekaman suara."*
3. Claude membuat proyek di `video/<nama>`, mengirim gambar pratinjau, lalu merender MP4 setelah Anda setuju.

## Isi
- `.claude/skills/remotion-*` — skill resmi Remotion (tanpa skill Peta).
- `.claude/skills/anidoodle` — gambar & film digambar kode, 32 gaya (Apache-2.0). Contoh: `video/contoh-anidoodle`.
- `.claude/skills/sakuga-vfx` — efek 2D gaya anime untuk video (MIT). Lihat `VIDEO.md`.
- `.claude/skills/webgl-fluid` — asap, uap, dan tinta WebGL untuk video (MIT).
- `alat/rekam-kanvas.mjs` — perekam halaman animasi frame demi frame (dipakai dua skill di atas). Contoh: `video/contoh-sakuga-fluida`.
- `.claude/skills/motion-qa` — pemeriksaan animasi sebelum render final dan referensi alat motion design.
- `.claude/skills/3d-animation-studio` — skill 3D (Blender/Three.js) buatan sendiri; Blender dipasang di awal sesi (lihat `CLAUDE.md`).
- `.claude/skills/toko-subur-video` — resep seri TOKO SUBUR ("Di Balik Sebuah Bisnis").
- `.claude/skills/ternyata-ada-alasannya` — resep seri "TERNYATA ADA ALASANNYA".
- `.claude/skills/sinematografi` — sudut & gerak kamera profesional untuk adegan 3D (modul `kamera.py`).
- `sfx/` — efek suara buatan kode (`gen.py`) + aturan pemakaiannya.
- `naskah/` — naskah & cue sheet efek suara per episode.
- `CLAUDE.md` — aturan kerja untuk Claude di repo ini.
- `video/` — proyek video (dibuat saat dibutuhkan).

## Lisensi
- Remotion gratis untuk perorangan dan usaha sampai 3 orang; selebihnya perlu lisensi perusahaan (lihat remotion.dev/license).
- Skill disalin dari github.com/remotion-dev/skills (dipasang sama seperti `npx skills add remotion-dev/skills`).
