---
name: ternyata-ada-alasannya
description: Resep seri video "TERNYATA ADA ALASANNYA" (vertikal 1080×1920, ±3 menit, psikologi/ekonomi sehari-hari bergaya satir Gen Z, narasi suara pemilik atau suara CapCut berlabel AI, penutup hitam "Komen PRASARA"). Pakai setiap kali pemilik meminta episode seri ini, naskah berjudul "TERNYATA ADA ALASANNYA", atau perubahan gaya seri ini. BUKAN untuk seri TOKO SUBUR (pakai toko-subur-video).
---

# Seri TERNYATA ADA ALASANNYA

Seri kedua di studio ini, terpisah dari TOKO SUBUR. Isinya: kebiasaan sehari-hari yang aneh (top up game, antre promo, dll.) → konsep ekonomi/psikologi di baliknya → relevansi untuk pemilik bisnis → ajakan "Komen PRASARA".
Status gaya: **USULAN** (disusun 6 Des 2026, pemilik setuju resep dibuat). Belum ada episode yang dirender. Gaya baru dianggap FINAL setelah pemilik menyetujui pratinjau Ep 01 — saat itu ganti kata "USULAN" ini dan catat keputusannya di sini.

Naskah Ep 01 ("Kenapa Orang Rela Top Up Jutaan?", Perceived Value + Customer Analytics) ada di `naskah/ternyata-ada-alasannya-ep01/NASKAH.md`; versi satu paragraf untuk direkam di `narasi-rekaman.md`.
Teknis Remotion → `remotion-best-practices`; 3D → `3d-animation-studio` + sudut kamera → `sinematografi` (shot list & lembar kontak sebelum render); cek draf sebelum render final → `motion-qa` + catatan Blender & hemat render di `CLAUDE.md`. Contoh kode terdekat = `video/dibalik-bisnis-ep04` (struktur 6 bagian, musik & efek dari kode, penutup "Komen PRASARA") — salin kerangkanya, JANGAN warnanya.

## 1. Format tetap
- 1080×1920, ±3 menit (panjang akhir = panjang rekaman narasi pemilik + ±2 dtk penutup). 30 fps seperti seri lain; 25 fps boleh bila pemilik setuju demi hemat render.
- 6 bagian (sama dengan struktur naskah pemilik): **01 Hook** (±25 dtk) · **02 Konflik** (±30) · **03 Pengungkapan fakta/konsep** (±35) · **04 Filosofi** (±25, pelan, ada hening) · **05 Relevansi bisnis & mekanisme** (±40) · **06 Action trigger** (±25) → potong ke hitam "Komen PRASARA".
- Ganti gambar/shot tiap 3–6 detik; punch-in (zoom cepat) di setiap punchline. Jangan menahan gambar diam lama.

## 2. Identitas visual (beda dari TOKO SUBUR)
| Unsur | Nilai |
|---|---|
| Warna dasar | biru tua gelap `#0E1424` ("layar HP malam hari") |
| Aksen "aha" (konsep terungkap, kata kunci subtitle) | kuning listrik `#FFD23F` |
| Aksen satir | magenta `#FF3D7F` |
| Teks | putih `#F8FAFC`, abu `#94A3B8` |
| Hijau PRASARA `#15803D`/`#22C55E` | HANYA kata "PRASARA" di penutup |
| Huruf | judul/kata kunci: **Anton** (OFL; simpan lokal di `public/fonts` + file lisensi; bila tidak bisa diunduh pakai Inter Black dan beri tahu pemilik) · subtitle & isi: **Inter** (sudah ada, OFL) |

Simpan semua nilai di satu berkas `src/seri/tema.ts` proyek seri ini; komponen tidak boleh menulis warna sendiri.

## 3. Ciri khas yang SAMA di setiap episode (buat sekali, pakai ulang)
1. **Pembuka ±1,5 dtk**: "TERNYATA" jatuh menghantam layar (pegas + sedikit guncang), lalu "ADA ALASANNYA" menyala seperti lampu + bunyi klik. Boleh tumpang tindih dengan kalimat pertama hook.
2. **Kartu Istilah**: kartu berbalik (rotasi Y) berisi nama konsep (Anton, kuning) + arti satu kalimat (Inter). Muncul SETELAH mekanismenya dijelaskan, bukan sebelum (arahan pemilik). Bentuk sama di semua episode.
3. **Momen satir**: gambar membeku → zoom masuk ±8% → satu kata magenta/kuning besar (mis. "PASRAH"), ±1 dtk, lalu lanjut.
4. **Subtitle**: maks. 2 baris, kata kunci kuning (`*bintang*`), kata = yang BENAR-BENAR diucapkan. Area aman TikTok/Reels: atas 220, bawah 420, kiri 80, kanan 150 px.
5. **Bunyi khas "aha"**: tiga nada naik pendek, dibuat dari kode (tambahkan ke `sfx/gen.py` atau `sfx/` proyek) — diputar setiap Kartu Istilah muncul.
6. **Penutup**: potong ke hitam, "Komen satu kata:" putih + "PRASARA" hijau. Tanpa logo, harga, link, atau layar aplikasi.
7. Pojok kiri atas di hook: tanda seri "Ternyata Ada Alasannya · Ep NN".

