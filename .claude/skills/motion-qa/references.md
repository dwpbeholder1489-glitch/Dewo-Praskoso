# Referensi motion design

Pilih alat sesuai kebutuhan adegan. Untuk proyek Blender dan Remotion, pertahankan alur proyek saat alat yang sudah tersedia memenuhi kebutuhan. Alat baru = dependensi baru: pasang hanya bila adegan memang butuh, di folder proyek video itu (`video/<nama>`), dan tanya pemilik dulu bila memasang skill pihak ketiga ke `.claude/skills`.

**Lisensi diperiksa 11 Des 2026** dari file LICENSE/README di cabang utama tiap repo (repo ada & aktif semua). Lisensi bisa berubah — cek ulang bila sudah lama.

| Kebutuhan | Proyek | Lisensi | Status untuk video kita |
| --- | --- | --- | --- |
| Simulasi asap, cairan, dan tinta | [WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) | MIT | ✅ Boleh — **TERPASANG** di `.claude/skills/webgl-fluid` (direkam dengan `alat/rekam-kanvas.mjs`) |
| Efek 2D gaya anime | [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) | MIT (huruf manga & bingkai ada di dalam kode, ikut MIT) | ✅ Boleh — **TERPASANG** di `.claude/skills/sakuga-vfx` (untuk video: `VIDEO.md`) |
| Partikel, percikan, dan jejak 3D | [three.quarks](https://github.com/Alchemist0823/three.quarks) | MIT | ✅ Boleh |
| Visual generatif dan reaktif terhadap audio | [Hydra](https://github.com/hydra-synth/hydra) | **AGPL-3.0** | ⚠️ Boleh untuk MEMBUAT video (hasil render bukan kode). Jangan masukkan kodenya ke aplikasi/situs yang dibagikan (mis. PRASARA) — AGPL mewajibkan seluruh kode ikut dibuka |
| Volume 3D dari tumpukan sprite | [sprite-stacking](https://github.com/danielwh2/sprite-stacking) | MIT | ✅ Boleh (skill agen, Python + Pillow + NumPy) |
| Animasi garis dan ilustrasi | [line-art-animation](https://github.com/JDhruv14/line-art-animation) | MIT | ✅ Boleh (skill agen, butuh Node ≥ 22.18 — sesi cloud: v22.23) |
| Animasi coretan | [anidoodle](https://github.com/alexgreensh/anidoodle) | Apache-2.0; paket suara opsional (373 MB) = rekaman VCSL **CC0** | ✅ Boleh — **TERPASANG** di `.claude/skills/anidoodle` (contoh `video/contoh-anidoodle`). Musik dibuat dari kode, tanpa rekaman berhak cipta |
| Referensi gaya motion graphics | [mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) | MIT; sampel/foto/HDRI CC0 | ✅ Boleh. Font TIDAK disertakan dan lisensinya beda-beda → pakai font OFL saja |
| Video peluncuran bergaya trailer | [cinetic](https://github.com/Leonxlnx/cinetic) | MIT | ⚠️ Kodenya boleh, tapi: (1) fitur **logo perusahaan asli** melanggar aturan repo "tanpa merek asli" — jangan dipakai; (2) musik Kevin MacLeod = **CC BY 4.0, wajib cantumkan kredit** di deskripsi; (3) suara/musik Mixkit = lisensi Mixkit sendiri — baca syaratnya sebelum dipakai untuk konten bisnis |
| Animasi matematika dengan Python | [Manim](https://github.com/ManimCommunity/manim) | MIT | ✅ Boleh (pustaka Python) |
| Animasi penjelasan berbasis TypeScript | [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | MIT | ✅ Boleh (alternatif Remotion — jangan pindah mesin tanpa keputusan pemilik) |
| Adegan 3D dan interaksi di browser | [Babylon.js](https://github.com/BabylonJS/Babylon.js) | Apache-2.0 | ✅ Boleh |
| Grafis dan kamera 3D di browser | [Three.js](https://github.com/mrdoob/three.js) | MIT | ✅ Boleh (sudah dipakai skill `3d-animation-studio`) |
| Pembuatan video dari HTML | [HyperFrames](https://github.com/heygen-com/hyperframes) | Apache-2.0 | ✅ Boleh (alternatif Remotion — jangan pindah mesin tanpa keputusan pemilik) |

Catatan umum:
- MIT/Apache = boleh dipakai untuk video bisnis/berbayar; simpan file LICENSE bila menyalin kode ke repo.
- Lisensi kode ≠ lisensi aset. Gambar, font, logo, dan suara yang diambil alat saat dijalankan tetap diperiksa satu per satu (aturan "Cek sebelum posting" di `CLAUDE.md`).
- Remotion sendiri punya lisensi terpisah (lihat skill `remotion-license`).

[Sumber daftar 14 repo oleh woodxbt](https://x.com/woodxbt/status/2131106914339844126)
