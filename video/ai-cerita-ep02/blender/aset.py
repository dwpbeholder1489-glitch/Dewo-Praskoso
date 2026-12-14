"""Aset 3D Ep02 "Operasi Kabur dari Mas Dewo" (tokoh transparan untuk ditumpuk di dunia UI putih Remotion).

Pakai: blender -b -t 4 -P blender/aset.py -- nama [nama ...] [--sampel 64] [--lebar 720] [--keluar DIR]
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import bpy  # noqa: E402

from dasar import kamera, reset, studio  # noqa: E402
from tokoh import dewo, kode, lyra, mulut_ke  # noqa: E402

OUT = os.path.normpath(os.path.join(HERE, "..", "public", "3d"))


def uji_tiga():
    """Uji gaya: ketiga tokoh berdampingan."""
    l = lyra(-1.05, 0.05, 12)
    k = kode(0.0, 0.25, 0)
    d = dewo(1.05, 0.05, -12)
    mulut_ke(l, "tutup"); mulut_ke(k, "tutup"); mulut_ke(d, "tutup")
    # bayangan kaki digambar di Remotion (penangkap bayangan Cycles memberi bidang abu-abu bertepi keras)
    studio()
    kamera((0.0, -5.2, 1.55), (0.0, 0.0, 0.78), 42, 5.2, 8)
    return (1, 0.62)


def uji_muka():
    """Uji gaya: close-up wajah (Lyra bicara, Kode lebar, Dewo buka)."""
    l = lyra(-1.05, 0.05, 12)
    k = kode(0.0, 0.25, 0)
    d = dewo(1.05, 0.05, -12)
    mulut_ke(l, "buka"); mulut_ke(k, "lebar"); mulut_ke(d, "buka")
    # bayangan kaki digambar di Remotion (penangkap bayangan Cycles memberi bidang abu-abu bertepi keras)
    studio()
    kamera((0.0, -4.0, 1.25), (0.0, 0.0, 1.0), 50, 4.0, 8)
    return (1, 0.5)


def _satu(buat, putar, mulut="tutup"):
    r = buat(0, 0, putar)
    mulut_ke(r, mulut)
    # bayangan kaki digambar di Remotion (penangkap bayangan Cycles memberi bidang abu-abu bertepi keras)
    studio()
    kamera((0.0, -4.6, 1.0), (0.0, 0.0, 0.8), 50, 4.6, 8)
    return (4, 5)


def s_lyra():
    return _satu(lyra, 10)


def s_kode():
    return _satu(kode, 0)


def s_dewo():
    return _satu(dewo, -10)


ADEGAN = {f.__name__: f for f in (uji_tiga, uji_muka, s_lyra, s_kode, s_dewo)}


def main():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    sampel, lebar, out = 64, 720, OUT
    nama = []
    i = 0
    while i < len(a):
        if a[i] == "--sampel":
            sampel = int(a[i + 1]); i += 2
        elif a[i] == "--lebar":
            lebar = int(a[i + 1]); i += 2
        elif a[i] == "--keluar":
            out = a[i + 1]; i += 2
        else:
            nama.append(a[i]); i += 1
    os.makedirs(out, exist_ok=True)
    for n in nama:
        sc = reset(True)
        rasio = ADEGAN[n]()
        sc.cycles.samples = sampel
        sc.render.resolution_x = lebar
        sc.render.resolution_y = int(round(lebar * rasio[1] / rasio[0]))
        sc.render.resolution_percentage = 100
        sc.render.filepath = os.path.join(out, n + ".png")
        bpy.ops.render.render(write_still=True)
        print("SELESAI", n)


main()
