# Promo portofolio Dewo Prakoso (60 detik)

Video promosi vertikal 1080×1920, 30 fps, tepat 60 detik. Tanpa narasi; pesan lewat teks di layar, musik, dan efek suara.

## Alur (musik 120 BPM, pergantian jatuh di ketukan)
| Detik | Babak | Teknik yang diambil dari video referensi |
|---|---|---|
| 0–7 | Obrolan "kamu kenal orang yang bisa bikin website?" lalu kamera masuk ke gelembung "Siapa?" | r3: gelembung chat, titik mengetik, masuk ke layar |
| 7–11 | "Kenalin, Dewo Prakoso", kamera menembus huruf D | r2: teks kinetik, logo, masuk ke HP |
| 11–26 | PRASARA: satu penjualan, semua ikut berubah | r6: potongan layar terangkat, objek 3D mengilap |
| 26–38 | Invitation Studio, Kos Hunian, Si Revisi | r1: satu warna per produk, tulisan garis besar, teks diketik |
| 38–46 | Kolom alamat diketik, empat demo website | r5: kolom pencarian, kartu hasil |
| 46–52 | "Saya yang mengarahkan. Tim AI yang membantu." | r4: kalimat bertahap, langkah kerja |
| 52–55 | Website. Aplikasi. Undangan. Animasi. | r1: potongan cepat per ketukan |
| 55–60 | Tombol ditekan kursor, alamat situs | r2, r4: kursor, tombol membesar jadi latar |

Video referensi hanya dipakai sebagai acuan gaya; tidak ada gambar, suara, merek, atau musiknya yang disalin.

## Aset
Gambar layar, undangan, objek krom/kaca, Si Revisi, foto: situs portofolio pemilik (`dewo-portfolio/aset`). Objek mengilap: `blender/objek.py`. Letupan: skill `sakuga-vfx`. Musik: `musik/buat_suara.py` (sintesis). Efek: `sfx/gen.py`; daftar waktunya `CUE` di `musik/buat_suara.py`. `kas2.webp` dan `barang2.webp` = layar contoh dengan angka sesudah penjualan (ilustrasi).

## Membuat ulang
```bash
npm i && npx remotion browser ensure
for o in donat kubus kapsul limas bola; do blender -b -P blender/objek.py -- $PWD/public/3d $o; done
NODE_PATH=$(npm root -g) node ../../alat/rekam-kanvas.mjs ../../.claude/skills/sakuga-vfx/video.html --lebar 540 --tinggi 960 --skala 2 --durasi 1.3 --transparan --aksi "0.05:efek.letup(270,480,'',2.1)" --out public/fx/letup.webm
python3 -I ../../sfx/gen.py public/sfx && python3 musik/buat_suara.py
bash lembar.sh cek 30,400,850          # lembar pratinjau
npx remotion render src/index.ts Promo out/promo.mp4 --crf=18
```
