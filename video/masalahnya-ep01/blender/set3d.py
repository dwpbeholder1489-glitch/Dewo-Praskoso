"""MASALAHNYAAA… Ep 01 — set 3D (kamar & gudang) + tokoh chibi (Raka, pemilik toko, sales).

Semua dibuat dari kode (tanpa aset pihak lain, tanpa merek). Hasil = GAMBAR DIAM; gerak dikerjakan di Remotion.

Pakai (dari folder video/masalahnya-ep01):
  blender -b -t 4 -P blender/set3d.py -- <nama_shot> [nama_shot ...] [--ukuran 720] [--sampel 96]
Daftar shot ada di SHOTS (bawah). Hasil: public/3d/<nama_shot>.png

Catatan sesi cloud (CLAUDE.md repo): Cycles CPU, denoising HARUS mati.
Koordinat: x = kanan, y = ke dalam (dinding belakang), z = atas. Satuan = meter "mainan".
"""
import math
import os
import sys

import bpy
import bmesh
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("SET3D_OUT") or os.path.normpath(os.path.join(HERE, "..", "public", "3d"))
sys.path.append(os.path.normpath(os.path.join(HERE, "..", "..", "..", ".claude", "skills", "sinematografi", "scripts")))


def lin(hexstr):
    """Warna hex (sRGB) -> RGBA linear untuk Blender."""
    h = hexstr.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    f = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return tuple(f(v) for v in c) + (1.0,)


# Palet seri (naskah: krem, kayu, zaitun; hijau PRASARA hanya di penutup — TIDAK dipakai di 3D)
P = dict(
    dinding=lin("#EFE3CC"), lis=lin("#E2D2B3"), lantai=lin("#A57B57"), kayu=lin("#D9B48A"), kayu_tua=lin("#9C6B43"),
    seprai=lin("#F4EFE6"), selimut=lin("#8FA36B"), bantal=lin("#FFF7E8"), kardus=lin("#B8875A"), lakban=lin("#D9C29A"),
    hoodie=lin("#EADBC0"), zaitun=lin("#6B7A3A"), sandal=lin("#8C8F94"), kulit=lin("#E9B48F"), rambut=lin("#1B1A1E"),
    kemeja_hijau=lin("#2F5D45"), coklat=lin("#7A5233"), polo_biru=lin("#3C6FB4"), tas=lin("#4A4036"),
    beton=lin("#B8B2A6"), dinding_gudang=lin("#E6DCC8"), rak=lin("#6E7B86"), rak_papan=lin("#C9A577"),
)
BAJU = [lin(h) for h in ("#5B7FA6", "#C75B4A", "#E8C25A", "#7E9C6A", "#3E3A4A", "#D98FA3", "#F2EEE6")]


# ---------------------------------------------------------------- dasar
def reset(transparan=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.use_denoising = False  # build Ubuntu tanpa OpenImageDenoise
    sc.cycles.use_adaptive_sampling = True
    sc.cycles.adaptive_threshold = 0.02
    sc.cycles.sample_clamp_indirect = 3.0
    sc.cycles.blur_glossy = 1.0
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False
    sc.cycles.max_bounces = 6
    sc.render.film_transparent = transparan
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Base Contrast"
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    w = bpy.data.worlds.new("Dunia")
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = lin("#F6E7CF")
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.25
    sc.world = w
    return sc


_MAT = {}


def mat(name, color, rough=0.7, noise=0.0, scale=30.0, metal=0.0, emit=0.0):
    key = (name, tuple(color), rough, noise, scale, metal, emit)
    if key in _MAT:
        return _MAT[key]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if noise > 0:
        tex = nt.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Scale"].default_value = scale
        tex.inputs["Detail"].default_value = 4
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].color = tuple(max(0, c * (1 - noise)) for c in color[:3]) + (1,)
        ramp.color_ramp.elements[1].color = tuple(min(1, c * (1 + noise)) for c in color[:3]) + (1,)
        nt.links.new(tex.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    else:
        b.inputs["Base Color"].default_value = color
    if emit:
        b.inputs["Emission Color"].default_value = color
        b.inputs["Emission Strength"].default_value = emit
    _MAT[key] = m
    return m


def kayu_mat(name, color):
    """Kayu sederhana: serat dari gelombang memanjang (prosedural)."""
    key = ("kayu", name, tuple(color))
    if key in _MAT:
        return _MAT[key]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.55
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.wave_type = "BANDS"
    wave.bands_direction = "Z"
    wave.inputs["Scale"].default_value = 9.0      # serat halus, bukan gelombang besar
    wave.inputs["Distortion"].default_value = 1.2
    wave.inputs["Detail"].default_value = 2.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = tuple(c * 0.86 for c in color[:3]) + (1,)
    ramp.color_ramp.elements[1].color = tuple(min(1, c * 1.06) for c in color[:3]) + (1,)
    nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    _MAT[key] = m
    return m


def box(name, size, loc=(0, 0, 0), material=None, bevel=0.01, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0))
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    o.location, o.rotation_euler = loc, rot
    if bevel:
        mod = o.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 3
        mod.limit_method = "NONE"
    if material:
        o.data.materials.append(material)
    if parent:
        o.parent = parent
    return o


def cyl(name, r, h, loc, material=None, rot=(0, 0, 0), verts=24, parent=None, smooth=True):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, rotation=rot, vertices=verts)
    o = bpy.context.active_object
    o.name = name
    if smooth:
        bpy.ops.object.shade_smooth()
    if material:
        o.data.materials.append(material)
    if parent:
        o.parent = parent
    return o


