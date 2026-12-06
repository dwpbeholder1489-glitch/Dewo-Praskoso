"""Gambar kunci 3D Ep01 "Kenapa Orang Rela Top Up Jutaan?" (seri TERNYATA ADA ALASANNYA).

Pakai: blender -b -t 4 -P blender/aset.py -- [nama ...] [--sampel 96] [--lebar 720] [--keluar DIR]
Hasil: public/3d/<nama>.png + public/3d/titik.json (posisi layar HP / piring timbangan dalam pecahan gambar, 0..1 dari kiri-atas).
Gambar latar = 9:16 penuh. Nama berawalan "t_" = transparan (ditumpuk di Remotion).
"""
import json
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import bpy  # noqa: E402
from bpy_extras.object_utils import world_to_camera_view  # noqa: E402
from mathutils import Vector  # noqa: E402

from benda import arena, dompet, dua_toko, hero, piring_timbangan, timbangan  # noqa: E402
from gaya import area, cahaya_sinematik, jalan_malam, kamera, kotak, mat, nasi_padang, reset, titik, warung_malam2  # noqa: E402
import gerak  # noqa: E402
from tokoh import RIG, tokoh  # noqa: E402

OUT = os.path.normpath(os.path.join(HERE, "..", "public", "3d"))
TITIK = {}
OBJ = {}  # benda yang perlu digerakkan (mis. ksatria di arena)
HANYA = [False]
GER = [False]


def proyeksi(nama, pts, urut=False):
    sc = bpy.context.scene
    bpy.context.view_layer.update()
    hasil = []
    for p in pts:
        v = world_to_camera_view(sc, sc.camera, p)
        hasil.append([round(v.x, 4), round(1 - v.y, 4)])
    if urut:  # kiri-atas, kanan-atas, kanan-bawah, kiri-bawah
        atas = sorted(sorted(hasil, key=lambda p: p[1])[:2])
        bawah = sorted(sorted(hasil, key=lambda p: p[1])[2:])
        hasil = [atas[0], atas[1], bawah[1], bawah[0]]
    TITIK[nama] = hasil


def sudut_layar(nama):
    o = next(o for o in bpy.data.objects if o.name.startswith("LayarHP"))
    bpy.context.view_layer.update()
    m = o.matrix_world
    # urutan: kiri-atas, kanan-atas, kanan-bawah, kiri-bawah (sudut pandang kamera)
    proyeksi(nama, [m @ Vector((x, 0.5, z)) for x, z in ((-0.5, 0.5), (0.5, 0.5), (0.5, -0.5), (-0.5, -0.5))], urut=True)


def studio(kuat=1.0):
    area("Kunci", (-2.2, -3, 3.2), (0, 0, 1.0), 320 * kuat, 2.2, (1.0, 0.85, 0.72))
    area("Tepi", (2.4, 2.2, 3), (0, 0, 1.0), 260 * kuat, 1.6, (0.55, 0.7, 1.0))
    area("Isi", (2.5, -3, 1.2), (0, 0, 1.0), 60 * kuat, 3, (0.85, 0.9, 1.0))


def transparan():
    sc = bpy.context.scene
    sc.render.film_transparent = True
    sc.render.image_settings.color_mode = "RGBA"
    sc.world.node_tree.nodes["Background"].inputs[1].default_value = 0.35


# ------------------------------------------------------------- warung malam (tokoh duduk)
def _warung(ekspresi, pose, lihat, hp="tangan", piring=(-0.3, -0.62)):
    warung_malam2()
    cahaya_sinematik()
    nasi_padang((piring[0], piring[1], 0.995))
    tokoh("raka", ekspresi, pose, lihat=lihat, hp=hp)


def w_ragu():
    _warung("ragu", "meja", (-7, -12), hp="meja", piring=(-0.22, -0.6))
    kamera((0.5, -2.1, 1.42), (-0.14, -0.3, 1.22), 48, 2.1, 2.6)
    proyeksi("w_ragu", [Vector((-0.22, -0.6, 1.06))])


def w_antusias():
    _warung("antusias", "hp", (0, -14))
    kamera((0.55, -1.75, 1.55), (0.0, -0.1, 1.46), 52, 1.8, 2.2)


def w_puas():
    _warung("puas", "hp", (0, -14))
    kamera((-0.5, -1.6, 1.55), (0.0, -0.1, 1.5), 55, 1.65, 2.2)


def w_raih():
    _warung("heran", "raih", (5, 9), hp="tangan_kiri")
    kamera((-0.45, -2.05, 1.45), (0.2, -0.2, 1.48), 45, 2.05, 2.4)
    proyeksi("w_raih", [Vector((0.27, -0.56, 1.5))])


