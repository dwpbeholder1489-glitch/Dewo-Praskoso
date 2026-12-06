"""UJI GAYA seri baru "TERNYATA ADA ALASANNYA" — 3D semi-realistis sinematik (bukan gaya mainan TOKO SUBUR).

Tokoh fiktif "Raka" (Gen Z) dibangun dari bentuk dasar + subdivision: proporsi ±6,5 kepala, kulit dengan
subsurface, mata beriris, rambut bertekstur. Pencahayaan malam: lampu warung hangat, cahaya HP biru, lampu tepi,
kedalaman ruang (DOF). Ini UJI, bukan aset final; tokoh manusia tidak diklaim realistis.

Pakai: blender -b -t 4 -P blender/gaya.py -- uji_warung uji_dompet [--sampel 160] [--lebar 720]
Hasil: public/3d/<nama>.png (gambar penuh, bukan transparan)
"""
import math
import os
import random
import sys

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("GAYA_OUT") or os.path.normpath(os.path.join(HERE, "..", "public", "3d"))
random.seed(7)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.use_denoising = False
    sc.render.film_transparent = False
    vts = [i.identifier for i in sc.view_settings.bl_rna.properties["view_transform"].enum_items]
    sc.view_settings.view_transform = "AgX" if "AgX" in vts else "Filmic"
    looks = [i.identifier for i in sc.view_settings.bl_rna.properties["look"].enum_items]
    for l in ("AgX - Punchy", "AgX - Medium High Contrast"):
        if l in looks:
            sc.view_settings.look = l
            break
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGB"
    w = bpy.data.worlds.new("Malam")
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.01, 0.015, 0.035, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 1.0
    sc.world = w
    return sc