def bola(name, r, loc, material=None, scale=(1, 1, 1), parent=None, seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=seg, ring_count=seg // 2)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    bpy.ops.object.shade_smooth()
    if material:
        o.data.materials.append(material)
    if parent:
        o.parent = parent
    return o


def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    bpy.ops.object.empty_add(location=loc, rotation=rot)
    e = bpy.context.active_object
    e.name = name
    if parent:
        e.parent = parent
    return e


def kabel(name, titik, r=0.012, warna=None, parent=None):
    """Kabel = kurva poly halus dengan ketebalan."""
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = r
    cu.bevel_resolution = 3
    sp = cu.splines.new("NURBS")
    sp.points.add(len(titik) - 1)
    for i, p in enumerate(titik):
        sp.points[i].co = (p[0], p[1], p[2], 1)
    sp.order_u = 4
    sp.use_endpoint_u = True
    o = bpy.data.objects.new(name, cu)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(mat("Kabel" + name, warna or lin("#2B2B2E"), 0.45))
    if parent:
        o.parent = parent
    return o


def kamera(loc, target, lens=24, fstop=None, fokus=None):
    bpy.ops.object.camera_add(location=loc)
    c = bpy.context.active_object
    c.data.lens = lens
    c.data.sensor_fit = "VERTICAL"
    c.data.sensor_height = 36.0
    d = Vector(target) - c.location
    c.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    if fstop:
        c.data.dof.use_dof = True
        c.data.dof.aperture_fstop = fstop
        c.data.dof.focus_distance = (Vector(fokus or target) - c.location).length
    bpy.context.scene.camera = c
    return c


def area(name, loc, target, energy, size, color=(1, 1, 1)):
    bpy.ops.object.light_add(type="AREA", location=loc)
    l = bpy.context.active_object
    l.name = name
    l.data.energy = energy
    l.data.size = size
    l.data.color = color
    d = Vector(target) - l.location
    l.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    return l


# ---------------------------------------------------------------- benda kecil
def kardus(name, size, loc, rot_z=0.0, parent=None, terbuka=False):
    """Kardus generik tanpa merek: badan + lakban di tengah tutup."""
    g = empty(name, loc, (0, 0, rot_z), parent)
    w, d, h = size
    km = mat("Kardus", P["kardus"], 0.85, 0.08, 40)
    box(name + "Badan", (w, d, h), (0, 0, h / 2), km, bevel=0.006, parent=g)
    if terbuka:
        for sx in (-1, 1):
            box(name + "Tutup", (w / 2, d, 0.004), (sx * w * 0.62, 0, h + 0.02), km, bevel=0.002,
                rot=(0, sx * math.radians(-35), 0), parent=g)
    else:
        box(name + "Lakban", (0.06 if w > 0.2 else w * 0.25, d + 0.004, 0.003), (0, 0, h + 0.001),
            mat("Lakban", P["lakban"], 0.4), bevel=0, parent=g)
    return g


def lipatan_baju(name, loc, warna, rot_z=0.0, parent=None, tinggi=0.035, lebar=0.28):
    """Baju terlipat (balok membulat)."""
    return box(name, (lebar, lebar * 0.72, tinggi), (loc[0], loc[1], loc[2] + tinggi / 2), mat("Baju", warna, 0.9, 0.05, 80),
               bevel=0.014, rot=(0, 0, rot_z), parent=parent)


def baju_tergeletak(name, loc, warna, rot_z=0.0, parent=None, s=1.0):
    """Baju kusut di lantai/kursi: badan pipih + dua lengan miring."""
    g = empty(name, loc, (0, 0, rot_z), parent)
    m = mat("BajuKusut", warna, 0.95, 0.12, 60)
    box(name + "Badan", (0.32 * s, 0.36 * s, 0.03 * s), (0, 0, 0.015 * s), m, bevel=0.014 * s, rot=(0.05, -0.04, 0.1), parent=g)
    for sx in (-1, 1):
        box(name + "Lengan", (0.24 * s, 0.09 * s, 0.026 * s), (sx * 0.22 * s, 0.1 * s, 0.013 * s), m, bevel=0.012 * s,
            rot=(0, 0, sx * 0.6), parent=g)
    return g


def baju_kursi(name, loc, warna, parent=None):
    """Baju tersampir di sandaran/ dudukan kursi."""
    g = empty(name, loc, parent=parent)
    m = mat("BajuKursi", warna, 0.95, 0.12, 60)
    box(name + "A", (0.34, 0.05, 0.3), (0, 0, 0), m, bevel=0.02, rot=(0.15, 0, 0.05), parent=g)
    box(name + "B", (0.3, 0.26, 0.04), (0, -0.14, -0.15), m, bevel=0.016, rot=(0.1, 0, -0.08), parent=g)
    return g


def tempat_sampah(name, loc, isi=False):
    g = empty(name, loc)
    m = mat("TempatSampah", lin("#7E8B6A"), 0.6)
    bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=0.13, radius2=0.16, depth=0.38, location=(0, 0, 0.19))
    o = bpy.context.active_object
    o.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    o.parent = g
    bpy.ops.mesh.primitive_torus_add(major_radius=0.16, minor_radius=0.012, location=(0, 0, 0.38))
    t = bpy.context.active_object
    t.data.materials.append(m)
    t.parent = g
    return g


def sembunyi(*awalan, kamera_saja=True):
    """Sembunyikan objek (nama berawalan) dari kamera; bayangan & pantulan tetap (cutaway)."""
    for o in bpy.data.objects:
        if o.name.startswith(awalan):
            if kamera_saja:
                o.visible_camera = False
            else:
                o.hide_render = True


# ---------------------------------------------------------------- perabot
def lemari(name, loc, lebar=1.1, dalam=0.55, tinggi=1.75, buka=0.0, isi=None, rot_z=0.0):
    """Lemari kayu terang 2 pintu, gagang batang vertikal di tengah (sama dengan pintu gudang → match cut).
    buka: 0..1 sudut pintu (1 = 100°). isi: None | 'rapi' | 'penuh'."""
    g = empty(name, loc, (0, 0, rot_z))
    km = kayu_mat("KayuLemari", P["kayu"])
    t = 0.03
    # badan (dinding samping, atas, bawah, belakang)
    for sx in (-1, 1):
        box(name + "Samping", (t, dalam, tinggi), (sx * (lebar / 2 - t / 2), 0, tinggi / 2), km, 0.004, parent=g)
    box(name + "Atas", (lebar + 0.04, dalam + 0.03, 0.04), (0, -0.01, tinggi + 0.02), km, 0.008, parent=g)
    box(name + "Bawah", (lebar, dalam, 0.08), (0, 0, 0.04), mat("KayuTua", P["kayu_tua"], 0.6), 0.004, parent=g)
    box(name + "Belakang", (lebar, t, tinggi), (0, dalam / 2 - t / 2, tinggi / 2), mat("DalamLemari", lin("#C9A67C"), 0.7), 0, parent=g)
    # rak dalam
    rak_z = [0.08 + 0.02, 0.55, 0.95, 1.3]
    for i, z in enumerate(rak_z[1:]):
        box(name + f"Rak{i}", (lebar - 2 * t, dalam - t, 0.025), (0, -t / 2, z), km, 0.003, parent=g)
    if isi:
        _isi_lemari(name, g, lebar, dalam, tinggi, rak_z, isi)
    # pintu: engsel di sisi luar, gagang dekat tengah
    pintu_w = lebar / 2 - 0.004
    gagang = mat("Gagang", lin("#3A3A3C"), 0.3, metal=0.8)
    for sx in (-1, 1):
        e = empty(name + "Engsel", (sx * lebar / 2, -dalam / 2, 0), (0, 0, -sx * math.radians(100) * buka), g)
        p = box(name + "Pintu", (pintu_w, 0.025, tinggi - 0.1), (-sx * pintu_w / 2, -0.012, tinggi / 2 + 0.01), km, 0.006, parent=e)
        # panel timbul tipis supaya pintu tidak polos
        box(name + "Panel", (pintu_w - 0.12, 0.006, tinggi - 0.32), (-sx * pintu_w / 2, -0.027, tinggi / 2 + 0.01),
            kayu_mat("KayuPanel", tuple(c * 0.95 for c in P["kayu"][:3]) + (1,)), 0.004, parent=e)
        cyl(name + "Gagang", 0.011, 0.26, (-sx * (pintu_w - 0.07), -0.05, tinggi * 0.52), gagang, parent=e)
        for dz in (-0.12, 0.12):
            box(name + "Kaki", (0.016, 0.026, 0.016), (-sx * (pintu_w - 0.07), -0.034, tinggi * 0.52 + dz), gagang, 0.003, parent=e)
    return g