def w_hp_meja():
    _warung("senyum", "meja", (0, -1), hp="meja")
    kamera((0.35, -1.7, 1.6), (0.0, -0.1, 1.5), 55, 1.7, 2.2)


def w_kamera_serius():
    _warung("serius", "meja", (0, -1), hp="meja")
    kamera((0.0, -1.35, 1.66), (0.0, 0.0, 1.62), 60, 1.35, 2.0)


def w_kamera_penasaran():
    _warung("penasaran", "meja", (0, -1), hp="meja")
    kamera((0.0, -1.35, 1.66), (0.0, 0.0, 1.62), 60, 1.35, 2.0)


def w_pov():
    """sudut pandang mata tokoh ke layar HP (kepala disembunyikan dari kamera)."""
    _warung("senyum", "hp", (0, -14))
    jalan_malam()
    for o in bpy.data.objects:
        if o.type in ("MESH", "CURVE") and not o.name.startswith(("HP", "LayarHP", "Tangan", "Lengan", "Meja2", "Nasi", "Piring", "Rendang", "Daun", "Sambal", "Badan", "Saku", "Tali", "Brg", "Rak", "Dinding", "Bohlam")):
            c = o.matrix_world.translation
            if c.z > 1.33 and abs(c.x) < 0.4 and -0.3 < c.y < 0.3:
                o.visible_camera = False
                o.visible_shadow = False
    c = Vector((0, -0.33, 1.25)); n = Vector((0, math.cos(math.radians(35)), math.sin(math.radians(35))))
    kamera(tuple(c + n * 0.4 + Vector((0, 0, 0.02))), tuple(c + Vector((0, 0, 0.01))), 35, 0.4, 2.8)
    sudut_layar("w_pov")


# ------------------------------------------------------------- arena game fiktif
def arena_dua():
    arena()
    a = hero(False, "A", posisi=(-0.5, 0.9, 0), rot=(0, 0, 14))
    b = hero(True, "B", posisi=(0.55, 1.3, 0), rot=(0, 0, -14))
    OBJ["hero"] = [a, b]
    area("KunciArena", (-2.5, -2.5, 3), (0, 1, 1), 250, 2.5, (1.0, 0.75, 0.55))
    area("TepiArena", (0, 3.5, 3), (0, 1, 1), 300, 3, (0.5, 0.65, 1.0))
    kamera((0, -4.2, 1.2), (0, 1.0, 1.05), 38, 5.2, 4.0)
    bpy.context.view_layer.update()
    proyeksi("arena_dua", [a.matrix_world @ Vector((0, 0, 1.75)), b.matrix_world @ Vector((0, 0, 1.75))])


def arena_kalah():
    arena()
    a = hero(False, "A", posisi=(-0.38, 0.1, 0.26), rot=(-82, 0, 12))
    b = hero(True, "B", posisi=(0.4, 0.3, 0.26), rot=(-82, 0, -14))
    area("KunciArena", (-2.5, -2.5, 3.5), (0, 1, 0.2), 250, 2.5, (1.0, 0.75, 0.55))
    area("TepiArena", (0, 3.5, 3), (0, 1, 0.3), 300, 3, (0.5, 0.65, 1.0))
    kamera((0, -1.4, 3.4), (0, 1.0, 0.2), 38, 3.9, 6.0)
    bpy.context.view_layer.update()
    proyeksi("arena_kalah", [a.matrix_world @ Vector((0, 0, 0.9)), b.matrix_world @ Vector((0, 0, 0.9))])


def t_hero_skin():
    transparan()
    hero(True, "B", rot=(0, 0, -18))
    studio(0.8)
    kamera((0, -4.2, 1.1), (0, 0, 0.92), 50, 4.2, 16)


def t_hero_std():
    transparan()
    hero(False, "A", rot=(0, 0, 18))
    studio(0.8)
    kamera((0, -4.2, 1.1), (0, 0, 0.92), 50, 4.2, 16)


# ------------------------------------------------------------- benda transparan
def _dompet(ex):
    transparan()
    dompet(ex)
    titik("LampuAtas", (-0.3, -0.4, 0.7), 25, (1.0, 0.75, 0.5), r=0.15)
    area("Tepi", (0.5, 0.6, 0.5), (0, 0, 0.12), 20, 0.5, (0.45, 0.6, 1.0))
    area("Isi", (0.3, -1, 0.3), (0, 0, 0.12), 6, 1, (1, 1, 1))
    kamera((0.0, -1.3, 0.2), (0, 0, 0.13), 60, 1.3, 16)


def t_dompet_pasrah():
    _dompet("pasrah")


def t_dompet_kaget():
    _dompet("kaget")


