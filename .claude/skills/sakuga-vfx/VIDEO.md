# Sakuga untuk video (catatan Dewo-Praskoso)

`SKILL.md`, `core.js`, `starter.html`, `look.mjs` dan `LICENSE` = salinan asli dari
[finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx) versi `7528b25` (10 Des 2026),
MIT © 2026 Justin Finkelman — **jangan diubah**. Skill aslinya untuk TOMBOL aplikasi; untuk video kita pakai
`video.html` (tambahan kita) dan merekamnya dengan `alat/rekam-kanvas.mjs`.

## Cara cepat

```sh
# Contoh adegan bawaan, latar krem, MP4 9:16
node alat/rekam-kanvas.mjs ".claude/skills/sakuga-vfx/video.html?adegan=demo&latar=%23fffaf0" \
  --lebar 540 --tinggi 960 --skala 2 --durasi 3.5 --out out/sakuga-demo.mp4

# Efek sendiri, latar TRANSPARAN untuk ditumpuk di atas klip (WebM VP9 + alpha)
node alat/rekam-kanvas.mjs .claude/skills/sakuga-vfx/video.html --lebar 540 --tinggi 960 --skala 2 \
  --durasi 2 --transparan --aksi "0.3:efek.hantam(270,480,'dogon',1.4)" --out out/hantam.webm
```

- Koordinat = piksel CSS halaman: dengan `--lebar 540 --tinggi 960 --skala 2`, titik tengah = `(270, 480)`.
- `--aksi "detik:js"` boleh diulang. Untuk banyak efek, salin `video.html` dan tulis adegan dengan `later(ms, fn)`.
- Tumpuk di Remotion: `<OffthreadVideo src="hantam.webm" transparent />`. Di ffmpeg: `-c:v libvpx-vp9 -i hantam.webm` (decoder libvpx wajib, kalau tidak alpha hilang).

## Resep di `video.html`

| Resep | Kapan dipakai | Kata bawaan |
|---|---|---|
| `efek.hantam(x, y, kata, s)` | angka/judul jatuh, "boom", masalah muncul | `don` (ドン) |
| `efek.letup(x, y, kata, s)` | ikon/label baru muncul | `pon` (ポン) |
| `efek.tebas(x, y, kata, s)` | perpindahan cepat, sapuan | `shu` (シュッ) |
| `efek.kilau(x, y, s)` | barang baru, "berhasil" | — |
| `efek.asap(x, y, s)` | kepulan kecil gaya gambar (kopi, mesin) | — |
| `efek.pecah(x, y, s)` | barang jatuh/hancur | — |

`s` = skala (1 = bawaan). `kata = ''` = tanpa huruf. Daftar kata (semua huruf Jepang): don gogo kachi pon shu zuza dogon bashi
supa bachi shubaba kira shupa patapata pachin basha hyun kacha kasha basa shun kyu katakata doon ka zudon gigigi zubaan shakin
kiraan hyururu bon shururu fuwa gachan byun buon dododo. Efek langsung lewat `SakugaFX.burst/puff/...` (lihat `SKILL.md` §2).

## Aturan untuk seri kita

- **Satu kata per momen**, di frame benturan (aturan asli §1). Jangan menutupi teks/subtitle: taruh kata di sepertiga atas.
- Huruf manga = **bahasa Jepang**. Untuk penonton Indonesia pakai sebagai aksen saja, bukan pengganti narasi.
- Gaya ini anime ringan: cocok untuk TERNYATA/humor; untuk konten serius cukup `kilau`/`letup` tanpa kata.
- Periksa dengan `motion-qa` (lembar pratinjau) sebelum render final. Hasil sudah diuji 11 Des 2026: benih sama → MD5 video sama.
- Jangan nyalakan "kurangi gerakan" di browser perekam: core.js membuang semua efek bila `prefers-reduced-motion`.