def _isi_lemari(name, g, lebar, dalam, tinggi, rak_z, isi):
    import random
    rnd = random.Random(7 if isi == "rapi" else 13)
    x0, x1 = -lebar / 2 + 0.06, lebar / 2 - 0.06
    if isi == "rapi":
        # baju terlipat bertumpuk rapi, kardus kecil rapi di bawah, gantungan atas
        for zi, z in enumerate(rak_z[:3]):
            x = x0 + 0.16
            while x < x1 - 0.12:
                n = rnd.randint(2, 4)
                warna = BAJU[rnd.randrange(len(BAJU))]
                for k in range(n):
                    lipatan_baju(name + "Lipat", (x, -0.02, z + 0.013 + k * 0.036), warna, 0, g, lebar=0.26)
                x += 0.31
        box(name + "Gantungan", (lebar - 0.1, 0.012, 0.012), (0, 0, tinggi - 0.12), mat("Besi", lin("#9A9A9A"), 0.3, metal=1), 0, parent=g)
        for k in range(5):
            x = -lebar / 2 + 0.16 + k * 0.19
            box(name + "BajuGantung", (0.16, 0.04, 0.26), (x, 0, tinggi - 0.27), mat("BajuG", BAJU[k % len(BAJU)], 0.9), 0.02, parent=g)
    else:  # penuh: sesak, bertumpuk miring, kardus & kabel menyembul
        for zi, z in enumerate(rak_z):
            top = (rak_z[zi + 1] if zi + 1 < len(rak_z) else tinggi - 0.03) - z
            x = x0 + 0.08
            while x < x1 - 0.05:
                if rnd.random() < 0.4:
                    w = rnd.uniform(0.14, 0.24)
                    h = min(top - 0.01, rnd.uniform(0.14, top))
                    kardus(name + "KardusIsi", (w, dalam * 0.8, h), (x + w / 2 - 0.08, -0.03, z + 0.013), rnd.uniform(-0.15, 0.15), g)
                    x += w + 0.01
                else:
                    n = max(1, int((top - 0.02) / 0.04))
                    warna = BAJU[rnd.randrange(len(BAJU))]
                    for k in range(n):
                        lipatan_baju(name + "Sesak", (x + 0.05, -0.04 + rnd.uniform(-0.03, 0.03), z + 0.013 + k * 0.04),
                                     BAJU[(rnd.randrange(len(BAJU)))], rnd.uniform(-0.25, 0.25), g, lebar=0.22, tinggi=0.04)
                    x += 0.2
        # sesuatu menyembul dari depan rak
        for k in range(4):
            kabel(name + "KabelSembul", [(rnd.uniform(-0.3, 0.3), -0.22, rak_z[k % 3 + 1] + 0.02),
                                         (rnd.uniform(-0.3, 0.3), -0.32, rak_z[k % 3 + 1] - 0.05),
                                         (rnd.uniform(-0.3, 0.3), -0.3, rak_z[k % 3 + 1] - 0.15)], 0.009, parent=g)


def kursi(name, loc, rot_z=0.0):
    g = empty(name, loc, (0, 0, rot_z))
    km = kayu_mat("KayuKursi", P["kayu_tua"])
    box(name + "Dudukan", (0.44, 0.42, 0.04), (0, 0, 0.46), km, 0.01, parent=g)
    for sx in (-1, 1):
        for sy in (-1, 1):
            box(name + "Kaki", (0.04, 0.04, 0.46), (sx * 0.19, sy * 0.18, 0.23), km, 0.006, parent=g)
        box(name + "Tiang", (0.04, 0.04, 0.5), (sx * 0.19, 0.18, 0.71), km, 0.006, parent=g)
    box(name + "Sandaran", (0.42, 0.03, 0.16), (0, 0.18, 0.86), km, 0.01, parent=g)
    box(name + "Palang", (0.38, 0.025, 0.05), (0, 0.18, 0.64), km, 0.006, parent=g)
    return g


def meja(name, loc, rot_z=0.0):
    g = empty(name, loc, (0, 0, rot_z))
    km = kayu_mat("KayuMeja", P["kayu"])
    box(name + "Atas", (0.9, 0.5, 0.04), (0, 0, 0.72), km, 0.01, parent=g)
    for sx in (-1, 1):
        for sy in (-1, 1):
            box(name + "Kaki", (0.04, 0.04, 0.7), (sx * 0.41, sy * 0.21, 0.35), km, 0.006, parent=g)
    # lampu meja kecil + buku (benda netral, tanpa tulisan)
    cyl(name + "LampuKaki", 0.06, 0.02, (0.3, 0.08, 0.75), mat("Putih", lin("#F2EEE6"), 0.4), parent=g)
    cyl(name + "LampuTiang", 0.012, 0.28, (0.3, 0.08, 0.89), mat("Putih", lin("#F2EEE6"), 0.4), parent=g)
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.11, radius2=0.06, depth=0.12, location=(0.3, 0.08, 1.05))
    k = bpy.context.active_object
    k.data.materials.append(mat("Kap", lin("#E9C77A"), 0.6))
    k.parent = g
    for i, w in enumerate(("#5B7FA6", "#C75B4A", "#7E9C6A")):
        box(name + "Buku", (0.2, 0.15, 0.03), (-0.25, 0.05, 0.755 + i * 0.03), mat("Buku" + w, lin(w), 0.7), 0.004,
            rot=(0, 0, 0.1 * i), parent=g)
    return g


def kasur(name, loc):
    g = empty(name, loc)
    km = kayu_mat("KayuKasur", P["kayu_tua"])
    box(name + "Rangka", (0.98, 1.6, 0.26), (0, 0, 0.13), km, 0.01, parent=g)
    box(name + "Kepala", (0.98, 0.05, 0.7), (0, 0.8, 0.35), km, 0.012, parent=g)
    box(name + "Kasur", (0.92, 1.54, 0.18), (0, -0.01, 0.35), mat("Seprai", P["seprai"], 0.9), 0.05, parent=g)
    box(name + "Selimut", (0.96, 0.95, 0.06), (0, -0.3, 0.45), mat("Selimut", P["selimut"], 0.95, 0.06, 50), 0.03, parent=g)
    box(name + "Bantal", (0.6, 0.3, 0.1), (0, 0.55, 0.49), mat("Bantal", P["bantal"], 0.9), 0.045, parent=g)
    return g


def jendela(x, y0, y1, z0, z1, parent=None):
    """Bingkai jendela di dinding kiri (lubang dibuat oleh susunan dinding)."""
    km = mat("BingkaiJendela", lin("#F7F2E8"), 0.5)
    yc, zc = (y0 + y1) / 2, (z0 + z1) / 2
    for z in (z0, z1):
        box("BingkaiH", (0.08, y1 - y0 + 0.08, 0.05), (x, yc, z), km, 0.006)
    for y in (y0, yc, y1):
        box("BingkaiV", (0.08, 0.04, z1 - z0), (x, y, zc), km, 0.006)
    box("Kusen", (0.16, y1 - y0 + 0.12, 0.04), (x + 0.06, yc, z0 - 0.02), km, 0.006)
    # kaca + "langit" di luar (bidang bercahaya)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(x - 0.6, yc, zc), rotation=(0, math.pi / 2, 0))
    sky = bpy.context.active_object
    sky.scale = (3.0, 3.0, 1)
    sky.data.materials.append(mat("Langit", lin("#CFE6F0"), 1.0, emit=2.5))
    sky.visible_shadow = False
    # tirai tipis di kanan-kiri
    for y in (y0 - 0.12, y1 + 0.12):
        box("Tirai", (0.04, 0.2, z1 - z0 + 0.35), (x + 0.07, y, zc + 0.05), mat("Tirai", lin("#E9D9B8"), 0.95), 0.03)


