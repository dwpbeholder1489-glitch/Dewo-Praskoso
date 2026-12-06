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


main()