def _timbangan(nama, miring):
    transparan()
    timbangan(miring)
    studio(0.6)
    kamera((0, -5.2, 1.0), (0, 0, 0.9), 50, 5.2, 16)
    proyeksi(nama, list(piring_timbangan(miring)))


def t_timbangan_rata():
    _timbangan("t_timbangan_rata", 0)


def t_timbangan_kiri():
    _timbangan("t_timbangan_kiri", 14)


def t_timbangan_kanan():
    _timbangan("t_timbangan_kanan", -14)


def _orang(siapa, ekspresi, pose, hadap):
    transparan()
    tokoh(siapa, ekspresi, pose, kaki=True, hp="tangan" if pose == "hp" else None, hadap=hadap)
    studio(0.8)
    kamera((0, -5.0, 1.05), (0, 0, 0.82), 50, 5.0, 16)


def t_raka_depan():
    _orang("raka", "senyum", "turun", 0)


def t_sinta_depan():
    _orang("sinta", "senyum", "turun", 0)


def t_bima_depan():
    _orang("bima", "penasaran", "dagu", 0)


def t_sinta_jalan():
    _orang("sinta", "senyum", "turun", -40)


def t_bima_jalan():
    _orang("bima", "senyum", "hp", -40)


# ------------------------------------------------------------- dunia bisnis (siang)
def toko_dua():
    dua_toko()
    kamera((0, -8.0, 2.9), (0, 0, 0.9), 32, 8.2, 8)
    # papan toko kiri/kanan, lalu titik trotoar depan toko kiri/kanan & tepi kiri/kanan layar
    proyeksi("toko_dua", [Vector((-1.45, 0, 2.75)), Vector((1.45, 0, 2.75)), Vector((-1.45, -1.3, 0)), Vector((1.45, -1.3, 0)), Vector((-3.2, -2.2, 0)), Vector((3.2, -2.2, 0))])


def toko_dalam():
    """pemilik toko bertanya langsung ke pelanggan (siang, hangat)."""
    warung_malam2()
    for o in bpy.data.objects:
        if o.name.startswith(("Bohlam2", "LampuWarung2", "Meja2")):
            bpy.data.objects.remove(o)
    kayu = mat("Etalase", (0.3, 0.15, 0.06, 1), rough=0.5, coat=0.3, noise=0.4)
    kotak("Etalase", (0.45, 0.2, 0.42), (1.2, 0.45, 0.84), kayu, lvl=0, bevel=0.02)
    tp = tokoh("pemilik", "bicara", "jelaskan", kaki=True, posisi=(0.45, 0.62, 0), hadap=-25, nama="P")
    ts = tokoh("sinta", "senyum", "turun", kaki=True, posisi=(-0.55, -0.35, 0), hadap=40, nama="S")
    lantai = mat("Lantai", (0.55, 0.5, 0.42, 1), rough=0.6, noise=0.3)
    kotak("Lantai", (0, 0, -0.01), (8, 8, 0.02), lantai, lvl=0)
    sc = bpy.context.scene
    bg = sc.world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.75, 0.7, 0.6, 1)
    area("Jendela", (-2.5, -2.0, 2.5), (0, 0.3, 1.2), 500, 3, (1.0, 0.92, 0.8))
    area("TepiToko", (1.5, 2.0, 2.5), (0, 0.3, 1.2), 200, 2, (0.8, 0.85, 1.0))
    area("IsiToko", (0.5, -3, 1.2), (0, 0.3, 1.2), 80, 3, (1, 1, 1))
    kamera((-0.05, -3.4, 1.4), (0, 0.15, 1.12), 40, 3.4, 3.0)
    bpy.context.view_layer.update()
    puncak = Vector((0, -0.05, 1.9))
    proyeksi("toko_dalam", [tp.matrix_world @ puncak, ts.matrix_world @ puncak])


# ------------------------------------------------------------- gerak (urutan 12 fps; n frame, ulang = frame awal bagian yang berulang)
def _h(**k):
    return lambda: gerak.hidup(RIG["T"], **k)


def _toko_dalam_gerak():
    gerak.hidup(RIG["P"], 24, mulut=gerak.bicara(), lengan=gerak.jelaskan(RIG["P"]), kepala=(2, 2.5, 1.5), kepala_kali=(1, 2, 1), kedip=(13,))
    gerak.hidup(RIG["S"], 24, kedip=(5,), ayun=0.015, kepala=(1.5, 1, 2))


def _arena_gerak():
    a, b = OBJ["hero"]
    gerak.hero_idle(a, 24, amp=0.025, putar=2.5)
    gerak.hero_idle(b, 24, fase=1.7, amp=0.035, putar=3.5)