def mat(name, color, rough=0.5, sss=0.0, emis=None, estr=0.0, metal=0.0, coat=0.0, noise=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = color
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    for k in ("Subsurface Weight", "Subsurface"):
        if k in b.inputs:
            b.inputs[k].default_value = sss
            break
    if "Subsurface Radius" in b.inputs:
        b.inputs["Subsurface Radius"].default_value = (1.0, 0.35, 0.2)
    if "Subsurface Scale" in b.inputs:
        b.inputs["Subsurface Scale"].default_value = 0.01
    for k in ("Coat Weight", "Clearcoat"):
        if k in b.inputs:
            b.inputs[k].default_value = coat
            break
    if emis is not None:
        ek = "Emission Color" if "Emission Color" in b.inputs else "Emission"
        b.inputs[ek].default_value = emis
        b.inputs["Emission Strength"].default_value = estr
    if noise:
        tex = nt.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Scale"].default_value = 60
        mix = nt.nodes.new("ShaderNodeMixRGB")
        mix.blend_type = "MULTIPLY"
        mix.inputs["Fac"].default_value = noise
        mix.inputs["Color1"].default_value = color
        nt.links.new(tex.outputs["Fac"], mix.inputs["Color2"])
        nt.links.new(mix.outputs["Color"], b.inputs["Base Color"])
        bump = nt.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = 0.15
        nt.links.new(tex.outputs["Fac"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def halus(o, lvl=2):
    m = o.modifiers.new("Halus", "SUBSURF")
    m.levels = lvl
    m.render_levels = lvl
    bpy.ops.object.shade_smooth()
    return o


def bola(nama, loc, skala, m, rot=(0, 0, 0), lvl=1):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=1, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = nama
    o.scale = skala
    o.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    if lvl:
        halus(o, lvl)
    return o


def kotak(nama, loc, skala, m, rot=(0, 0, 0), lvl=2, bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = nama
    o.scale = skala
    o.data.materials.append(m)
    if bevel:
        b = o.modifiers.new("Bevel", "BEVEL")
        b.width = bevel
        b.segments = 3
    if lvl:
        halus(o, lvl)
    return o


def tabung(nama, a, b, r, m, lvl=1):
    a, b = Vector(a), Vector(b)
    d = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=r, depth=d.length, location=(a + b) / 2)
    o = bpy.context.active_object
    o.name = nama
    o.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
    o.data.materials.append(m)
    if lvl:
        halus(o, lvl)
    return o


def area(nama, loc, target, energy, size, color):
    bpy.ops.object.light_add(type="AREA", location=loc)
    l = bpy.context.active_object
    l.name = nama
    l.data.energy = energy
    l.data.size = size
    l.data.color = color
    l.rotation_euler = (Vector(target) - l.location).to_track_quat("-Z", "Y").to_euler()
    return l


def titik(nama, loc, energy, color, r=0.03):
    bpy.ops.object.light_add(type="POINT", location=loc)
    l = bpy.context.active_object
    l.name = nama
    l.data.energy = energy
    l.data.color = color
    l.data.shadow_soft_size = r
    return l


def kamera(loc, target, lens, fokus, fstop):
    bpy.ops.object.camera_add(location=loc)
    c = bpy.context.active_object
    c.data.lens = lens
    c.rotation_euler = (Vector(target) - c.location).to_track_quat("-Z", "Y").to_euler()
    c.data.dof.use_dof = True
    c.data.dof.focus_distance = fokus
    c.data.dof.aperture_fstop = fstop
    bpy.context.scene.camera = c
    return c


# ---------------------------------------------------------------- tokoh "Raka" (fiktif)
KULIT = (0.42, 0.2, 0.11, 1)


def raka(ekspresi="antusias"):
    kulit = mat("Kulit", KULIT, rough=0.45, sss=0.25)
    rambut = mat("Rambut", (0.012, 0.009, 0.008, 1), rough=0.55, noise=0.6)
    hoodie = mat("Hoodie", (0.03, 0.06, 0.11, 1), rough=0.85, noise=0.25)  # navy
    kaos = mat("Kaos", (0.75, 0.73, 0.68, 1), rough=0.9)
    putih = mat("PutihMata", (0.85, 0.83, 0.8, 1), rough=0.15, coat=0.6)
    iris = mat("Iris", (0.06, 0.025, 0.01, 1), rough=0.2, coat=1.0)
    hitam = mat("Pupil", (0.0, 0.0, 0.0, 1), rough=0.1)
    bibir = mat("Bibir", (0.3, 0.08, 0.06, 1), rough=0.4, sss=0.2)
    mulut = mat("Mulut", (0.08, 0.01, 0.01, 1), rough=0.6)
    gigi = mat("Gigi", (0.85, 0.82, 0.75, 1), rough=0.3)

    # badan (dada ke atas; tokoh duduk di bangku warung)
    kotak("Badan", (0, 0.02, 1.15), (0.44, 0.24, 0.52), hoodie, lvl=1, bevel=0.09)
    tabung("TaliHoodieK", (-0.04, -0.125, 1.38), (-0.045, -0.13, 1.22), 0.005, kaos, 0)
    tabung("TaliHoodieN", (0.04, -0.125, 1.38), (0.045, -0.13, 1.22), 0.005, kaos, 0)
    bola("Tudung", (0, 0.09, 1.43), (0.16, 0.08, 0.06), hoodie)
    kotak("KerahKaos", (0, -0.06, 1.425), (0.1, 0.04, 0.03), kaos, lvl=2)
    tabung("Leher", (0, -0.01, 1.4), (0, -0.015, 1.52), 0.048, kulit)

    # kepala (telur) + rahang
    hz, hy = 1.64, -0.025
    bola("Kepala", (0, hy, hz), (0.088, 0.1, 0.118), kulit)
    bola("Rahang", (0, hy - 0.022, hz - 0.06), (0.072, 0.075, 0.062), kulit)
    bola("Dagu", (0, hy - 0.072, hz - 0.098), (0.026, 0.02, 0.018), kulit)
    for s in (-1, 1):
        bola(f"Pipi{s}", (s * 0.045, hy - 0.06, hz - 0.035), (0.035, 0.03, 0.03), kulit)
        bola(f"Telinga{s}", (s * 0.09, hy + 0.005, hz - 0.005), (0.012, 0.022, 0.032), kulit)
    # hidung
    bola("Hidung", (0, hy - 0.1, hz - 0.03), (0.013, 0.02, 0.026), kulit, rot=(math.radians(-15), 0, 0))
    for s in (-1, 1):
        bola(f"CupingH{s}", (s * 0.012, hy - 0.098, hz - 0.048), (0.009, 0.01, 0.007), kulit)

    # mata
    ey, ez = hy - 0.078, hz + 0.008
    for s in (-1, 1):
        x = s * 0.034
        bola(f"Mata{s}", (x, ey, ez), (0.015, 0.012, 0.012), putih, lvl=1)
        # lihat ke bawah-depan (ke HP)
        bola(f"Iris{s}", (x - s * 0.002, ey - 0.0105, ez - 0.003), (0.0078, 0.003, 0.0078), iris, lvl=1)
        bola(f"Pupil{s}", (x - s * 0.002, ey - 0.0128, ez - 0.003), (0.0038, 0.0012, 0.0038), hitam, lvl=0)
        # kelopak atas (kulit) menutup sedikit
        bola(f"Kelopak{s}", (x, ey + 0.001, ez + 0.007), (0.0165, 0.0125, 0.007), kulit)
        # alis: antusias = naik
        naik = 0.006 if ekspresi == "antusias" else (-0.002 if ekspresi == "ragu" else 0.0)
        miring = (-12 if ekspresi == "ragu" else 8) * s
        kotak(f"Alis{s}", (x, ey - 0.004, ez + 0.026 + naik), (0.034, 0.008, 0.007), rambut, rot=(0, math.radians(miring), 0), lvl=2)

    # mulut
    mz = hz - 0.072
    if ekspresi == "antusias":
        bola("MulutBuka", (0, hy - 0.083, mz), (0.026, 0.008, 0.012), mulut, lvl=1)
        kotak("GigiAtas", (0, hy - 0.088, mz + 0.006), (0.034, 0.006, 0.006), gigi, lvl=1)
        bola("BibirBawah", (0, hy - 0.084, mz - 0.011), (0.022, 0.008, 0.005), bibir)
    else:
        kotak("Bibir", (0, hy - 0.087, mz), (0.04, 0.008, 0.007), bibir, rot=(0, math.radians(4), 0), lvl=2)

    # rambut: tudung atas bertekstur + poni
    r = bola("Rambut", (0, hy + 0.008, hz + 0.028), (0.096, 0.108, 0.1), rambut)
    disp = r.modifiers.new("Tekstur", "DISPLACE")
    tx = bpy.data.textures.new("Helai", "CLOUDS")
    tx.noise_scale = 0.03
    disp.texture = tx
    disp.strength = 0.008
    bpy.ops.object.modifier_move_to_index(modifier="Tekstur", index=0)
    for i in range(9):
        x = -0.06 + i * 0.015
        bola(f"Poni{i}", (x, hy - 0.072 + abs(x) * 0.25, hz + 0.075 - random.random() * 0.01),
             (0.018, 0.02, 0.03), rambut, rot=(math.radians(-25), math.radians(random.uniform(-25, 25)), 0))
    for s in (-1, 1):
        bola(f"RambutSamping{s}", (s * 0.086, hy + 0.01, hz + 0.03), (0.018, 0.075, 0.05), rambut)

    # lengan memegang HP di depan dada
    for s in (-1, 1):
        bahu = (s * 0.19, 0.0, 1.36)
        siku = (s * 0.21, -0.08, 1.12)
        tangan = (s * 0.055, -0.22, 1.3)
        tabung(f"LenganAtas{s}", bahu, siku, 0.055, hoodie)
        tabung(f"LenganBawah{s}", siku, tangan, 0.048, hoodie)
        bola(f"Manset{s}", tangan, (0.05, 0.05, 0.05), hoodie)
        bola(f"Tangan{s}", (s * 0.045, -0.255, 1.33), (0.03, 0.022, 0.045), kulit, rot=(math.radians(30), 0, math.radians(-s * 20)))
        for j in range(3):
            tabung(f"Jari{s}{j}", (s * 0.03, -0.265, 1.31 + j * 0.02), (s * 0.008, -0.27, 1.315 + j * 0.02), 0.0085, kulit, 0)

    # HP: layar menyala menerangi wajah
    layar = mat("LayarHP", (0, 0, 0, 1), rough=0.2, emis=(0.25, 0.55, 1.0, 1), estr=6.0)
    badan_hp = mat("BadanHP", (0.02, 0.02, 0.025, 1), rough=0.3, metal=0.6)
    hp = kotak("HP", (0, -0.27, 1.37), (0.078, 0.009, 0.16), badan_hp, rot=(math.radians(-62), 0, 0), lvl=0, bevel=0.006)
    lay = kotak("LayarHP", (0, -0.2748, 1.3675), (0.07, 0.002, 0.15), layar, rot=(math.radians(-62), 0, 0), lvl=0)
    lay.parent = None
    titik("CahayaHP", (0, -0.31, 1.43), 6, (0.4, 0.65, 1.0), r=0.06)
    return hp


# ---------------------------------------------------------------- latar warung malam
def warung_malam():
    kayu = mat("Kayu", (0.12, 0.05, 0.02, 1), rough=0.6, noise=0.5)
    dinding = mat("Dinding", (0.35, 0.3, 0.22, 1), rough=0.9, noise=0.3)
    kotak("Meja", (0, -0.42, 1.0), (1.4, 0.5, 0.05), kayu, lvl=0, bevel=0.01)
    kotak("DindingBelakang", (0, 1.4, 1.4), (6, 0.1, 3.2), dinding, lvl=0)
    warna = [(0.8, 0.1, 0.05, 1), (0.95, 0.6, 0.05, 1), (0.1, 0.4, 0.8, 1), (0.1, 0.6, 0.2, 1), (0.9, 0.9, 0.85, 1)]
    for rak in range(4):
        z = 0.9 + rak * 0.38
        kotak(f"Rak{rak}", (0, 1.15, z), (3.2, 0.32, 0.03), kayu, lvl=0)
        x = -1.5
        while x < 1.5:
            w = random.uniform(0.07, 0.16)
            h = random.uniform(0.12, 0.3)
            kotak(f"Barang{rak}_{x:.2f}", (x, 1.12, z + h / 2 + 0.015), (w, 0.16, h),
                  mat("B", random.choice(warna), rough=0.5), lvl=0, bevel=0.004)
            x += w + 0.015
    # deretan lampu bohlam hangat (bokeh)
    lamp = mat("Bohlam", (1, 0.6, 0.25, 1), emis=(1.0, 0.55, 0.2, 1), estr=25)
    for i in range(9):
        x = -1.6 + i * 0.4
        z = 2.15 - 0.08 * math.sin(i * 0.9)
        bola(f"Bohlam{i}", (x, 0.9, z), (0.028, 0.028, 0.035), lamp, lvl=0)
    titik("LampuWarung", (-0.7, 0.2, 2.2), 120, (1.0, 0.62, 0.3), r=0.2)
    # gerobak/menu di latar kiri: papan menu generik
    papan = mat("Papan", (0.02, 0.03, 0.025, 1), rough=0.8)
    kotak("PapanMenu", (-1.05, 1.25, 1.95), (0.6, 0.03, 0.45), papan, lvl=0)


def scene_uji_warung(lebar):
    warung_malam()
    raka("antusias")
    # cahaya sinematik: kunci hangat dari kiri atas, tepi biru dari belakang kanan
    area("KunciHangat", (-1.0, -1.0, 2.2), (0, 0, 1.6), 60, 1.2, (1.0, 0.7, 0.45))
    area("TepiBiru", (0.9, 0.8, 2.0), (0, 0, 1.6), 90, 0.8, (0.45, 0.6, 1.0))
    area("Isi", (0.8, -1.5, 1.4), (0, 0, 1.5), 6, 2.0, (0.7, 0.8, 1.0))
    kamera((0.55, -1.45, 1.6), (0.0, -0.05, 1.45), 50, 1.55, 2.0)
    return lebar, int(lebar * 16 / 9)


# ---------------------------------------------------------------- dompet berwajah (pasrah)
def scene_uji_dompet(lebar):
    kayu = mat("Meja", (0.15, 0.07, 0.03, 1), rough=0.45, noise=0.6, coat=0.3)
    kotak("Meja", (0, 0, -0.02), (3, 3, 0.04), kayu, lvl=0)
    kulit = mat("KulitDompet", (0.16, 0.06, 0.025, 1), rough=0.6, noise=0.35)
    jahit = mat("Jahitan", (0.7, 0.55, 0.3, 1), rough=0.8)
    putih = mat("Putih", (0.85, 0.83, 0.8, 1), rough=0.15, coat=0.6)
    hitam = mat("Hitam", (0.0, 0.0, 0.0, 1), rough=0.1)
    d = kotak("Dompet", (0, 0, 0.13), (0.36, 0.05, 0.26), kulit, rot=(math.radians(-8), 0, 0), lvl=0, bevel=0.02)
    kotak("Lipatan", (0, -0.027, 0.13), (0.36, 0.004, 0.006), mat("Gelap", (0.05, 0.02, 0.01, 1), rough=0.7), rot=(math.radians(-8), 0, 0), lvl=0)
    for z in (0.017, 0.243):
        kotak(f"Jahitan{z}", (0, -0.03 - (z - 0.13) * 0.14, z), (0.33, 0.003, 0.003), jahit, lvl=0)
    # mata setengah tertutup (pasrah) + alis turun
    for s in (-1, 1):
        x = s * 0.045
        bola(f"Mata{s}", (x, -0.03, 0.15), (0.022, 0.01, 0.022), putih)
        bola(f"Pupil{s}", (x, -0.039, 0.142), (0.009, 0.003, 0.009), hitam, lvl=0)
        kotak(f"Kelopak{s}", (x, -0.037, 0.162), (0.05, 0.006, 0.022), kulit, lvl=1)
        kotak(f"Alis{s}", (x, -0.036, 0.185), (0.04, 0.004, 0.006), hitam, rot=(0, math.radians(-s * 18), 0), lvl=1)
    kotak("Mulut", (0, -0.034, 0.095), (0.04, 0.004, 0.005), hitam, lvl=1)
    koin = mat("Koin", (0.9, 0.65, 0.25, 1), rough=0.25, metal=1.0)
    for i, (x, y) in enumerate([(0.2, -0.12), (0.24, -0.05), (-0.22, -0.1)]):
        bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.025, depth=0.004, location=(x, y, 0.002))
        bpy.context.active_object.data.materials.append(koin)
    titik("LampuAtas", (-0.3, -0.4, 0.7), 25, (1.0, 0.65, 0.35), r=0.15)
    area("Tepi", (0.5, 0.6, 0.5), (0, 0, 0.12), 20, 0.5, (0.45, 0.6, 1.0))
    kamera((0.15, -1.25, 0.3), (0, 0, 0.12), 60, 1.27, 2.8)
    return lebar, int(lebar * 16 / 9)


SCENES = {"uji_warung": scene_uji_warung, "uji_dompet": scene_uji_dompet}


# ================================================================ UJI GAYA 2: kartun bersih (boneka vinyl) + sinematik
def garis(nama, pts, r, m):
    cu = bpy.data.curves.new(nama, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = r
    cu.bevel_resolution = 4
    cu.use_fill_caps = True
    sp = cu.splines.new("NURBS")
    sp.points.add(len(pts) - 1)
    for i, q in enumerate(pts):
        sp.points[i].co = (q[0], q[1], q[2], 1)
    sp.use_endpoint_u = True
    sp.order_u = min(3, len(pts))
    o = bpy.data.objects.new(nama, cu)
    bpy.context.collection.objects.link(o)
    cu.materials.append(m)
    return o


def di_kepala(c, r, yaw, pitch, k=1.0):
    """titik di permukaan kepala bulat: yaw (+ = kanan tokoh), pitch (+ = atas); depan = -Y."""
    a, b = math.radians(yaw), math.radians(pitch)
    d = Vector((math.sin(a) * math.cos(b), -math.cos(a) * math.cos(b), math.sin(b)))
    return Vector(c) + d * r * k, d


def tempel(nama, c, r, yaw, pitch, skala, m, k=1.0, lvl=1):
    pos, d = di_kepala(c, r, yaw, pitch, k)
    o = bola(nama, tuple(pos), skala, m, lvl=lvl)
    o.rotation_euler = d.to_track_quat("Y", "Z").to_euler()
    return o


def raka_kartun(lihat=(0, -18), senyum=0.6, hp=True):
    kulit = mat("KulitV", (0.5, 0.26, 0.15, 1), rough=0.38, sss=0.15)
    rambut = mat("RambutV", (0.02, 0.015, 0.013, 1), rough=0.35, coat=0.4)
    hoodie = mat("HoodieV", (0.06, 0.16, 0.13, 1), rough=0.7, noise=0.12)  # hijau botol
    kaos = mat("KaosV", (0.85, 0.82, 0.76, 1), rough=0.8)
    hitam = mat("MataV", (0.01, 0.01, 0.012, 1), rough=0.08, coat=1.0)
    kilap = mat("KilapV", (1, 1, 1, 1), emis=(1, 1, 1, 1), estr=2.0)
    mulut = mat("MulutV", (0.12, 0.03, 0.03, 1), rough=0.5)
    pipi = mat("PipiV", (0.62, 0.22, 0.16, 1), rough=0.5, sss=0.2)

    # badan kapsul + tudung
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.24, depth=0.55, location=(0, 0.02, 1.1))
    b = bpy.context.active_object
    b.name = "BadanV"
    b.scale = (1.0, 0.72, 1.0)
    bv = b.modifiers.new("Bevel", "BEVEL"); bv.width = 0.12; bv.segments = 6
    b.data.materials.append(hoodie)
    halus(b, 1)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.15, minor_radius=0.055, location=(0, 0.04, 1.39))
    t = bpy.context.active_object; t.name = "TudungV"; t.scale = (1, 0.85, 1); t.data.materials.append(hoodie); halus(t, 1)
    bola("KerahV", (0, -0.02, 1.37), (0.1, 0.07, 0.04), kaos)
    for sx in (-1, 1):
        garis(f"TaliV{sx}", [(sx * 0.05, -0.15, 1.36), (sx * 0.055, -0.175, 1.28), (sx * 0.05, -0.17, 1.2)], 0.007, kaos)
    tabung("LeherV", (0, 0.0, 1.34), (0, 0.0, 1.5), 0.085, kulit)

    # kepala besar (±1/3 tinggi tokoh)
    hc, hr = (0, 0.0, 1.66), 0.2
    h = bola("KepalaV", hc, (hr, hr * 0.95, hr * 1.04), kulit, lvl=1)
    tempel("RahangV", (0, -0.02, 1.6), 0.0, 0, 0, (0.16, 0.15, 0.12), kulit)
    for sx in (-1, 1):
        tempel(f"TelingaV{sx}", hc, hr, 90 * sx, 0, (0.035, 0.045, 0.02), kulit, k=0.95)
        tempel(f"PipiMerah{sx}", hc, hr, 34 * sx, -22, (0.045, 0.006, 0.028), pipi, k=0.985)
    tempel("HidungV", hc, hr, 0, -8, (0.028, 0.03, 0.03), kulit, k=0.98)

    yaw, pitch = lihat
    for sx in (-1, 1):
        e = tempel(f"MataV{sx}", hc, hr, 21 * sx + yaw * 0.15, 8 + pitch * 0.12, (0.032, 0.012, 0.044), hitam, k=0.985)
        pos, d = di_kepala(hc, hr, 21 * sx + yaw * 0.15 - 4, 14 + pitch * 0.12, 1.0)
        bola(f"KilapV{sx}", tuple(pos), (0.009, 0.009, 0.009), kilap, lvl=0)
        a0, _ = di_kepala(hc, hr, 31 * sx, 29, 1.0)
        a1, _ = di_kepala(hc, hr, 21 * sx, 31 + 3, 1.02)
        a2, _ = di_kepala(hc, hr, 10 * sx, 28, 1.0)
        garis(f"AlisV{sx}", [tuple(a0), tuple(a1), tuple(a2)], 0.011, rambut)
    # mulut: senyum lengkung
    m0, _ = di_kepala(hc, hr, -14, -24 + senyum * 3, 1.0)
    m1, _ = di_kepala(hc, hr, 0, -28 - senyum * 4, 1.0)
    m2, _ = di_kepala(hc, hr, 14, -24 + senyum * 3, 1.0)
    garis("MulutV", [tuple(m0), tuple(m1), tuple(m2)], 0.009, mulut)

    # rambut: topi rambut + jambul
    r = bola("RambutV", (0, 0.03, 1.72), (0.215, 0.205, 0.17), rambut)
    for i, (x, y, z, rz) in enumerate([(-0.08, -0.1, 1.83, 25), (0.03, -0.13, 1.84, -5), (0.11, -0.08, 1.81, -30)]):
        bola(f"JambulV{i}", (x, y, z), (0.12, 0.08, 0.045), rambut, rot=(math.radians(-30), math.radians(-12), math.radians(rz)))
    for sx in (-1, 1):
        bola(f"CambangV{sx}", (sx * 0.19, 0.0, 1.69), (0.035, 0.09, 0.08), rambut)

    # lengan + tangan memegang HP
    for sx in (-1, 1):
        garis(f"LenganV{sx}", [(sx * 0.22, 0.02, 1.27), (sx * 0.27, -0.05, 1.05), (sx * 0.12, -0.24, 1.13), (sx * 0.06, -0.3, 1.2)], 0.07, hoodie)
        bola(f"TanganV{sx}", (sx * 0.055, -0.31, 1.22), (0.05, 0.04, 0.055), kulit)
    if hp:
        layar = mat("LayarV", (0, 0, 0, 1), rough=0.2, emis=(0.35, 0.6, 1.0, 1), estr=3.0)
        badan_hp = mat("BadanHPV", (0.03, 0.03, 0.035, 1), rough=0.25, metal=0.5)
        th = math.radians(35)  # bawah HP dekat tokoh, layar menghadap wajah
        c = Vector((0, -0.33, 1.25))
        n = Vector((0, math.cos(th), math.sin(th)))
        kotak("HPV", tuple(c), (0.09, 0.012, 0.18), badan_hp, rot=(th, 0, 0), lvl=0, bevel=0.012)
        kotak("LayarV", tuple(c + n * 0.0065), (0.08, 0.002, 0.165), layar, rot=(th, 0, 0), lvl=0)
        titik("CahayaHPV", tuple(c + n * 0.18 + Vector((0, -0.05, 0.12))), 12, (0.4, 0.65, 1.0), r=0.08)

def warung_malam2():
    kayu = mat("Kayu2", (0.14, 0.06, 0.025, 1), rough=0.5, noise=0.5, coat=0.2)
    dinding = mat("Dinding2", (0.3, 0.26, 0.2, 1), rough=0.9, noise=0.3)
    kotak("Meja2", (0, -0.5, 0.97), (1.8, 0.6, 0.05), kayu, lvl=0, bevel=0.01)
    kotak("Dinding2", (0, 2.6, 1.6), (8, 0.1, 4), dinding, lvl=0)
    warna = [(0.75, 0.12, 0.05, 1), (0.95, 0.62, 0.08, 1), (0.12, 0.35, 0.7, 1), (0.15, 0.55, 0.25, 1), (0.85, 0.83, 0.78, 1)]
    for rak in range(5):
        z = 0.7 + rak * 0.32
        kotak(f"Rak2{rak}", (0, 2.35, z), (3.6, 0.3, 0.025), kayu, lvl=0)
        x = -1.75
        while x < 1.75:
            w = random.uniform(0.05, 0.1); h = random.uniform(0.09, 0.2)
            kotak(f"Brg{rak}_{x:.2f}", (x, 2.32, z + h / 2 + 0.013), (w, 0.1, h), mat("B2", random.choice(warna), rough=0.45), lvl=0, bevel=0.003)
            x += w + 0.012
    lamp = mat("Bohlam2", (1, 0.6, 0.25, 1), emis=(1.0, 0.55, 0.2, 1), estr=30)
    for i in range(12):
        x = -2.0 + i * 0.36
        bola(f"Bohlam2{i}", (x, 1.6, 2.25 - 0.1 * math.sin(i * 0.8)), (0.025, 0.025, 0.032), lamp, lvl=0)
    titik("LampuWarung2", (-0.8, 0.4, 2.3), 140, (1.0, 0.62, 0.3), r=0.25)


def nasi_padang(loc):
    x, y, z = loc
    piring = mat("Piring", (0.9, 0.9, 0.87, 1), rough=0.15, coat=0.8)
    nasi = mat("Nasi", (0.92, 0.9, 0.84, 1), rough=0.7, noise=0.5, sss=0.1)
    rendang = mat("Rendang", (0.12, 0.04, 0.015, 1), rough=0.6, noise=0.7)
    sayur = mat("Sayur", (0.12, 0.32, 0.06, 1), rough=0.5, noise=0.4)
    sambal = mat("Sambal", (0.6, 0.06, 0.02, 1), rough=0.35, coat=0.5)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.17, depth=0.02, location=(x, y, z + 0.01))
    p = bpy.context.active_object; p.data.materials.append(piring)
    bv = p.modifiers.new("B", "BEVEL"); bv.width = 0.008; bv.segments = 3
    bola("NasiGunung", (x - 0.03, y + 0.02, z + 0.04), (0.085, 0.075, 0.05), nasi)
    for i, (dx, dy) in enumerate([(0.07, -0.05), (0.1, 0.02), (0.05, 0.06)]):
        kotak(f"Rendang{i}", (x + dx, y + dy, z + 0.035), (0.05, 0.04, 0.03), rendang, rot=(0.2, 0.3, i), lvl=2)
    for i in range(6):
        a = i * 0.9
        tabung(f"Daun{i}", (x - 0.1 + 0.02 * math.cos(a), y - 0.08 + 0.02 * math.sin(a), z + 0.03),
               (x - 0.05 + 0.03 * math.cos(a + 1), y - 0.1 + 0.03 * math.sin(a), z + 0.03), 0.01, sayur, 0)
    bola("Sambal", (x - 0.12, y + 0.06, z + 0.03), (0.035, 0.03, 0.015), sambal)


