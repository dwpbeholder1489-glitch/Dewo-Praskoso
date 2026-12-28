# Motor Episode 05

`motor.py` = tiga motor khas jalanan Indonesia, digambar kode tanpa merek, logo, atau nama model: `matic` (kecil 110 cc), `bongsor` (150-160 cc), `bebek` (roda 17 inci).
Warna bebas: `matic("#E8E9EC", "#D5202B", "B 1234 KG")` (bodi, garis, plat contoh).

Bagian yang bergerak terpisah tetapi tersambung (permintaan pemilik 28 Des 2026): badan → kemudi (setang, spion, garpu, spakbor depan) → roda depan; badan → roda belakang; standar samping.
`gerak(motor, jarak, belok, miring, standar, frame)`: `jarak` meter memutar roda sesuai kelilingnya, `belok` radian memutar kemudi pada poros miring garpu (+ = kiri), `miring` merebahkan badan. Isi `frame` untuk menyimpan kunci animasi.

- Foto: `python contoh_motor.py <keluar.jpg> <sudut> [lebar] [sampel] [jenis] [warna] [aksen]`
- Klip gerak: `python contoh_gerak.py <folder> [jenis] [lebar] [sampel]`

`dasar.py` & `botol.py` = salinan alat bantu dari Episode 04.
