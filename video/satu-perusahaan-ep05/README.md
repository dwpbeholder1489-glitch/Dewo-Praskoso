# "Lho, Kok Gitu?" Episode 05: Gue Curiga Indonesia Ini Sebenarnya Cuma Satu Perusahaan

Video vertikal 1080×1920, 30 fps, 2 menit 20 detik (4210 frame). Status: film penuh, versi tanpa musik, dan sampul sudah dikirim (29 Des 2026). Diperiksa: 4210 frame, tanpa macet, −14 LUFS; suara hanya diukur, belum didengar orang. Motor adegan curiga, keluar, orang, lah, aneh memakai render 540 px (yang lain 1080 px).

## Suara
- Narator tunggal Si Tanda Tanya: rekaman kiriman pemilik, kecepatan asli. Sumber: suara buatan CapCut, jadi WAJIB label "Konten yang dihasilkan AI" saat posting.

## Cara membuat
1. `node blender/tekstur5.mjs` (papan, kalender), `python blender/sprite.py public/mini 48` (motor mini 24 arah).
2. Latar: `node alat/jalur.mjs jalur.json` → `python blender/render.py <set> jalur.json <kunci> 1080 8` per set → `python alat/antara.py jalur.json <kunci> public/latar`. Adegan `makanan` perlu gambar kunci tambahan di frame 199, 206, 209 (tanpa itu ada lubang hitam di jalan); frame 583–701 lalu lewat `alat/aspal.py`.
3. Motor per frame: `python blender/armada.py <adegan> jalur.json public/motor 1080 6 1`, lalu **`python alat/daftar.py public/motor`** (tanpa ini motor tidak tampil). Folder draf punya daftar sendiri (`src/motor-draf.json`).
4. `PYTHON=… musik/buat.sh <salinan mesin anidoodle> <narasi.wav> <folder kerja>`.
5. Render film per bagian dengan `--frames=a-b --muted --timeout=120000`, lalu gabung dengan `public/audio/campuran.m4a`.

Waktu semua bagian hanya diatur di `src/naskah.ts`; kamera di `src/jalur.ts` (dipakai Blender dan Remotion). Set 3D: raya, peta, gang, gangk (gang tanpa motor), kantor, duapuluh, panggung0, panggung, kotahp0, kotahp, kotamalam.

## Aset & catatan
- Motor meniru jenis motor yang umum di Indonesia (matic, bebek, matic bongsor) **tanpa merek**. Roda berputar sesuai jarak tempuh dan stang berbelok.
- Lambang dan tulisan Gojek digambar ulang dengan kode atas persetujuan pemilik (28 Des 2026). Nama, lambang, dan warna hijau baru muncul saat namanya disebut. Sejak itu tulisan "Ilustrasi. Bukan iklan, tidak berafiliasi dengan Gojek" tampil terus.
- Batang "pengguna/mitra" adalah ilustrasi tanpa angka. Fakta (2010, sekitar 20 pengemudi, call center, aplikasi 2015) dan sumbernya: `naskah/catatan-fakta.md`.
- Bentuk pulau: Natural Earth (domain publik) lewat paket `world-atlas`.
- Musik, efek, dering telepon, dan suara kambing dibuat kode (`musik/`, mesin skill anidoodle, Apache-2.0). Font: Plus Jakarta Sans, Playfair Display (OFL).