## 4. Visual & karakter (jujur soal kemampuan)
- Naskah pemilik menulis "3D semi-realistis cinematic". Dari kode (Blender di sesi ini) yang bisa dibuat dengan konsisten = gaya **mainan/boneka bersih** seperti TOKO SUBUR, atau **clay (Workbench)**. Karakter semi-realistis yang konsisten TIDAK diklaim bisa — katakan ke pemilik sebelum mulai dan tawarkan: (a) gaya mainan dari kode, atau (b) pemilik membuat klip karakter di aplikasi lain, studio ini mengerjakan teks/grafis/subtitle/suara di atasnya.
- Hemat render (lihat `CLAUDE.md`): Blender = gambar diam per pose/objek, Remotion menggerakkan. Sebutkan perkiraan waktu sebelum render.
- Grafis konsep (piksel → simbol, data → pola) = grafis 2D Remotion sederhana, bukan slide kuliah.

## 5. Aturan isi (wajib)
- **Pop culture** (Mobile Legends, dll.) hanya disebut di narasi. Di layar: game, hero, skin, peta, UI = FIKTIF buatan sendiri; tanpa logo/aset asli.
- **Tokoh nyata/unggahan viral** (mis. cuplikan kreator): jangan dipakai kecuali pemilik memberi sumber, tanggal, konteks, dan izin. Jangan membuat screenshot palsu atau menyiratkan dukungan tokoh ke PRASARA.
- **Angka** = contoh hipotetis → label "Angka simulasi"/"Ilustrasi harga". Jangan menambah statistik, klaim viral, atau kutipan tanpa sumber yang bisa diperiksa.
- Jangan menggambarkan pembelian (top up dll.) sebagai kewajiban atau jaminan menang; tidak mengejek penonton.
- Tanpa tampilan/branding AI; tanpa dashboard/logo PRASARA di isi video (PRASARA hanya kata di penutup).
- **Judul harus cocok dengan isi.** Ep 01: judul "Top Up Jutaan" tapi narasi "tiga ratus ribu" — BELUM diputuskan pemilik (pilihan: judul "…Ratusan Ribu?" ATAU sisipkan "Apalagi yang sampai jutaan."). Tanyakan sebelum membuat thumbnail/judul di layar.

## 6. Cara kerja episode baru
1. Folder `video/ternyata-epNN` (satu episode = satu folder). Episode pertama sekalian membuat `src/seri/` seri ini (tema, Pembuka, KartuIstilah, MomenSatir, Subtitle, Penutup) — episode berikutnya menyalinnya utuh.
2. Cek naskah: judul vs isi, angka berlabel, tidak ada aset/klaim pihak lain, durasi (±2,1 kata/dtk pemilik).
3. Pratinjau dulu: gambar diam per bagian (540×960 boleh), kirim ke pemilik. Pemilik tidak bisa membuka Remotion Studio.
4. Narasi = suara pemilik ATAU suara buatan CapCut (narator umum, wajib label "Konten yang dihasilkan AI" saat posting; aturan di `CLAUDE.md`). TTS dari kode (Piper) sudah dicoba & ditolak pemilik. Ambil suara dari unggahan dengan `ffmpeg` seperti di `toko-subur-video` langkah 6; samakan kenyaringan dengan episode lain (±−21 LUFS seperti Ep04 Di Balik).
5. Sinkron: `silencedetect` → tabel waktu kalimat; batas bagian = jeda; Kartu Istilah & momen satir tepat di kata pemicunya. Arahan suara (opsional) di `naskah/<episode>/arahan-suara.md`, cue efek di `naskah/<episode>/sfx-cue.md` (aturan `sfx/README.md`).
6. Musik & efek = buatan kode (contoh `video/dibalik-bisnis-ep04/musik/buat_musik.py`); musik berhenti bersih sebelum "PRASARA".
7. Render final setelah pemilik setuju pratinjau; periksa `ffprobe` + `volumedetect`; kirim MP4 sebagai berkas (tidak di-commit) bersama daftar "Cek sebelum posting" dari `CLAUDE.md`.
8. Commit kode + aset ke cabang kerja + PR draf; README episode berisi status & sumber aset. Gabung HANYA bila pemilik bilang "tayangkan".

## 7. Bila pemilik mengubah gaya
Catat keputusan di bagian 1–3 skill ini pada commit yang sama. Versi yang ditolak pemilik dicatat sebagai "jangan dipakai".
