"""Demo skill sinematografi: SATU adegan warung TOKO SUBUR dirender dari banyak sudut + satu klip gerak kamera.

blender -b -t 4 -P .claude/skills/sinematografi/scripts/demo_sudut.py -- <folder_keluar> [--klip [--mesin BLENDER_WORKBENCH|BLENDER_EEVEE|CYCLES]]
Memakai objek 3D Ep04 (video/dibalik-bisnis-ep04/blender/objek3d.py) TANPA mengubah file itu.
"""
import math
import os
import sys

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.normpath(os.path.join(HERE, "..", "..", "..", ".."))
sys.path.append(HERE)
from kamera import Subjek, shot, dua, sisipan, kamera_baru, pasang, dolly, orbit, halangan, bersih, penghalang_depan  # noqa: E402

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[0] if argv else os.path.join(REPO, "out", "demo-sudut")
KLIP = "--klip" in argv
os.makedirs(OUT, exist_ok=True)

# Muat fungsi objek 3D Ep04 tanpa menjalankan main() di akhir file.
src = open(os.path.join(REPO, "video", "dibalik-bisnis-ep04", "blender", "objek3d.py")).read()
src = src.rsplit("\nmain()", 1)[0]
O = {"__name__": "objek3d", "__file__": os.path.join(REPO, "video", "dibalik-bisnis-ep04", "blender", "objek3d.py")}
exec(compile(src, "objek3d.py", "exec"), O)


def kelompok(fn, nama, loc, rot_z):
    before = set(bpy.data.objects)
    fn()
    baru = [o for o in bpy.data.objects if o not in before and o.parent is None]
    induk = bpy.data.objects.new(nama, None)
    bpy.context.scene.collection.objects.link(induk)
    for o in baru:
        o.parent = induk
    induk.location = loc
    induk.rotation_euler = (0, 0, math.radians(rot_z))
    bpy.context.view_layer.update()
    return induk


def adegan():
    sc = O["reset"]()
    O["scene_latar_warung"](1080)  # interior warung + lampu (kamera bawaan diabaikan)
    for o in list(bpy.data.objects):
        if o.type == "CAMERA":
            bpy.data.objects.remove(o)
    a = kelompok(lambda: O["karakter3d"]("pemilik", "tunjuk", "buka", "senyum"), "Pemilik", (-0.32, 0.15, 0), 70)
    b = kelompok(lambda: O["karakter3d"]("pembeli", "pegang_mi", "buka", None), "Pembeli", (0.32, 0.15, 0), -70)
    d = kelompok(lambda: O["kardus_mi"](open_=True, loc=(0, 0, 0)), "Dus", (-0.05, -0.35, 0), 25)
    return sc, Subjek(a, 70, "pemilik"), Subjek(b, -70, "pembeli"), Subjek(d, 25, "dus")


sc, A, B, D = adegan()
cam = kamera_baru()
sc.render.resolution_x, sc.render.resolution_y = 540, 960

DAFTAR = [
    ("01_wide", "Wide · memperkenalkan tempat", lambda: shot("wide", A, az=-35, skala=1.6)),
    ("02_two", "Two-shot · percakapan (sisi garis 180°)", lambda: dua(A, B, "two", sisi=-1)),
    ("03_ots_pembeli", "Over-the-shoulder · dari balik bahu pembeli", lambda: dua(A, B, "ots_b", sisi=-1)),
    ("04_ots_pemilik", "Over-the-shoulder · balasan dari bahu pemilik", lambda: dua(A, B, "ots_a", sisi=-1)),
    ("05_closeup", "Close-up · emosi wajah", lambda: shot("closeup", A)),
    ("06_low", "Low angle · kuat/berkuasa", lambda: bersih(lambda az: shot("low", A, az=az), A, (-40, 35, 60, -60, 0), cam=cam)[0]),
    ("07_high", "High angle · kecil/terpojok", lambda: shot("high", B, az=10)),
    ("08_dutch", "Dutch angle · kacau/panik", lambda: shot("dutch", B, az=20)),
    ("09_insert", "Insert · detail benda (dus)", lambda: sisipan(D, az=-20, elev=40)),
    ("10_top", "Top-down · dari atas", lambda: shot("top", D, skala=3.5)),
    ("11_profil", "Profil · samping", lambda: bersih(lambda az: shot("profil", A, az=az), A, (90, -90), cam=cam)[0]),
    ("12_pov", "POV · mata pembeli", lambda: dua(A, B, "pov_b", sisi=-1, lens=24)),
]

if not KLIP:
    sc.cycles.samples = 16
    for nama, _label, fn in DAFTAR:
        p = fn()
        sasaran = {"03_ots_pembeli": A, "04_ots_pemilik": B, "07_high": B, "08_dutch": B, "09_insert": D, "10_top": D}.get(nama, A)
        if nama.startswith(("03_ots", "04_ots")):
            print("CEK", nama, "bahu depan sengaja menutupi sebagian (over-the-shoulder)")
        else:
            h = halangan(p, sasaran)
            pasang(cam, p)
            bpy.context.view_layer.update()
            dpn = penghalang_depan(cam, sasaran)
            print("CEK", nama, ("terhalang oleh " + h) if h else "garis tengah bersih", f"| bingkai tertutup benda lain {dpn:.0%}")
        pasang(cam, p, fstop=2.8 if nama in ("05_closeup", "03_ots_pembeli", "04_ots_pemilik", "09_insert") else None)
        sc.render.filepath = os.path.join(OUT, nama + ".png")
        bpy.ops.render.render(write_still=True)
        print("SELESAI", nama)
    with open(os.path.join(OUT, "label.txt"), "w") as f:
        for nama, label, _ in DAFTAR:
            f.write(f"{nama}\t{label}\n")
else:
    # Klip gerak: dolly-in wide -> close-up pemilik (2 dtk), lalu orbit pembeli 75 derajat dari depan ke samping (2 dtk). 25 fps.
    mesin = argv[argv.index("--mesin") + 1] if "--mesin" in argv else "BLENDER_WORKBENCH"
    sc.render.engine = mesin  # BLENDER_WORKBENCH (cepat, gaya clay) | BLENDER_EEVEE | CYCLES
    if mesin == "BLENDER_WORKBENCH":
        sh = sc.display.shading
        sh.light, sh.color_type = "STUDIO", "MATERIAL"
        sh.show_shadows, sh.show_cavity = False, True  # bayangan Workbench tampil sebagai pita abu-abu
    if mesin == "CYCLES":
        sc.cycles.samples = 16
    sc.render.fps = 25
    sc.frame_start, sc.frame_end = 1, 100
    dolly(cam, shot("wide", A, az=-35, skala=1.6), shot("closeup", A), 1, 50)
    orbit(cam, B, "medium", 0, 75, 51, 100)
    sc.render.image_settings.file_format = "FFMPEG"
    sc.render.ffmpeg.format = "MPEG4"
    sc.render.ffmpeg.codec = "H264"
    sc.render.filepath = os.path.join(OUT, f"klip_gerak_{mesin.split('_')[-1].lower()}.mp4")
    bpy.ops.render.render(animation=True)
    print("SELESAI klip")
