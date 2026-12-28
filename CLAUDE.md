# Studio Animasi — catatan untuk Claude

Repo pribadi Dewo untuk membuat **animasi/video berbasis kode** dengan Remotion (React → MP4). Tidak berhubungan dengan PRASARA.
Pemilik bekerja dari HP: semua penjelasan & instruksi dalam Bahasa Indonesia sederhana, langkah yang bisa diikuti dari HP.

## Skill
- Skill resmi Remotion ada di `.claude/skills/remotion-*` (sumber: github.com/remotion-dev/skills, versi 4.0.548, disalin 5 Des 2026). Mulai dari `remotion-best-practices` bila ragu.
- Skill **Peta** (`remotion-maps`: Mapbox/MapTiler/Cesium) SENGAJA tidak dipasang karena butuh kunci API pihak ketiga. Tautan ke `remotion-maps` di skill lain memang tidak ada berkasnya; pasang dulu (`npx skills add remotion-dev/skills`) bila pemilik meminta animasi peta.
- Skill **3D** `3d-animation-studio` (Blender/Three.js) = buatan pemilik sendiri (diunggah 5 Des 2026). `scripts/demo.py` hanya contoh awal; satu perubahan dari aslinya: `use_denoising = False` (lihat Blender di bawah).
- Skill **`toko-subur-video`** (`.claude/skills/toko-subur-video`) = resep seri TOKO SUBUR. Nama seri sekarang "Di Balik Sebuah Bisnis" (acuan Ep04 `video/dibalik-bisnis-ep04`); format lama "Bagaimana & Mengapa?" (Ep 01 versi pertama) tetap tercatat. Pakai untuk setiap episode TOKO SUBUR.
- Skill **`ternyata-ada-alasannya`** (`.claude/skills/ternyata-ada-alasannya`) = resep seri kedua "TERNYATA ADA ALASANNYA" (gaya USULAN 6 Des 2026, final setelah pemilik menyetujui pratinjau Ep 01). Naskah Ep 01 di `naskah/ternyata-ada-alasannya-ep01/`.
- Seri ketiga **"Lho, Kok Gitu?"** (nama dipilih pemilik 28 Des 2026; jangan pakai "Kok Bisa?", itu kanal YouTube lain): ekonomi sehari-hari, narator Si Tanda Tanya, Remotion satu SVG 3D. Acuan: `video/jualan-apa-ep02`. Ep 01 `video/dilema-es-teh-ep01`, Ep 03 `video/di-mana-mana-ep03`. Narasi di kecepatan asli (1×).
- Skill **`sinematografi`** (`.claude/skills/sinematografi`) = arah kamera profesional (jenis shot & maknanya, gerak kamera, aturan 180°, komposisi 9:16, shot list, lembar kontak) + modul Blender `scripts/kamera.py`. Pakai untuk SETIAP adegan 3D di semua seri — jangan hanya tampak depan.
- Skill **`motion-qa`** (`.claude/skills/motion-qa`) = pemeriksaan draf animasi sebelum render final (lembar pratinjau, draf setengah resolusi, cek macet `freezedetect`, sambungan loop, ringkasan ≤10 baris) + `references.md` (daftar 14 alat motion + lisensi + status pakai, diperiksa 11 Des 2026; Hydra AGPL & cinetic punya syarat khusus). Ditambahkan pemilik 11 Des 2026. Pakai sebelum render final setiap episode.
- Skill **`anidoodle`** (`.claude/skills/anidoodle`) = gambar & film yang digambar kode dalam 32 gaya (pensil warna, cat air, sumi-e, pixel art, dll.), oleh Alex Greenshpun, Apache-2.0 (LICENSE & NOTICE ikut disalin; versi `4c782c8`, 7 Des 2026). Dipasang atas permintaan pemilik 11 Des 2026; contoh: `video/contoh-anidoodle`. Chromium sesi cloud terdeteksi otomatis — jangan jalankan `playwright-core install`. Skill ini mewajibkan bertanya sebelum membuat musik dan sebelum mengunduh paket suara (373 MB).
- Skill **`sakuga-vfx`** (`.claude/skills/sakuga-vfx`) = efek 2D gaya anime (ledakan, tebasan, asap gambar, huruf manga ドン/シュッ/ポン), oleh Justin Finkelman, MIT (versi `7528b25`, 10 Des 2026; file asli tidak diubah). Untuk video pakai `video.html` (resep `efek.hantam/letup/tebas/kilau/asap/pecah`, latar transparan) — cara di `VIDEO.md`. Dipasang 11 Des 2026.
- Skill **`webgl-fluid`** (`.claude/skills/webgl-fluid`) = simulasi asap/uap/tinta WebGL, oleh Pavel Dobryakov, MIT (`vendor/script.js` versi `a2d2929`, tidak diubah) dibungkus `fluida.html` (`fluida.semprot/ledak/kepul`, adegan uap/tinta/asap). Dipasang 11 Des 2026.
- Alat **`alat/rekam-kanvas.mjs`** = merekam halaman beranimasi (canvas/WebGL) frame demi frame dengan jam palsu → MP4/WebM transparan/MOV; benih sama = hasil sama persis. Dipakai Sakuga & Fluida (lihat SKILL masing-masing). Contoh gabungan: `video/contoh-sakuga-fluida`.
- Perbarui skill hanya atas permintaan pemilik (lihat `remotion-upgrade`), lalu baca ulang isinya sebelum commit.

