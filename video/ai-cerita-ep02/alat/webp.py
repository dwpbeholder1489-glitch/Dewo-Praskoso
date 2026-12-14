"""public/3d/gerak/<klip>/<mulut>/*.png → .webp (kualitas 88, alfa) + src/ep02/gerak.json (daftar klip + sudut layar Kode).

Pakai: python3 alat/webp.py   (sesudah blender/klip.py). PNG dihapus setelah dikonversi.
"""
import glob
import json
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
G = os.path.join(ROOT, "public", "3d", "gerak")
daftar = json.load(open(os.path.join(ROOT, "public", "3d", "gerak.json")))
for p in sorted(glob.glob(os.path.join(G, "*", "*", "*.png"))):
    Image.open(p).save(p[:-4] + ".webp", "WEBP", quality=88, method=4)
    os.remove(p)
for nama, d in daftar.items():
    lj = os.path.join(G, nama, "layar.json")
    if os.path.exists(lj):
        d["sudut"] = json.load(open(lj))
json.dump(daftar, open(os.path.join(ROOT, "src", "ep02", "gerak.json"), "w"))
print(len(daftar), "klip")
