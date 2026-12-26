# PULANG — film pendek kereta (52,5 detik, 1920×1080, 24 fps)

Dibuat 25 Des 2026 sebagai jawaban "bisa buat video seperti ini?" (acuan pemilik: diorama Indonesia, motor di Bromo, kota Bekasi dari drone, malam KLCC). Cerita, model, dan musiknya orisinal; tidak ada aset dari video acuan.

| Detik | Adegan | Teks |
|---|---|---|
| 0–10 | Viaduk di atas awan, fajar | Tiga tahun aku tidak lewat sini. |
| 10–17,5 | Lembah sawah terasering | Sawahnya masih sama. |
| 17,5–25 | Menempel di samping kereta | Yang berubah cuma aku. |
| 25–32,5 | Masuk terowongan | Kadang jalan pulang memang gelap. |
| 32,5–40 | Pesisir saat matahari terbenam | Tapi selalu ada ujungnya. |
| 40–52,5 | Stasiun kampung, malam | Dan selalu ada yang menunggu. → **PULANG** |

## Isi
- `mesin.js` — cahaya, langit, kabut, lautan awan, bayangan, pemindaian hologram, warna. Tiap frame = 8–14 sub-frame yang dirata-rata (tepi halus + motion blur + blur lensa sekaligus).
- `model.js` — kereta, rel, pohon, kelapa, padi, rumah, orang.
- `film.js` — enam adegan, gerak kamera, teks, susunan waktu.
- `suara.py` — musik (96 BPM, 21 birama) dan efek suara, dihitung dari kode.
- `render.mjs` — foto contoh atau film.

## Menjalankan
```bash
npm i --no-save three@0.180.0 @fontsource/cormorant-garamond @fontsource/barlow
GL=mesa node render.mjs foto 5,20,49 'out/%.jpg'                 # cek beberapa detik
GL=mesa W=1920 H=1080 node render.mjs film out/bagian.mp4 0 10   # render detik 0–10
python3 suara.py out/suara.wav                                   # butuh numpy
```
`GL=mesa` ±2× lebih cepat dari SwiftShader di sesi cloud (4 CPU). Perkiraan 1080p: adegan awan ±9 dtk/frame, lainnya 2,5–6 dtk/frame; render per adegan lalu digabung dengan ffmpeg. Ukuran tegak (`W=1080 H=1920`) sudah diperhitungkan di kode tetapi komposisinya BELUM diperiksa.

## Lisensi
Three.js MIT; huruf Cormorant Garamond & Barlow (SIL OFL, lewat Fontsource). Tempat, kereta, dan jarak = fiktif. Tanpa suara manusia, tanpa logo/merek.

## Narasi
`python3 narasi.py suara.wav narasi-mono-48k.wav keluar.wav` memasang rekaman ke waktu tiap adegan (tabel `POT`), mengecilkan musik 11 dB saat ada suara, dan menormalkan ke -14 LUFS. Naskah: `naskah/pulang-kereta/narasi.md`.
