---
name: sinematografi
description: Arah kamera profesional untuk video 3D (Blender) dan susunan shot (Remotion) — jenis shot (wide, medium, close-up, low/high angle, over-the-shoulder, POV, dutch, insert, top-down, profil), gerak kamera (dolly, orbit, crane, push-in), aturan 180°, komposisi 9:16, dan shot list per adegan. Pakai setiap kali membuat/merevisi adegan 3D atau memilih sudut kamera untuk episode mana pun (TOKO SUBUR, TERNYATA ADA ALASANNYA, atau video lain), dan bila pemilik meminta "angle kamera", "sudut pandang", atau "jangan cuma dari depan".
---

# Sinematografi — kamera dari berbagai arah

Tujuan: video tidak lagi "foto KTP" (semua tampak depan). Setiap sudut kamera DIPILIH karena maknanya, bukan acak.
Alat: `scripts/kamera.py` (modul Blender). Contoh lengkap: `scripts/demo_sudut.py` (adegan warung TOKO SUBUR dari 12 sudut + klip gerak). Diuji 7 Des 2026 di sesi cloud (Blender 4.0.2).

## 1. Kamus shot → makna (pilih sesuai isi narasi)
| Shot | `kamera.py` | Kesan | Pakai saat |
|---|---|---|---|
| Extreme wide / Wide | `shot("wide", s)` | memperkenalkan tempat | awal adegan/tempat baru |
| Full | `shot("full", s)` | seluruh badan, gestur | tokoh masuk, berjalan |
| Medium | `shot("medium", s)` | netral, menjelaskan | tokoh bicara/menjelaskan |
| Close-up | `shot("closeup", s)` | emosi | reaksi, punchline |
| Extreme close-up | `shot("extreme_closeup", s)` | tegang, detail | momen kunci, angka penting |
| Low angle | `shot("low", s)` | kuat, berkuasa, mengancam | tokoh dominan ("Mas Dewo datang") |
| High angle | `shot("high", s)` | kecil, kalah, terpojok | tokoh rugi/ketahuan |
| Top-down | `shot("top", s)` | rapi, menjelaskan susunan | meja kasir, dus disusun, peta |
| Dutch (miring) | `shot("dutch", s)` | kacau, panik, ada yang salah | kejar-kejaran, kas minus |
| Profil | `shot("profil", s)` | berpikir, berjalan | jeda reflektif |
| Two-shot | `dua(a, b, "two")` | hubungan dua tokoh | percakapan dibuka |
| Over-the-shoulder | `dua(a, b, "ots_a"/"ots_b")` | dialog, sudut lawan bicara | tanya-jawab bergantian |
| POV | `dua(a, b, "pov_a"/"pov_b")` | penonton jadi tokoh | melihat HP/nota/lawan |
| Insert | `sisipan(benda)` | detail yang dibicarakan | dus, nota, label harga |

`az=` memutar kamera mengitari subjek (derajat; 0 = depan tokoh). `lens=` mm: 24–28 lebar/dramatis, 35 normal, 50 netral, 85–100 wajah (latar mampat). `pasang(cam, pose, fstop=2.8)` = latar blur (pakai untuk close-up, OTS, insert).

## 2. Gerak kamera (pakai seperlunya — gerak 3D = render lebih lama)
| Gerak | Fungsi | Makna |
|---|---|---|
| Dolly/push-in | `dolly(cam, pose_awal, pose_akhir, f0, f1)` | mendekat pelan = "perhatikan ini" (sebelum punchline/konsep) |
| Pull-out | `dolly` terbalik | membuka konteks / ironi ("ternyata...") |
| Orbit | `orbit(cam, s, "medium", az0, az1, f0, f1)` | memamerkan benda/tokoh, momen penting |
| Crane | `crane(cam, s, jenis, naik0, naik1, f0, f1)` | naik = ringkasan/kesimpulan, turun = masuk ke cerita |
Semua gerak memakai ease in-out (mulai & berhenti pelan). Durasi 1,5–3 dtk; jangan dua gerak besar berturut-turut.
Gerak "murah" di Remotion pada gambar diam (zoom pelan, geser, punch-in 8% saat punchline, whip pan blur untuk transisi) tetap jadi pilihan utama — lihat bagian 5.

