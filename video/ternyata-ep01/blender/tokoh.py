"""Tokoh kartun bergaya boneka vinyl untuk seri "TERNYATA ADA ALASANNYA" (semua tokoh FIKTIF).

tokoh(...) membangun satu tokoh di titik asal (kaki di z=0, menghadap -Y) lalu memindahkannya ke `posisi`/`hadap`.
Badan bagian atas SAMA untuk pose duduk & berdiri (pinggul z≈0,83); duduk = tanpa kaki (tertutup meja).
Ekspresi & pose diatur lewat kata kunci, bukan pahatan: cocok untuk banyak gambar kunci yang konsisten.
"""
import math

import bpy
from mathutils import Vector

from gaya import bola, di_kepala, garis, halus, kotak, mat, tabung, tempel

KEPALA = (0, 0.0, 1.66)
R = 0.2
TURUN = 0.22  # badan atas turun saat berdiri

# Rangka gerak per tokoh (diisi tokoh(), dipakai gerak.py): poros dada/leher/mata, lengan, tangan, kaki, mulut.
RIG = {}
_KEPALA_BAG = ("Kepala", "Rahang", "Telinga", "PipiM", "Hidung", "Mata", "Kilap", "Kelopak", "Alis", "Mulut", "Gigi",
               "Rambut", "Jambul", "Cambang", "Poni")
_MATA_BAG = ("Mata", "Kilap", "Kelopak")


def _poros(nama, loc):
    e = bpy.data.objects.new(nama, None)
    bpy.context.collection.objects.link(e)
    e.location = loc
    return e


def _anak(o, p):
    bpy.context.view_layer.update()
    o.parent = p
    o.matrix_parent_inverse = p.matrix_world.inverted()

# alis: (naik ujung dalam, naik ujung luar) per sisi [kiri tokoh (-1), kanan tokoh (+1)]
EKSPRESI = {
    "senyum": dict(alis=((1, 1), (1, 1)), mulut="senyum", mata=1.0),
    "antusias": dict(alis=((4, 3), (4, 3)), mulut="buka", mata=1.15),
    "ragu": dict(alis=((5, 1), (-1, 2)), mulut="gelombang", mata=1.0),
    "kaget": dict(alis=((6, 6), (6, 6)), mulut="O", mata=1.18),
    "pasrah": dict(alis=((5, -2), (5, -2)), mulut="sedih", mata=1.0, kelopak=True),
    "serius": dict(alis=((-2, 1), (-2, 1)), mulut="datar", mata=1.0),
    "puas": dict(alis=((3, 2), (3, 2)), mulut="lebar", mata=1.0, tutup=True),
    "bicara": dict(alis=((2, 1), (2, 1)), mulut="buka_kecil", mata=1.0),
    "penasaran": dict(alis=((6, 5), (-1, 0)), mulut="smirk", mata=1.0),
    "heran": dict(alis=((5, 3), (5, 3)), mulut="buka_kecil", mata=1.1),
}

PAKAIAN = {
    "raka": dict(kulit=(0.5, 0.26, 0.15, 1), baju=(0.06, 0.16, 0.13, 1), atasan="hoodie", rambut="jambul",
                 celana=(0.05, 0.06, 0.09, 1), sepatu=(0.85, 0.85, 0.82, 1)),
    "sinta": dict(kulit=(0.56, 0.32, 0.2, 1), baju=(0.85, 0.55, 0.08, 1), atasan="kaos", rambut="bob",
                  celana=(0.12, 0.16, 0.3, 1), sepatu=(0.9, 0.9, 0.88, 1)),
    "bima": dict(kulit=(0.42, 0.21, 0.12, 1), baju=(0.55, 0.12, 0.1, 1), atasan="kaos", rambut="cepak",
                 celana=(0.2, 0.17, 0.13, 1), sepatu=(0.1, 0.1, 0.1, 1)),
    "pemilik": dict(kulit=(0.46, 0.24, 0.14, 1), baju=(0.88, 0.86, 0.8, 1), atasan="kaos", rambut="cepak",
                    celana=(0.15, 0.15, 0.17, 1), sepatu=(0.2, 0.12, 0.07, 1), celemek=(0.85, 0.42, 0.1, 1)),
}