def dinding_kiri(x, ya, yb, h, lubang):
    """Dinding dengan lubang jendela (y0,y1,z0,z1)."""
    y0, y1, z0, z1 = lubang
    dm = mat("Dinding", P["dinding"], 0.9, 0.03, 8)
    tb = 0.1
    box("DindingKiriA", (tb, y0 - ya, h), (x, (ya + y0) / 2, h / 2), dm, 0)
    box("DindingKiriB", (tb, yb - y1, h), (x, (y1 + yb) / 2, h / 2), dm, 0)
    box("DindingKiriBawah", (tb, y1 - y0, z0), (x, (y0 + y1) / 2, z0 / 2), dm, 0)
    box("DindingKiriAtas", (tb, y1 - y0, h - z1), (x, (y0 + y1) / 2, (h + z1) / 2), dm, 0)


# ---------------------------------------------------------------- set kamar
KAMAR = dict(x0=-1.7, x1=1.7, y0=-1.9, y1=1.8, h=2.3, jendela=(-0.4, 0.7, 0.85, 1.65), pintu=(0.55, 1.35))


def kamar(keadaan="rapi", lemari_buka=0.0, kursi_arah=-90.0):
    """keadaan: berantakan | rapi | penuh (6 bulan, pintu terbuka) | dua_lemari."""
    import random
    k = KAMAR
    dm = mat("Dinding", P["dinding"], 0.9, 0.03, 8)
    # lantai kayu (papan)
    lm = kayu_mat("Lantai", P["lantai"])
    box("Lantai", (k["x1"] - k["x0"] + 0.4, k["y1"] - k["y0"] + 0.4, 0.06), (0, (k["y0"] + k["y1"]) / 2, -0.03), lm, 0)
    for i in range(12):  # garis papan
        x = k["x0"] + 0.29 * i
        box("GarisPapan", (0.006, k["y1"] - k["y0"], 0.002), (x, (k["y0"] + k["y1"]) / 2, 0.001), mat("Celah", lin("#7A5233"), 0.8), 0)
    # karpet bulat di tengah (tanpa motif merek)
    cyl("Karpet", 0.62, 0.012, (0.05, -0.15, 0.006), mat("Karpet", lin("#C9B48E"), 0.95, 0.05, 120), verts=48)
    # dinding belakang, kanan, depan (dengan pintu)
    box("DindingBelakang", (k["x1"] - k["x0"] + 0.2, 0.1, k["h"]), (0, k["y1"] + 0.05, k["h"] / 2), dm, 0)
    box("DindingKanan", (0.1, k["y1"] - k["y0"] + 0.2, k["h"]), (k["x1"] + 0.05, (k["y0"] + k["y1"]) / 2, k["h"] / 2), dm, 0)
    dinding_kiri(k["x0"] - 0.05, k["y0"] - 0.1, k["y1"] + 0.1, k["h"], k["jendela"])
    jendela(k["x0"] - 0.02, *k["jendela"])
    px0, px1 = k["pintu"]
    box("DindingDepanA", (px0 - k["x0"], 0.1, k["h"]), ((k["x0"] + px0) / 2, k["y0"] - 0.05, k["h"] / 2), dm, 0)
    box("DindingDepanB", (k["x1"] - px1, 0.1, k["h"]), ((px1 + k["x1"]) / 2, k["y0"] - 0.05, k["h"] / 2), dm, 0)
    box("DindingDepanAtas", (px1 - px0, 0.1, k["h"] - 1.95), ((px0 + px1) / 2, k["y0"] - 0.05, (k["h"] + 1.95) / 2), dm, 0)
    km = mat("KusenPintu", lin("#F7F2E8"), 0.5)
    for x in (px0, px1):
        box("KusenPintu", (0.06, 0.14, 1.95), (x, k["y0"] - 0.05, 0.975), km, 0.006)
    # lis bawah
    lis = mat("Lis", P["lis"], 0.6)
    box("LisBelakang", (k["x1"] - k["x0"], 0.02, 0.1), (0, k["y1"] - 0.01, 0.05), lis, 0.004)
    box("LisKanan", (0.02, k["y1"] - k["y0"], 0.1), (k["x1"] - 0.01, (k["y0"] + k["y1"]) / 2, 0.05), lis, 0.004)
    # hiasan dinding: dua bingkai polos berwarna (tanpa gambar orang/merek)
    for x, w in ((0.95, "#8FA36B"), (1.3, "#E8C25A")):
        box("Bingkai", (0.26, 0.025, 0.34), (x, k["y1"] - 0.015, 1.5), mat("BingkaiFoto", lin("#3A2E24"), 0.6), 0.004)
        box("IsiBingkai", (0.2, 0.01, 0.28), (x, k["y1"] - 0.03, 1.5), mat("Isi" + w, lin(w), 0.8), 0)
    # perabot tetap
    kasur("Kasur", (1.18, 0.95, 0))
    meja("Meja", (-1.38, 0.15, 0), rot_z=math.radians(90))
    kursi_obj = kursi("Kursi", (-0.92, 0.15, 0), rot_z=math.radians(kursi_arah))
    # langit-langit + lampu bulat
    box("Plafon", (k["x1"] - k["x0"] + 0.3, k["y1"] - k["y0"] + 0.3, 0.06), (0, (k["y0"] + k["y1"]) / 2, k["h"] + 0.03), mat("Plafon", lin("#F4ECDD"), 0.9), 0)
    cyl("LampuPlafon", 0.2, 0.06, (0.1, 0.7, k["h"] - 0.03), mat("LampuPlafon", lin("#FFF6E6"), 0.4, emit=0.4), verts=32)
    isi = {"rapi": "rapi", "penuh": "penuh", "dua_lemari": "penuh"}.get(keadaan)
    buka = {"penuh": 0.85}.get(keadaan, lemari_buka)
    lm1 = lemari("Lemari", (-0.25, k["y1"] - 0.3, 0), buka=buka, isi=isi if buka > 0 else None)
    if keadaan == "berantakan":
        lm1.hide_viewport = False
    if keadaan == "dua_lemari":
        lemari("Lemari2", (k["x0"] + 0.3, -0.55, 0), lebar=1.0, rot_z=math.radians(90), buka=0.0)
    if keadaan in ("berantakan",):
        rnd = random.Random(3)
        baju_kursi("BajuKursi1", (0, 0.17, 0.74), BAJU[0], parent=kursi_obj)
        baju_kursi("BajuKursi2", (0.02, 0.2, 0.8), BAJU[1], parent=kursi_obj)
        lipatan_baju("BajuKursi3", (0.03, -0.05, 0.48), BAJU[2], 0.3, parent=kursi_obj)
        for i, (x, y, w) in enumerate(((0.1, -0.5, 3), (-0.45, 0.15, 4), (0.55, -0.9, 6), (0.25, 0.55, 0), (-0.75, -0.45, 5))):
            baju_tergeletak(f"BajuLantai{i}", (x, y, 0.012), BAJU[w], rnd.uniform(-1.5, 1.5))
        # kardus di bawah & sekitar kasur
        for i, (x, y, s) in enumerate(((0.95, 0.5, (0.4, 0.3, 0.2)), (1.4, 1.2, (0.35, 0.3, 0.18)), (0.6, 1.4, (0.45, 0.35, 0.35)),
                                       (0.62, 1.42, (0.32, 0.26, 0.22)))):
            kardus(f"KardusLantai{i}", s, (x, y, 0 if i < 3 else 0.35), rnd.uniform(-0.3, 0.3), terbuka=(i == 2))
        kardus("KardusTengah", (0.34, 0.26, 0.24), (-0.25, -0.75, 0), 0.4, terbuka=True)
        # gulungan kabel kusut di lantai
        for j in range(3):
            pts = []
            cx, cy = (0.45 + j * 0.08, -0.3 - j * 0.12)
            for t in range(14):
                a = t * 1.3 + j
                pts.append((cx + 0.16 * math.cos(a) * (1 + 0.2 * math.sin(t)), cy + 0.12 * math.sin(a), 0.012 + 0.01 * (t % 3)))
            kabel(f"KabelKusut{j}", pts, 0.009, lin(("#2B2B2E", "#F2F2F2", "#2B2B2E")[j]))
        # barang di atas kasur
        baju_tergeletak("BajuKasur", (1.1, 0.2, 0.48), BAJU[4], 0.7)
        kardus("KardusKasur", (0.3, 0.24, 0.16), (1.3, -0.35, 0.44), 0.6)
    return kursi_obj


