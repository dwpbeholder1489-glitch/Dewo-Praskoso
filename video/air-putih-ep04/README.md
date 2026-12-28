# "Lho, Kok Gitu?" Episode 04: Jualan Air Putih, Kok Bisa Jadi Bisnis Raksasa?!

Video vertikal 1080×1920, 30 fps, sekitar 2 menit 52 detik. Status: **draf, belum dirender penuh**.

## Suara
- Narator: rekaman kiriman pemilik (`public/audio/narasi-asli.m4a`), kecepatan asli. Sumber: suara buatan CapCut (dikonfirmasi pemilik 28 Des 2026), jadi WAJIB label "Konten yang dihasilkan AI" saat posting.
- **Belum direkam**: pembeli ("airnya berapa?", "hah? air?") dan penjual air hujan ("kalau begitu, gue mau jual air hujan."). Sementara diganti gumaman buatan kode. Setelah ada rekaman, isi `null` di `REKAMAN` (`src/naskah.ts`).

## Cara membuat
1. `node blender/tekstur.mjs && node blender/tekstur4.mjs` (papan, label), `python blender/benda.py semua` (botol, galon, gelas berlatar transparan → `public/benda`).
2. `node alat/jalur.mjs jalur.json` → `python blender/render.py <set> jalur.json <kunci> 1080 8` untuk tiap set → `python alat/antara.py jalur.json <kunci> public/latar`.
3. `PYTHON=… musik/buat.sh <salinan mesin anidoodle> <narasi.wav> <folder kerja>`.
4. `npx remotion render Film out/ep04.mp4 --crf=18`.

Waktu semua bagian hanya diatur di `src/naskah.ts`; kamera di `src/jalur.ts` (dipakai Blender dan Remotion). Set 3D: ruang, kios, hujan, terik, studio, kota5, museum0, lama, sumber, pabrik, gudang4.

## Aset & catatan
- Logo dan botol AQUA digambar ulang dengan kode atas persetujuan pemilik (28 Des 2026). Merek baru muncul saat pengungkapan; sebelumnya botol berlabel polos. Tulisan "Ilustrasi. Bukan iklan, tidak berafiliasi dengan AQUA" tampil terus.
- Tirto Utomo hanya disebut nama; gambarnya siluet umum. Fakta dan sumber: `naskah/catatan-fakta.md`.
- Musik dan efek dibuat kode (`musik/`, mesin skill anidoodle, Apache-2.0). Font: Plus Jakarta Sans, Playfair Display, Molle (OFL).