## Cara kerja
- Satu video = satu folder proyek di `video/<nama>` (dibuat dengan `remotion-create`). Jangan campur aset antar proyek.
- Sesi ini berjalan di cloud tanpa browser untuk pemilik: Remotion Studio tidak bisa dibuka pemilik. Untuk pratinjau, render **gambar diam** (`npx remotion still`) atau beberapa frame, kirim ke pemilik, baru render MP4 bila pemilik meminta.
- Render: ikuti `remotion-render`. Bila browser bawaan Remotion gagal diunduh karena jaringan, laporkan dulu ke pemilik; pemakaian Chromium lain (`/opt/pw-browsers/chromium` lewat `--browser-executable`) hanya dengan persetujuan pemilik.
- Hasil render (`out/`, `*.mp4`) jangan di-commit kecuali pemilik meminta (ukuran besar). Kirim ke pemilik sebagai berkas.
- Narasi = patokan waktu video (visual, efek, musik mengikuti suara). Sumbernya: suara pemilik sendiri ATAU suara buatan CapCut (teks-ke-suara) yang dipilih pemilik (dicatat 6 Des 2026: pemilik memakai suara CapCut). Suara CapCut: pilih suara narator umum, BUKAN suara karakter/tiruan tokoh, dan video WAJIB diberi label "Konten yang dihasilkan AI" saat posting. TTS dari kode (Piper) sudah dicoba & ditolak pemilik. Tanyakan sumber suara bila belum jelas; catat di README episode. Arahan intonasi per episode di `naskah/<episode>/arahan-suara.md`.
- Efek suara: pakai generator `sfx/gen.py` (bunyi buatan kode) dan aturan di `sfx/README.md`; tiap episode punya cue sheet di `naskah/<episode>/sfx-cue.md`. Jangan memakai efek dari `remotion.media`/suara meme.
- Jangan memakai aset (musik, gambar, font, logo) milik orang lain tanpa lisensi jelas; sebutkan sumber setiap aset.