# titik lengan: bahu → siku → pergelangan (per sisi s = -1/+1)
def _lengan(pose, s):
    bahu = (s * 0.22, 0.02, 1.27)
    if pose == "hp":
        return [bahu, (s * 0.27, -0.05, 1.05), (s * 0.15, -0.22, 1.12), (s * 0.1, -0.3, 1.17)]
    if pose == "turun":
        return [bahu, (s * 0.29, 0.03, 1.04), (s * 0.29, 0.015, 0.97), (s * 0.29, 0.0, 0.9)]
    if pose == "meja":
        return [bahu, (s * 0.28, -0.06, 1.05), (s * 0.18, -0.3, 1.02), (s * 0.13, -0.38, 1.01)]
    if pose == "raih":  # kanan meraih ke depan-atas, kiri memegang HP rendah
        if s > 0:
            return [bahu, (0.33, -0.18, 1.3), (0.27, -0.45, 1.43), (0.25, -0.52, 1.46)]
        return [bahu, (-0.27, -0.05, 1.05), (-0.13, -0.27, 1.1), (-0.08, -0.33, 1.14)]
    if pose == "dagu":  # kanan memegang dagu (berpikir), kiri di meja
        if s > 0:
            return [bahu, (0.3, -0.14, 1.12), (0.12, -0.24, 1.38), (0.05, -0.22, 1.46)]
        return _lengan("meja", s)
    if pose == "jelaskan":  # kanan terangkat menjelaskan, kiri turun
        if s > 0:
            return [bahu, (0.32, -0.08, 1.07), (0.33, -0.3, 1.22), (0.32, -0.36, 1.28)]
        return _lengan("turun", s)
    raise ValueError(pose)


def _mulut(jenis, kulit_gelap, putih):
    c = KEPALA
    if jenis == "senyum":
        garis("Mulut", [di_kepala(c, R, -14, -22)[0], di_kepala(c, R, 0, -28.5)[0], di_kepala(c, R, 14, -22)[0]], 0.009, kulit_gelap)
    elif jenis == "lebar":
        garis("Mulut", [di_kepala(c, R, -18, -21)[0], di_kepala(c, R, 0, -31)[0], di_kepala(c, R, 18, -21)[0]], 0.011, kulit_gelap)
    elif jenis == "datar":
        garis("Mulut", [di_kepala(c, R, -11, -26)[0], di_kepala(c, R, 0, -26.4)[0], di_kepala(c, R, 11, -26)[0]], 0.0085, kulit_gelap)
    elif jenis == "sedih":
        garis("Mulut", [di_kepala(c, R, -12, -29)[0], di_kepala(c, R, 0, -25.2)[0], di_kepala(c, R, 12, -29)[0]], 0.009, kulit_gelap)
    elif jenis == "smirk":
        garis("Mulut", [di_kepala(c, R, -10, -26.5)[0], di_kepala(c, R, 4, -26.5)[0], di_kepala(c, R, 15, -21.5)[0]], 0.009, kulit_gelap)
    elif jenis == "gelombang":
        pts = [(-13, -26), (-6.5, -24.3), (0, -26.6), (6.5, -24.3), (13, -26.4)]
        garis("Mulut", [di_kepala(c, R, a, b)[0] for a, b in pts], 0.008, kulit_gelap)
    elif jenis == "O":
        tempel("Mulut", c, R, 0, -27, (0.022, 0.012, 0.03), kulit_gelap, k=0.99)
    elif jenis == "buka_kecil":
        tempel("Mulut", c, R, 0, -26, (0.03, 0.012, 0.016), kulit_gelap, k=0.99)
    elif jenis == "buka":
        tempel("Mulut", c, R, 0, -27.5, (0.052, 0.012, 0.03), kulit_gelap, k=0.99)
        tempel("Gigi", c, R, 0, -22.8, (0.04, 0.009, 0.009), putih, k=1.0)
    else:
        raise ValueError(jenis)