def cahaya_kamar(sore=False):
    """Cahaya hangat dari jendela kiri + lampu isi lembut (sama di semua shot kamar)."""
    bpy.ops.object.light_add(type="SUN", location=(-4, 0.5, 3))
    s = bpy.context.active_object
    s.name = "Matahari"
    s.data.energy = 2.4
    s.data.angle = math.radians(4)
    s.data.color = lin("#FFE2B8")[:3]
    s.rotation_euler = (Vector((0.15, 0.3, 0.75)) - Vector((-4, 0.5, 3))).to_track_quat("-Z", "Y").to_euler()
    area("IsiLangitJendela", (-1.55, 0.4, 1.25), (0.5, 0.2, 0.6), 30, 0.9, lin("#DDEFF7")[:3])
    area("IsiAtas", (0.2, -0.2, 2.25), (0.2, -0.2, 0), 30, 2.4, lin("#FFF7EE")[:3])
    area("IsiDepan", (0.4, -1.8, 1.6), (0, 0.6, 0.8), 18, 1.5, lin("#FFF8F0")[:3])


# ---------------------------------------------------------------- set gudang
GUDANG = dict(x0=-2.6, x1=2.6, y0=-2.8, y1=3.6, h=3.4)


def gudang(keadaan="baru", pintu_buka=0.0):
    """keadaan: baru (luas, sedikit kardus) | terisi | penuh. Pintu geser kayu terang, gagang batang sama dengan lemari."""
    import random
    g = GUDANG
    rnd = random.Random({"baru": 5, "terisi": 6, "penuh": 8}[keadaan])
    bm = mat("Beton", P["beton"], 0.8, 0.08, 6)
    box("LantaiGudang", (g["x1"] - g["x0"] + 0.4, g["y1"] - g["y0"] + 0.4, 0.06), (0, (g["y0"] + g["y1"]) / 2, -0.03), bm, 0)
    # garis kuning jalur (tanpa tulisan)
    for x in (-0.75, 0.75):
        box("GarisJalur", (0.05, g["y1"] - g["y0"] - 0.6, 0.003), (x, (g["y0"] + g["y1"]) / 2 + 0.3, 0.0015), mat("Kuning", lin("#E3B341"), 0.6), 0)
    dm = mat("DindingGudang", P["dinding_gudang"], 0.9, 0.04, 6)
    box("DindingBelakangG", (g["x1"] - g["x0"] + 0.2, 0.1, g["h"]), (0, g["y1"] + 0.05, g["h"] / 2), dm, 0)
    for x in (g["x0"] - 0.05, g["x1"] + 0.05):
        box("DindingSampingG", (0.1, g["y1"] - g["y0"] + 0.2, g["h"]), (x, (g["y0"] + g["y1"]) / 2, g["h"] / 2), dm, 0)
    # rusuk dinding (kesan gudang)
    for i in range(9):
        y = g["y0"] + 0.4 + i * 0.75
        for x in (g["x0"] + 0.01, g["x1"] - 0.01):
            box("Rusuk", (0.06, 0.08, g["h"]), (x, y, g["h"] / 2), mat("Rusuk", lin("#CFC3AC"), 0.8), 0)
    # lampu gantung hangat
    box("PlafonGudang", (g["x1"] - g["x0"] + 0.4, g["y1"] - g["y0"] + 0.4, 0.08), (0, (g["y0"] + g["y1"]) / 2, g["h"] + 0.04), mat("PlafonG", lin("#D8CDB8"), 0.9), 0)
    for y in (0.0, 1.6, 3.1):
        cyl("KabelLampu", 0.008, 0.6, (0, y, g["h"] - 0.3), mat("Hitam", lin("#222222"), 0.5))
        bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.26, radius2=0.08, depth=0.18, location=(0, y, g["h"] - 0.66))
        kp = bpy.context.active_object
        kp.data.materials.append(mat("KapLampu", lin("#5F6B63"), 0.5, metal=0.3))
        bola("Bohlam", 0.07, (0, y, g["h"] - 0.74), mat("Bohlam", lin("#FFE3B0"), 0.3, emit=8))
        bpy.ops.object.light_add(type="POINT", location=(0, y, g["h"] - 0.85))
        l = bpy.context.active_object
        l.data.energy = 110
        l.data.shadow_soft_size = 0.25
        l.data.color = lin("#FFD8A8")[:3]
    # rak logam kiri & kanan
    jumlah = {"baru": 0.3, "terisi": 0.55, "penuh": 1.0}[keadaan]
    for sisi in (-1, 1):
        for j in range(3):
            y = -0.6 + j * 1.45
            rak_gudang(f"Rak{sisi}{j}", (sisi * 1.85, y, 0), jumlah, rnd, rot_z=math.radians(90 * sisi))
    if keadaan == "penuh":
        # tumpukan di lorong & di depan rak
        for i in range(10):
            x = rnd.uniform(-1.1, 1.1)
            y = rnd.uniform(-1.6, 2.6)
            h = 0
            for k in range(rnd.randint(1, 4)):
                s = (rnd.uniform(0.35, 0.5), rnd.uniform(0.3, 0.42), rnd.uniform(0.26, 0.36))
                kardus(f"Tumpuk{i}{k}", s, (x + rnd.uniform(-0.03, 0.03), y, h), rnd.uniform(-0.2, 0.2))
                h += s[2]
    elif keadaan == "terisi":
        for i in range(3):
            kardus(f"Lorong{i}", (0.45, 0.35, 0.3), (rnd.uniform(-0.6, 0.6), rnd.uniform(1.2, 2.6), 0), rnd.uniform(-0.2, 0.2))
    # pintu geser kayu di dinding depan (terbuka sebagian) — bentuk & gagang = pintu lemari
    pintu_geser("PintuGudang", (0.0, g["y0"], 0), buka=pintu_buka)
    # halaman luar (untuk shot dari luar pintu)
    box("Halaman", (12, 6, 0.06), (0, g["y0"] - 3.2, -0.04), mat("Halaman", lin("#A9A398"), 0.85, 0.06, 4), 0)
    box("DindingLuar", (g["x1"] - g["x0"] + 0.6, 0.02, g["h"] + 0.6), (0, g["y0"] - 0.125, (g["h"] + 0.6) / 2),
        mat("DindingLuar", lin("#D9CBB0"), 0.9, 0.04, 5), 0).name = "DindingLuarG"
    bpy.data.objects["DindingLuarG"].hide_render = True