## Cek sebelum posting (wajib di akhir setiap episode)
Dicatat 6 Des 2026 setelah video "sebungkus mie instan" dihapus TikTok dengan alasan umum "Panduan Komunitas" (alasan pasti TIDAK disebut; dugaan terkuat: suara buatan CapCut tanpa label AI; banding sedang diproses). Saat mengirim MP4 final, sertakan daftar ini ke pemilik:
1. **Label AI**: suara buatan (CapCut) atau gambar/suara AI → saat posting nyalakan *Pengaturan lainnya → Konten yang dihasilkan AI*.
2. **Label promosi**: video menyebut/mengajak ke PRASARA → nyalakan *Pengungkapan konten → promosi bisnis sendiri*.
3. **Musik**: hanya musik buatan kode studio ini, atau lagu dari Pustaka Musik Komersial TikTok. JANGAN lagu tren/musik CapCut biasa (tidak untuk promosi bisnis).
4. **Suara**: narator umum, bukan tiruan tokoh/karakter terkenal.
5. **Merek & uang**: tanpa kemasan/nama merek asli, tanpa uang rupiah asli, tanpa aset game/tokoh asli. Pengecualian atas permintaan pemilik (28 Des 2026): Ep 03 "Lho, Kok Gitu?" memakai tampilan Indomaret yang digambar ulang karena videonya membahas Indomaret; wajib tulisan "Ilustrasi. Bukan iklan, tidak berafiliasi dengan Indomaret". Hal yang sama berlaku untuk Ep 04 (logo & botol AQUA digambar ulang, disetujui pemilik 28 Des 2026; tulisan "… tidak berafiliasi dengan AQUA") dan Ep 05 (logo Gojek digambar ulang, disetujui pemilik 28 Des 2026; baru muncul saat namanya disebut, tulisan "… tidak berafiliasi dengan Gojek").
6. **Angka**: semua angka contoh berlabel "Angka simulasi"/"Ilustrasi harga".
7. **Video yang pernah dihapus**: jangan unggah ulang file yang sama; tunggu hasil banding, lalu unggah versi yang sudah diperbaiki.
Bila TikTok menghapus video lagi, minta pemilik mengirim screenshot alasan (termasuk "Lihat lainnya") dan catat temuannya di sini.

## Blender di sesi cloud (diuji 5–6 Des 2026)
- Environment "Studio Animasi" memasang Blender + Mesa otomatis lewat skrip persiapan. Di sesi lain pasang sendiri: `apt-get update && apt-get install -y --no-install-recommends blender libegl1 libgl1-mesa-dri libegl-mesa0` (Ubuntu: Blender 4.0.2).
- Tanpa paket Mesa (`libegl1 libgl1-mesa-dri libegl-mesa0`) Eevee & Workbench berhenti (tidak ada libEGL). Dengan Mesa keduanya jalan lewat OpenGL perangkat lunak (peringatan EGL di log boleh diabaikan).
- Build Ubuntu tanpa OpenImageDenoise: SELALU set `scene.cycles.use_denoising = False`, kalau tidak render Cycles gagal "Build without OpenImageDenoiser".
- Kecepatan terukur (720×1280, 4 CPU, adegan demo yang sama):
  | Mesin | Detik/frame | Tampilan |
  |---|---|---|
  | Cycles 16 sampel | ±4,9 | realistis, sedikit berbintik |
  | Eevee | ±4,9 | halus, tanpa bintik |
  | Workbench | ±0,5 | gaya clay/mainan, tanpa bayangan rumit |
  1080×1920 kira-kira 2× lebih lama. Video 60–70 detik penuh 3D (Cycles/Eevee) bisa berjam-jam — beri tahu pemilik perkiraan waktunya sebelum render penuh.
- Pembagian kerja: Blender merender adegan 3D (dus, rak, truk); Remotion menyusun video, angka, subtitle, label "Ilustrasi harga", dan narasi. Karakter manusia 3D tidak diklaim realistis tanpa diuji (aturan skill).

## Cara menghemat waktu render (semua gratis kecuali no. 7)
1. **Gabungan hemat (bawaan)**: Blender merender GAMBAR DIAM per adegan (1 frame ≈ 5 detik), Remotion menggerakkannya (zoom, geser, parallax, teks). Video 60 detik ≈ beberapa menit, bukan berjam-jam.
2. **Workbench** bila memang butuh gerak 3D: ±10× lebih cepat, gaya clay.
3. **Render per adegan**: hanya adegan yang berubah dirender ulang.
4. **Pratinjau kecil dulu** (540×960) untuk mengecek waktu & sinkron narasi; render penuh 1080×1920 hanya versi final.
5. **Bagian tetap dibuat sekali** (intro, ending, Kartu Istilah) lalu dipakai ulang di semua episode.
6. **25 fps** cukup untuk video pendek (lebih sedikit frame dari 30 fps).
7. **Remotion Lambda** (render di AWS) = BERBAYAR (akun AWS + kartu kredit); jangan dipakai tanpa persetujuan pemilik.

## Lisensi Remotion
Gratis untuk perorangan dan perusahaan sampai 3 orang; di atas itu perlu lisensi perusahaan. Ketentuan bisa berubah — cek `remotion-license` sebelum dipakai untuk usaha/klien.
