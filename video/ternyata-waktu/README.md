# TERNyata · "Kenapa Kita Selalu Merasa Punya Banyak Waktu?"

Video vertikal 1080×1920, 30 fps, rencana 02:50 (5.100 frame). Gaya = dokumen produksi pemilik (11 Des 2026): **Cinematic 2D Stickman Motion Graphics**, vektor flat krem/charcoal, ungu = masalah, hijau = tindakan/PRASARA. Naskah & storyboard: `naskah/ternyata-waktu/NASKAH.md`.

## Status
- [x] Naskah pemilik disalin apa adanya + teks rekaman (`narasi-rekaman.md`) + cue efek (`sfx-cue.md`)
- [x] Rig stickman 2D dapat dipakai ulang (`src/rig/Stickman.tsx`: sendi berputar, tampak depan/samping/belakang, ekspresi santai/panik/bingung/lega/malas, apron pemilik toko, outline kuning diri ideal), monster & final boss (`src/rig/Monster.tsx`)
- [x] Kamera virtual 2D + parallax 3 lapis (`src/Panggung.tsx`), 8 adegan sesuai storyboard (`src/adegan/A1–A8`), subtitle maks. 2 baris
- [x] Lembar pratinjau gambar diam (`node alat/stills.mjs pratinjau/x 40,130,... 0.4`)
- [ ] **Rekaman narasi** (suara pemilik atau CapCut narator umum + label AI). Waktu sekarang = PERKIRAAN storyboard; setelah rekaman: `silencedetect` → ganti `ADEGAN` & `SUB` di `src/waktu.ts`, geser keyframe adegan yang meleset
- [ ] Efek suara (`sfx/gen.py`, cue di `sfx-cue.md`) & musik buatan kode (motif game orisinal hanya setelah pintu; turun ke nol sebelum kartu hitam)
- [ ] Draf ½ resolusi + `motion-qa`, uji 10 dtk untuk anggaran render, lalu render final

## Aturan isi
Toko, angka, dan figur fiktif. "3 hari" & "4 JAM" berlabel Ilustrasi; kartu toko berlabel "Konsep · toko fiktif" / "Contoh prioritas · konsep" (bukan layar PRASARA, tidak mengklaim deteksi otomatis). Game di TV & tombol RESTART/RESPAWN = gambar sendiri, tanpa aset game asli. Penutup hitam: "Komen satu kata:" putih + PRASARA hijau `#22C55E`, tanpa logo.

## Aset
Font Inter (OFL, `public/fonts`). Semua gambar = kode SVG sendiri. Belum ada audio.

## Perintah
```bash
npm i
node alat/stills.mjs pratinjau/a 40,130,330 0.4          # gambar diam tertentu
npx remotion render src/index.ts TernyataWaktu out/ternyata-waktu.mp4 --scale=0.5   # draf
```