def pintu_geser(name, loc, buka=0.0, h=2.6, w=2.2):
    """Dua daun pintu kayu terang (sama dengan pintu lemari: panel timbul + gagang batang vertikal di tengah)."""
    g = empty(name, loc)
    km = kayu_mat("KayuLemari", P["kayu"])
    dm = mat("DindingGudang", P["dinding_gudang"], 0.9, 0.04, 6)
    G = GUDANG
    box("DindingDepanGA", (loc[0] - w / 2 - G["x0"], 0.12, G["h"]), ((G["x0"] + loc[0] - w / 2) / 2, loc[1] - 0.06, G["h"] / 2), dm, 0)
    box("DindingDepanGB", (G["x1"] - loc[0] - w / 2, 0.12, G["h"]), ((G["x1"] + loc[0] + w / 2) / 2, loc[1] - 0.06, G["h"] / 2), dm, 0)
    box("DindingDepanGAtas", (w, 0.12, G["h"] - h), (loc[0], loc[1] - 0.06, (G["h"] + h) / 2), dm, 0)
    box("RelPintu", (w * 2, 0.06, 0.06), (loc[0], loc[1] - 0.16, h + 0.05), mat("Besi", lin("#9A9A9A"), 0.3, metal=1), 0.004)
    gagang = mat("Gagang", lin("#3A3A3C"), 0.3, metal=0.8)
    pw = w / 2
    for sx in (-1, 1):
        geser = sx * pw * 0.95 * buka
        cx = loc[0] + sx * pw / 2 + geser
        box(name + "Daun", (pw - 0.01, 0.05, h - 0.02), (cx, loc[1] - 0.15, h / 2), km, 0.008, parent=None)
        box(name + "Panel", (pw - 0.2, 0.008, h - 0.5), (cx, loc[1] - 0.178, h / 2), kayu_mat("KayuPanel", tuple(c * 0.95 for c in P["kayu"][:3]) + (1,)), 0.004)
        gx = cx - sx * (pw / 2 - 0.12)
        cyl(name + "Gagang", 0.02, 0.45, (gx, loc[1] - 0.22, h * 0.52), gagang)
        for dz in (-0.2, 0.2):
            box(name + "KakiGagang", (0.028, 0.05, 0.028), (gx, loc[1] - 0.195, h * 0.52 + dz), gagang, 0.004)
    return g


def rak_gudang(name, loc, isi, rnd, rot_z=0.0, w=1.3, d=0.55, h=2.4):
    g = empty(name, loc, (0, 0, rot_z))
    besi = mat("RakBesi", P["rak"], 0.4, metal=0.6)
    papan = kayu_mat("PapanRak", P["rak_papan"])
    for sx in (-1, 1):
        for sy in (-1, 1):
            box(name + "Tiang", (0.04, 0.04, h), (sx * w / 2, sy * d / 2, h / 2), besi, 0.004, parent=g)
    lantai = [0.12, 0.72, 1.32, 1.92]
    for z in lantai:
        box(name + "Papan", (w + 0.04, d + 0.02, 0.03), (0, 0, z), papan, 0.004, parent=g)
        for sy in (-1, 1):
            box(name + "Balok", (w + 0.04, 0.03, 0.06), (0, sy * d / 2, z - 0.03), mat("RakOranye", lin("#B8662E"), 0.5), 0.004, parent=g)
    for z in lantai:
        x = -w / 2 + 0.05
        while x < w / 2 - 0.2:
            bw = rnd.uniform(0.28, 0.42)
            if rnd.random() < isi:
                bh = rnd.uniform(0.25, 0.48)
                kardus(name + "K", (bw, d * 0.85, bh), (x + bw / 2, 0, z + 0.015), rnd.uniform(-0.06, 0.06), g)
                if isi > 0.9 and rnd.random() < 0.6 and bh < 0.4:
                    kardus(name + "K2", (bw * 0.9, d * 0.8, 0.18), (x + bw / 2, 0, z + 0.015 + bh), rnd.uniform(-0.1, 0.1), g)
            x += bw + 0.03
    return g


def cahaya_gudang():
    area("IsiPintu", (0, -2.5, 1.8), (0, 1.0, 1.0), 30, 2.5, lin("#FFF0DC")[:3])
    area("IsiAtasG", (0, 0.5, 3.3), (0, 0.5, 0), 35, 4.0, lin("#FFF1DC")[:3])


# ---------------------------------------------------------------- tokoh chibi
TOKOH = {
    "raka": dict(baju=P["hoodie"], celana=P["zaitun"], alas=P["sandal"], rambut="acak", hoodie=True, tinggi=1.0),
    "pemilik": dict(baju=P["kemeja_hijau"], celana=P["coklat"], alas=lin("#2E2A26"), rambut="rapi", kerah=True, tinggi=1.04),
    "sales": dict(baju=P["polo_biru"], celana=lin("#3B3F48"), alas=lin("#2E2A26"), rambut="samping", kerah=True, tas=True, tinggi=1.02),
}