def cahaya_sinematik():
    area("KunciHangat2", (-1.2, -1.2, 2.3), (0, 0, 1.6), 70, 1.4, (1.0, 0.7, 0.45))
    area("TepiBiru2", (1.0, 1.0, 2.1), (0, 0, 1.6), 140, 0.9, (0.45, 0.6, 1.0))
    area("Isi2", (0.9, -1.8, 1.4), (0, 0, 1.5), 8, 2.5, (0.7, 0.8, 1.0))


def scene_uji_kartun_wajah(lebar):
    warung_malam2(); raka_kartun(); cahaya_sinematik()
    nasi_padang((-0.32, -0.62, 0.995))
    kamera((0.62, -1.75, 1.55), (0.0, -0.1, 1.48), 55, 1.8, 2.2)
    return lebar, int(lebar * 16 / 9)


def jalan_malam():
    """bokeh lampu jalan & kendaraan di depan warung (arah -Y)."""
    aspal = mat("Aspal", (0.02, 0.02, 0.025, 1), rough=0.35, noise=0.4)
    kotak("Jalan", (0, -4, 0), (12, 6, 0.02), aspal, lvl=0)
    kotak("Gedung", (0, -7.5, 2), (14, 0.2, 4), mat("Gedung", (0.03, 0.035, 0.06, 1), rough=0.9), lvl=0)
    for i in range(14):
        warna = random.choice([(1, 0.55, 0.2, 1), (1, 0.85, 0.6, 1), (0.9, 0.15, 0.1, 1), (0.5, 0.7, 1, 1)])
        bola(f"Bokeh{i}", (random.uniform(-4, 4), random.uniform(-7.3, -3.5), random.uniform(0.4, 3.2)), (0.05, 0.05, 0.05),
             mat("BK", warna, emis=warna, estr=40), lvl=0)


