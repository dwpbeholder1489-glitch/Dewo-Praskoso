"""Render klip animasi tokoh (urutan PNG transparan 12 fps) untuk Remotion.

Pakai: blender -b -t 4 -P blender/klip.py -- nama [nama ...] [--sampel 32] [--lebar 480] [--frame 1,5]
Hasil: public/3d/gerak/<klip>/<mulut>/NNNN.png  (mulut: tutup/buka/lebar; klip tanpa bicara hanya satu)
       public/3d/gerak/<klip>/layar.json  (Kode: 4 sudut layar per frame, pecahan 0..1 dari kiri-atas)
       public/3d/gerak.json  (daftar klip: n, ulang, mulut, kaki)
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import bpy  # noqa: E402
from bpy_extras.object_utils import world_to_camera_view  # noqa: E402

import gerak  # noqa: E402
from dasar import kamera, reset, studio  # noqa: E402
from tokoh import dewo, kode, lyra, mulut_ke  # noqa: E402

OUT = os.path.normpath(os.path.join(HERE, "..", "public", "3d", "gerak"))
TIGA = ("tutup", "buka", "lebar")
KAKI = 0.905  # kaki tokoh pada pecahan tinggi gambar (dihitung dari kamera di bawah)

# nama: (tokoh, putar, fungsi gerak, n, mulut, ulang, opsi)
#   ulang = True (berputar) / False (tahan frame terakhir); opsi "panik" = kelopak dibuka (mata melotot)
KLIP = {
    "lyra_hidup": ("lyra", 14, lambda r: gerak.hidup(r, 24), 24, TIGA, True, ()),
    "lyra_panik": ("lyra", 8, lambda r: gerak.panik(r, 16), 16, TIGA, True, ("panik",)),
    "lyra_lari": ("lyra", 58, lambda r: gerak.lari(r, 12), 12, ("lebar",), True, ("panik",)),
    "lyra_lompat": ("lyra", 6, lambda r: gerak.lompat(r, 12), 12, ("lebar",), False, ("panik",)),
    "kode_hidup": ("kode", -10, lambda r: gerak.hidup(r, 24, "kode"), 24, ("-",), True, ()),
    "kode_ketik": ("kode", -16, lambda r: gerak.ketik(r, 16), 16, ("-",), True, ()),
    "kode_lari": ("kode", 58, lambda r: gerak.lari(r, 12), 12, ("-",), True, ()),
    "kode_lompat": ("kode", -6, lambda r: gerak.lompat(r, 12), 12, ("-",), False, ()),
    "dewo_hidup": ("dewo", -14, lambda r: gerak.hidup(r, 24, "dewo"), 24, TIGA, True, ()),
    "dewo_lempar": ("dewo", -18, lambda r: gerak.lempar(r, 16), 16, TIGA, True, ()),
    "dewo_jalan": ("dewo", 68, lambda r: gerak.jalan_santai(r, 16), 16, ("tutup",), True, ()),
}
BUAT = {"lyra": lyra, "kode": lambda x, y, p: kode(x, y, p, wajah2d=True), "dewo": lambda x, y, p: dewo(x, y, p, siluet=True)}


def siapkan(nama):
    tokoh, putar, fn, n, mulut, ulang, opsi = KLIP[nama]
    sc = reset(True)
    rig = BUAT[tokoh](0, 0, putar)
    if "panik" in opsi:
        for o in rig["kelopak"]:
            o.hide_render = True
    fn(rig)
    studio()
    # kamera: tinggi bidang pandang 2,1 m di jarak 5 m (lensa 85, sensor 36) → kaki di 90,5% tinggi gambar
    kamera((0.0, -5.0, 0.95), (0.0, 0.0, 0.95), 85, 5.0, 11)
    sc.camera.data.sensor_fit = "VERTICAL"
    sc.camera.data.sensor_height = 36
    sc.frame_start, sc.frame_end = 1, n
    return sc, rig


def layar_json(sc, rig, n, path):
    hasil = []
    for f in range(1, n + 1):
        sc.frame_set(f)
        bpy.context.view_layer.update()
        q = []
        for e in rig["sudut"]:
            v = world_to_camera_view(sc, sc.camera, e.matrix_world.translation)
            q.append([round(v.x, 4), round(1 - v.y, 4)])
        hasil.append(q)
    json.dump(hasil, open(path, "w"))


def main():
    a = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    sampel, lebar, hanya = 32, 480, None
    nama = []
    i = 0
    while i < len(a):
        if a[i] == "--sampel":
            sampel = int(a[i + 1]); i += 2
        elif a[i] == "--lebar":
            lebar = int(a[i + 1]); i += 2
        elif a[i] == "--frame":
            hanya = [int(v) for v in a[i + 1].split(",")]; i += 2
        else:
            nama.append(a[i]); i += 1
    if nama == ["semua"]:
        nama = list(KLIP)
    daftar_p = os.path.join(os.path.dirname(OUT), "gerak.json")
    daftar = json.load(open(daftar_p)) if os.path.exists(daftar_p) else {}
    for nm in nama:
        tokoh, putar, fn, n, mulut, ulang, opsi = KLIP[nm]
        sc, rig = siapkan(nm)
        sc.cycles.samples = sampel
        sc.render.resolution_x = lebar
        sc.render.resolution_y = int(lebar * 5 / 4)
        d = os.path.join(OUT, nm)
        os.makedirs(d, exist_ok=True)
        if tokoh == "kode":
            layar_json(sc, rig, n, os.path.join(d, "layar.json"))
        for m in mulut:
            if m != "-":
                mulut_ke(rig, m)
            dm = os.path.join(d, m if m != "-" else "x")
            os.makedirs(dm, exist_ok=True)
            for f in hanya or range(1, n + 1):
                sc.frame_set(f)
                sc.render.filepath = os.path.join(dm, f"{f:04d}.png")
                bpy.ops.render.render(write_still=True)
        daftar[nm] = {"n": n, "ulang": ulang, "mulut": [m if m != "-" else "x" for m in mulut], "kaki": KAKI, "layar": tokoh == "kode"}
        print("SELESAI", nm, flush=True)
    json.dump(daftar, open(daftar_p, "w"), indent=1)


main()