GERAK = {
    "w_ragu": (24, None, _h(n=24, kepala=(2, 1.2, 1.5), kedip=(9,), lirik=[(4, 7, 9), (13, 0, 0)])),
    "w_antusias": (24, None, _h(n=24, napas=0.016, kepala=(2, 3, 3), kepala_kali=(1, 2, 1), kedip=(17,))),
    "w_puas": (24, None, _h(n=24, kepala=(3, 1.5, 5), kepala_kali=(1, 2, 1))),
    "w_raih": (30, 14, lambda: gerak.hidup(RIG["T"], 30, kepala=(2, 2, 1.5), kedip=(22,), lengan=gerak.raih(RIG["T"], 14, 30), ulang=14)),
    "w_hp_meja": (24, None, _h(n=24, kedip=(6,), lirik=[(10, 5, 3), (18, 0, 0)])),
    "w_kamera_serius": (24, None, _h(n=24, napas=0.008, kepala=(1.2, 0.8, 1), kedip=(14,), lirik=[(5, -3, 0), (12, 0, 0)])),
    "w_kamera_penasaran": (24, None, _h(n=24, kepala=(1.5, 1, 4), kedip=(8,), lirik=[(14, 4, 2), (21, 0, 0)])),
    "arena_dua": (24, None, _arena_gerak),
    "t_raka_depan": (24, None, _h(n=24, ayun=0.02, kedip=(10,), lirik=[(15, 6, 0), (20, 0, 0)])),
    "t_sinta_depan": (24, None, _h(n=24, ayun=0.02, kepala=(1.5, 1, 3), kedip=(5,), lirik=[(11, -5, 2), (17, 0, 0)])),
    "t_bima_depan": (24, None, _h(n=24, kepala=(1.5, 1.5, 3), kedip=(16,), lirik=[(6, 5, 4), (13, 0, 0)])),
    "t_sinta_jalan": (12, None, _h(n=12, jalan=True, ayun=0.13, kepala=(1, 1, 1.5), kepala_kali=(1, 2, 1))),
    "t_bima_jalan": (12, None, _h(n=12, jalan=True, kepala=(1, 1, 1.5), kepala_kali=(1, 2, 1))),
    "toko_dalam": (24, None, _toko_dalam_gerak),
}

SCENES = {f.__name__: f for f in [
    w_ragu, w_antusias, w_puas, w_raih, w_hp_meja, w_kamera_serius, w_kamera_penasaran, w_pov,
    arena_dua, arena_kalah, t_hero_skin, t_hero_std,
    t_dompet_pasrah, t_dompet_kaget, t_timbangan_rata, t_timbangan_kiri, t_timbangan_kanan,
    t_raka_depan, t_sinta_depan, t_bima_depan, t_sinta_jalan, t_bima_jalan,
    toko_dua, toko_dalam,
]}


def main():
    global OUT
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    samples, lebar, names = 96, 720, []
    i = 0
    while i < len(argv):
        if argv[i] == "--sampel":
            samples = int(argv[i + 1]); i += 2
        elif argv[i] == "--lebar":
            lebar = int(argv[i + 1]); i += 2
        elif argv[i] == "--hanya-titik":
            HANYA[0] = True; i += 1
        elif argv[i] == "--gerak":
            GER[0] = True; i += 1
        elif argv[i] == "--keluar":
            OUT = argv[i + 1]; i += 2
        else:
            names.append(argv[i]); i += 1
    os.makedirs(OUT, exist_ok=True)
    jpath = os.path.join(OUT, "titik.json")
    if os.path.exists(jpath):
        TITIK.update(json.load(open(jpath)))
    for name in names or list(SCENES):
        sc = reset()
        import random
        random.seed(7)
        sc.render.resolution_x, sc.render.resolution_y = lebar, int(lebar * 16 / 9)
        SCENES[name]()
        sc.cycles.samples = samples
        sc.render.filepath = os.path.join(OUT, name + ".png")
        if GER[0] and name in GERAK:
            n, ulang, fn = GERAK[name]
            fn()
            sc.frame_start, sc.frame_end = 1, n
            sc.render.use_persistent_data = True
            d = os.path.join(OUT, "gerak", name)
            os.makedirs(d, exist_ok=True)
            sc.render.filepath = d + "/"
            if not HANYA[0]:
                bpy.ops.render.render(animation=True)
            mpath = os.path.join(OUT, "gerak.json")
            man = json.load(open(mpath)) if os.path.exists(mpath) else {}
            man[name] = {"n": n, "ulang": ulang}
            json.dump(man, open(mpath, "w"), indent=1)
        elif not HANYA[0]:
            bpy.ops.render.render(write_still=True)
        print("SELESAI", name)
        json.dump(TITIK, open(jpath, "w"), indent=1)


main()
