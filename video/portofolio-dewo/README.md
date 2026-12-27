# Video portofolio Dewo

Judul kerja: "Semua Berawal dari Satu Pertanyaan". 9:16, 1080×1920, 30 fps, 60 detik, 9 adegan.
**Status: adegan 1–4 (detik 0–16) sudah bergerak sebagai contoh; adegan 5–9 masih gambar diam. Belum ada musik atau MP4 final.**

Benang merah: titik biru di logo "dewo." menjadi titik ketikan chat, kursor, dan penunjuk di setiap karya.

```sh
npm ci
sh ambil-aset.sh ../../../Dewo-Praskoso-Source   # aset tidak ada di repo ini (repo publik)
python3 ../../sfx/gen.py public/sfx   # efek suara buatan kode
sh still.sh        # 9 gambar diam -> out/diam/
npx remotion render Portofolio out/contoh.mp4 --frames=0-479 --scale=0.5
```

| Detik | Adegan |
|---|---|
| 0–4 | Pertanyaan lewat chat |
| 4–7 | Cek buku, cek chat, cek lagi (karangan, perlu konfirmasi pemilik) |
| 7–12 | Halo, saya Dewo |
| 12–20 | Kos Hunian |
| 20–30 | PRASARA Business |
| 30–39 | Invitation Studio |
| 39–46 | Si Revisi |
| 46–52 | Banyak AI. Satu arah. |
| 52–60 | Punya ide? |

## Sumber aset
- Foto, D krom, objek krom, layar aplikasi, cuplikan film, huruf Instrument: situs pemilik `dewo-prakoso.vercel.app`.
- Sampul undangan, bunga, kelopak, huruf Playfair: repo Dewo-Praskoso-Source, `video-promosi/`.
- Huruf Caveat: `@fontsource/caveat` (OFL).
- Si Revisi: digambar ulang sebagai vektor dari episode 1–2 (`src/Revisi.tsx`).
- Enam video referensi hanya dipakai tekniknya; tidak ada aset dari sana.

Angka di layar aplikasi adalah data contoh. Contoh PRASARA: 2 bungkus × Rp 3.000 = Rp 6.000, modal Rp 5.000, laba Rp 1.000; stok 3 dus 12 → 3 dus 10; kas 6.850.000 → 6.856.000.
