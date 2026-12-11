"""Ukur kotak tokoh di setiap lapisan berlatar tembus (public/plat/<plat>_<varian>.png) → src/ep01/bbox.ts.
Dipakai Remotion untuk titik tumpu squash/stretch (kaki) dan bayangan. Jalankan ulang setiap lapisan dirender ulang.
    python3 alat/bbox.py
"""
import glob, os
from PIL import Image

D = os.path.join(os.path.dirname(__file__), "..")
baris = []
for p in sorted(glob.glob(os.path.join(D, "public/plat/*_*.png"))):
    im = Image.open(p)
    if im.mode != "RGBA":
        continue
    a = im.getchannel("A").point(lambda v: 255 if v > 40 else 0)
    bb = a.getbbox()
    if not bb:
        continue
    w, h = im.size
    x0, y0, x1, y1 = bb
    nama = os.path.basename(p)[:-4]
    baris.append(f'  "{nama}": [{(x0 + x1) / 2 / w:.4f}, {y1 / h:.4f}, {(x1 - x0) / w:.4f}, {y0 / h:.4f}],')
open(os.path.join(D, "src/ep01/bbox.ts"), "w").write(
    "/** Dibuat alat/bbox.py — kotak tokoh per lapisan: [tengah x, kaki y, lebar, kepala y] (0–1 dari ukuran gambar). */\n"
    "export const BBOX: Record<string, [number, number, number, number]> = {\n" + "\n".join(baris) + "\n};\n")
print(len(baris), "lapisan")
