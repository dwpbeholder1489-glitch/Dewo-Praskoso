# Standar animasi untuk video berikutnya

Ditetapkan pemilik 30 Des 2026 lewat video referensi kiriman (bunker di belakang rumah, 1080×1920, 30 fps, 119 dtk).
Berlaku mulai video **setelah** "Rumah di dalam bukit". Yang ditiru adalah MUTU dan CARA BERCERITA.
Jangan menyalin tokoh, merek "HOWCOME", naskah, atau rancangan adegannya. Video referensi tidak disimpan di repo.

Hasil pengamatan bingkai demi bingkai (musik dan efek suaranya belum bisa dinilai lewat gambar).

## 1. Ritme
- ±56 potongan gambar dalam 119 dtk: rata-rata ±2 dtk per shot, paling lama ±7 dtk. Daftar barang dipotong lebih cepat (±0,5 dtk).
- Kalimat narasi = satu kejadian yang terlihat. Barang muncul tepat saat namanya disebut ("beras", "mi instan", "kotak obat").
- Narasi tetap kecepatan asli 1×; yang cepat gambarnya, bukan suaranya.

## 2. Kamera
- Jenis sudut berganti di hampir setiap potongan: lebar, dekat, detail benda, dari atas, potongan melintang tanah, setinggi rumput.
- Tetap bergerak halus (dorong/geser pelan) dan latar depan/belakang agak kabur (kedalaman fokus).
- Potongan melintang dipakai untuk menjelaskan bagian dalam; shot dekat untuk detail dan lelucon.

## 3. Dunia
- Suasana Indonesia: pagar bambu, genting, pisang, kelapa, jemuran, galon, kerupuk, tikar/tampah, sandal jepit.
- Satu lokasi dipakai terus dan BERUBAH: kosong → terisi → nyaman. Barang yang sudah dipasang tetap ada di shot berikutnya.
- Ruang akhir penuh barang kecil yang rapi (rak, lukisan, kalender, karpet bermotif, lampu gantung).

## 4. Bahan dan cahaya
- Beton bernoda, tanah berlapis warna, kayu berserat, daun bertulang; tidak ada permukaan polos besar.
- Matahari hangat dengan bayangan daun, langit cerah; di dalam ruang ada arah cahaya jelas. Warna hangat, hitam tidak pekat.
- Suasana ikut cerita: terang → abu ledakan → dingin di ruang beton → krem hangat → malam kembang api.

## 5. Tokoh
- Tubuh sederhana seperti mainan, sendi terlihat, wajah minimal; proporsi dan baju sama di semua shot.
- Ada persiapan sebelum gerak dan gerak lanjutan sesudahnya (ayun cangkul, melompat ke lubang). Lelucon lewat pose, bukan teks.

## 6. Benda bergerak
- Benda jatuh/meluncur masuk lalu memantul kecil dan diam. Papan lantai, cat, kasur, dan lampu terpasang satu per satu di depan kamera.
- Efek mendukung cerita: puing, debu, angin ledakan, butiran bercahaya, kembang api.

## 7. Subtitle
- Muncul per 1–3 kata mengikuti ucapan, satu baris, putih tebal dengan bayangan halus, ±65% dari atas layar.
- Tanpa kotak dan tanpa banyak warna.

## Perbedaan dengan "Rumah di dalam bukit" (yang harus naik)
| Hal | Rumah bukit | Standar baru |
|---|---|---|
| Potongan gambar | 34 dalam 128 dtk (±3,8 dtk) | ±60 dalam 2 menit (±2 dtk) |
| Kamera | latar diam + perbesaran 2D | kamera 3D bergerak, ada kedalaman fokus |
| Perpindahan ruang | dinding bata berulang | ruang yang terus terisi |
| Subtitle | kalimat 1–2 baris, kata kunci kuning | 1–3 kata mengikuti ucapan |
| Barang kecil | sedikit | banyak, khas Indonesia |

## Akibat waktu render
Kamera 3D yang bergerak berarti seluruh layar dihitung ulang di setiap bingkai; cara hemat "latar diam" tidak bisa dipakai di shot itu.
Sebelum episode berikutnya: ukur dulu satu shot, lalu sampaikan perkiraan waktunya ke pemilik. Pakai kamera 3D untuk shot pendek/penting dan latar diam untuk shot detail.

## Daftar periksa sebelum render final
- [ ] Rata-rata shot ≤ 2,5 dtk dan tidak ada dua shot berurutan dengan sudut yang sama
- [ ] Setiap kata benda penting terlihat saat diucapkan
- [ ] Ada perubahan ruang dari awal ke akhir
- [ ] Subtitle 1–3 kata, sinkron, tidak menutupi wajah atau tangan
- [ ] Tidak ada merek, tokoh, atau aset milik kreator lain

## Tokoh: ekspresif dan tidak kaku (permintaan pemilik 30 Des 2026)

Acuannya tokoh buatan pemilik sendiri: **Si Revisi** (`dewo-portfolio`, episode Si Revisi) dan **Si Tanya** (`src/Tanya.tsx` di episode Tanya).

- **Wajah terbaca di layar kecil**: mata dan kepala besar, alis tebal, mulut elastis, pipi merona. Setiap shot punya satu perasaan yang jelas, dan bila ada kejadian, perasaannya berganti di dalam shot.
- **Gerak pegas, bukan geser lurus**: `gerak.py` (`Main`) membuat pinggul memimpin, lalu kepala, tangan, dan jambul menyusul, lewat sedikit, kemudian diam.
- **Ancang-ancang dan memantul**: jongkok sebelum melompat, badan memendek saat mendarat dan memanjang saat kaget.
- **Tidak pernah beku total**: ada napas, kedip, dan goyangan berat badan. Diam hanya sebagai lelucon (senyum membeku), dan matanya tetap bergerak.
- **Pose tidak simetris**, kecuali memang untuk lelucon.
- Periksa sebagai klip bergerak, bukan hanya gambar diam.
