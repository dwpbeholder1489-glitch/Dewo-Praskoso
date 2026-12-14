"""Ubah urutan gerak public/3d/gerak/<nama>/####.png → .webp (lebih kecil untuk git) dan salin manifes ke src/ep01/gerak.json.
Pakai (dari folder proyek): python3 alat/webp.py"""
import glob, json, os, shutil
from PIL import Image

for p in sorted(glob.glob("public/3d/gerak/*/*.png")):
    im = Image.open(p)
    im.save(p[:-4] + ".webp", "WEBP", quality=88, method=6)
    os.remove(p)
shutil.copy("public/3d/gerak.json", "src/ep01/gerak.json")
print(json.load(open("src/ep01/gerak.json")).keys())