def chibi(tokoh="raka", pose="berdiri", wajah="senyum", loc=(0, 0, 0), arah=0.0):
    """Tokoh chibi (kepala besar ±40% tinggi). arah = derajat hadap (0 = menghadap -Y / kamera depan, +90 = menghadap +X).
    pose: berdiri | duduk | sambut | angkat | buka | pahlawan | jalan_a | jalan_b | samping | tawar | angguk | pegang_kardus | buang | renung
    wajah: senyum | puas | bingung | kaget | yakin | datar | renung"""
    t = TOKOH[tokoh]
    root = empty(f"Tokoh_{tokoh}", loc, (0, 0, math.radians(arah)))
    kulit = mat("Kulit", P["kulit"], 0.55)
    baju = mat("Baju" + tokoh, t["baju"], 0.85, 0.03, 80)
    celana = mat("Celana" + tokoh, t["celana"], 0.85)
    alas = mat("Alas" + tokoh, t["alas"], 0.6)
    duduk = pose == "duduk"
    # --- kaki (pinggul z≈0.32)
    pinggul_z = 0.53 if duduk else 0.32
    langkah = {"jalan_a": 0.32, "jalan_b": -0.32}.get(pose, 0.0)
    for sx in (-1, 1):
        e = empty("Paha", (sx * 0.075, 0, pinggul_z), parent=root)
        if duduk:
            e.rotation_euler = (math.radians(-90), 0, 0)
        else:
            e.rotation_euler = (sx * langkah, 0, 0)
        if pose == "pahlawan":
            e.rotation_euler = (0, sx * math.radians(12), 0)
        cyl("Kaki", 0.062, 0.22, (0, 0, -0.11), celana, parent=e)
        if duduk:  # betis turun dari lutut
            lutut = empty("Lutut", (0, 0, -0.22), (math.radians(90), 0, 0), e)
            cyl("Betis", 0.058, 0.36, (0, 0, -0.18), celana, parent=lutut)
            box("Sandal", (0.1, 0.17, 0.035), (0, -0.04, -0.37), alas, 0.015, parent=lutut)
            bola("Telapak", 0.05, (0, -0.03, -0.34), kulit, (1, 1.4, 0.6), lutut)
        else:
            box("Sandal", (0.11, 0.17, 0.035), (0, -0.035, -0.305), alas, 0.015, parent=e)
            bola("Telapak", 0.052, (0, -0.03, -0.27), kulit if tokoh == "raka" else alas, (1, 1.45, 0.65), e)
    # --- badan
    bz = pinggul_z + 0.14
    badan = cyl("Badan", 0.15, 0.3, (0, 0, bz), baju, verts=32, parent=root)
    badan.scale = (1, 0.78, 1)
    bola("BahuBulat", 0.15, (0, 0, bz + 0.13), baju, (1, 0.78, 0.45), root)
    bola("Pinggul", 0.15, (0, 0, bz - 0.14), celana, (1, 0.78, 0.4), root)
    if t.get("hoodie"):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.12, minor_radius=0.04, location=(0, 0.04, bz + 0.2))
        hd = bpy.context.active_object
        hd.data.materials.append(baju)
        hd.parent = root
        box("Kantong", (0.18, 0.02, 0.08), (0, -0.115, bz - 0.06), mat("Kantong", tuple(c * 0.9 for c in t["baju"][:3]) + (1,), 0.85), 0.02, parent=root)
        for sx in (-1, 1):
            cyl("Tali", 0.006, 0.1, (sx * 0.03, -0.115, bz + 0.08), mat("TaliHoodie", lin("#F7F2E8"), 0.6), parent=root)
    if t.get("kerah"):
        for sx in (-1, 1):
            box("Kerah", (0.08, 0.02, 0.05), (sx * 0.045, -0.1, bz + 0.18), baju, 0.01, rot=(0.3, 0, sx * 0.5), parent=root)
        if tokoh == "pemilik":
            for k in range(3):
                bola("Kancing", 0.008, (0, -0.118, bz + 0.1 - k * 0.07), mat("Kancing", lin("#E8E2D2"), 0.4), parent=root)
    # --- lengan
    _lengan(root, pose, baju, kulit, bz + 0.12, tokoh)
    # --- kepala (besar)
    kz = bz + 0.15 + 0.22
    kepala = empty("Kepala", (0, 0, kz), parent=root)
    if pose == "angguk":
        kepala.rotation_euler = (math.radians(14), 0, 0)
    if pose == "renung":
        kepala.rotation_euler = (math.radians(8), 0, math.radians(-8))
    bola("Muka", 0.21, (0, 0, 0), kulit, (1, 0.95, 0.95), kepala, 48)
    for sx in (-1, 1):
        bola("Telinga", 0.04, (sx * 0.2, 0.01, -0.01), kulit, (0.6, 1, 1), kepala)
    _rambut(kepala, t["rambut"])
    _wajah(kepala, wajah)
    if t.get("tas"):
        tas = empty("Tas", (0.2, 0.02, bz - 0.05), parent=root)
        box("BadanTas", (0.07, 0.24, 0.2), (0.02, 0, 0), mat("Tas", P["tas"], 0.7), 0.02, parent=tas)
        kabel("TaliTas", [(0.18, -0.02, bz - 0.0), (0.12, -0.12, bz + 0.16), (-0.12, -0.1, bz + 0.18), (-0.14, 0, bz + 0.1)], 0.01, P["tas"], root)
    return root


def _lengan(root, pose, baju, kulit, bahu_z, tokoh):
    """Lengan pendek (pivot di bahu). rx: ayun ke depan (−) / belakang (+); ry: angkat ke samping."""
    sudut = {
        "berdiri": ((0, 0.18), (0, -0.18)),
        "duduk": ((-0.5, 0.25), (-0.5, -0.25)),
        "sambut": ((0, 2.3), (0, -2.3)),
        "angkat": ((-1.9, 0.2), (0, -0.2)),
        "buka": ((-1.4, 0.15), (-0.2, -0.2)),
        "pahlawan": ((0, 0.7), (-0.35, -2.55)),  # tangan kanan di pinggang, kiri terangkat miring (tidak tertutup kepala)
        "jalan_a": ((0.5, 0.15), (-0.5, -0.15)),
        "jalan_b": ((-0.5, 0.15), (0.5, -0.15)),
        "samping": ((0, 0.12), (0, -0.12)),
        "tawar": ((-1.3, 0.05), (-1.3, -0.05)),
        "angguk": ((0, 0.15), (0, -0.15)),
        "pegang_kardus": ((-1.25, -0.25), (-1.25, 0.25)),
        "buang": ((-1.1, 0.5), (0, -0.2)),
        "renung": ((-2.5, -0.2), (0, -0.15)),
    }[pose]
    for (rx, ry), sx in zip(sudut, (1, -1)):  # sx=+1 = sisi +x tokoh
        e = empty("Bahu", (sx * 0.17, 0, bahu_z), (rx, -ry, 0), root)  # ry tabel: + = menjauhi badan
        cyl("Lengan", 0.048, 0.2, (0, 0, -0.1), baju, parent=e)
        bola("Tangan", 0.052, (0, 0, -0.22), kulit, parent=e)
    if pose in ("pegang_kardus", "tawar"):
        kardus("KardusDipegang", (0.32, 0.24, 0.22), (0, -0.33, bahu_z - 0.2), 0, root)
    if pose == "angkat":
        # kabel menjuntai dari tangan yang terangkat (sisi +x)
        kabel("KabelTangan", [(0.17, -0.2, bahu_z + 0.2), (0.2, -0.25, bahu_z + 0.05), (0.15, -0.22, bahu_z - 0.15),
                              (0.22, -0.2, bahu_z - 0.3)], 0.01, lin("#F2F2F2"), root)


def _rambut(kepala, gaya):
    rm = mat("Rambut", P["rambut"], 0.55)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.222, location=(0, 0.015, 0.03), segments=48, ring_count=24)
    rb = bpy.context.active_object
    rb.parent = kepala
    rb.data.materials.append(rm)
    bpy.ops.object.shade_smooth()
    bm = bmesh.new(); bm.from_mesh(rb.data)
    batas = {"acak": 0.02, "rapi": 0.04, "samping": 0.035}[gaya]
    hapus = [v for v in bm.verts if (v.co.z < batas and v.co.y < 0.06) or (v.co.z < -0.08)]
    bmesh.ops.delete(bm, geom=hapus, context="VERTS")
    bm.to_mesh(rb.data); bm.free()
    if gaya == "acak":  # poni runcing ala anime
        for i, (x, rz, s) in enumerate(((-0.12, 0.35, 0.9), (-0.05, 0.1, 1.1), (0.03, -0.1, 1.0), (0.11, -0.3, 0.85))):
            bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.032 * s, radius2=0.0, depth=0.075 * s,
                                            location=(x, -0.17, 0.15), rotation=(math.radians(160), rz, 0))
            c = bpy.context.active_object
            c.data.materials.append(rm)
            c.parent = kepala
        for i in range(3):  # jambul belakang
            bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.035, depth=0.08,
                                            location=(-0.06 + i * 0.06, 0.1, 0.19), rotation=(math.radians(-35), 0, 0))
            c = bpy.context.active_object
            c.data.materials.append(rm)
            c.parent = kepala
    elif gaya == "rapi":
        box("Belahan", (0.2, 0.06, 0.05), (0.03, -0.13, 0.12), rm, 0.025, rot=(0.4, 0, -0.15), parent=kepala)
    else:
        box("PoniSamping", (0.24, 0.07, 0.05), (-0.02, -0.14, 0.1), rm, 0.025, rot=(0.5, 0.25, 0), parent=kepala)