def tokoh(siapa="raka", ekspresi="senyum", pose="hp", lihat=(0, -2), kaki=False, hp="tangan",
          posisi=(0, 0, 0), hadap=0.0, nama="T"):
    """lihat = (kanan+, atas+) pergeseran arah pandang dalam 'derajat mata'; hadap = putaran badan (derajat, + = ke kiri layar)."""
    sebelum = set(bpy.data.objects)
    p = PAKAIAN[siapa]
    ex = EKSPRESI[ekspresi]
    kulit = mat(f"Kulit{nama}", p["kulit"], rough=0.38, sss=0.15)
    rambut = mat(f"Rambut{nama}", (0.02, 0.015, 0.013, 1), rough=0.35, coat=0.4)
    baju = mat(f"Baju{nama}", p["baju"], rough=0.7, noise=0.12)
    putih = mat(f"Putih{nama}", (0.85, 0.82, 0.76, 1), rough=0.8)
    hitam = mat(f"Mata{nama}", (0.01, 0.01, 0.012, 1), rough=0.08, coat=1.0)
    kilap = mat(f"Kilap{nama}", (1, 1, 1, 1), emis=(1, 1, 1, 1), estr=2.0)
    gelap = mat(f"MulutG{nama}", (0.12, 0.03, 0.03, 1), rough=0.5)
    pipi = mat(f"Pipi{nama}", (min(1, p["kulit"][0] * 1.25), p["kulit"][1] * 0.85, p["kulit"][2], 1), rough=0.5, sss=0.2)

    # --- badan
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.24, depth=0.55, location=(0, 0.02, 1.1))
    b = bpy.context.active_object
    b.name = f"Badan{nama}"
    b.scale = (1.0, 0.72, 1.0)
    bv = b.modifiers.new("Bevel", "BEVEL"); bv.width = 0.12; bv.segments = 6
    b.data.materials.append(baju)
    halus(b, 1)
    if p["atasan"] == "hoodie":
        bpy.ops.mesh.primitive_torus_add(major_radius=0.15, minor_radius=0.055, location=(0, 0.04, 1.39))
        t = bpy.context.active_object; t.scale = (1, 0.85, 1); t.data.materials.append(baju); halus(t, 1)
        bola("Kerah", (0, -0.02, 1.37), (0.1, 0.07, 0.04), putih)
        for sx in (-1, 1):
            garis(f"Tali{sx}", [(sx * 0.05, -0.15, 1.36), (sx * 0.055, -0.175, 1.28), (sx * 0.05, -0.17, 1.2)], 0.007, putih)
        bola("Saku", (0, -0.165, 1.02), (0.13, 0.03, 0.06), baju)
    else:
        bpy.ops.mesh.primitive_torus_add(major_radius=0.085, minor_radius=0.018, location=(0, -0.01, 1.375))
        t = bpy.context.active_object; t.scale = (1, 0.9, 1); t.data.materials.append(baju); halus(t, 1)
    if p.get("celemek"):
        cel = mat(f"Celemek{nama}", p["celemek"], rough=0.75, noise=0.15)
        kotak("Celemek", (0, -0.168, 1.0), (0.3, 0.02, 0.42), cel, lvl=1, bevel=0.03)
        for sx in (-1, 1):
            garis(f"TaliCelemek{sx}", [(sx * 0.13, -0.16, 1.2), (sx * 0.1, -0.12, 1.33), (sx * 0.06, -0.05, 1.4)], 0.01, cel)
    tabung("Leher", (0, 0.0, 1.34), (0, 0.0, 1.5), 0.085, kulit)

    # --- kepala
    c = KEPALA
    bola("Kepala", c, (R, R * 0.95, R * 1.04), kulit)
    bola("Rahang", (0, -0.02, 1.6), (0.16, 0.15, 0.12), kulit)
    for sx in (-1, 1):
        tempel(f"Telinga{sx}", c, R, 90 * sx, 0, (0.035, 0.045, 0.02), kulit, k=0.95)
        tempel(f"PipiM{sx}", c, R, 34 * sx, -22, (0.045, 0.006, 0.028), pipi, k=0.985)
    tempel("Hidung", c, R, 0, -8, (0.028, 0.03, 0.03), kulit, k=0.98)

    gx, gy = lihat
    sk = ex["mata"]
    for i, sx in enumerate((-1, 1)):
        yaw, pit = 21 * sx + gx, 8 + gy
        if ex.get("tutup"):
            pts = [di_kepala(c, R, yaw - 7, pit - 2, 1.0)[0], di_kepala(c, R, yaw, pit + 3, 1.0)[0], di_kepala(c, R, yaw + 7, pit - 2, 1.0)[0]]
            garis(f"MataTutup{sx}", pts, 0.009, hitam)
        else:
            tempel(f"Mata{sx}", c, R, yaw, pit, (0.032 * sk, 0.012, 0.044 * sk), hitam, k=0.985)
            pos, _ = di_kepala(c, R, yaw - 4 * sk, pit + 6 * sk, 1.0)
            bola(f"Kilap{sx}", tuple(pos), (0.009, 0.009, 0.009), kilap, lvl=0)
            pos2, _ = di_kepala(c, R, yaw + 3, pit - 5, 1.0)
            bola(f"Kilap2{sx}", tuple(pos2), (0.004, 0.004, 0.004), kilap, lvl=0)
            if ex.get("kelopak"):
                tempel(f"Kelopak{sx}", c, R, yaw, pit + 4.5, (0.04, 0.016, 0.028), kulit, k=0.995)
        dalam, luar = ex["alis"][i]
        a_luar = di_kepala(c, R, 31 * sx, 27 + luar, 1.0)[0]
        a_tengah = di_kepala(c, R, 21 * sx, 31 + (dalam + luar) / 2, 1.02)[0]
        a_dalam = di_kepala(c, R, 9 * sx, 27 + dalam, 1.0)[0]
        garis(f"Alis{sx}", [a_luar, a_tengah, a_dalam], 0.011, rambut)
    _mulut(ex["mulut"], gelap, mat(f"Gigi{nama}", (0.92, 0.9, 0.86, 1), rough=0.3))

    # --- rambut
    gaya = p["rambut"]
    if gaya == "jambul":
        bola("RambutTopi", (0, 0.03, 1.72), (0.215, 0.205, 0.17), rambut)
        for i, (x, y, z, rz) in enumerate([(-0.08, -0.1, 1.83, 25), (0.03, -0.13, 1.84, -5), (0.11, -0.08, 1.81, -30)]):
            bola(f"Jambul{i}", (x, y, z), (0.12, 0.08, 0.045), rambut, rot=(math.radians(-30), math.radians(-12), math.radians(rz)))
        for sx in (-1, 1):
            bola(f"Cambang{sx}", (sx * 0.19, 0.0, 1.69), (0.035, 0.09, 0.08), rambut)
    elif gaya == "cepak":
        bola("RambutTopi", (0, 0.025, 1.73), (0.207, 0.2, 0.15), rambut)
        for sx in (-1, 1):
            bola(f"Cambang{sx}", (sx * 0.195, 0.01, 1.68), (0.025, 0.08, 0.06), rambut)
    elif gaya == "bob":
        bola("RambutTopi", (0, 0.03, 1.72), (0.225, 0.215, 0.18), rambut)
        bola("RambutBelakang", (0, 0.07, 1.6), (0.225, 0.17, 0.17), rambut)
        for sx in (-1, 1):
            bola(f"RambutSisi{sx}", (sx * 0.19, -0.02, 1.6), (0.055, 0.12, 0.15), rambut)
        bola("Poni", (0.04, -0.15, 1.81), (0.17, 0.07, 0.05), rambut, rot=(math.radians(-35), 0, math.radians(-8)))

    # --- lengan & tangan
    for sx in (-1, 1):
        pts = _lengan(pose, sx)
        garis(f"Lengan{sx}", pts, 0.07, baju)
        ujung = Vector(pts[-1])
        arah = (ujung - Vector(pts[-2])).normalized()
        tangan = ujung + arah * 0.04
        if pose == "hp" and hp == "tangan":  # genggam sisi bawah HP, di belakang layar
            th = math.radians(35)
            n = Vector((0, math.cos(th), math.sin(th))); pj = Vector((0, -math.sin(th), math.cos(th)))
            tangan = Vector((0, -0.33, 1.25)) + Vector((sx * 0.075, 0, 0)) - n * 0.03 - pj * 0.05
        bola(f"Tangan{sx}", tuple(tangan), (0.05, 0.045, 0.055), kulit)

    # --- HP
    if hp == "tangan" and pose in ("hp",):
        _hp(Vector((0, -0.33, 1.25)), math.radians(35), nama)
    elif hp == "tangan_kiri":
        _hp(Vector((-0.04, -0.36, 1.18)), math.radians(30), nama, cahaya=False)
    elif hp == "meja":
        _hp(Vector((0.25, -0.5, 1.003)), math.radians(90), nama, tengkurap=True)

    baru = [o for o in bpy.data.objects if o not in sebelum]
    # --- rangka: dada (napas) ⊃ badan, lengan, HP, leher (kepala) ⊃ wajah, mata (lirik)
    dada = _poros(f"PorosDada{nama}", (0, 0.02, 0.85))
    leher = _poros(f"PorosLeher{nama}", (0, 0.0, 1.42))
    porosmata = _poros(f"PorosMata{nama}", KEPALA)
    _anak(leher, dada)
    _anak(porosmata, leher)
    rig = dict(dada=dada, leher=leher, mata=porosmata, pose=pose, hp=hp, ekspresi=ekspresi, lengan={}, tangan={},
               mata_obj=[], kilap=[], mulut=None, kaki={}, sepatu={}, lihat=lihat)
    for o in baru:
        n = o.name
        if n.startswith(_MATA_BAG):
            _anak(o, porosmata)
            (rig["kilap"] if n.startswith("Kilap") else rig["mata_obj"]).append(o)
        elif n.startswith(_KEPALA_BAG):
            _anak(o, leher)
            if n.startswith("Mulut"):
                rig["mulut"] = o
        else:
            _anak(o, dada)
            if n.startswith("Lengan"):
                rig["lengan"][1 if n.startswith("Lengan1") else -1] = o
            elif n.startswith("Tangan"):
                rig["tangan"][1 if n.startswith("Tangan1") else -1] = o
    baru += [dada, leher, porosmata]
    # --- kaki (berdiri): badan atas diturunkan agar proporsi kartun (±4 kepala)
    if kaki:
        for o in baru:
            if o.parent is None:
                o.location.z -= TURUN
        celana = mat(f"Celana{nama}", p["celana"], rough=0.75, noise=0.15)
        sepatu = mat(f"Sepatu{nama}", p["sepatu"], rough=0.45, coat=0.3)
        sebelum2 = set(bpy.data.objects)
        bola("Pinggul", (0, 0.02, 0.66), (0.21, 0.15, 0.1), celana)
        for sx in (-1, 1):
            rig["kaki"][sx] = garis(f"Kaki{sx}", [(sx * 0.1, 0.02, 0.68), (sx * 0.105, 0.01, 0.4), (sx * 0.11, 0.0, 0.11)], 0.09, celana)
            rig["sepatu"][sx] = bola(f"Sepatu{sx}", (sx * 0.115, -0.05, 0.06), (0.085, 0.14, 0.06), sepatu)
        baru += [o for o in bpy.data.objects if o not in sebelum2]
    akar = bpy.data.objects.new(f"Akar{nama}", None)
    bpy.context.collection.objects.link(akar)
    for o in baru:
        if o.parent is None:
            o.parent = akar
    akar.location = posisi
    akar.rotation_euler = (0, 0, math.radians(hadap))
    rig["akar"] = akar
    RIG[nama] = rig
    return akar


def _hp(c, th, nama, tengkurap=False, cahaya=True):
    from gaya import titik
    layar = mat(f"Layar{nama}", (0, 0, 0, 1), rough=0.2, emis=(0.35, 0.6, 1.0, 1), estr=2.0)
    badan_hp = mat(f"BadanHP{nama}", (0.03, 0.03, 0.035, 1), rough=0.25, metal=0.5)
    n = Vector((0, math.cos(th), math.sin(th)))
    kotak("HP", tuple(c), (0.09, 0.012, 0.18), badan_hp, rot=(th, 0, 0), lvl=0, bevel=0.012)
    if tengkurap:
        return
    kotak("LayarHP", tuple(c + n * 0.0065), (0.08, 0.002, 0.165), layar, rot=(th, 0, 0), lvl=0)
    if cahaya:
        titik("CahayaHP", tuple(c + n * 0.18 + Vector((0, -0.05, 0.12))), 3, (0.4, 0.65, 1.0), r=0.08)