## 3. Aturan profesional (wajib)
1. **Aturan 180°**: dalam satu percakapan, semua shot dua tokoh memakai `sisi` yang SAMA (`dua(..., sisi=-1)` terus). Melanggar = tokoh tampak bertukar tempat dan penonton bingung. Pindah sisi hanya lewat shot netral (wide/top) atau kamera bergerak melintasi garis di layar.
2. **Variasi**: shot berganti tiap 3–6 dtk; jangan dua shot berurutan dengan jenis DAN sudut hampir sama (lompatan kecil terasa "patah" — beda minimal satu ukuran shot atau ±30°).
3. **Urutan klasik adegan**: wide → medium → close-up (makin dekat seiring makin penting); kembali ke wide untuk menutup/berpindah tempat.
4. **Arah pandang**: tokoh yang menghadap kanan diberi ruang kosong di kanan (lead room); OTS A dan B saling berhadapan di layar.
5. **Komposisi 9:16**: wajah di sepertiga atas (±y 400–700 px pada 1920), area aman TikTok/Reels (atas 220, bawah 420, kiri 80, kanan 150 px) bebas dari wajah & teks penting; subtitle di bawah ±1300 px.
6. **Emosi menentukan sudut**: menang/kuat = low; kalah/malu = high; panik = dutch; berpikir = profil/close-up; menjelaskan = medium/top.
7. **Cek halangan**: `halangan(pose, subjek)` memeriksa garis tengah kamera→subjek (kamera di dalam dinding, tokoh lain menutupi wajah). `penghalang_depan(cam, subjek)` mengukur porsi bingkai yang tertutup tokoh/benda LAIN (kisi 6×10; lantai/dinding diabaikan). `bersih(lambda az: shot(...), s, (az1, az2, ...), cam=cam)` mencoba beberapa sudut sampai keduanya bersih. `orbit()` mencetak `PERINGATAN` bila jalur putarnya terhalang (11 titik dicek) — ganti rentang sudut bila muncul. Two-shot/OTS memang memuat tokoh lain (angka tinggi wajar). Cek ini tetap kasar: lihat lembar kontak & cuplikan klip sebelum final.

## 4. Cara kerja per episode

Contoh hasil lembar kontak 12 sudut: `contoh-lembar-kontak.jpg` (adegan warung Ep04, dibuat `scripts/demo_sudut.py`).
1. **Shot list dulu** di `naskah/<episode>/shot-list.md`: per adegan/kalimat → jenis shot, sudut/gerak, ALASAN (makna), mesin (diam/Workbench/Eevee). Kirim ke pemilik sebelum render banyak.
2. **Adegan 3D** di skrip Blender episode: kelompokkan tiap tokoh/benda di bawah satu Empty induk (lihat `kelompok()` di demo) → `Subjek(induk, arah_derajat)`. Arah = derajat hadap tokoh (0 = menghadap kamera depan/−Y, +90 = menghadap +X).
3. **Lembar kontak**: render semua shot 540×960 (Cycles 16 sampel, ±7 dtk/shot) → `montage` 4×3 berlabel → kirim ke pemilik. Revisi sudut di sini (murah), bukan setelah render final.
4. **Final**: gambar diam 1080×1920 untuk shot diam; gerak 3D hanya untuk 1–3 momen penting per episode (Workbench ±10× lebih cepat bila gaya clay diterima; Eevee/Cycles untuk tampilan sama dengan gambar diam).
5. **QA sebelum final**: jalankan skill `motion-qa` pada draf. Lembar kontak di langkah 3 = lembar pratinjau langkah 2 `motion-qa` (jangan dibuat dua kali).
6. Pakai ulang model tokoh yang ada (`objek3d.py` episode). Muat fungsinya tanpa menjalankan `main()` seperti di demo, atau beri file episode penjaga `if __name__ == "__main__": main()`.

## 5. Biaya render (terukur 7 Des 2026, 4 CPU)
- Satu sudut diam 540×960, Cycles 16 sampel: ±7 dtk (12 sudut ±1,5 menit termasuk menyusun adegan).
- Klip gerak 4 dtk (100 frame) 540×960, 4 thread (diukur 7–11 Des 2026): Workbench ±2 menit (gaya clay abu-abu), Eevee ±19 menit. Gambar diam Cycles 16 sampel ±7 dtk/gambar; gerak 3D jauh lebih mahal daripada gambar diam → utamakan gambar diam + gerak Remotion, gerak 3D hanya di momen penting.
- Sebutkan perkiraan waktu ke pemilik sebelum render banyak (aturan `CLAUDE.md`).

## 6. Batas yang harus dikatakan jujur
- Tokoh mainan yang ada dibuat untuk tampak depan. Dari samping/belakang beberapa bagian terlihat sederhana (mis. rambut seperti topi, jilbab bulat). Tunjukkan di lembar kontak; perbaiki modelnya bila sudut itu dipakai.
- Tokoh belum punya tulang (rig): pose diganti per gambar, bukan gerak tubuh halus. Kamera bisa bergerak bebas, tubuh tokoh tidak.
- Ini kamera virtual 3D — bukan untuk video rekaman nyata.
