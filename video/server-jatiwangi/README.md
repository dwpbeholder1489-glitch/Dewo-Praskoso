# SELAMAT DATANG DI SERVER JATIWANGI (tahap contoh gaya)
Satire 90 detik, tegak 1080×1920, kartun game 3D. Naskah: `naskah/server-jatiwangi/naskah.md`.
- `tokoh.js` pekerja kartun & uang berkaki (rekaan, bukan rupiah) · `contoh.js` gambar contoh (T=0 kamar "Hah?!", T=1 uang kabur) · `mesin.js`/`model.js`/`rinci.js` salinan mesin dari `terbang-majalengka`.
- Uji: `MODUL=<node_modules> GL=mesa W=1080 H=1920 node render.mjs foto 0,1 out_%.jpg 12`
- `peta.js` (dibuat `olah_peta.py` dari ekstrak API OpenStreetMap, bbox -6.775..-6.72, 108.21..108.27, diunduh 26 Des 2026; © kontributor OpenStreetMap, ODbL — cantumkan di keterangan video) · `kota.js` kota kartun: jalan, tapak 22 ribu bangunan, dan arah Ciremai sesuai peta.
- T=2 gelombang motor di Jalan Raya Majalengka–Cirebon (Burujul → Jatiwangi), T=3 pabrik tumbuh di Sinarjati (Kasokandel). Letak pabrik = bangunan >1.100 m² pada peta; fungsi aslinya TIDAK diketahui dari data (hanya bekas PG Jatiwangi yang bernama). Bentuk, warna, tinggi, cerobong = rekaan. Pola petak sawah juga rekaan (tidak ada di data).
- Belum dibandingkan dengan citra satelit/Street View Google Maps.
