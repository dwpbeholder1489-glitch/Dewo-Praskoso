"""Gabungkan gambar diam jadi lembar kontak: python3 alat/lembar.py <folder> <keluar> [kolom]"""
import sys, glob, os
from PIL import Image, ImageDraw
fs = sorted(glob.glob(os.path.join(sys.argv[1], "*.jpg")))
kol = int(sys.argv[3]) if len(sys.argv) > 3 else 6
ims = [Image.open(f) for f in fs]
w, h = ims[0].size
bar = (len(ims) + kol - 1) // kol
s = Image.new("RGB", (kol * (w + 6), bar * (h + 26)), "#888")
d = ImageDraw.Draw(s)
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = (i % kol) * (w + 6), (i // kol) * (h + 26)
    s.paste(im, (x, y + 24))
    d.text((x + 4, y + 4), os.path.basename(f), fill="white")
s.save(sys.argv[2], quality=85)
