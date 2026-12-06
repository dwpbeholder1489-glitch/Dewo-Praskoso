"""Membuat src/ep01/piksel.json: warna rata-rata kotak 36×64 dari public/3d/t_hero_skin.png (hanya kotak yang tidak transparan).
Pakai: python3 alat/piksel.py [gambar]"""
import json, sys
from PIL import Image
src = sys.argv[1] if len(sys.argv) > 1 else "public/3d/t_hero_skin.png"
KOL, BAR = 36, 64
im = Image.open(src).convert("RGBA").resize((KOL, BAR), Image.BOX)
titik = []
for r in range(BAR):
    for c in range(KOL):
        R, G, B, A = im.getpixel((c, r))
        if A > 110:
            titik.append([c, r, "#%02x%02x%02x" % (min(255, int(R * 255 / A)), min(255, int(G * 255 / A)), min(255, int(B * 255 / A)))])
json.dump({"kolom": KOL, "baris": BAR, "titik": titik}, open("src/ep01/piksel.json", "w"))
print(len(titik), "kotak")
