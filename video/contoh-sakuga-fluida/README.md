# Contoh: uap fluida + efek Sakuga

Dua lapisan, 4 detik, 1080×1920, dibuat 11 Des 2026. `hasil.jpg` = frame 10, 42, 66, 80.

```sh
node alat/rekam-kanvas.mjs ".claude/skills/webgl-fluid/fluida.html?adegan=uap&latar=%23064E3B" \
  --lebar 540 --tinggi 960 --skala 2 --durasi 4 --out out/g-fluida.mp4        # ±40 dtk
node alat/rekam-kanvas.mjs ".claude/skills/sakuga-vfx/video.html?adegan=demo" \
  --lebar 540 --tinggi 960 --skala 2 --durasi 4 --transparan --out out/g-sakuga.webm   # ±20 dtk
ffmpeg -i out/g-fluida.mp4 -c:v libvpx-vp9 -i out/g-sakuga.webm \
  -filter_complex "[0][1]overlay=format=auto" -c:v libx264 -pix_fmt yuv420p -crf 20 out/gabungan.mp4
```

Video tidak disimpan di repo (dibuat ulang dengan perintah di atas; hasilnya sama persis karena benih tetap).