def scene_uji_kartun_belakang(lebar):
    """tanpa wajah: dari balik bahu, nasi padang di depan, layar HP menyala."""
    warung_malam2(); jalan_malam(); raka_kartun(); cahaya_sinematik()
    nasi_padang((0.28, -0.75, 0.995))
    kamera((0.42, 0.38, 1.8), (0.02, -0.5, 1.2), 38, 0.85, 1.8)
    return lebar, int(lebar * 16 / 9)


SCENES["uji_kartun_wajah"] = scene_uji_kartun_wajah
SCENES["uji_kartun_belakang"] = scene_uji_kartun_belakang


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    samples, lebar, names = 160, 720, []
    i = 0
    while i < len(argv):
        if argv[i] == "--sampel":
            samples = int(argv[i + 1]); i += 2
        elif argv[i] == "--lebar":
            lebar = int(argv[i + 1]); i += 2
        else:
            names.append(argv[i]); i += 1
    os.makedirs(OUT, exist_ok=True)
    for name in names or list(SCENES):
        sc = reset()
        w, h = SCENES[name](lebar)
        sc.render.resolution_x, sc.render.resolution_y = w, h
        sc.cycles.samples = samples
        sc.render.filepath = os.path.join(OUT, name + ".png")
        bpy.ops.render.render(write_still=True)
        print("SELESAI", name, sc.render.filepath)


if __name__ == "__main__":
    main()
