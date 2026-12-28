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

---

# Versi "beat" (komposisi `Beat`, 60 detik)

Gaya dan energinya mengikuti video acuan pemilik "PRASARA promo beat pakai lagu": halaman terlempar, kamera menghentak di ketukan, judul stiker, blur gerak asli. Semua waktu dihitung dalam KETUKAN (130 BPM, 130 ketukan = 60 detik) di `src/waktu-beat.ts`; mesin gerak di `src/beat/mesin.tsx`, adegan di `src/beat/Beat.tsx`.

| Ketukan | Babak |
|---|---|
| 0–12 | Obrolan "bisa bikin website?" |
| 12–28 | Dewo Prakoso, lalu alamat situs diketik |
| 28–52 | Warung kelontong → PRASARA: kasir, stok, kas, laba (data contoh) |
| 52–88 | Undangan, Kos Hunian, Si Revisi |
| 88–104 | Empat demo website (merek fiktif) |
| 104–130 | Ide dari Dewo dibantu tim AI, empat layanan, penutup |

**Lagu**: audio dari mp4 yang dikirim pemilik (28 Des 2026). Judul, pencipta, dan izinnya BELUM diketahui, jadi tidak di-commit. Sebelum posting untuk promosi bisnis, pastikan haknya atau ganti dari Pustaka Musik Komersial TikTok. Lirik sengaja tidak ditulis di layar. Efek suara: `CUE` di `musik/buat_beat.py`, kerasnya disetel terhadap lagu.

**Huruf** (SIL OFL 1.1, lewat Fontsource): Bricolage Grotesque, Fraunces, Caveat, Instrument Sans.

```bash
A=../../../dewo-portfolio/aset/film
for e in ep2 ep4 ep5; do mkdir -p public/klip; ffmpeg -i $A/$e.mp4 -t 3 -vf fps=30,scale=450:-2 -q:v 3 public/klip/$e-%02d.jpg; done
for i in 0 1 2 3 4 5; do ffmpeg -i $A/undangan-3.mp4 -t 6 -vf "crop=418:558:$((i%3*420)):$((i/3*560)),fps=15" -q:v 3 public/klip/u$i-%02d.jpg; done
ffmpeg -i <mp4 berisi lagu> -vn -ac 2 -ar 44100 public/musik/lagu.wav
python3 -I ../../sfx/gen.py public/sfx && python3 musik/buat_beat.py
bash lembar.sh cek 8,17,55 Beat     # angka = ketukan
bash render-beat.sh                 # 9.000 gambar → 1.800 frame dengan blur gerak
```