def _wajah(kepala, wajah):
    """Wajah ala anime: mata besar oval + kilau; ekspresi diganti per gambar."""
    hitam = mat("MataHitam", lin("#1E1A1C"), 0.25)
    putih = mat("Kilau", (1, 1, 1, 1), 0.1, emit=0.5)
    mulut = mat("Mulut", lin("#7A2E2A"), 0.5)
    pipi = mat("Pipi", lin("#F08C7C"), 0.7)
    yf = -0.196
    kedip = wajah.endswith("_kedip")  # mata tertutup (lapisan kedip di Remotion)
    wajah = wajah.replace("_kedip", "")
    for sx in (-1, 1):
        x = sx * 0.075
        if kedip and wajah != "puas":
            _busur(kepala, (x, yf, -0.012), 0.03, hitam, atas=False, tebal=0.007)
        elif wajah in ("puas",):  # mata melengkung ^ ^
            _busur(kepala, (x, yf, 0.005), 0.035, hitam, atas=True, tebal=0.008)
        elif wajah == "kaget":
            bola("MataPutih", 0.045, (x, yf + 0.01, 0.0), mat("Putih", (0.97, 0.97, 0.97, 1), 0.3), (1, 0.4, 1.15), kepala)
            bola("Pupil", 0.014, (x, yf - 0.006, 0.0), hitam, (1, 0.4, 1), kepala)
        elif wajah == "bingung":
            bola("Mata", 0.022, (x, yf, 0.0), hitam, (1, 0.4, 1.1), kepala)
        else:
            tinggi = {"yakin": 0.85, "datar": 0.75, "renung": 0.55}.get(wajah, 1.0)
            bola("Mata", 0.038, (x, yf + 0.004, -0.005), hitam, (0.85, 0.4, 1.25 * tinggi), kepala)
            bola("KilauMata", 0.012, (x + 0.012, yf - 0.012, 0.02 * tinggi), putih, (1, 0.5, 1), kepala)
            bola("KilauKecil", 0.006, (x - 0.012, yf - 0.012, -0.022 * tinggi), putih, (1, 0.5, 1), kepala)
        bola("Pipi", 0.028, (sx * 0.12, yf + 0.03, -0.06), pipi, (1, 0.35, 0.6), kepala)
        # alis
        rot = {"bingung": sx * 0.35, "yakin": -sx * 0.3, "kaget": 0.0, "renung": sx * 0.2}.get(wajah, 0.0)
        dz = {"kaget": 0.03, "bingung": 0.015}.get(wajah, 0.0)
        if wajah != "puas":
            box("Alis", (0.05, 0.012, 0.012), (x, yf + 0.006, 0.075 + dz), hitam, 0.005, rot=(0, rot, 0), parent=kepala)
    # mulut
    if wajah in ("senyum", "puas"):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.04 if wajah == "puas" else 0.032, depth=0.01, location=(0, yf + 0.005, -0.07),
                                            rotation=(math.pi / 2, 0, 0), vertices=32)
        o = bpy.context.active_object
        bm = bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > 0.0005], context="VERTS")
        bm.to_mesh(o.data); bm.free()
        o.data.materials.append(mulut)
        o.parent = kepala
    elif wajah == "kaget":
        bola("MulutO", 0.025, (0, yf + 0.004, -0.085), mulut, (0.9, 0.3, 1.25), kepala)
    elif wajah == "yakin":
        _busur(kepala, (0.01, yf, -0.06), 0.035, mulut, atas=False, tebal=0.008)
    elif wajah == "bingung":  # mulut bergelombang + tetes keringat
        for i in range(3):
            _busur(kepala, (-0.024 + i * 0.024, yf, -0.075), 0.012, mulut, atas=(i % 2 == 0), tebal=0.005)
        bola("Keringat", 0.02, (0.17, yf + 0.05, 0.1), mat("Keringat", lin("#9AD3F0"), 0.1), (0.8, 0.5, 1.3), kepala)
    else:  # datar / renung
        box("MulutDatar", (0.04, 0.008, 0.008), (0, yf + 0.002, -0.075), mulut, 0.003, parent=kepala)


def _busur(kepala, loc, r, m, atas=True, tebal=0.007):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=tebal, location=loc, rotation=(math.pi / 2, 0, 0))
    o = bpy.context.active_object
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if (v.co.y < -0.002 if atas else v.co.y > 0.002)], context="VERTS")
    bm.to_mesh(o.data); bm.free()
    o.data.materials.append(m)
    o.parent = kepala


# ---------------------------------------------------------------- shot
def s_kamar_berantakan():
    kamar("berantakan")
    cahaya_kamar()
    # full shot dari pintu (01A), sedikit tinggi agar lantai berantakan terbaca
    kamera((0.95, -1.75, 1.25), (-0.3, 0.6, 0.45), lens=17)


def s_kamar_rapi_raka():
    kamar("rapi", kursi_arah=40)
    cahaya_kamar()
    # Raka duduk santai di kursi (03A "kursi kembali menjalankan tugasnya")
    chibi("raka", "duduk", "puas", loc=(-0.92, 0.15, 0.0), arah=40)
    kamera((0.75, -1.5, 0.95), (-0.52, 0.55, 0.75), lens=20)


def s_gudang():
    gudang("baru")
    bpy.context.scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.08
    cahaya_gudang()
    kamera((0.35, -2.55, 1.2), (0, 2.5, 1.1), lens=18)


def s_uji_raka():
    cahaya_kamar()
    for i, (pose, w) in enumerate((("berdiri", "senyum"), ("sambut", "puas"), ("buka", "kaget"), ("pahlawan", "yakin"), ("samping", "bingung"))):
        chibi("raka", pose, w, loc=(-1.1 + i * 0.55, 0, 0), arah=15)
    kamera((0, -3.4, 0.75), (0, 0, 0.55), lens=50)


SHOTS = {
    "uji_raka": (s_uji_raka, True),
    "gaya_kamar_berantakan": (s_kamar_berantakan, False),
    "gaya_kamar_rapi_raka": (s_kamar_rapi_raka, False),
    "gaya_gudang": (s_gudang, False),
}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    ukuran, sampel, nama = 720, 96, []
    i = 0
    while i < len(argv):
        if argv[i] == "--ukuran":
            ukuran = int(argv[i + 1]); i += 2
        elif argv[i] == "--sampel":
            sampel = int(argv[i + 1]); i += 2
        else:
            nama.append(argv[i]); i += 1
    os.makedirs(OUT, exist_ok=True)
    import time
    for n in nama or list(SHOTS):
        fn, transparan = SHOTS[n]
        sc = reset(transparan)
        _MAT.clear()
        fn()
        sc.render.resolution_x = ukuran
        sc.render.resolution_y = int(ukuran * 16 / 9)
        if n.startswith("uji"):  # lembar uji tokoh: mendatar
            sc.render.resolution_x, sc.render.resolution_y = int(ukuran * 16 / 9) * 2, ukuran
        sc.cycles.samples = sampel
        sc.render.filepath = os.path.join(OUT, n + ".png")
        t0 = time.time()
        bpy.ops.render.render(write_still=True)
        print(f"SELESAI {n} {time.time() - t0:.1f} dtk -> {sc.render.filepath}")


if __name__ == "__main__":
    main()
