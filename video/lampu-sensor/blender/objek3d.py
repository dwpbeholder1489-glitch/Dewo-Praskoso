"""Objek 3D seri TOKO SUBUR ("Bagaimana dan Mengapa?" + "Di Balik Sebuah Bisnis").

Membuat gambar 3D DIAM (PNG latar transparan) + file .blend per objek.
Kemasan sengaja generik (tanpa merek pihak lain).

Pakai (dari folder proyek video, mis. video/dibalik-bisnis-ep01):
  blender -b -t 4 -P blender/objek3d.py -- dus_tertutup [objek lain ...] [--sampel 48] [--ukuran 1080]
Hasil: public/3d/<objek>.png dan public/3d/<objek>.blend

Catatan sesi cloud (lihat CLAUDE.md repo): Cycles CPU, denoising HARUS mati.
"""
import math
import os
import sys

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("OBJEK3D_OUT") or os.path.normpath(os.path.join(HERE, "..", "public", "3d"))
FONT_BOLD = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
FONT_SEMI = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"

# Palet seri (sama dengan src/seri/tema.ts)
HIJAU_TUA = (0.006, 0.12, 0.07, 1)  # ~ #064E3B linear
HIJAU = (0.008, 0.21, 0.05, 1)      # ~ #15803D linear
KREM = (0.93, 0.87, 0.74, 1)
KARDUS = (0.42, 0.25, 0.11, 1)
KUNING = (0.95, 0.62, 0.08, 1)


# ---------------------------------------------------------------- dasar
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.use_denoising = False  # build Ubuntu tanpa OpenImageDenoise
    sc.render.film_transparent = True
    vts = [i.identifier for i in sc.view_settings.bl_rna.properties["view_transform"].enum_items]
    sc.view_settings.view_transform = "AgX" if "AgX" in vts else ("Filmic" if "Filmic" in vts else "Standard")
    looks = [i.identifier for i in sc.view_settings.bl_rna.properties["look"].enum_items]
    sc.view_settings.look = "AgX - Medium High Contrast" if "AgX - Medium High Contrast" in looks else "None"
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    w = bpy.data.worlds.new("Dunia")
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.85, 0.9, 0.88, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.35
    sc.world = w
    return sc


def mat(name, color, rough=0.7, noise=0.0, scale=40.0, metal=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if noise > 0:
        tex = nt.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Scale"].default_value = scale
        tex.inputs["Detail"].default_value = 6
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        c0 = tuple(max(0, c * (1 - noise)) for c in color[:3]) + (1,)
        c1 = tuple(min(1, c * (1 + noise)) for c in color[:3]) + (1,)
        ramp.color_ramp.elements[0].color = c0
        ramp.color_ramp.elements[1].color = c1
        nt.links.new(tex.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    else:
        bsdf.inputs["Base Color"].default_value = color
    return m


def box(name, size, loc=(0, 0, 0), material=None, bevel=0.004, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        mod = o.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 3
    if material:
        o.data.materials.append(material)
    return o


def text(body, size, loc, rot=(math.pi / 2, 0, 0), material=None, font=FONT_BOLD, align="CENTER", extrude=0.0008):
    bpy.ops.object.text_add(location=loc, rotation=rot)
    t = bpy.context.active_object
    t.data.body = body
    t.data.size = size
    t.data.align_x = align
    t.data.align_y = "CENTER"
    t.data.extrude = extrude
    if os.path.exists(font):
        t.data.font = bpy.data.fonts.load(font, check_existing=True)
    if material:
        t.data.materials.append(material)
    return t


def lights(target=(0, 0, 0.15), strength=1.0):
    def area(name, loc, energy, size, color=(1, 1, 1)):
        bpy.ops.object.light_add(type="AREA", location=loc)
        l = bpy.context.active_object
        l.name = name
        l.data.energy = energy * strength
        l.data.size = size
        l.data.color = color
        d = Vector(target) - l.location
        l.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    area("Kunci", (1.6, -1.8, 2.0), 90, 1.6, (1, 0.97, 0.92))
    area("Isi", (-2.0, -1.2, 1.0), 30, 2.0, (0.9, 0.95, 1))
    area("Tepi", (-0.6, 2.0, 1.8), 60, 1.2, (0.9, 1, 0.95))


def camera(loc, target, lens=50):
    bpy.ops.object.camera_add(location=loc)
    c = bpy.context.active_object
    c.data.lens = lens
    d = Vector(target) - c.location
    c.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = c
    return c


def shadow_catcher(z=0.0, size=6):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, z))
    p = bpy.context.active_object
    p.name = "PenangkapBayangan"
    p.is_shadow_catcher = True
    return p


# ---------------------------------------------------------------- objek
def kardus_mi(open_=False, loc=(0, 0, 0)):
    """Dus mi 40 bungkus, ukuran ~46x33x26 cm. Panel hijau generik 'MI INSTAN'."""
    W, D, H = 0.46, 0.33, 0.26
    x, y, z = loc
    card = mat("Kardus", KARDUS, rough=0.85, noise=0.12, scale=60)
    hijau = mat("PanelHijau", HIJAU, rough=0.55)
    krem = mat("Krem", KREM, rough=0.5)
    kuning = mat("Kuning", KUNING, rough=0.5)
    selotip = mat("Selotip", (0.55, 0.36, 0.17, 1), rough=0.25)
    parts = []
    if not open_:
        parts.append(box("Dus", (W, D, H), (x, y, z + H / 2), card))
        parts.append(box("Selotip", (0.07, D + 0.004, 0.002), (x, y, z + H + 0.001), selotip, bevel=0))
        parts.append(box("Celah", (0.003, D + 0.002, 0.0015), (x, y, z + H + 0.0022), mat("Celah", (0.05, 0.03, 0.01, 1)), bevel=0))
    else:
        t = 0.006
        parts.append(box("Alas", (W, D, t), (x, y, z + t / 2), card))
        parts.append(box("DindingDepan", (W, t, H), (x, y - D / 2 + t / 2, z + H / 2), card))
        parts.append(box("DindingBelakang", (W, t, H), (x, y + D / 2 - t / 2, z + H / 2), card))
        parts.append(box("DindingKiri", (t, D, H), (x - W / 2 + t / 2, y, z + H / 2), card))
        parts.append(box("DindingKanan", (t, D, H), (x + W / 2 - t / 2, y, z + H / 2), card))
        # tutup terbuka (4 sayap)
        for nm, sz, lc, rt in [
            ("SayapDepan", (W, t, D * 0.48), (x, y - D / 2 - D * 0.2, z + H + D * 0.17), (math.radians(-35), 0, 0)),
            ("SayapBelakang", (W, t, D * 0.48), (x, y + D / 2 + D * 0.2, z + H + D * 0.17), (math.radians(35), 0, 0)),
            ("SayapKiri", (t, D, W * 0.22), (x - W / 2 - 0.04, y, z + H + 0.04), (0, math.radians(40), 0)),
            ("SayapKanan", (t, D, W * 0.22), (x + W / 2 + 0.04, y, z + H + 0.04), (0, math.radians(-40), 0)),
        ]:
            parts.append(box(nm, sz, lc, card, rot=rt))
        # isi: 40 bungkus = 2 lapis x 4 x 5 (tampak 2 lapis atas)
        nx, ny = 5, 4
        pw, pd, ph = (W - 0.02) / nx, (D - 0.02) / ny, 0.115
        for k in range(2):
            for i in range(nx):
                for j in range(ny):
                    px = x - W / 2 + 0.01 + pw * (i + 0.5)
                    py = y - D / 2 + 0.01 + pd * (j + 0.5)
                    parts.append(bungkus_mi((px, py, z + 0.008 + ph * k), scale=(pw * 0.96, pd * 0.96, ph * 0.95), label=False))
    if not open_:
        # panel cetak depan & samping (generik)
        fy = y - D / 2 - 0.0012
        parts.append(box("PanelDepan", (W * 0.86, 0.001, H * 0.62), (x, fy, z + H * 0.5), hijau, bevel=0))
        parts.append(text("MI INSTAN", 0.055, (x, fy - 0.002, z + H * 0.6), material=krem))
        parts.append(text("40 BUNGKUS", 0.032, (x, fy - 0.002, z + H * 0.36), material=kuning, font=FONT_SEMI))
        sx = x + W / 2 + 0.0012
        parts.append(box("PanelSamping", (0.001, D * 0.8, H * 0.5), (sx, y, z + H * 0.5), hijau, bevel=0))
        parts.append(text("40 ×", 0.05, (sx + 0.002, y, z + H * 0.5), rot=(math.pi / 2, 0, math.pi / 2), material=krem))
    return parts


def bungkus_mi(loc=(0, 0, 0), scale=(0.11, 0.08, 0.025), label=True):
    """Bungkus mi bantal (pillow pack) generik: plastik hijau, jendela krem."""
    sx, sy, sz = scale
    bpy.ops.mesh.primitive_cube_add(size=1, location=(loc[0], loc[1], loc[2] + sz / 2))
    o = bpy.context.active_object
    o.name = "Bungkus"
    o.scale = (sx, sy, sz)
    bpy.ops.object.transform_apply(scale=True)
    sub = o.modifiers.new("halus", "SUBSURF")
    sub.levels = 2
    sub.render_levels = 2
    bev = o.modifiers.new("bevel", "BEVEL")
    bev.width = min(sx, sy, sz) * 0.25
    bev.segments = 2
    o.modifiers.move(1, 0)
    o.data.materials.append(mat("Plastik", HIJAU, rough=0.28))
    return o



def cyl(name, r, h, loc, material=None, rot=(0, 0, 0), verts=32, bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, rotation=rot, vertices=verts)
    o = bpy.context.active_object
    o.name = name
    if bevel:
        mod = o.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 2
    if material:
        o.data.materials.append(material)
    return o


def prisma(name, profil, depth, loc, material=None):
    """Prisma: profil [(x,z),...] di bidang XZ, ditarik sepanjang Y (atap pelana/gergaji)."""
    import bmesh
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    a = [bm.verts.new((px, -depth / 2, pz)) for px, pz in profil]
    b = [bm.verts.new((px, depth / 2, pz)) for px, pz in profil]
    bm.faces.new(a[::-1])
    bm.faces.new(b)
    n = len(profil)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((a[i], a[j], b[j], b[i]))
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    o.location = loc
    if material:
        me.materials.append(material)
    return o


def karung(loc, size=(0.07, 0.05, 0.09), warna=KREM, tulis=None):
    """Karung/kantong beras-gula generik (kotak membulat)."""
    o = box("Karung", size, (loc[0], loc[1], loc[2] + size[2] / 2), mat("Karung", warna, rough=0.9, noise=0.08), bevel=min(size) * 0.3)
    if tulis:
        text(tulis, size[0] * 0.22, (loc[0], loc[1] - size[1] / 2 - 0.002, loc[2] + size[2] * 0.45), material=mat("TulisKarung", HIJAU, 0.6), font=FONT_SEMI)
    return o


def botol(loc, h=0.09, r=0.016, warna=KUNING):
    cyl("Botol", r, h, (loc[0], loc[1], loc[2] + h / 2), mat("Minyak", warna, rough=0.2), verts=20)
    cyl("Tutup", r * 0.55, h * 0.12, (loc[0], loc[1], loc[2] + h + h * 0.05), mat("TutupMerah", (0.55, 0.05, 0.04, 1), 0.4), verts=16)


def isi_rak(x0, x1, y, z, jenis, rapat=1.0):
    """Mengisi satu papan rak dari x0..x1 dengan barang generik."""
    x = x0
    i = 0
    while x < x1 - 0.03:
        if jenis == "mi":
            bungkus_mi((x + 0.03, y, z), scale=(0.055, 0.075, 0.018)); x += 0.062
            bungkus_mi((x - 0.031, y, z + 0.018), scale=(0.055, 0.075, 0.018))
        elif jenis == "karung":
            karung((x + 0.04, y, z), tulis=["BERAS", "GULA", "TEPUNG"][i % 3], warna=[KREM, (0.97, 0.97, 0.95, 1), (0.9, 0.86, 0.8, 1)][i % 3]); x += 0.085
        elif jenis == "botol":
            botol((x + 0.02, y, z)); x += 0.04
        elif jenis == "kotak":
            c = [(0.6, 0.08, 0.06, 1), (0.05, 0.2, 0.45, 1), KUNING][i % 3]
            box("Kotak", (0.05, 0.06, 0.08), (x + 0.03, y, z + 0.04), mat("Kotak", c, 0.5)); x += 0.06
        i += 1
        x += 0.006 / rapat + (0.12 * (1 - rapat) if rapat < 1 else 0)


def rak(loc=(0, 0, 0), penuh=True, W=0.62, D=0.16, H=0.78):
    """Rak sembako 4 papan. penuh=False = hampir kosong."""
    x, y, z = loc
    kayu = mat("RakHijau", HIJAU_TUA, rough=0.55)
    papan = mat("Papan", (0.85, 0.82, 0.76, 1), rough=0.6, noise=0.05)
    for sx in (-1, 1):
        box("Tiang", (0.025, D, H), (x + sx * (W / 2 - 0.0125), y, z + H / 2), kayu)
    box("Belakang", (W, 0.01, H), (x, y + D / 2 - 0.005, z + H / 2), mat("Belakang", (0.75, 0.86, 0.8, 1), 0.7))
    levels = [0.03, 0.22, 0.41, 0.60]
    jenis = ["karung", "botol", "mi", "kotak"]
    for k, lz in enumerate(levels):
        box("Papan", (W - 0.05, D, 0.015), (x, y, z + lz), papan)
        if penuh:
            isi_rak(x - W / 2 + 0.035, x + W / 2 - 0.035, y - 0.01, z + lz + 0.0075, jenis[k])
        elif k in (1, 3):
            isi_rak(x - W / 2 + 0.035, x - W / 2 + 0.16, y - 0.01, z + lz + 0.0075, jenis[k])
    box("Atap", (W, D + 0.02, 0.025), (x, y, z + H), kayu)


def roda(loc, r=0.055, w=0.04):
    cyl("Ban", r, w, loc, mat("Ban", (0.03, 0.03, 0.03, 1), 0.8), rot=(math.pi / 2, 0, 0), bevel=0.01)
    cyl("Velg", r * 0.5, w + 0.004, loc, mat("Velg", (0.7, 0.72, 0.7, 1), 0.3, metal=0.6), rot=(math.pi / 2, 0, 0))


def truk(loc=(0, 0, 0)):
    x, y, z = loc
    hijau = mat("TrukHijau", HIJAU, rough=0.35)
    putih = mat("BakPutih", (0.92, 0.94, 0.92, 1), rough=0.5)
    kaca = mat("Kaca", (0.05, 0.12, 0.14, 1), rough=0.05, metal=0.3)
    gelap = mat("Sasis", (0.08, 0.08, 0.08, 1), 0.7)
    box("Sasis", (0.86, 0.22, 0.04), (x, y, z + 0.085), gelap)
    box("Bak", (0.58, 0.28, 0.3), (x - 0.13, y, z + 0.26), putih, bevel=0.01)
    box("GarisBak", (0.58, 0.284, 0.04), (x - 0.13, y, z + 0.17), hijau, bevel=0)
    box("Kabin", (0.22, 0.27, 0.24), (x + 0.28, y, z + 0.22), hijau, bevel=0.025)
    box("Kaca", (0.006, 0.22, 0.09), (x + 0.391, y, z + 0.27), kaca, bevel=0)
    box("KacaSamping", (0.1, 0.274, 0.08), (x + 0.31, y, z + 0.27), kaca, bevel=0)
    box("Bemper", (0.03, 0.27, 0.04), (x + 0.395, y, z + 0.11), gelap)
    for sx in (0.33, -0.08, -0.3):
        for sy in (-1, 1):
            roda((x + sx, y + sy * 0.12, z + 0.055))
    text("DISTRIBUSI", 0.045, (x - 0.13, y - 0.142, z + 0.3), material=hijau)
    cyl("Lampu", 0.016, 0.01, (x + 0.395, y - 0.1, z + 0.15), mat("Lampu", (1, 0.9, 0.5, 1), 0.2), rot=(0, math.pi / 2, 0))


def pabrik(loc=(0, 0, 0)):
    x, y, z = loc
    dinding = mat("DindingPabrik", (0.78, 0.8, 0.76, 1), rough=0.8, noise=0.04)
    hijau = mat("AtapHijau", HIJAU_TUA, rough=0.5)
    kaca = mat("JendelaPabrik", (0.18, 0.35, 0.38, 1), rough=0.1)
    bata = mat("Cerobong", (0.45, 0.18, 0.1, 1), rough=0.8, noise=0.1)
    box("Gedung", (0.8, 0.45, 0.3), (x, y, z + 0.15), dinding)
    # atap gigi gergaji
    for i in range(4):
        cx = x - 0.4 + i * 0.2
        prisma("Gergaji", [(0, 0), (0.2, 0), (0.2, 0.12)], 0.47, (cx, y, z + 0.3), hijau)
        prisma("KacaAtap", [(0.199, 0.0), (0.201, 0.0), (0.201, 0.11), (0.199, 0.11)], 0.4, (cx, y, z + 0.3), kaca)
    for cx, h in ((0.25, 0.75), (0.38, 0.6)):
        cyl("Cerobong", 0.04, h, (x + cx, y + 0.12, z + h / 2), bata, verts=24)
        cyl("CincinCerobong", 0.045, 0.03, (x + cx, y + 0.12, z + h - 0.04), mat("Cincin", (0.9, 0.9, 0.88, 1), 0.5), verts=24)
    for i in range(6):
        box("Jendela", (0.08, 0.004, 0.07), (x - 0.3 + i * 0.12, y - 0.226, z + 0.2), kaca, bevel=0)
    box("Pintu", (0.16, 0.004, 0.14), (x, y - 0.226, z + 0.07), mat("PintuPabrik", (0.3, 0.32, 0.3, 1), 0.6), bevel=0)
    box("Papan", (0.3, 0.008, 0.06), (x - 0.2, y - 0.23, z + 0.31), hijau)
    text("PABRIK", 0.04, (x - 0.2, y - 0.236, z + 0.31), material=mat("TeksPutih", (0.95, 0.95, 0.92, 1), 0.5))


def gudang(loc=(0, 0, 0)):
    x, y, z = loc
    dinding = mat("DindingGudang", (0.86, 0.84, 0.78, 1), rough=0.8, noise=0.04)
    atap = mat("AtapGudang", HIJAU, rough=0.45)
    box("Badan", (0.8, 0.5, 0.28), (x, y, z + 0.14), dinding)
    # atap pelana
    o = prisma("Atap", [(-0.29, 0), (0.29, 0), (0, 0.14)], 0.86, (x, y, z + 0.28), atap)
    o.rotation_euler = (0, 0, math.pi / 2)
    prisma("Segitiga", [(-0.25, 0), (0.25, 0), (0, 0.12)], 0.78, (x, y, z + 0.28), dinding).rotation_euler = (0, 0, math.pi / 2)
    # pintu gulung
    box("Pintu", (0.34, 0.006, 0.22), (x, y - 0.25, z + 0.11), mat("PintuGulung", (0.55, 0.58, 0.56, 1), 0.4, metal=0.3), bevel=0)
    garis = mat("GarisPintu", (0.35, 0.37, 0.36, 1), 0.5)
    for i in range(9):
        box("Garis", (0.34, 0.008, 0.004), (x, y - 0.254, z + 0.02 + i * 0.024), garis, bevel=0)
    box("Papan", (0.3, 0.008, 0.06), (x, y - 0.256, z + 0.255), mat("PapanGudang", HIJAU_TUA, 0.5))
    text("GUDANG", 0.04, (x, y - 0.262, z + 0.255), material=mat("TeksPutih", (0.95, 0.95, 0.92, 1), 0.5))
    # beberapa dus di depan
    for i, (dx, dz) in enumerate(((-0.3, 0), (-0.21, 0), (-0.255, 0.08))):
        box("DusKecil", (0.08, 0.06, 0.08), (x + dx, y - 0.32, z + 0.04 + dz), mat("Kardus", KARDUS, 0.85, 0.12, 60))


def warung(loc=(0, 0, 0)):
    """Warung TOKO SUBUR: papan nama hijau, kanopi bergaris, rak dan etalase."""
    x, y, z = loc
    tembok = mat("Tembok", (0.95, 0.92, 0.84, 1), rough=0.85, noise=0.03)
    hijau = mat("Hijau", HIJAU_TUA, 0.5)
    hijau2 = mat("HijauMuda", HIJAU, 0.5)
    putih = mat("Putih", (0.95, 0.95, 0.92, 1), 0.5)
    kuning = mat("KuningDaun", KUNING, 0.5)
    W, D, H = 1.0, 0.5, 0.62
    box("Belakang", (W, 0.03, H), (x, y + D / 2, z + H / 2), tembok)
    for sx in (-1, 1):
        box("Samping", (0.04, D, H), (x + sx * W / 2, y, z + H / 2), tembok)
    box("Lantai", (W + 0.1, D + 0.12, 0.02), (x, y - 0.03, z + 0.01), mat("Lantai", (0.7, 0.72, 0.68, 1), 0.6, noise=0.05))
    box("Plafon", (W + 0.04, D, 0.04), (x, y, z + H), tembok)
    # papan nama
    box("PapanNama", (W * 0.86, 0.02, 0.13), (x, y - D / 2 - 0.02, z + H + 0.09), hijau, bevel=0.008)
    box("ListPapan", (W * 0.88, 0.016, 0.142), (x, y - D / 2 - 0.012, z + H + 0.09), kuning, bevel=0.004)
    text("TOKO SUBUR", 0.085, (x + 0.03, y - D / 2 - 0.032, z + H + 0.09), material=putih, extrude=0.002)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03, location=(x - W * 0.34, y - D / 2 - 0.034, z + H + 0.09))
    o = bpy.context.active_object
    o.scale = (1.2, 0.3, 0.6)
    o.rotation_euler = (0, math.radians(-35), 0)
    o.data.materials.append(kuning)
    # kanopi bergaris
    n = 10
    for i in range(n):
        m = hijau2 if i % 2 == 0 else putih
        box("Kanopi", (W / n, 0.26, 0.012), (x - W / 2 + W / n * (i + 0.5), y - D / 2 - 0.1, z + H - 0.06), m, bevel=0, rot=(math.radians(-22), 0, 0))
    # etalase (meja) depan
    box("Etalase", (0.55, 0.14, 0.24), (x + 0.12, y - D / 2 + 0.1, z + 0.12), mat("KayuEtalase", (0.38, 0.2, 0.08, 1), 0.6, 0.08))
    box("KacaEtalase", (0.55, 0.14, 0.004), (x + 0.12, y - D / 2 + 0.1, z + 0.243), mat("KacaAtas", (0.6, 0.75, 0.78, 1), 0.05))
    for i in range(4):
        bungkus_mi((x - 0.08 + i * 0.07, y - D / 2 + 0.1, z + 0.245), scale=(0.055, 0.075, 0.018))
    # rak dinding belakang
    rak((x - 0.14, y + D / 2 - 0.1, z + 0.02), W=0.62, D=0.13, H=0.55)
    # tumpukan dus di samping
    for k in range(2):
        box("Dus", (0.14, 0.1, 0.08), (x - 0.38, y - D / 2 + 0.1, z + 0.04 + 0.08 * k), mat("Kardus", KARDUS, 0.85, 0.12, 60))
        box("PanelDus", (0.1, 0.001, 0.04), (x - 0.38, y - D / 2 + 0.049, z + 0.04 + 0.08 * k), hijau2, bevel=0)
    # lampu gantung
    cyl("Kabel", 0.002, 0.08, (x, y - 0.05, z + H - 0.06), mat("Kabel", (0.05, 0.05, 0.05, 1)))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.025, location=(x, y - 0.05, z + H - 0.11))
    lamp = bpy.context.active_object
    em = bpy.data.materials.new("Pijar")
    em.use_nodes = True
    em.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (1, 0.85, 0.5, 1)
    em.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 8
    lamp.data.materials.append(em)


def uang(loc=(0, 0, 0)):
    """Uang kertas & koin GENERIK (bukan desain rupiah asli)."""
    x, y, z = loc
    warna = [(0.1, 0.35, 0.65, 1), (0.6, 0.12, 0.1, 1), (0.1, 0.4, 0.2, 1)]
    pucat = mat("TengahUang", (0.85, 0.88, 0.8, 1), 0.6)
    for t in range(3):
        for k in range(6):
            dz = z + 0.003 * k + t * 0.0
            bx, by = x - 0.18 + t * 0.18, y + (t - 1) * 0.03
            rz = math.radians((k * 7 + t * 13) % 15 - 7)
            box("Lembar", (0.16, 0.075, 0.0025), (bx, by, dz + 0.0015 + 0.0005), mat(f"Uang{t}", warna[t], 0.7, 0.05), bevel=0, rot=(0, 0, rz))
        box("Tengah", (0.06, 0.04, 0.001), (bx, by, z + 0.003 * 6 + 0.001), pucat, bevel=0, rot=(0, 0, rz))
    emas = mat("Koin", (0.75, 0.55, 0.2, 1), 0.3, metal=0.9)
    for i in range(7):
        cyl("Koin", 0.02, 0.005, (x + 0.12 + (i % 2) * 0.003, y - 0.09, z + 0.0025 + i * 0.0052), emas, verts=32)
    for i in range(3):
        cyl("Koin", 0.02, 0.005, (x + 0.17, y - 0.05 + i * 0.002, z + 0.0025 + i * 0.0052), emas, verts=32)


def dus_potongan(loc=(0, 0, 0)):
    """Dus mi tanpa dinding depan: terlihat 40 bungkus (2 lapis x 5 x 4)."""
    W, D, H = 0.46, 0.33, 0.26
    x, y, z = loc
    card = mat("Kardus", KARDUS, rough=0.85, noise=0.12, scale=60)
    dalam = mat("KardusDalam", (0.55, 0.36, 0.18, 1), rough=0.9, noise=0.1)
    t = 0.006
    box("Alas", (W, D, t), (x, y, z + t / 2), card)
    box("DindingBelakang", (W, t, H), (x, y + D / 2 - t / 2, z + H / 2), dalam)
    box("DindingKiri", (t, D, H), (x - W / 2 + t / 2, y, z + H / 2), card)
    box("DindingKanan", (t, D, H), (x + W / 2 - t / 2, y, z + H / 2), card)
    box("Tutup", (W, D, t), (x, y + 0.0, z + H + t / 2), card)
    nx, ny = 5, 4
    pw, pd, ph = (W - 0.02) / nx, (D - 0.02) / ny, 0.115
    for k in range(2):
        for i in range(nx):
            for j in range(ny):
                px = x - W / 2 + 0.01 + pw * (i + 0.5)
                py = y - D / 2 + 0.01 + pd * (j + 0.5)
                bungkus_mi((px, py, z + 0.008 + ph * k), scale=(pw * 0.94, pd * 0.94, ph * 0.93))


def tumpukan_dus(loc=(0, 0, 0)):
    """Stok menumpuk: banyak dus tertutup."""
    x, y, z = loc
    pos = [(-0.25, 0, 0), (0.25, 0, 0), (0, 0, 0), (-0.13, 0, 0.27), (0.13, 0, 0.27), (0.0, 0, 0.54),
           (-0.25, 0.36, 0), (0.25, 0.36, 0), (0.0, 0.36, 0), (-0.13, 0.36, 0.27), (0.13, 0.36, 0.27)]
    for dx, dy, dz in pos:
        kardus_mi(open_=False, loc=(x + dx * 1.9, y + dy, z + dz))


# ---------------------------------------------------------------- adegan
def scene_dus_tertutup(res):
    kardus_mi(open_=False)
    lights(target=(0, 0, 0.13))
    camera((0.78, -1.05, 0.62), (0.0, 0.0, 0.12), lens=72)
    return (res, res)


def scene_dus_terbuka(res):
    kardus_mi(open_=True)
    lights(target=(0, 0, 0.13))
    camera((0.62, -0.92, 0.95), (0.0, 0.0, 0.1), lens=70)
    return (res, res)


def scene_dus_potongan(res):
    dus_potongan()
    lights(target=(0, 0, 0.13))
    camera((0.55, -1.15, 0.55), (0.0, 0.0, 0.12), lens=70)
    return (res, res)


def scene_bungkus_mi(res):
    bungkus_mi((0, 0, 0), scale=(0.11, 0.08, 0.025))
    box("Label", (0.06, 0.04, 0.001), (0.0, 0.0, 0.0262), mat("KremLabel", KREM, 0.5), bevel=0)
    text("MI", 0.016, (0.0, 0.0, 0.0275), rot=(0, 0, 0), material=mat("TeksHijau", HIJAU_TUA, 0.5))
    lights(target=(0, 0, 0.01), strength=0.3)
    camera((0.1, -0.22, 0.2), (0.0, 0.0, 0.01), lens=70)
    return (res, res)


def scene_rak_sembako(res):
    rak(penuh=True)
    lights(target=(0, 0, 0.39), strength=1.4)
    camera((0.6, -1.9, 0.75), (0.0, 0.0, 0.39), lens=55)
    return (res, res)


def scene_rak_kosong(res):
    rak(penuh=False)
    lights(target=(0, 0, 0.39), strength=1.4)
    camera((0.6, -1.9, 0.75), (0.0, 0.0, 0.39), lens=55)
    return (res, res)


def scene_tumpukan_dus(res):
    tumpukan_dus()
    lights(target=(0, 0.1, 0.35), strength=1.8)
    camera((1.5, -2.6, 1.5), (0.0, 0.15, 0.3), lens=50)
    return (res, res)


def scene_truk(res):
    truk()
    lights(target=(0, 0, 0.2), strength=1.3)
    camera((1.2, -1.6, 0.75), (0.02, 0.0, 0.2), lens=50)
    return (res, res)


def scene_pabrik(res):
    pabrik()
    lights(target=(0, 0, 0.25), strength=1.6)
    camera((1.0, -2.1, 1.1), (0.02, 0.0, 0.25), lens=50)
    return (res, res)


def scene_gudang(res):
    gudang()
    lights(target=(0, 0, 0.2), strength=1.5)
    camera((0.9, -2.0, 0.85), (0.0, 0.0, 0.2), lens=50)
    return (res, res)


def scene_warung(res):
    warung()
    lights(target=(0, 0, 0.35), strength=2.2)
    camera((0.75, -2.5, 0.75), (0.0, 0.0, 0.36), lens=50)
    return (res, res)


def scene_uang(res):
    uang()
    lights(target=(0, 0, 0.02), strength=0.5)
    camera((0.3, -0.85, 0.6), (0.0, -0.02, 0.0), lens=55)
    return (res, res)


# ---------------------------------------------------------------- karakter & latar 3D (uji)
KULIT = (0.62, 0.36, 0.22, 1)


def lengan(nama, bahu, rot_y, rot_x=0.0, panjang=0.27, warna=(0.92, 0.9, 0.85, 1), rot_z=0.0):
    """Lengan dengan titik putar di bahu: rot_y = angkat ke samping, rot_x = ke depan."""
    bpy.ops.object.empty_add(location=bahu)
    sendi = bpy.context.active_object
    sendi.name = nama
    lg = cyl(nama + "Atas", 0.036, panjang, (0, 0, 0), mat("Lengan" + nama, warna, 0.7), verts=20)
    lg.location = (0, 0, -panjang / 2)
    lg.parent = sendi
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.04, location=(0, 0, -panjang - 0.01))
    tg = bpy.context.active_object
    tg.data.materials.append(mat("Tangan", KULIT, 0.6))
    tg.parent = sendi
    sendi.rotation_euler = (rot_x, rot_y, rot_z)
    return sendi


TOKOH = {
    # baju, celana, kulit, rambut, celemek
    "pemilik": dict(baju=(0.92, 0.9, 0.85, 1), celana=(0.05, 0.08, 0.08, 1), kulit=(0.62, 0.36, 0.22, 1), rambut="pendek", celemek=True),
    "pembeli": dict(baju=(0.85, 0.33, 0.1, 1), celana=(0.08, 0.08, 0.12, 1), kulit=(0.66, 0.4, 0.25, 1), rambut="jilbab", celemek=False),
    "pedagang": dict(baju=(0.07, 0.22, 0.5, 1), celana=(0.06, 0.06, 0.07, 1), kulit=(0.5, 0.28, 0.16, 1), rambut="pendek", celemek=False),
    "pembeli2": dict(baju=(0.15, 0.4, 0.65, 1), celana=(0.12, 0.1, 0.09, 1), kulit=(0.7, 0.45, 0.3, 1), rambut="panjang", celemek=False),
    # Ep02 "Di Balik Sebuah Bisnis": pedagang kedua (kaus merah bata) untuk simulasi dua pedagang
    "pedagang2": dict(baju=(0.5, 0.08, 0.05, 1), celana=(0.1, 0.09, 0.08, 1), kulit=(0.6, 0.35, 0.2, 1), rambut="jilbab", celemek=False),
    # Ep04 "Menang Perang Harga": dua pemilik toko yang bersaing + bocil main game (semua fiktif)
    "tokoA": dict(baju=(0.35, 0.36, 0.38, 1), celana=(0.08, 0.07, 0.06, 1), kulit=(0.55, 0.32, 0.19, 1), rambut="pendek",
                  celemek=("MAJU", (0.55, 0.05, 0.04, 1)), topi=(0.6, 0.06, 0.05, 1), kumis=True),
    "tokoB": dict(baju=(0.32, 0.12, 0.42, 1), celana=(0.06, 0.06, 0.08, 1), kulit=(0.5, 0.28, 0.16, 1), rambut="pendek",
                  celemek=("JAYA", (0.04, 0.16, 0.5, 1)), ikat=(0.75, 0.08, 0.06, 1), kumis=False),
    "bocil": dict(baju=(0.9, 0.45, 0.08, 1), celana=(0.1, 0.12, 0.25, 1), kulit=(0.66, 0.4, 0.25, 1), rambut="pendek",
                  celemek=False, topi=(0.08, 0.3, 0.6, 1)),
    # Episode nanas: semua tokoh fiktif
    "bangsawan": dict(baju=(0.42, 0.03, 0.05, 1), celana=(0.06, 0.04, 0.05, 1), kulit=(0.85, 0.62, 0.5, 1), rambut="wig",
                      celemek=None, jas=True, dasi_renda=True, stoking=True, kumis=False),
    "nyonya": dict(baju=(0.1, 0.25, 0.55, 1), celana=(0.1, 0.25, 0.55, 1), kulit=(0.88, 0.66, 0.55, 1), rambut="sanggul",
                   celemek=None, rok=(0.1, 0.25, 0.55, 1), kalung=True),
    "tamu": dict(baju=(0.05, 0.3, 0.18, 1), celana=(0.05, 0.05, 0.05, 1), kulit=(0.8, 0.56, 0.42, 1), rambut="wig",
                 warna_rambut=(0.55, 0.5, 0.45, 1), celemek=None, jas=True, dasi_renda=True, stoking=True),
    "abang": dict(baju=(0.85, 0.2, 0.12, 1), celana=(0.12, 0.12, 0.14, 1), kulit=(0.5, 0.28, 0.16, 1), rambut="pendek",
                  celemek=False, handuk=True, kumis=True),
    "juragan": dict(baju=(0.95, 0.72, 0.12, 1), celana=(0.08, 0.08, 0.1, 1), kulit=(0.6, 0.36, 0.22, 1), rambut="pendek",
                    celemek=False, kacamata=False),
    "juragan_kacamata": dict(baju=(0.95, 0.72, 0.12, 1), celana=(0.08, 0.08, 0.1, 1), kulit=(0.6, 0.36, 0.22, 1), rambut="pendek",
                             celemek=False, kacamata=True),
}


def karakter3d(tokoh="pemilik", pose="berdiri", mata="buka", ekspresi=None):
    """Karakter bergaya mainan (BUKAN realistis). pose: berdiri | tunjuk | pegang_mi | pegang_dus | bingung | kaget."""
    import bmesh
    g = TOKOH[tokoh]
    gelap = mat("Sepatu", (0.03, 0.04, 0.04, 1), 0.6)
    celana = mat("Celana", g["celana"], 0.7)
    baju = mat("Baju", g["baju"], 0.7)
    kulit = mat("Kulit", g["kulit"], 0.55)
    rambut = mat("Rambut", (0.03, 0.02, 0.015, 1), 0.6)
    for sx in (-1, 1):
        box("Sepatu", (0.075, 0.11, 0.04), (sx * 0.055, -0.015, 0.02), gelap, bevel=0.015)
        if g.get("stoking"):
            cyl("Kaki", 0.036, 0.3, (sx * 0.055, 0, 0.19), mat("Stoking", (0.92, 0.9, 0.86, 1), 0.6), verts=20)
            cyl("Celana", 0.046, 0.1, (sx * 0.055, 0, 0.3), celana, verts=20)
        elif not g.get("rok"):
            cyl("Kaki", 0.042, 0.3, (sx * 0.055, 0, 0.19), celana, verts=20)
    badan = cyl("Badan", 0.14, 0.32, (0, 0, 0.5), baju, verts=32, bevel=0.05)
    badan.scale = (1, 0.72, 1)
    kostum_bawah(g, baju)
    if g.get("celemek") is None:
        pass
    elif isinstance(g["celemek"], tuple):  # celemek warna + satu kata (Ep04: toko fiktif)
        tulis, wc = g["celemek"]
        box("Celemek", (0.19, 0.012, 0.3), (0, -0.1, 0.47), mat("CelemekToko", wc, 0.6), bevel=0.01)
        text(tulis, 0.036, (0, -0.108, 0.52), material=mat("TeksPutih", (0.95, 0.95, 0.92, 1), 0.5))
    elif g["celemek"]:
        box("Celemek", (0.19, 0.012, 0.3), (0, -0.1, 0.47), mat("CelemekHijau", HIJAU, 0.6), bevel=0.01)
        putih = mat("TeksPutih", (0.95, 0.95, 0.92, 1), 0.5)
        text("TOKO", 0.032, (0, -0.108, 0.53), material=putih)
        text("SUBUR", 0.032, (0, -0.108, 0.495), material=putih)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.022, location=(0.0, -0.108, 0.585))
        dn = bpy.context.active_object
        dn.scale = (1.3, 0.3, 0.7)
        dn.data.materials.append(mat("Daun", KUNING, 0.5))
    else:
        # kerah sederhana
        cyl("Kerah", 0.06, 0.02, (0, -0.005, 0.665), mat("Kerah", tuple(c * 0.8 for c in g["baju"][:3]) + (1,), 0.7), verts=24)
    cyl("Leher", 0.035, 0.06, (0, 0, 0.68), kulit, verts=16)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.125, location=(0, 0, 0.8), segments=48, ring_count=24)
    kp = bpy.context.active_object
    kp.data.materials.append(kulit)
    bpy.ops.object.shade_smooth()
    if g["rambut"] != "jilbab":
        for sx in (-1, 1):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.028, location=(sx * 0.122, 0, 0.8))
            bpy.context.active_object.data.materials.append(kulit)
    if g["rambut"] in ("wig", "sanggul"):
        rambut_bangsawan(g)
    elif g["rambut"] == "jilbab":
        kain = mat("Jilbab", (0.01, 0.2, 0.14, 1), 0.75)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.142, location=(0, 0.005, 0.805), segments=48, ring_count=24)
        jb = bpy.context.active_object
        jb.data.materials.append(kain)
        bpy.ops.object.shade_smooth()
        bm = bmesh.new(); bm.from_mesh(jb.data)
        hapus = [v for v in bm.verts if v.co.y < -0.05 and abs(v.co.x) < 0.1 and -0.085 < v.co.z < 0.07]
        bmesh.ops.delete(bm, geom=hapus, context="VERTS")
        bm.to_mesh(jb.data); bm.free()
        bpy.ops.mesh.primitive_cone_add(vertices=40, radius1=0.2, radius2=0.11, depth=0.16, location=(0, 0.005, 0.655))
        dr = bpy.context.active_object
        dr.scale = (1, 0.8, 1)
        dr.data.materials.append(kain)
        bpy.ops.object.shade_smooth()
    else:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.131, location=(0, 0.012, 0.83), segments=48, ring_count=24)
        rb = bpy.context.active_object
        rb.data.materials.append(rambut)
        bpy.ops.object.shade_smooth()
        bm = bmesh.new(); bm.from_mesh(rb.data)
        hapus = [v for v in bm.verts if (v.co.z < 0.0 and v.co.y < 0.05) or (v.co.z < 0.04 and v.co.y < -0.06)]
        bmesh.ops.delete(bm, geom=hapus, context="VERTS")
        bm.to_mesh(rb.data); bm.free()
        if g["rambut"] == "panjang":
            box("RambutPanjang", (0.27, 0.09, 0.26), (0, 0.06, 0.72), rambut, bevel=0.04)
    hitam = mat("Mata", (0.01, 0.01, 0.01, 1), 0.2)
    for sx in (-1, 1):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.016, location=(sx * 0.042, -0.112, 0.805))
        m = bpy.context.active_object
        m.scale = (1, 0.6, 1.25 if mata == "buka" else 0.18)
        m.data.materials.append(hitam)
        if mata == "buka":
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.005, location=(sx * 0.042 + 0.004, -0.123, 0.812))
            bpy.context.active_object.data.materials.append(mat("Kilau", (1, 1, 1, 1), 0.1))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.018, location=(sx * 0.072, -0.1, 0.765))
        pp = bpy.context.active_object
        pp.scale = (1, 0.4, 0.7)
        pp.data.materials.append(mat("Pipi", (0.85, 0.35, 0.3, 1), 0.6))
    if ekspresi is None:
        bpy.ops.mesh.primitive_torus_add(major_radius=0.03, minor_radius=0.007, location=(0, -0.117, 0.765), rotation=(math.pi / 2, 0, 0))
        sm = bpy.context.active_object
        bm = bmesh.new(); bm.from_mesh(sm.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > 0.002], context="VERTS")
        bm.to_mesh(sm.data); bm.free()
        sm.data.materials.append(mat("Mulut", (0.35, 0.06, 0.05, 1), 0.5))
    else:
        wajah_ekspresi(ekspresi, g)
    if g.get("kumis"):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03, location=(0, -0.118, 0.784))
        km = bpy.context.active_object
        km.scale = (1.5, 0.35, 0.42)
        km.data.materials.append(rambut)
    kostum_atas(g)
    if g.get("topi"):  # topi pet sederhana (tanpa logo)
        tp = mat("Topi", g["topi"], 0.6)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.137, location=(0, 0.008, 0.85), segments=48, ring_count=24)
        tk = bpy.context.active_object
        tk.data.materials.append(tp)
        bpy.ops.object.shade_smooth()
        bm = bmesh.new(); bm.from_mesh(tk.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < 0.015], context="VERTS")
        bm.to_mesh(tk.data); bm.free()
        lid = box("LidahTopi", (0.2, 0.13, 0.012), (0, 0, 0), tp, bevel=0.03)
        lid.rotation_euler = (math.radians(-8), 0, 0)
        lid.location = (0, -0.16, 0.873)
        cyl("KancingTopi", 0.014, 0.012, (0, 0.008, 0.99), tp, verts=16)
    if g.get("ikat"):  # ikat kepala
        bpy.ops.mesh.primitive_torus_add(major_radius=0.13, minor_radius=0.016, location=(0, 0.004, 0.865))
        ik = bpy.context.active_object
        ik.scale = (1, 1, 1.7)
        ik.data.materials.append(mat("IkatKepala", g["ikat"], 0.6))
        for k, (dx, rz) in enumerate(((0.03, 30), (-0.02, -25))):
            ek = box("EkorIkat", (0.03, 0.012, 0.11), (0, 0, 0), mat("IkatKepala2", g["ikat"], 0.6), bevel=0.006)
            ek.rotation_euler = (0, math.radians(rz), 0)
            ek.location = (dx, 0.14, 0.8)
    # lengan (sisi +x = kanan layar)
    wb = g["baju"]
    if pose == "tunjuk":
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-115), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(10), warna=wb)
    elif pose == "pegang_mi":
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-8), math.radians(-70), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(10), warna=wb)
        b = bungkus_mi((0, 0, -0.0125), scale=(0.11, 0.08, 0.025))  # dibuat di titik 0 lalu dipindah
        b.rotation_euler = (math.radians(75), 0, math.radians(-10))
        b.location = (0.16, -0.3, 0.53)
    elif pose == "pegang_dus":
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-5), math.radians(-60), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(5), math.radians(-60), warna=wb)
        box("DusKecil", (0.3, 0.2, 0.17), (0, -0.3, 0.47), mat("Kardus", KARDUS, 0.85, 0.12, 60))
        box("PanelDusKecil", (0.22, 0.001, 0.09), (0, -0.401, 0.47), mat("PanelHijau", HIJAU, 0.55), bevel=0)
        text("MI INSTAN", 0.03, (0, -0.403, 0.475), material=mat("Krem", KREM, 0.5))
    elif pose == "bingung":  # garuk kepala
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(170), math.radians(-14), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(10), warna=wb)
    elif pose == "hp":  # memegang HP di depan dada, layar menghadap tokoh
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-25), math.radians(-75), panjang=0.24, warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(25), math.radians(-75), panjang=0.24, warna=wb)
        hp = box("HP", (0.1, 0.012, 0.18), (0, 0, 0), mat("BadanHP", (0.02, 0.03, 0.03, 1), 0.3), bevel=0.012)
        cahaya = box("LayarHPBelakang", (0.084, 0.001, 0.15), (0, 0, 0), mat("CahayaHP", (0.5, 0.9, 0.7, 1), 0.3), bevel=0)
        for o, yy in ((hp, -0.33), (cahaya, -0.337)):  # dibuat di titik 0 (transform_apply ikut memindah posisi ke mesh), baru diputar & dipindah
            o.rotation_euler = (math.radians(-25), 0, 0)
            o.location = (0, yy, 0.6)
    elif pose == "lipat":  # tangan dilipat di dada (gaya menantang)
        lengan("LenganKiri", (0.15, 0, 0.6), 0.0, math.radians(-78), panjang=0.24, warna=wb, rot_z=math.radians(-48))
        lengan("LenganKanan", (-0.15, 0, 0.6), 0.0, math.radians(-88), panjang=0.24, warna=wb, rot_z=math.radians(50))
    elif pose == "kertas":  # memegang kertas laporan di depan dada (kertas menghadap tokoh)
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-25), math.radians(-55), panjang=0.25, warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(25), math.radians(-55), panjang=0.25, warna=wb)
        kt = box("Kertas", (0.22, 0.004, 0.26), (0, 0, 0), mat("KertasLaporan", (0.93, 0.92, 0.88, 1), 0.7), bevel=0.002)
        kt.rotation_euler = (math.radians(-40), 0, 0)
        kt.location = (0, -0.31, 0.5)
    elif pose == "pisau":  # memegang pisau di depan, siap memotong
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-8), math.radians(-70), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(10), warna=wb)
        box("GagangPisau", (0.02, 0.022, 0.06), (0.16, -0.3, 0.535), mat("Gagang", (0.25, 0.12, 0.05, 1), 0.6), bevel=0.006)
        box("BilahPisau", (0.012, 0.03, 0.14), (0.16, -0.3, 0.64), mat("Bilah", (0.85, 0.86, 0.88, 1), 0.15, metal=1.0), bevel=0.004)
    elif pose == "nanas":  # memeluk nanas di depan dada
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-5), math.radians(-60), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(5), math.radians(-60), warna=wb)
        nanas((0, -0.3, 0.36), s=0.85)
    elif pose == "pamer":  # satu tangan menyodorkan ke samping (memamerkan), satu di pinggang
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-70), math.radians(-35), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(30), math.radians(-20), panjang=0.22, warna=wb)
    elif pose == "galah":  # knocker-upper: galah panjang diangkat ke jendela (keluar bingkai di atas)
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-160), math.radians(-12), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(-25), math.radians(-40), panjang=0.25, warna=wb)
        kayu = mat("Galah", (0.42, 0.26, 0.12, 1), 0.7, noise=0.1, scale=30)
        a, b = Vector((0.12, -0.08, 0.42)), Vector((0.52, -0.16, 1.9))
        d = b - a
        g_ = cyl("Galah", 0.011, d.length, (0, 0, 0), kayu, verts=12)
        g_.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
        g_.location = (a + b) / 2
        cyl("UjungGalah", 0.022, 0.05, (0, 0, 0), mat("KawatGalah", (0.25, 0.25, 0.27, 1), 0.4, metal=0.8), verts=12).location = b
    elif pose == "sumpit":  # meniup kacang polong lewat pipa ke atas (jendela)
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-70), math.radians(-60), panjang=0.25, warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(20), math.radians(-105), panjang=0.24, warna=wb)
        a = Vector((0.02, -0.13, 0.775))
        arah = Vector((0.75, -0.45, 0.3)).normalized()
        b = a + arah * 0.42
        d = b - a
        t = cyl("PipaSumpit", 0.016, d.length, (0, 0, 0), mat("Pipa", (0.55, 0.42, 0.22, 1), 0.5), verts=16)
        t.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
        t.location = (a + b) / 2
        hijau = mat("Kacang", (0.32, 0.62, 0.16, 1), 0.45)
        for k in range(3):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.016, location=b + arah * (0.09 + 0.1 * k))
            bpy.context.active_object.data.materials.append(hijau)
    elif pose == "buku":  # memegang buku utang lusuh (sampul menghadap kamera)
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-25), math.radians(-55), panjang=0.25, warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(25), math.radians(-55), panjang=0.25, warna=wb)
        bk = buku_utang((0, 0, 0), s=0.8)
        for o in bk:
            o.location = Vector(o.location) + Vector((0, -0.3, 0.5))
    elif pose in ("lambaiA", "lambaiB"):  # melambai ke sensor (dua bingkai bergantian = gerak)
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-150 if pose == "lambaiA" else -118), math.radians(-15), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(10), warna=wb)
    elif pose == "baca":  # memegang buku terbuka di depan dada
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-25), math.radians(-60), panjang=0.25, warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(25), math.radians(-60), panjang=0.25, warna=wb)
        for sx, rz in ((-1, 18), (1, -18)):
            bk = box("SampulBacaan", (0.11, 0.008, 0.16), (0, 0, 0), mat("SampulBacaan", (0.55, 0.12, 0.12, 1), 0.6), bevel=0.004)
            bk.rotation_euler = (math.radians(-20), 0, math.radians(rz))
            bk.location = (sx * 0.055, -0.32, 0.52)
            hl = box("KertasBacaan", (0.1, 0.004, 0.145), (0, 0, 0), mat("KertasBacaan", (0.95, 0.93, 0.86, 1), 0.8), bevel=0)
            hl.rotation_euler = (math.radians(-20), 0, math.radians(rz))
            hl.location = (sx * 0.055, -0.327, 0.52)
    elif pose == "kaget":  # dua tangan terangkat
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-135), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(135), warna=wb)
    else:
        lengan("LenganKiri", (0.15, 0, 0.62), math.radians(-10), warna=wb)
        lengan("LenganKanan", (-0.15, 0, 0.62), math.radians(10), warna=wb)


def kostum_bawah(g, baju):
    """Jas panjang abad ke-18, gaun, atau tidak sama sekali."""
    if g.get("jas"):
        bpy.ops.mesh.primitive_cone_add(vertices=40, radius1=0.175, radius2=0.142, depth=0.36, location=(0, 0.005, 0.49))
        j = bpy.context.active_object
        j.scale = (1, 0.78, 1)
        j.data.materials.append(baju)
        bpy.ops.object.shade_smooth()
        emas = mat("KancingEmas", (0.95, 0.66, 0.14, 1), 0.3, metal=0.9)
        for k in range(5):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.011, location=(0.035, -0.118 - k * 0.002, 0.62 - k * 0.055))
            bpy.context.active_object.data.materials.append(emas)
        box("ListEmas", (0.012, 0.008, 0.34), (0.0, -0.13, 0.49), emas, bevel=0.003)
    if g.get("rok"):
        bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=0.27, radius2=0.12, depth=0.44, location=(0, 0, 0.24))
        r = bpy.context.active_object
        r.scale = (1, 0.85, 1)
        r.data.materials.append(mat("Rok", g["rok"], 0.6))
        bpy.ops.object.shade_smooth()
        bpy.ops.mesh.primitive_torus_add(major_radius=0.26, minor_radius=0.014, location=(0, 0, 0.03))
        t = bpy.context.active_object
        t.scale = (1, 0.85, 1)
        t.data.materials.append(mat("RendaRok", (0.95, 0.93, 0.88, 1), 0.6))


def rambut_bangsawan(g):
    """Wig putih bergelombang (pria) atau sanggul tinggi (wanita) — gaya mainan."""
    import bmesh
    putih = mat("Wig", g.get("warna_rambut", (0.9, 0.9, 0.88, 1)), 0.75)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.138, location=(0, 0.014, 0.832), segments=48, ring_count=24)
    rb = bpy.context.active_object
    rb.data.materials.append(putih)
    bpy.ops.object.shade_smooth()
    bm = bmesh.new(); bm.from_mesh(rb.data)
    hapus = [v for v in bm.verts if (v.co.z < 0.0 and v.co.y < 0.05) or (v.co.z < 0.028 and v.co.y < -0.06)]
    bmesh.ops.delete(bm, geom=hapus, context="VERTS")
    bm.to_mesh(rb.data); bm.free()
    if g["rambut"] == "wig":
        for sx in (-1, 1):
            for dz in (0.79, 0.735):
                bpy.ops.mesh.primitive_torus_add(major_radius=0.026, minor_radius=0.017, location=(sx * 0.138, 0.012, dz), rotation=(0, math.pi / 2, 0))
                bpy.context.active_object.data.materials.append(putih)
        cyl("Kuncir", 0.022, 0.14, (0, 0.15, 0.73), putih, verts=16)
        pita = mat("Pita", (0.02, 0.02, 0.02, 1), 0.5)
        for sx in (-1, 1):
            o = box("PitaWig", (0.05, 0.012, 0.035), (0, 0, 0), pita, bevel=0.008)
            o.rotation_euler = (0, math.radians(sx * 20), 0)
            o.location = (sx * 0.028, 0.16, 0.79)
    else:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.1, location=(0, 0.02, 1.0), segments=40, ring_count=20)
        sg = bpy.context.active_object
        sg.scale = (1, 0.9, 1.45)
        sg.data.materials.append(putih)
        bpy.ops.object.shade_smooth()
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03, location=(0.06, -0.06, 1.1))
        bpy.context.active_object.data.materials.append(mat("BungaRambut", (0.85, 0.15, 0.35, 1), 0.5))


def kostum_atas(g):
    if g.get("dasi_renda"):  # cravat renda putih
        rd = mat("Renda", (0.97, 0.96, 0.93, 1), 0.6)
        for k in range(3):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03 - k * 0.004, location=(0, -0.11, 0.645 - k * 0.03))
            o = bpy.context.active_object
            o.scale = (1.2, 0.5, 0.8)
            o.data.materials.append(rd)
    if g.get("kalung"):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.07, minor_radius=0.008, location=(0, -0.01, 0.655), rotation=(math.radians(12), 0, 0))
        bpy.context.active_object.data.materials.append(mat("Mutiara", (0.95, 0.93, 0.88, 1), 0.2, metal=0.3))
    if g.get("kacamata"):
        hitam = mat("Kacamata", (0.01, 0.01, 0.012, 1), 0.1, metal=0.4)
        for sx in (-1, 1):
            box("Lensa", (0.05, 0.008, 0.032), (sx * 0.044, -0.128, 0.808), hitam, bevel=0.008)
        box("Jembatan", (0.04, 0.006, 0.006), (0, -0.13, 0.818), hitam, bevel=0.002)
    if g.get("handuk"):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.085, minor_radius=0.022, location=(0, 0, 0.66))
        h = bpy.context.active_object
        h.scale = (1, 0.85, 0.7)
        h.data.materials.append(mat("Handuk", (0.95, 0.94, 0.9, 1), 0.9))


def wajah_ekspresi(ekspresi, g):
    """Alis + mulut per ekspresi (Ep04): normal | marah | senyum | sedih | kaget | mikir."""
    import bmesh
    hitam = mat("Alis", (0.02, 0.015, 0.01, 1), 0.6)
    naik = {"kaget": 0.022, "senyum": 0.008, "sedih": 0.004}.get(ekspresi, 0.0)
    for sx in (-1, 1):
        sudut = {"marah": -sx * 24, "sedih": sx * 22}.get(ekspresi, 0)
        dz = naik
        if ekspresi == "mikir" and sx == 1:  # satu alis terangkat
            sudut, dz = 14, 0.018
        al = box("Alis", (0.042, 0.01, 0.011), (0, 0, 0), hitam, bevel=0.004)
        al.rotation_euler = (0, math.radians(sudut), 0)
        al.location = (sx * 0.043, -0.118, 0.846 + dz)
    merah = mat("Mulut", (0.35, 0.06, 0.05, 1), 0.5)
    def busur(r, z, atas):
        bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=0.007, location=(0, -0.117, z), rotation=(math.pi / 2, 0, 0))
        o = bpy.context.active_object
        bm = bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if (v.co.y < -0.002 if atas else v.co.y > 0.002)], context="VERTS")
        bm.to_mesh(o.data); bm.free()
        o.data.materials.append(merah)
    if ekspresi in ("normal",):
        busur(0.03, 0.765, False)
    elif ekspresi == "senyum":  # senyum lebar, mulut terbuka
        bpy.ops.mesh.primitive_cylinder_add(radius=0.034, depth=0.01, location=(0, -0.118, 0.77), rotation=(math.pi / 2, 0, 0), vertices=40)
        o = bpy.context.active_object
        bm = bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > 0.001], context="VERTS")
        bm.to_mesh(o.data); bm.free()
        o.data.materials.append(mat("DalamMulut", (0.25, 0.03, 0.03, 1), 0.5))
        box("Gigi", (0.05, 0.004, 0.008), (0, -0.124, 0.766), mat("Gigi", (0.95, 0.95, 0.92, 1), 0.4), bevel=0.002)
    elif ekspresi == "sedih":
        busur(0.024, 0.748, True)
    elif ekspresi == "kaget":
        bpy.ops.mesh.primitive_torus_add(major_radius=0.016, minor_radius=0.006, location=(0, -0.117, 0.758), rotation=(math.pi / 2, 0, 0))
        o = bpy.context.active_object
        o.scale = (1, 1.35, 1)
        o.data.materials.append(merah)
    elif ekspresi == "marah":  # bibir rapat, sedikit miring (menyeringai sinis)
        m = box("MulutDatar", (0.05, 0.008, 0.009), (0, 0, 0), merah, bevel=0.004)
        m.rotation_euler = (0, math.radians(8), 0)
        m.location = (0.004, -0.118, 0.762)
    else:  # mikir: mulut kecil ke samping
        m = box("MulutDatar", (0.03, 0.008, 0.008), (0, 0, 0), merah, bevel=0.004)
        m.location = (0.014, -0.118, 0.762)


def scene_karakter(tokoh, pose, mata, ekspresi=None):
    def f(res):
        karakter3d(tokoh, pose, mata, ekspresi)
        lights(target=(0, 0, 0.45), strength=0.9)
        camera((0.35, -1.75, 0.7), (-0.05, 0.0, 0.46), lens=50)
        return (res, res)
    return f


def scene_latar_luar(res):
    """Latar luar: trotoar paving, langit cerah, deretan bangunan sederhana. Potret 1080×1920."""
    sc = bpy.context.scene
    sc.render.film_transparent = False
    w = bpy.data.worlds["Dunia"]
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.55, 0.78, 0.95, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.7
    box("Jalan", (12, 12, 0.02), (0, 0, -0.01), mat("Paving", (0.5, 0.5, 0.47, 1), 0.8, noise=0.08, scale=8), bevel=0)
    box("Trotoar", (12, 0.6, 0.04), (0, -0.2, 0.02), mat("Trotoar", (0.7, 0.68, 0.62, 1), 0.7, noise=0.05), bevel=0)
    warna_b = [(0.85, 0.75, 0.55, 1), (0.7, 0.82, 0.75, 1), (0.9, 0.86, 0.8, 1), (0.75, 0.6, 0.5, 1), (0.8, 0.85, 0.88, 1)]
    for i in range(-4, 5):
        h = 0.9 + ((i * 37) % 5) * 0.18
        box("Bangunan", (0.9, 0.6, h), (i * 0.95, 2.2, h / 2), mat(f"Bgn{i}", warna_b[i % 5], 0.85), bevel=0)
        for j in range(2):
            box("JendelaB", (0.22, 0.01, 0.2), (i * 0.95 - 0.2 + j * 0.4, 1.895, h - 0.3), mat("KacaB", (0.25, 0.4, 0.45, 1), 0.2), bevel=0)
    for i, x in enumerate((-1.6, 1.7)):
        cyl("Batang", 0.04, 0.9, (x, 1.2, 0.45), mat("Batang", (0.3, 0.18, 0.08, 1), 0.8), verts=12)
        bpy.ops.mesh.primitive_ico_sphere_add(radius=0.42, subdivisions=2, location=(x, 1.2, 1.05))
        bpy.context.active_object.data.materials.append(mat("Daun3d", (0.05, 0.3, 0.1, 1), 0.8))
    bpy.ops.object.light_add(type="SUN", location=(0, 0, 5))
    sun = bpy.context.active_object
    sun.data.energy = 3.0
    sun.rotation_euler = (math.radians(50), 0, math.radians(30))
    c = camera((0.0, -3.4, 0.9), (0.0, 0.5, 0.85), lens=32)
    c.data.dof.use_dof = True
    c.data.dof.focus_distance = 3.0
    c.data.dof.aperture_fstop = 2.0
    return (int(res), int(res * 16 / 9))


def scene_latar_warung(res):
    """Latar interior warung (tanpa karakter), potret 1080×1920."""
    sc = bpy.context.scene
    sc.render.film_transparent = False
    dinding = mat("DindingMint", (0.36, 0.55, 0.45, 1), 0.9, noise=0.03)
    lantai = mat("LantaiTegel", (0.6, 0.58, 0.54, 1), 0.5)
    box("Lantai", (6, 6, 0.02), (0, 0, -0.01), lantai, bevel=0)
    for i in range(-8, 9):
        box("NatX", (6, 0.006, 0.002), (0, i * 0.3, 0.001), mat("Nat", (0.6, 0.6, 0.56, 1), 0.6), bevel=0)
        box("NatY", (0.006, 6, 0.002), (i * 0.3, 0, 0.001), mat("Nat", (0.6, 0.6, 0.56, 1), 0.6), bevel=0)
    box("Dinding", (6, 0.05, 3), (0, 1.0, 1.5), dinding, bevel=0)
    box("ListBawah", (6, 0.06, 0.12), (0, 0.97, 0.06), mat("List", HIJAU_TUA, 0.5), bevel=0)
    # rak kiri & kanan di dinding
    rak((-0.75, 0.88, 0), W=0.7, D=0.16, H=0.9)
    rak((0.75, 0.88, 0), W=0.7, D=0.16, H=0.9)
    # jendela tengah atas
    box("Jendela", (0.6, 0.02, 0.45), (0, 0.97, 1.35), mat("Langit", (0.35, 0.55, 0.7, 1), 0.2), bevel=0)
    box("KusenH", (0.64, 0.03, 0.03), (0, 0.96, 1.35), mat("Kusen", (0.95, 0.95, 0.9, 1), 0.5), bevel=0)
    box("KusenV", (0.03, 0.03, 0.49), (0, 0.96, 1.35), mat("Kusen", (0.95, 0.95, 0.9, 1), 0.5), bevel=0)
    # papan nama kecil di dinding
    box("Papan", (0.62, 0.02, 0.13), (0, 0.96, 1.0), mat("PapanHijau", HIJAU_TUA, 0.5), bevel=0.01)
    text("TOKO SUBUR", 0.075, (0, 0.945, 1.0), material=mat("TeksPutih", (0.95, 0.95, 0.92, 1), 0.5))
    # dus di lantai
    kardus_mi(open_=False, loc=(1.1, 0.4, 0))
    lights(target=(0, 0.6, 0.6), strength=0.8)
    w = bpy.data.worlds["Dunia"]
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.4
    c = camera((0.0, -2.6, 0.85), (0.0, 0.5, 0.75), lens=32)
    c.data.dof.use_dof = True
    c.data.dof.focus_distance = 2.2
    c.data.dof.aperture_fstop = 2.8
    return (int(res), int(res * 16 / 9))


SCENES = {
    "dus_tertutup": scene_dus_tertutup,
    "dus_terbuka": scene_dus_terbuka,
    "dus_potongan": scene_dus_potongan,
    "bungkus_mi": scene_bungkus_mi,
    "rak_sembako": scene_rak_sembako,
    "rak_kosong": scene_rak_kosong,
    "tumpukan_dus": scene_tumpukan_dus,
    "truk": scene_truk,
    "pabrik": scene_pabrik,
    "gudang": scene_gudang,
    "warung": scene_warung,
    "uang": scene_uang,
    "latar_warung": scene_latar_warung,
    "latar_luar": scene_latar_luar,
}

# karakter: <tokoh>_<pose>.png dan <tokoh>_<pose>_kedip.png (mata tertutup untuk berkedip)

# ---------------------------------------------------------------- objek seri "Di Balik Sebuah Bisnis"
PUTIH_KERTAS = (0.93, 0.92, 0.88, 1)
MERAH = (0.6, 0.03, 0.02, 1)


def garis_tulisan(x0, z0, y, lebar, n, jarak=0.018, tebal=0.004, warna=(0.12, 0.14, 0.18, 1), acak=0):
    """Baris 'tulisan tangan' sederhana: batang tipis berselang panjang."""
    tinta = mat("Tinta", warna, 0.6)
    for i in range(n):
        p = lebar * (0.55 + 0.45 * abs(math.sin(i * 2.3 + acak)))
        box("Tulisan", (p, 0.0008, tebal), (x0 + p / 2, y, z0 - i * jarak), tinta, bevel=0)


def mesin_kasir(loc=(0, 0, 0), isi=0.15):
    """Mesin kasir generik dengan laci terbuka yang hampir kosong (isi = 0..1)."""
    x, y, z = loc
    badan = mat("BadanKasir", (0.75, 0.77, 0.75, 1), 0.45)
    gelap = mat("KasirGelap", (0.06, 0.07, 0.07, 1), 0.5)
    box("Badan", (0.42, 0.34, 0.12), (x, y + 0.05, z + 0.06), badan, bevel=0.012)
    box("Papan", (0.36, 0.2, 0.03), (x, y + 0.07, z + 0.135), gelap, bevel=0.008, rot=(math.radians(-18), 0, 0))
    for i in range(4):
        for j in range(3):
            box("Tombol", (0.05, 0.035, 0.012), (x - 0.11 + i * 0.073, y + 0.02 + j * 0.045, z + 0.135 + j * 0.014), badan, bevel=0.004, rot=(math.radians(-18), 0, 0))
    box("Layar", (0.2, 0.025, 0.09), (x, y + 0.2, z + 0.23), gelap, bevel=0.006)
    lay = mat("LayarHijau", (0.1, 0.6, 0.3, 1), 0.3)
    lay.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (0.2, 0.9, 0.45, 1)
    lay.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 1.5
    box("LayarNyala", (0.17, 0.002, 0.06), (x, y + 0.186, z + 0.23), lay, bevel=0)
    box("Tiang", (0.03, 0.03, 0.06), (x, y + 0.2, z + 0.15), gelap)
    # laci terbuka ke depan
    L, D, H = 0.4, 0.3, 0.07
    ly = y - 0.24
    box("LaciAlas", (L, D, 0.008), (x, ly, z - 0.03), gelap, bevel=0)
    box("LaciDepan", (L + 0.02, 0.015, H + 0.01), (x, ly - D / 2, z - 0.0), badan, bevel=0.006)
    box("LaciKiri", (0.008, D, H), (x - L / 2, ly, z - 0.0), gelap, bevel=0)
    box("LaciKanan", (0.008, D, H), (x + L / 2, ly, z - 0.0), gelap, bevel=0)
    for k in range(1, 5):
        box("Sekat", (0.006, D * 0.5, H * 0.8), (x - L / 2 + k * L / 5, ly + D * 0.22, z - 0.005), gelap, bevel=0)
    box("SekatLintang", (L, 0.006, H * 0.8), (x, ly - 0.0, z - 0.005), gelap, bevel=0)
    emas = mat("Koin", (0.75, 0.55, 0.2, 1), 0.3, metal=0.9)
    # sisa uang: satu lembar lecek + beberapa koin
    if isi > 0:
        box("Lembar", (0.07, 0.11, 0.002), (x - L / 2 + 0.5 * L / 5, ly + D * 0.22, z - 0.024), mat("UangTipis", (0.1, 0.35, 0.65, 1), 0.7, 0.05), bevel=0, rot=(0, 0, math.radians(8)))
        for i in range(3):
            cyl("Koin", 0.016, 0.004, (x + 0.06 + i * 0.012, ly - 0.07 + (i % 2) * 0.03, z - 0.024), emas, verts=24)


def nota_kasbon(loc=(0, 0, 0), n=3):
    """Tumpukan nota kasbon (kertas bertulisan 'KASBON' + baris tulisan)."""
    x, y, z = loc
    kertas = mat("Kertas", PUTIH_KERTAS, 0.8, 0.03)
    merah = mat("Merah", MERAH, 0.5)
    for i in range(n):
        rz = math.radians([-8, 5, -2, 9][i % 4])
        dx, dy = [(-0.03, 0.02), (0.04, -0.01), (0.0, 0.0), (0.02, 0.03)][i % 4]
        bpy.ops.object.empty_add(location=(x + dx, y + dy, z + i * 0.002))
        e = bpy.context.active_object
        e.rotation_euler = (0, 0, rz)
        lembar = box("Nota", (0.16, 0.22, 0.0015), (0, 0, 0), kertas, bevel=0)
        lembar.parent = e
        if i == n - 1:
            t = text("KASBON", 0.026, (0, 0.075, 0.0012), rot=(0, 0, 0), material=merah)
            t.parent = e
            tinta = mat("Tinta", (0.1, 0.12, 0.2, 1), 0.6)
            for k in range(6):
                p = 0.1 * (0.55 + 0.45 * abs(math.sin(k * 2.3)))
                g = box("Tulisan", (p, 0.004, 0.0006), (-0.06 + p / 2, 0.03 - k * 0.022, 0.0012), tinta, bevel=0)
                g.parent = e
            r = box("Garis", (0.12, 0.002, 0.0006), (0, -0.1, 0.0012), merah, bevel=0)
            r.parent = e


def tagihan(loc=(0, 0, 0), teks="TAGIHAN"):
    """Kertas tagihan supplier dengan kepala merah & cap JATUH TEMPO."""
    x, y, z = loc
    kertas = mat("Kertas", PUTIH_KERTAS, 0.8, 0.03)
    merah = mat("Merah", MERAH, 0.5)
    putih = mat("TeksPutih", (0.95, 0.95, 0.92, 1), 0.5)
    box("Kertas", (0.21, 0.3, 0.0015), (x, y, z), kertas, bevel=0)
    box("Kepala", (0.21, 0.05, 0.0006), (x, y + 0.125, z + 0.0011), merah, bevel=0)
    text(teks, 0.026, (x, y + 0.125, z + 0.0016), rot=(0, 0, 0), material=putih)
    tinta = mat("Tinta", (0.12, 0.14, 0.18, 1), 0.6)
    for k in range(5):
        p = 0.15 * (0.5 + 0.5 * abs(math.sin(k * 1.9)))
        box("Baris", (p, 0.006, 0.0006), (x - 0.085 + p / 2, y + 0.07 - k * 0.026, z + 0.0011), tinta, bevel=0)
    # cap miring
    bpy.ops.object.empty_add(location=(x + 0.02, y - 0.09, z + 0.0012))
    e = bpy.context.active_object
    e.rotation_euler = (0, 0, math.radians(14))
    for nm, sz, loc2 in [("CapA", (0.17, 0.004, 0.0005), (0, 0.028, 0)), ("CapB", (0.17, 0.004, 0.0005), (0, -0.028, 0)),
                         ("CapC", (0.004, 0.06, 0.0005), (-0.085, 0, 0)), ("CapD", (0.004, 0.06, 0.0005), (0.085, 0, 0))]:
        b = box(nm, sz, loc2, merah, bevel=0); b.parent = e
    t = text("JATUH TEMPO", 0.022, (0, 0, 0.0004), rot=(0, 0, 0), material=merah); t.parent = e


def botol_minyak(loc=(0, 0, 0), n=3):
    """Botol minyak goreng generik 2 L (tanpa merek): plastik bening, isi kuning, tutup hijau."""
    x, y, z = loc
    isi = mat("MinyakIsi", (0.95, 0.65, 0.08, 1), 0.15)
    isi.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = 0.15
    tutup = mat("TutupHijau", HIJAU, 0.4)
    label = mat("LabelKrem", KREM, 0.6)
    hijau_t = mat("TeksHijau", HIJAU_TUA, 0.5)
    for i in range(n):
        bx = x + (i - (n - 1) / 2) * 0.13
        b = box("Botol", (0.1, 0.07, 0.24), (bx, y, z + 0.12), isi, bevel=0.025)
        cyl("Leher", 0.018, 0.03, (bx, y, z + 0.255), isi, verts=24)
        cyl("Tutup", 0.022, 0.025, (bx, y, z + 0.28), tutup, verts=24, bevel=0.004)
        box("Label", (0.102, 0.072, 0.09), (bx, y, z + 0.11), label, bevel=0.02)
        text("MINYAK", 0.018, (bx, y - 0.0365, z + 0.122), material=hijau_t)
        text("GORENG", 0.018, (bx, y - 0.0365, z + 0.1), material=hijau_t)


def kalender(loc=(0, 0, 0), angka="5"):
    """Kalender meja generik dengan angka besar."""
    x, y, z = loc
    kertas = mat("Kertas", PUTIH_KERTAS, 0.8, 0.02)
    merah = mat("Merah", MERAH, 0.5)
    gelap = mat("KalGelap", (0.05, 0.06, 0.06, 1), 0.5)
    hitam = mat("AngkaHitam", (0.03, 0.04, 0.04, 1), 0.5)
    putih = mat("TeksPutih", (0.95, 0.95, 0.92, 1), 0.5)
    rot = (math.radians(75), 0, 0)
    bpy.ops.object.empty_add(location=(x, y, z))
    e = bpy.context.active_object
    e.rotation_euler = rot
    for nm, sz, l2, m in [("Muka", (0.22, 0.24, 0.006), (0, 0.12, 0), kertas), ("Kepala", (0.22, 0.05, 0.007), (0, 0.215, 0.0005), merah)]:
        o = box(nm, sz, l2, m, bevel=0.004); o.parent = e
    if angka:
        t = text(angka, 0.14, (0, 0.095, 0.004), rot=(0, 0, 0), material=hitam); t.parent = e
    t2 = text("HARI", 0.022, (0, 0.215, 0.0045), rot=(0, 0, 0), material=putih); t2.parent = e
    for k in range(5):
        r = cyl("Ring", 0.006, 0.012, (-0.08 + k * 0.04, 0.24, 0.0), gelap, rot=(0, math.radians(90), 0), verts=12); r.parent = e
    # penyangga belakang
    box("Kaki", (0.22, 0.004, 0.2), (x, y + 0.08, z + 0.1), gelap, bevel=0.002, rot=(math.radians(-30), 0, 0))


def lampu_alarm(loc=(0, 0, 0), warna=(1.0, 0.03, 0.02, 1)):
    """Lampu sirine bulat (penanda masalah)."""
    x, y, z = loc
    alas = mat("AlasSirine", (0.05, 0.06, 0.06, 1), 0.5)
    cyl("Alas", 0.075, 0.04, (x, y, z + 0.02), alas, verts=40, bevel=0.006)
    kaca = mat("KacaMerah", (0.55, 0.02, 0.01, 1), 0.15)
    kaca.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = warna
    kaca.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 1.2
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.06, location=(x, y, z + 0.04), segments=40, ring_count=20)
    k = bpy.context.active_object
    k.scale = (1, 1, 1.2)
    k.data.materials.append(kaca)
    bpy.ops.object.shade_smooth()
    bpy.ops.object.light_add(type="POINT", location=(x, y, z + 0.1))
    l = bpy.context.active_object
    l.data.energy = 15
    l.data.color = warna[:3]


def scene_mesin_kasir(res):
    mesin_kasir()
    lights(target=(0, -0.1, 0.05), strength=0.9)
    camera((0.45, -1.05, 0.75), (0.0, -0.08, 0.06), lens=55)
    return (res, res)


def scene_nota_kasbon(res):
    nota_kasbon()
    lights(target=(0, 0, 0), strength=0.45)
    camera((0.15, -0.45, 0.55), (0.0, 0.0, 0.0), lens=55)
    return (res, res)


def scene_tagihan(res):
    tagihan()
    lights(target=(0, 0, 0), strength=0.45)
    camera((0.12, -0.5, 0.62), (0.0, 0.0, 0.0), lens=55)
    return (res, res)


def scene_botol_minyak(res):
    botol_minyak()
    lights(target=(0, 0, 0.12), strength=0.8)
    camera((0.35, -1.05, 0.45), (0.0, 0.0, 0.13), lens=55)
    return (res, res)


def scene_kalender(res):
    kalender()
    lights(target=(0, 0, 0.1), strength=0.6)
    camera((0.25, -0.85, 0.32), (0.0, 0.0, 0.11), lens=55)
    return (res, res)


def scene_lampu_alarm(res):
    lampu_alarm()
    lights(target=(0, 0, 0.05), strength=0.35)
    camera((0.2, -0.55, 0.25), (0.0, 0.0, 0.05), lens=55)
    return (res, res)


def scene_tagihan_listrik(res):
    tagihan(teks="LISTRIK")
    lights(target=(0, 0, 0), strength=0.45)
    camera((0.12, -0.5, 0.62), (0.0, 0.0, 0.0), lens=55)
    return (res, res)


def scene_kalender_kosong(res):
    kalender(angka="")
    lights(target=(0, 0, 0.1), strength=0.6)
    camera((0.25, -0.85, 0.32), (0.0, 0.0, 0.11), lens=55)
    return (res, res)


SCENES_DIBALIK = {
    "tagihan_listrik": scene_tagihan_listrik, "kalender_kosong": scene_kalender_kosong,
    "mesin_kasir": scene_mesin_kasir, "nota_kasbon": scene_nota_kasbon, "tagihan": scene_tagihan,
    "botol_minyak": scene_botol_minyak, "kalender": scene_kalender, "lampu_alarm": scene_lampu_alarm,
}

def kotak_kue(loc=(0, 0, 0), warna=(0.95, 0.55, 0.62, 1)):
    """Kotak dessert viral GENERIK (tanpa merek): kotak pastel bertutup bening berisi 4 kue bulat."""
    x, y, z = loc
    box("KotakKue", (0.22, 0.16, 0.06), (x, y, z + 0.03), mat("KotakPastel", warna, 0.55), bevel=0.012)
    adonan = mat("Adonan", (0.55, 0.3, 0.12, 1), 0.75, 0.25, 90)
    isi = mat("IsiHijau", (0.12, 0.45, 0.1, 1), 0.6)
    for i, (dx, dy) in enumerate([(-0.05, -0.035), (0.05, -0.035), (-0.05, 0.035), (0.05, 0.035)]):
        k = cyl(f"Kue{i}", 0.042, 0.03, (x + dx, y + dy, z + 0.072), adonan, verts=28, bevel=0.012)
        k.scale = (1, 1, 1.15)
        cyl(f"IsiKue{i}", 0.018, 0.004, (x + dx, y + dy, z + 0.089), isi, verts=20)
    bening = mat("TutupBening", (0.9, 0.97, 1, 1), 0.05)
    bening.node_tree.nodes["Principled BSDF"].inputs["Alpha"].default_value = 0.25
    bening.blend_method = "BLEND"
    box("Tutup", (0.222, 0.162, 0.05), (x, y, z + 0.085), bening, bevel=0.012)
    box("Pita", (0.03, 0.163, 0.002), (x, y, z + 0.111), mat("Pita", (0.98, 0.95, 0.9, 1), 0.4), bevel=0)


def scene_kotak_kue(res):
    kotak_kue()
    lights(target=(0, 0, 0.05), strength=0.5)
    camera((0.25, -0.55, 0.4), (0.0, 0.0, 0.05), lens=55)
    return (res, res)


def scene_tumpukan_kue(res):
    """Kotak kue menumpuk tak terjual (kolektor barang viral)."""
    w = [(0.95, 0.55, 0.62, 1), (0.98, 0.8, 0.45, 1), (0.6, 0.45, 0.85, 1)]
    n = 0
    for lv, cols in enumerate([5, 4, 3, 2]):
        for c in range(cols):
            kotak_kue(((c - (cols - 1) / 2) * 0.235, (lv % 2) * 0.01, lv * 0.12), w[n % 3]); n += 1
    lights(target=(0, 0, 0.2), strength=0.8)
    camera((0.3, -1.8, 0.55), (0.0, 0.0, 0.22), lens=50)
    return (res, res)


SCENES.update(SCENES_DIBALIK)
SCENES.update({"kotak_kue": scene_kotak_kue, "tumpukan_kue": scene_tumpukan_kue})
for _t, _poses in {"pemilik": ["berdiri", "tunjuk", "bingung", "kaget", "hp"], "pembeli": ["pegang_mi", "hp"], "pedagang": ["berdiri", "pegang_dus", "bingung", "kaget", "hp"], "pembeli2": ["pegang_mi", "hp"], "pedagang2": ["berdiri", "pegang_dus", "tunjuk", "hp"]}.items():
    for _p in _poses:
        SCENES[f"{_t}_{_p}"] = scene_karakter(_t, _p, "buka")
        SCENES[f"{_t}_{_p}_kedip"] = scene_karakter(_t, _p, "tutup")


# ---------------------------------------------------------------- Ep04 "Menang Perang Harga, Kalah Cari Cuan" (toko fiktif)
def warung_toko(loc=(0, 0, 0), baris=("TOKO", "MAJU"), kanopi=(0.55, 0.05, 0.04, 1), papan=(0.5, 0.04, 0.03, 1)):
    """Warung toko pesaing: papan nama 2 baris, kanopi bergaris warna toko, rak & etalase. Nama fiktif."""
    x, y, z = loc
    tembok = mat("TembokT", (0.95, 0.92, 0.84, 1), rough=0.85, noise=0.03)
    mpapan = mat("PapanToko", papan, 0.5)
    mkanopi = mat("KanopiToko", kanopi, 0.55)
    putih = mat("PutihT", (0.95, 0.95, 0.92, 1), 0.5)
    kuning = mat("ListKuning", KUNING, 0.5)
    W, D, H = 1.0, 0.5, 0.62
    box("Belakang", (W, 0.03, H), (x, y + D / 2, z + H / 2), tembok)
    for sx in (-1, 1):
        box("Samping", (0.04, D, H), (x + sx * W / 2, y, z + H / 2), tembok)
    box("Lantai", (W + 0.1, D + 0.12, 0.02), (x, y - 0.03, z + 0.01), mat("LantaiT", (0.7, 0.72, 0.68, 1), 0.6, noise=0.05))
    box("Plafon", (W + 0.04, D, 0.04), (x, y, z + H), tembok)
    box("PapanNama", (W * 0.9, 0.02, 0.2), (x, y - D / 2 - 0.02, z + H + 0.125), mpapan, bevel=0.008)
    box("ListPapan", (W * 0.92, 0.016, 0.212), (x, y - D / 2 - 0.012, z + H + 0.125), kuning, bevel=0.004)
    text(baris[0], 0.07, (x, y - D / 2 - 0.032, z + H + 0.168), material=putih, extrude=0.002)
    text(baris[1], 0.07, (x, y - D / 2 - 0.032, z + H + 0.085), material=putih, extrude=0.002)
    n = 10
    for i in range(n):
        m = mkanopi if i % 2 == 0 else putih
        box("Kanopi", (W / n, 0.26, 0.012), (x - W / 2 + W / n * (i + 0.5), y - D / 2 - 0.1, z + H - 0.06), m, bevel=0, rot=(math.radians(-22), 0, 0))
    box("Etalase", (0.55, 0.14, 0.24), (x + 0.12, y - D / 2 + 0.1, z + 0.12), mat("KayuEtalase", (0.38, 0.2, 0.08, 1), 0.6, 0.08))
    box("KacaEtalase", (0.55, 0.14, 0.004), (x + 0.12, y - D / 2 + 0.1, z + 0.243), mat("KacaAtas", (0.6, 0.75, 0.78, 1), 0.05))
    for i in range(4):
        bungkus_mi((x - 0.08 + i * 0.07, y - D / 2 + 0.1, z + 0.245), scale=(0.055, 0.075, 0.018))
    rak((x - 0.14, y + D / 2 - 0.1, z + 0.02), W=0.62, D=0.13, H=0.55)
    for k in range(2):
        box("Dus", (0.14, 0.1, 0.08), (x - 0.38, y - D / 2 + 0.1, z + 0.04 + 0.08 * k), mat("Kardus", KARDUS, 0.85, 0.12, 60))
    cyl("Kabel", 0.002, 0.08, (x, y - 0.05, z + H - 0.06), mat("Kabel", (0.05, 0.05, 0.05, 1)))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.025, location=(x, y - 0.05, z + H - 0.11))
    lamp = bpy.context.active_object
    em = bpy.data.materials.new("PijarT")
    em.use_nodes = True
    em.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (1, 0.85, 0.5, 1)
    em.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 8
    lamp.data.materials.append(em)


TOKO_MAJU = dict(baris=("TOKO MAJU", "SAMA-SAMA"), kanopi=(0.55, 0.05, 0.04, 1), papan=(0.5, 0.04, 0.03, 1))
TOKO_JAYA = dict(baris=("TOKO JAYA", "ABADI"), kanopi=(0.04, 0.18, 0.55, 1), papan=(0.03, 0.12, 0.42, 1))


def scene_warung_maju(res):
    warung_toko(**TOKO_MAJU)
    lights(target=(0, 0, 0.35), strength=2.2)
    camera((0.75, -2.5, 0.75), (0.0, 0.0, 0.38), lens=50)
    return (res, res)


def scene_warung_jaya(res):
    warung_toko(**TOKO_JAYA)
    lights(target=(0, 0, 0.35), strength=2.2)
    camera((-0.75, -2.5, 0.75), (0.0, 0.0, 0.38), lens=50)
    return (res, res)


def papan_harga(loc=(0, 0, 0)):
    """Papan tulis harga berkaki (polos — angka ditulis di Remotion supaya bisa berganti)."""
    x, y, z = loc
    kayu = mat("KayuPapan", (0.35, 0.18, 0.07, 1), 0.6, 0.1)
    box("PapanHitam", (0.5, 0.02, 0.4), (x, y, z + 0.62), mat("Kapur", (0.03, 0.05, 0.045, 1), 0.85, 0.05, 30), bevel=0.003)
    for sx in (-1, 1):
        box("BingkaiV", (0.03, 0.035, 0.44), (x + sx * 0.265, y, z + 0.62), kayu)
    for sz in (-1, 1):
        box("BingkaiH", (0.56, 0.035, 0.03), (x, y, z + 0.62 + sz * 0.215), kayu)
    for sx in (-1, 1):
        k = box("Kaki", (0.03, 0.03, 0.66), (0, 0, 0), kayu)
        k.rotation_euler = (math.radians(-8), math.radians(sx * 8), 0)
        k.location = (x + sx * 0.22, y + 0.03, z + 0.32)
    kb = box("KakiBelakang", (0.03, 0.03, 0.7), (0, 0, 0), kayu)
    kb.rotation_euler = (math.radians(25), 0, 0)
    kb.location = (x, y + 0.17, z + 0.33)


def scene_papan_harga(res):
    papan_harga()
    lights(target=(0, 0, 0.5), strength=1.4)
    camera((0.0, -2.2, 0.62), (0.0, 0.0, 0.5), lens=50)
    return (res, res)


def bidak(loc, warna, raja=False):
    m = mat("Bidak" + ("Hitam" if warna[0] < 0.3 else "Putih"), warna, 0.25)
    x, y, z = loc
    cyl("Alas", 0.05, 0.025, (x, y, z + 0.0125), m, verts=32, bevel=0.008)
    bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=0.035, radius2=0.018, depth=0.1 if not raja else 0.16, location=(x, y, z + (0.075 if not raja else 0.105)))
    bpy.context.active_object.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    top = z + (0.14 if not raja else 0.2)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03, location=(x, y, top))
    bpy.context.active_object.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    if raja:
        box("SalibV", (0.012, 0.012, 0.05), (x, y, top + 0.05), m, bevel=0.002)
        box("SalibH", (0.035, 0.012, 0.012), (x, y, top + 0.055), m, bevel=0.002)


def scene_papan_catur(res):
    """Dua toko di atas papan catur (papan strategi), dilihat dari atas miring."""
    gelap = mat("PetakGelap", (0.05, 0.08, 0.07, 1), 0.35)
    terang = mat("PetakTerang", (0.45, 0.5, 0.46, 1), 0.35)
    N, S = 8, 0.3
    for i in range(N):
        for j in range(N):
            box("Petak", (S, S, 0.03), (-S * N / 2 + S * (i + 0.5), -S * N / 2 + S * (j + 0.5), -0.015), gelap if (i + j) % 2 else terang, bevel=0.002)
    box("BingkaiPapan", (S * N + 0.12, S * N + 0.12, 0.04), (0, 0, -0.04), mat("KayuCatur", (0.25, 0.12, 0.05, 1), 0.5, 0.08))
    for (lx, prm) in ((-0.62, TOKO_MAJU), (0.62, TOKO_JAYA)):
        bpy.ops.object.select_all(action="DESELECT")
        before = set(bpy.data.objects)
        warung_toko(loc=(0, 0, 0), **prm)
        baru = [o for o in bpy.data.objects if o not in before and o.parent is None]
        bpy.ops.object.empty_add(location=(0, 0, 0))
        induk = bpy.context.active_object
        for o in baru:
            o.parent = induk
        induk.scale = (0.5, 0.5, 0.5)
        induk.location = (lx, -0.1, 0)
        induk.rotation_euler = (0, 0, math.radians(18 if lx > 0 else -18))
    for (x, y) in ((-0.9, 0.75), (-0.3, 0.85), (0.3, 0.85), (0.9, 0.75)):
        bidak((x, y, 0), (0.85, 0.83, 0.78, 1))
    for (x, y) in ((-1.05, -0.75), (1.05, -0.75)):
        bidak((x, y, 0), (0.04, 0.05, 0.05, 1), raja=True)
    lights(target=(0, 0, 0.1), strength=0.9)
    c = camera((0.0, -3.3, 3.0), (0.0, 0.05, 0.0), lens=40)
    return (res, res)


def scene_menara(res):
    """Menara pertahanan generik (analogi game, BUKAN dari game tertentu)."""
    batu = mat("BatuMenara", (0.16, 0.16, 0.19, 1), 0.85, 0.15, 25)
    cyl("Dasar", 0.32, 0.12, (0, 0, 0.06), batu, verts=8, bevel=0.01)
    bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.22, radius2=0.15, depth=0.75, location=(0, 0, 0.495))
    bpy.context.active_object.data.materials.append(batu)
    cyl("Mahkota", 0.21, 0.08, (0, 0, 0.9), batu, verts=8, bevel=0.01)
    for k in range(8):
        a = k * math.pi / 4
        box("Gerigi", (0.06, 0.06, 0.07), (0.19 * math.cos(a), 0.19 * math.sin(a), 0.975), batu, bevel=0.005)
    em = bpy.data.materials.new("Kristal")
    em.use_nodes = True
    b = em.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.9, 0.08, 0.05, 1)
    b.inputs["Emission Color"].default_value = (1, 0.15, 0.08, 1)
    b.inputs["Emission Strength"].default_value = 2.5
    bpy.ops.mesh.primitive_ico_sphere_add(radius=0.1, subdivisions=1, location=(0, 0, 1.12))
    kr = bpy.context.active_object
    kr.scale = (0.8, 0.8, 1.5)
    kr.data.materials.append(em)
    lights(target=(0, 0, 0.6), strength=0.7)
    camera((0.6, -3.2, 0.9), (0, 0, 0.62), lens=50)
    return (res, res)


def scene_koin(res):
    """Koin emas GENERIK polos (bukan desain rupiah)."""
    emas = mat("Emas", (0.95, 0.65, 0.15, 1), 0.3, metal=0.9)
    for k in range(5):
        c = cyl("Koin", 0.1, 0.022, (0, 0, 0), emas, verts=48, bevel=0.006)
        c.location = (0.004 * ((k * 7) % 3 - 1), 0.003 * ((k * 5) % 3 - 1), 0.011 + k * 0.023)
    cyl("Cincin", 0.075, 0.003, (0, 0, 0.11 + 0.012), mat("EmasTua", (0.7, 0.42, 0.06, 1), 0.4, metal=0.9), verts=48)
    lights(target=(0, 0, 0.06), strength=0.6)
    camera((0.0, -0.75, 0.45), (0, 0, 0.06), lens=55)
    return (res, res)


SCENES.update({
    "warung_maju": scene_warung_maju, "warung_jaya": scene_warung_jaya, "papan_harga": scene_papan_harga,
    "papan_catur": scene_papan_catur, "menara": scene_menara, "koin": scene_koin,
})
for _t, _poses in {
    "tokoA": ["lipat_marah", "tunjuk_marah", "kaget_kaget", "berdiri_senyum", "kertas_sedih", "kertas_mikir", "bingung_sedih", "hp_mikir", "hp_senyum", "berdiri_normal"],
    "tokoB": ["lipat_marah", "tunjuk_marah", "kaget_kaget", "berdiri_senyum", "bingung_sedih"],
    "bocil": ["hp_marah", "kaget_kaget", "hp_senyum"],
}.items():
    for _pe in _poses:
        _p, _e = _pe.rsplit("_", 1)
        SCENES[f"{_t}_{_pe}"] = scene_karakter(_t, _p, "buka", _e)
        SCENES[f"{_t}_{_pe}_kedip"] = scene_karakter(_t, _p, "tutup", _e)

# ---------------------------------------------------------------- episode nanas & barang viral (semua fiktif)
def mat_nanas():
    m = bpy.data.materials.new("KulitNanas")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = 0.55
    vor = nt.nodes.new("ShaderNodeTexVoronoi")
    vor.feature = "DISTANCE_TO_EDGE"
    vor.inputs["Scale"].default_value = 55.0
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (1.0, 1.0, 0.75)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], vor.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (0.22, 0.1, 0.02, 1)
    ramp.color_ramp.elements[1].position = 0.12
    ramp.color_ramp.elements[1].color = (0.95, 0.55, 0.06, 1)
    nt.links.new(vor.outputs["Distance"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.6
    nt.links.new(vor.outputs["Distance"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def nanas(loc=(0, 0, 0), s=1.0, wajah=None):
    """Nanas gaya mainan: badan bersisik + mahkota daun yang 'berdiri'. wajah: None | 'sombong' | 'sedih'."""
    x, y, z = loc
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.09 * s, location=(x, y, z + 0.115 * s), segments=48, ring_count=24)
    b = bpy.context.active_object
    b.scale = (1, 1, 1.32)
    b.data.materials.append(mat_nanas())
    bpy.ops.object.shade_smooth()
    daun = mat("DaunNanas", (0.04, 0.32, 0.1, 1), 0.55)
    daun2 = mat("DaunNanas2", (0.1, 0.45, 0.14, 1), 0.55)
    for ring, (n, tilt, h) in enumerate(((9, 38, 0.17), (7, 20, 0.2), (4, 6, 0.22))):
        for i in range(n):
            a = 2 * math.pi * i / n + ring * 0.4
            bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.022 * s, radius2=0, depth=h * s, location=(0, 0, 0))
            c = bpy.context.active_object
            c.scale = (1, 0.3, 1)
            c.data.materials.append(daun if (i + ring) % 2 else daun2)
            c.rotation_euler = (math.radians(tilt), 0, a)
            r = 0.02 * s * (2 - ring) * 0.6
            c.location = (x + math.sin(a) * -r * 0, y, z + 0.23 * s + h * s * 0.42)
            # condong keluar mengikuti sudut
            c.location = (x - math.sin(a) * math.sin(math.radians(tilt)) * h * s * 0.45 * -1,
                          y + math.cos(a) * math.sin(math.radians(tilt)) * h * s * 0.45 * -1,
                          z + 0.225 * s + math.cos(math.radians(tilt)) * h * s * 0.45)
    if wajah:
        hitam = mat("MataNanas", (0.01, 0.01, 0.01, 1), 0.2)
        for sx in (-1, 1):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.012 * s, location=(x + sx * 0.03 * s, y - 0.087 * s, z + 0.14 * s))
            m = bpy.context.active_object
            m.scale = (1, 0.5, 0.55 if wajah == "sombong" else 1.2)
            m.data.materials.append(hitam)
        import bmesh
        bpy.ops.mesh.primitive_torus_add(major_radius=0.02 * s, minor_radius=0.005 * s, location=(x, y - 0.09 * s, z + 0.105 * s), rotation=(math.pi / 2, 0, 0))
        o = bpy.context.active_object
        bm = bmesh.new(); bm.from_mesh(o.data)
        atas = wajah == "sedih"
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if (v.co.y < -0.001 if atas else v.co.y > 0.001)], context="VERTS")
        bm.to_mesh(o.data); bm.free()
        o.data.materials.append(hitam)
    return b


def meja_pesta(loc=(0, 0, 0), dengan_nanas=True):
    x, y, z = loc
    kain = mat("TaplakPutih", (0.95, 0.94, 0.9, 1), 0.8)
    box("Taplak", (1.3, 0.56, 0.4), (x, y, z + 0.22), kain, bevel=0.02)
    box("Renda", (1.32, 0.58, 0.03), (x, y, z + 0.04), mat("RendaEmas", (0.9, 0.62, 0.15, 1), 0.4, metal=0.6), bevel=0.01)
    perak = mat("Perak", (0.85, 0.86, 0.88, 1), 0.2, metal=1.0)
    emas = mat("EmasMeja", (0.95, 0.66, 0.14, 1), 0.3, metal=0.9)
    cyl("Nampan", 0.16, 0.015, (x, y, z + 0.43), perak, verts=48, bevel=0.005)
    cyl("KakiNampan", 0.04, 0.06, (x, y, z + 0.45), perak, verts=24)
    cyl("Nampan2", 0.12, 0.012, (x, y, z + 0.485), perak, verts=48, bevel=0.004)
    if dengan_nanas:
        nanas((x, y, z + 0.49), s=1.05)
    for sx in (-1, 1):
        cx = x + sx * 0.42
        cyl("Kandil", 0.05, 0.012, (cx, y, z + 0.425), emas, verts=24)
        cyl("TiangKandil", 0.012, 0.22, (cx, y, z + 0.53), emas, verts=16)
        for dx in (-0.06, 0, 0.06):
            cyl("Lilin", 0.011, 0.08, (cx + dx, y, z + 0.68), mat("Lilin", (0.97, 0.95, 0.88, 1), 0.5), verts=12)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.009, location=(cx + dx, y, z + 0.73))
            api = bpy.context.active_object
            api.scale = (1, 1, 1.8)
            ma = bpy.data.materials.new("Api")
            ma.use_nodes = True
            em = ma.node_tree.nodes.new("ShaderNodeEmission")
            em.inputs["Color"].default_value = (1, 0.6, 0.15, 1)
            em.inputs["Strength"].default_value = 18
            ma.node_tree.links.new(em.outputs["Emission"], ma.node_tree.nodes["Material Output"].inputs["Surface"])
            api.data.materials.append(ma)
        box("BatangKandil", (0.14, 0.012, 0.012), (cx, y, z + 0.64), emas, bevel=0.004)
        for gx in (0.2, 0.6):
            gg = x + sx * gx
            cyl("KakiGelas", 0.018, 0.005, (gg, y - 0.12, z + 0.423), perak, verts=16)
            cyl("BatangGelas", 0.004, 0.05, (gg, y - 0.12, z + 0.45), perak, verts=8)
            cyl("MangkukGelas", 0.02, 0.04, (gg, y - 0.12, z + 0.495), mat("Anggur", (0.35, 0.02, 0.05, 1), 0.1), verts=16)


def latar_istana(loc_meja=True):
    sc = bpy.context.scene
    sc.render.film_transparent = False
    krem = mat("DindingIstana", (0.85, 0.74, 0.58, 1), 0.8, noise=0.03)
    emas = mat("ListEmasIstana", (0.85, 0.58, 0.14, 1), 0.35, metal=0.8)
    box("Dinding", (8, 0.05, 4), (0, 1.3, 2), krem, bevel=0)
    for i in range(-3, 4):
        box("Panel", (0.62, 0.02, 1.1), (i * 0.85, 1.27, 0.9), mat("PanelIstana", (0.78, 0.66, 0.5, 1), 0.7), bevel=0.01)
        for dz in (0.35, 1.45):
            box("ListPanel", (0.66, 0.025, 0.025), (i * 0.85, 1.26, dz), emas, bevel=0)
        for dx in (-0.32, 0.32):
            box("ListPanelV", (0.025, 0.025, 1.12), (i * 0.85 + dx, 1.26, 0.9), emas, bevel=0)
    # jendela tinggi bertirai
    box("Jendela", (0.7, 0.02, 1.3), (0, 1.26, 1.25), mat("LangitSore", (0.55, 0.65, 0.8, 1), 0.2), bevel=0)
    for dx in (-0.48, 0.48):
        box("Tirai", (0.28, 0.06, 1.6), (dx, 1.2, 1.2), mat("TiraiMerah", (0.4, 0.02, 0.04, 1), 0.8, noise=0.1, scale=12), bevel=0.04)
    box("Lantai", (8, 8, 0.02), (0, 0, -0.01), mat("Marmer", (0.85, 0.83, 0.78, 1), 0.25, noise=0.06, scale=4), bevel=0)
    for i in range(-10, 11):
        for j in range(-6, 6):
            if (i + j) % 2 == 0:
                box("TegelGelap", (0.3, 0.3, 0.002), (i * 0.3, j * 0.3, 0.001), mat("MarmerGelap", (0.25, 0.2, 0.18, 1), 0.25), bevel=0)
    # lampu gantung
    cyl("RantaiLampu", 0.006, 0.6, (0, 0.4, 2.15), emas, verts=8)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.22, minor_radius=0.015, location=(0, 0.4, 1.85))
    bpy.context.active_object.data.materials.append(emas)
    for k in range(8):
        a = 2 * math.pi * k / 8
        cyl("LilinLampu", 0.01, 0.07, (math.cos(a) * 0.22, 0.4 + math.sin(a) * 0.22, 1.9), mat("Lilin", (0.97, 0.95, 0.88, 1), 0.5), verts=8)
    if loc_meja:
        meja_pesta((0, 0.3, 0))
    bpy.ops.object.light_add(type="POINT", location=(0, 0.3, 1.3))
    pt = bpy.context.active_object
    pt.data.energy = 60
    pt.data.color = (1, 0.8, 0.55)
    lights(target=(0, 0.3, 0.6), strength=0.75)
    w = bpy.data.worlds["Dunia"]
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.3


def scene_latar_istana(res):
    latar_istana(True)
    c = camera((0.0, -2.9, 0.95), (0.0, 0.5, 0.8), lens=30)
    c.data.dof.use_dof = True
    c.data.dof.focus_distance = 2.9
    c.data.dof.aperture_fstop = 3.5
    return (int(res), int(res * 16 / 9))


def scene_meja_nanas(res):
    """Close-up: nanas di atas nampan perak di meja pesta (latar istana kabur)."""
    latar_istana(True)
    c = camera((0.25, -1.05, 0.78), (0.0, 0.3, 0.6), lens=55)
    c.data.dof.use_dof = True
    c.data.dof.focus_distance = 1.3
    c.data.dof.aperture_fstop = 1.8
    return (int(res), int(res * 16 / 9))


def scene_nanas(res):
    nanas((0, 0, 0))
    lights(target=(0, 0, 0.2), strength=0.7)
    camera((0.0, -0.95, 0.36), (0, 0, 0.2), lens=50)
    return (res, res)


def scene_nanas_sombong(res):
    nanas((0, 0, 0), wajah="sombong")
    lights(target=(0, 0, 0.2), strength=0.7)
    camera((0.0, -0.95, 0.36), (0, 0, 0.2), lens=50)
    return (res, res)


def scene_nanas_sedih(res):
    nanas((0, 0, 0), wajah="sedih")
    lights(target=(0, 0, 0.2), strength=0.7)
    camera((0.0, -0.95, 0.36), (0, 0, 0.2), lens=50)
    return (res, res)


def irisan_nanas(loc, rot=0.0):
    x, y, z = loc
    o = cyl("Irisan", 0.035, 0.012, (x, y, z), mat("DagingNanas", (1.0, 0.78, 0.15, 1), 0.4), verts=24, rot=(math.pi / 2, 0, rot))
    return o


def gerobak_rujak(loc=(0, 0, 0)):
    x, y, z = loc
    kayu = mat("KayuGerobak", (0.55, 0.3, 0.12, 1), 0.7, noise=0.15, scale=20)
    biru = mat("CatGerobak", (0.05, 0.4, 0.6, 1), 0.45)
    box("BadanGerobak", (0.9, 0.42, 0.36), (x, y, z + 0.38), biru, bevel=0.01)
    box("ListKayu", (0.92, 0.44, 0.04), (x, y, z + 0.58), kayu, bevel=0.005)
    kaca = mat("KacaEtalase", (0.85, 0.95, 1.0, 1), 0.02)
    kaca.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight" if "Transmission Weight" in kaca.node_tree.nodes["Principled BSDF"].inputs else "Transmission"].default_value = 0.92
    box("Etalase", (0.84, 0.36, 0.3), (x, y, z + 0.75), kaca, bevel=0.005)
    for k in range(4):
        box("RangkaEtalase", (0.012, 0.012, 0.3), (x + (-0.42 if k % 2 else 0.42), y + (-0.18 if k < 2 else 0.18), z + 0.75), kayu, bevel=0)
    box("AtapEtalase", (0.88, 0.4, 0.02), (x, y, z + 0.91), kayu, bevel=0.005)
    # isi: nanas utuh, irisan, mangkuk sambal
    nanas((x - 0.25, y + 0.02, z + 0.6), s=0.75)
    for i in range(7):
        irisan_nanas((x + 0.02 + (i % 4) * 0.06, y - 0.05 + (i // 4) * 0.08, z + 0.618), rot=0.2 * i)
    cyl("Mangkuk", 0.07, 0.05, (x + 0.3, y + 0.05, z + 0.625), mat("Cobek", (0.2, 0.18, 0.17, 1), 0.8), verts=24)
    cyl("Sambal", 0.06, 0.01, (x + 0.3, y + 0.05, z + 0.652), mat("SambalKacang", (0.42, 0.18, 0.06, 1), 0.6), verts=24)
    # papan RUJAK
    box("TiangPapan", (0.02, 0.02, 0.2), (x, y + 0.12, z + 1.01), kayu, bevel=0)
    box("Papan", (0.5, 0.02, 0.14), (x, y + 0.1, z + 1.2), mat("PapanKuning", (0.98, 0.78, 0.1, 1), 0.5), bevel=0.01)
    text("RUJAK", 0.085, (x, y + 0.088, z + 1.2), material=mat("TeksMerah", (0.6, 0.03, 0.02, 1), 0.5))
    roda((x - 0.3, y - 0.23, z + 0.11), r=0.11)
    roda((x + 0.3, y - 0.23, z + 0.11), r=0.11)
    box("KakiGerobak", (0.03, 0.03, 0.2), (x + 0.4, y + 0.15, z + 0.1), kayu, bevel=0)


def scene_gerobak_rujak(res):
    gerobak_rujak()
    lights(target=(0, 0, 0.55), strength=0.8)
    camera((0.55, -2.4, 1.0), (0, 0, 0.6), lens=45)
    return (res, res)


def dus_viral(loc, rot=0.0, label=True):
    x, y, z = loc
    d = box("DusViral", (0.26, 0.2, 0.18), (x, y, z + 0.09), mat("KardusViral", KARDUS, 0.85, 0.12, 60), bevel=0.005, rot=(0, 0, rot))
    box("Lakban", (0.262, 0.04, 0.003), (x, y, z + 0.181), mat("Lakban", (0.75, 0.6, 0.35, 1), 0.3), bevel=0, rot=(0, 0, rot))
    if label:
        o = box("LabelViral", (0.15, 0.002, 0.07), (0, 0, 0), mat("LabelPink", (0.95, 0.15, 0.45, 1), 0.5), bevel=0)
        o.location = (x, y - 0.101, z + 0.095)
        t = text("VIRAL!", 0.04, (x, y - 0.103, z + 0.095), material=mat("TeksPutih", (0.97, 0.97, 0.95, 1), 0.5))
    return d


def produk_viral(loc=(0, 0, 0)):
    """Barang viral generik: kotak pink mengilap berbintang (tanpa merek)."""
    x, y, z = loc
    pink = mat("KotakViral", (0.95, 0.2, 0.5, 1), 0.25)
    box("KotakProduk", (0.16, 0.08, 0.22), (x, y, z + 0.11), pink, bevel=0.012)
    box("PitaProduk", (0.165, 0.082, 0.025), (x, y, z + 0.16), mat("PitaKuning", (1.0, 0.82, 0.1, 1), 0.3), bevel=0.004)
    text("VIRAL", 0.038, (x, y - 0.042, z + 0.09), material=mat("TeksPutih", (0.97, 0.97, 0.95, 1), 0.5))
    emas = mat("Bintang", (1.0, 0.8, 0.1, 1), 0.3, metal=0.5)
    for k, (dx, dz, sz) in enumerate(((-0.12, 0.26, 0.03), (0.13, 0.2, 0.022), (0.1, 0.3, 0.018))):
        bpy.ops.mesh.primitive_circle_add(vertices=10, radius=sz, fill_type="TRIFAN", location=(x + dx, y, z + dz), rotation=(math.pi / 2, 0, 0))
        st = bpy.context.active_object
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.object.mode_set(mode="OBJECT")
        for i, v in enumerate(st.data.vertices):
            if i % 2 == 1:
                v.co *= 0.45
        st.modifiers.new("tebal", "SOLIDIFY").thickness = 0.008
        st.data.materials.append(emas)


def scene_produk_viral(res):
    produk_viral()
    lights(target=(0, 0, 0.15), strength=0.7)
    camera((0.15, -0.95, 0.32), (0, 0, 0.15), lens=50)
    return (res, res)


def gudang_museum():
    """30 kardus barang viral menumpuk + tali pembatas & papan 'MUSEUM BARANG VIRAL'."""
    sc = bpy.context.scene
    sc.render.film_transparent = False
    box("Lantai", (8, 8, 0.02), (0, 0, -0.01), mat("LantaiGudang", (0.45, 0.45, 0.43, 1), 0.7, noise=0.1, scale=6), bevel=0)
    box("Dinding", (8, 0.05, 4), (0, 1.1, 2), mat("DindingGudang", (0.62, 0.6, 0.55, 1), 0.85, noise=0.05), bevel=0)
    n = 0
    for lay in range(3):
        for row in range(2):
            for col in range(5 - (1 if lay == 2 else 0)):
                if n >= 30:
                    break
                xx = (col - (4 - (1 if lay == 2 else 0)) / 2) * 0.27
                dus_viral((xx, 0.55 + row * 0.22, lay * 0.182), rot=math.radians(((n * 13) % 7) - 3), label=(row == 0))
                n += 1
    # sisa ditumpuk di samping supaya tepat 30
    k = 0
    while n < 30:
        dus_viral((0.85, 0.5 + (k % 2) * 0.22, (k // 2) * 0.182), rot=math.radians(5 * (k % 3) - 5), label=(k % 2 == 0))
        n += 1; k += 1
    emas = mat("TiangEmas", (0.95, 0.66, 0.14, 1), 0.3, metal=0.9)
    merah = mat("TaliMerah", (0.55, 0.02, 0.04, 1), 0.6)
    xs = (-0.8, -0.27, 0.27, 0.8)
    for xx in xs:
        cyl("Tiang", 0.015, 0.36, (xx, 0.0, 0.18), emas, verts=16)
        cyl("AlasTiang", 0.05, 0.015, (xx, 0.0, 0.008), emas, verts=24)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.022, location=(xx, 0, 0.37))
        bpy.context.active_object.data.materials.append(emas)
    for a, b in zip(xs, xs[1:]):
        crv = bpy.data.curves.new("Tali", "CURVE")
        crv.dimensions = "3D"
        crv.bevel_depth = 0.01
        sp = crv.splines.new("BEZIER")
        sp.bezier_points.add(2)
        for i, (px, pz) in enumerate(((a, 0.34), ((a + b) / 2, 0.26), (b, 0.34))):
            bp = sp.bezier_points[i]
            bp.co = (px, 0, pz)
            bp.handle_left_type = bp.handle_right_type = "AUTO"
        ob = bpy.data.objects.new("Tali", crv)
        bpy.context.collection.objects.link(ob)
        ob.data.materials.append(merah)
    # papan museum
    box("TiangPapanMuseum", (0.02, 0.02, 0.5), (-0.95, -0.05, 0.25), emas, bevel=0)
    pp = box("PapanMuseum", (0.42, 0.02, 0.22), (0, 0, 0), mat("PapanHitam", (0.03, 0.03, 0.035, 1), 0.4), bevel=0.01)
    pp.location = (-0.95, -0.06, 0.6)
    putih = mat("TeksEmas", (0.95, 0.75, 0.3, 1), 0.4, metal=0.5)
    text("MUSEUM", 0.055, (-0.95, -0.072, 0.645), material=putih)
    text("BARANG VIRAL", 0.042, (-0.95, -0.072, 0.575), material=putih)
    bpy.ops.object.light_add(type="SPOT", location=(0, -0.6, 2.0))
    sp = bpy.context.active_object
    sp.data.energy = 250
    sp.data.spot_size = math.radians(70)
    d = Vector((0, 0.5, 0.3)) - sp.location
    sp.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    lights(target=(0, 0.5, 0.4), strength=0.45)
    w = bpy.data.worlds["Dunia"]
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.15


def scene_gudang_museum(res):
    gudang_museum()
    c = camera((0.25, -2.6, 0.75), (0.0, 0.45, 0.5), lens=30)
    c.data.dof.use_dof = True
    c.data.dof.focus_distance = 2.8
    c.data.dof.aperture_fstop = 4
    return (int(res), int(res * 16 / 9))


def scene_latar_toko(res):
    """Interior toko fiktif 'TOKO LARIS' + tumpukan barang viral di rak."""
    sc = bpy.context.scene
    sc.render.film_transparent = False
    dinding = mat("DindingToko", (0.92, 0.85, 0.7, 1), 0.9, noise=0.03)
    box("Lantai", (6, 6, 0.02), (0, 0, -0.01), mat("LantaiTegel", (0.6, 0.58, 0.54, 1), 0.5), bevel=0)
    box("Dinding", (6, 0.05, 3), (0, 1.0, 1.5), dinding, bevel=0)
    rak((-0.75, 0.88, 0), W=0.7, D=0.16, H=0.9)
    rak((0.75, 0.88, 0), W=0.7, D=0.16, H=0.9)
    box("Papan", (0.7, 0.02, 0.14), (0, 0.96, 1.05), mat("PapanMerah", (0.55, 0.05, 0.04, 1), 0.5), bevel=0.01)
    text("TOKO LARIS", 0.075, (0, 0.945, 1.05), material=mat("TeksPutih", (0.95, 0.95, 0.92, 1), 0.5))
    for i in range(5):
        produk_viral((-0.2 + i * 0.1, 0.6, 0.45))
    box("Meja", (0.8, 0.35, 0.45), (0, 0.6, 0.225), mat("MejaKasir", (0.45, 0.26, 0.12, 1), 0.6), bevel=0.01)
    lights(target=(0, 0.6, 0.6), strength=0.8)
    c = camera((0.0, -2.6, 0.85), (0.0, 0.5, 0.75), lens=32)
    c.data.dof.use_dof = True
    c.data.dof.focus_distance = 2.2
    c.data.dof.aperture_fstop = 2.8
    return (int(res), int(res * 16 / 9))


SCENES.update({
    "latar_istana": scene_latar_istana, "meja_nanas": scene_meja_nanas, "nanas": scene_nanas,
    "nanas_sombong": scene_nanas_sombong, "nanas_sedih": scene_nanas_sedih, "gerobak_rujak": scene_gerobak_rujak,
    "produk_viral": scene_produk_viral, "gudang_museum": scene_gudang_museum, "latar_toko": scene_latar_toko,
})
for _t, _poses in {
    "bangsawan": ["pamer_senyum", "tunjuk_marah", "kaget_kaget", "berdiri_senyum"],
    "nyonya": ["berdiri_senyum", "kaget_kaget"],
    "tamu": ["pisau_senyum", "kaget_kaget"],
    "abang": ["berdiri_senyum", "nanas_senyum"],
    "juragan": ["tunjuk_senyum", "bingung_sedih", "kaget_kaget", "hp_mikir", "hp_senyum", "berdiri_senyum", "kertas_sedih"],
    "juragan_kacamata": ["pamer_senyum", "lipat_senyum"],
}.items():
    for _pe in _poses:
        _p, _e = _pe.rsplit("_", 1)
        SCENES[f"{_t}_{_pe}"] = scene_karakter(_t, _p, "buka", _e)
        SCENES[f"{_t}_{_pe}_kedip"] = scene_karakter(_t, _p, "tutup", _e)



# ================================================================ Episode Knocker-Upper (Des 2026) — semua fiktif
TOKOH.update({
    "knocker": dict(baju=(0.25, 0.17, 0.11, 1), celana=(0.13, 0.12, 0.12, 1), kulit=(0.82, 0.6, 0.47, 1), rambut="pendek",
                    celemek=False, topi=(0.22, 0.2, 0.18, 1), kumis=True, syal=(0.62, 0.08, 0.06, 1)),
    "buruh": dict(baju=(0.42, 0.44, 0.46, 1), celana=(0.18, 0.15, 0.12, 1), kulit=(0.8, 0.58, 0.45, 1), rambut="pendek",
                  celemek=False, topi=(0.15, 0.15, 0.17, 1)),
    "penidur": dict(baju=(0.9, 0.88, 0.8, 1), celana=(0.9, 0.88, 0.8, 1), kulit=(0.82, 0.6, 0.47, 1), rambut="pendek",
                    celemek=False, topi_tidur=(0.2, 0.3, 0.6, 1)),
})

_karakter_asli = karakter3d


def karakter3d(tokoh="pemilik", pose="berdiri", mata="buka", ekspresi=None):  # noqa: F811 — tambah syal & topi tidur
    _karakter_asli(tokoh, pose, mata, ekspresi)
    g = TOKOH[tokoh]
    if g.get("syal"):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.085, minor_radius=0.03, location=(0, -0.005, 0.67))
        sy = bpy.context.active_object
        sy.scale = (1, 0.85, 0.7)
        sy.data.materials.append(mat("Syal", g["syal"], 0.8, noise=0.1, scale=40))
        ek = box("EkorSyal", (0.06, 0.02, 0.18), (0.05, -0.1, 0.58), mat("Syal", g["syal"], 0.8), bevel=0.01)
        ek.rotation_euler = (0, math.radians(-10), 0)
    if g.get("topi_tidur"):
        bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=0.13, radius2=0.01, depth=0.3, location=(0, 0.02, 0.98))
        tt = bpy.context.active_object
        tt.rotation_euler = (math.radians(-20), math.radians(-35), 0)
        tt.location = (0.06, 0.04, 0.98)
        tt.data.materials.append(mat("TopiTidur", g["topi_tidur"], 0.8))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03, location=(0.17, 0.08, 1.07))
        bpy.context.active_object.data.materials.append(mat("BolaTopi", (0.95, 0.95, 0.92, 1), 0.8))


def buku_utang(loc=(0, 0, 0), s=1.0):
    """Buku utang lusuh: sampul cokelat bernoda, tanpa tulisan (identitasnya sudah hilang), kertas menguning, selotip."""
    x, y, z = loc
    obj = []
    sampul = mat("SampulLusuh", (0.32, 0.18, 0.09, 1), 0.9, noise=0.35, scale=18)
    kertas = mat("KertasKuning", (0.86, 0.78, 0.58, 1), 0.85, noise=0.1, scale=30)
    obj.append(box("Sampul", (0.2 * s, 0.03 * s, 0.27 * s), (x, y, z), sampul, bevel=0.01 * s))
    obj.append(box("Halaman", (0.19 * s, 0.024 * s, 0.26 * s), (x + 0.006 * s, y, z), kertas, bevel=0.002))
    obj.append(box("SampulDepan", (0.205 * s, 0.006 * s, 0.275 * s), (x, y - 0.016 * s, z), sampul, bevel=0.004))
    # noda & sobekan & selotip
    for dx, dz, r in ((-0.04, 0.06, 0.03), (0.05, -0.07, 0.022)):
        c = cyl("Noda", r * s, 0.002, (x + dx * s, y - 0.0195 * s, z + dz * s), mat("Noda", (0.2, 0.11, 0.05, 1), 0.9), rot=(math.pi / 2, 0, 0))
        obj.append(c)
    st = box("Selotip", (0.05 * s, 0.003 * s, 0.25 * s), (x - 0.08 * s, y - 0.02 * s, z), mat("Selotip", (0.85, 0.82, 0.7, 1), 0.3), bevel=0)
    st.rotation_euler = (0, math.radians(4), 0)
    obj.append(st)
    for k in range(4):
        obj.append(box("KertasMencuat", (0.04 * s, 0.002, 0.012 * s), (x + 0.1 * s, y + (k - 1.5) * 0.004 * s, z + (0.08 - k * 0.05) * s), kertas, bevel=0))
    return obj


def jam_weker(loc=(0, 0, 0), s=1.0, wajah=None, jam=(6, 0)):
    """Jam weker dua lonceng (gaya mainan). wajah: None | 'sombong'."""
    x, y, z = loc
    merah = mat("BadanWeker", (0.75, 0.06, 0.05, 1), 0.3, metal=0.2)
    krom = mat("Krom", (0.82, 0.83, 0.86, 1), 0.15, metal=1.0)
    putih = mat("MukaWeker", (0.97, 0.96, 0.92, 1), 0.4)
    hitam = mat("JarumWeker", (0.03, 0.03, 0.03, 1), 0.3)
    zc = z + 0.17 * s
    cyl("Badan", 0.14 * s, 0.08 * s, (x, y, zc), merah, rot=(math.pi / 2, 0, 0), verts=48, bevel=0.01 * s)
    cyl("Muka", 0.118 * s, 0.004 * s, (x, y - 0.041 * s, zc), putih, rot=(math.pi / 2, 0, 0), verts=48)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.124 * s, minor_radius=0.009 * s, location=(x, y - 0.042 * s, zc), rotation=(math.pi / 2, 0, 0))
    bpy.context.active_object.data.materials.append(krom)
    for k in range(12):
        a = 2 * math.pi * k / 12
        box("Angka", (0.008 * s, 0.003 * s, 0.022 * s if k % 3 == 0 else 0.012 * s), (x + math.sin(a) * 0.098 * s, y - 0.045 * s, zc + math.cos(a) * 0.098 * s), hitam, bevel=0, rot=(0, a, 0))
    hh, mm = jam
    for panjang, sudut, tebal in ((0.06, (hh % 12 + mm / 60) / 12, 0.012), (0.088, mm / 60, 0.008)):
        a = 2 * math.pi * sudut
        box("Jarum", (tebal * s, 0.003 * s, panjang * s), (x + math.sin(a) * panjang * s / 2, y - 0.048 * s, zc + math.cos(a) * panjang * s / 2), hitam, bevel=0, rot=(0, a, 0))
    cyl("Poros", 0.01 * s, 0.01 * s, (x, y - 0.05 * s, zc), krom, rot=(math.pi / 2, 0, 0), verts=16)
    for sx in (-1, 1):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.07 * s, location=(x + sx * 0.095 * s, y, zc + 0.14 * s), segments=32, ring_count=16)
        lc = bpy.context.active_object
        lc.scale = (1, 1, 0.75)
        lc.rotation_euler = (0, math.radians(sx * 28), 0)
        lc.data.materials.append(krom)
        bpy.ops.object.shade_smooth()
        k = cyl("Kaki", 0.013 * s, 0.07 * s, (x + sx * 0.085 * s, y, z + 0.035 * s), krom, verts=12)
        k.rotation_euler = (0, math.radians(sx * 20), 0)
    box("Pemukul", (0.012 * s, 0.012 * s, 0.07 * s), (x, y, zc + 0.165 * s), krom, bevel=0.004)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.05 * s, minor_radius=0.008 * s, location=(x, y + 0.01 * s, zc + 0.17 * s))
    pg = bpy.context.active_object
    pg.data.materials.append(krom)
    if wajah:
        for sx in (-1, 1):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.016 * s, location=(x + sx * 0.04 * s, y - 0.05 * s, zc + 0.02 * s))
            m = bpy.context.active_object
            m.scale = (1, 0.4, 0.5)
            m.data.materials.append(hitam)
        import bmesh
        bpy.ops.mesh.primitive_torus_add(major_radius=0.035 * s, minor_radius=0.006 * s, location=(x + 0.008 * s, y - 0.05 * s, zc - 0.03 * s), rotation=(math.pi / 2, 0, 0))
        o = bpy.context.active_object
        bm = bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > 0.001], context="VERTS")
        bm.to_mesh(o.data); bm.free()
        o.data.materials.append(hitam)


def rumah_bata(x, lebar=0.9, tinggi=1.5, y=0.6, terang=(1, 0), warna=(0.45, 0.18, 0.12, 1)):
    """Rumah bata dua lantai berjajar (Inggris abad ke-19)."""
    bata = mat(f"Bata{warna[0]:.2f}", warna, 0.9, noise=0.25, scale=55)
    box("Rumah", (lebar, 0.4, tinggi), (x, y + 0.2, tinggi / 2), bata, bevel=0.005)
    box("ListAtap", (lebar + 0.04, 0.44, 0.04), (x, y + 0.2, tinggi), mat("ListBatu", (0.55, 0.52, 0.48, 1), 0.8), bevel=0.004)
    atap = mat("AtapSlate", (0.16, 0.17, 0.2, 1), 0.7)
    box("Atap", (lebar + 0.02, 0.36, 0.1), (x, y + 0.22, tinggi + 0.07), atap, bevel=0)
    box("Cerobong", (0.12, 0.12, 0.35), (x + lebar * 0.3, y + 0.35, tinggi + 0.3), bata, bevel=0.004)
    for k in range(3):
        cyl("PotCerobong", 0.022, 0.07, (x + lebar * 0.3 - 0.035 + k * 0.035, y + 0.35, tinggi + 0.5), mat("PotTanah", (0.55, 0.3, 0.18, 1), 0.7), verts=12)
    kayu = mat("KusenPutih", (0.86, 0.84, 0.78, 1), 0.6)
    pintu = mat("PintuHijau", (0.06, 0.2, 0.14, 1), 0.5)
    box("Pintu", (0.2, 0.02, 0.42), (x - lebar * 0.25, y - 0.005, 0.21), pintu, bevel=0.004)
    box("Tangga", (0.26, 0.08, 0.04), (x - lebar * 0.25, y - 0.04, 0.02), mat("TanggaBatu", (0.5, 0.48, 0.45, 1), 0.8), bevel=0.002)
    for lantai, (zj, nyala) in enumerate(((0.32, terang[0]), (1.02, terang[1]))):
        for j, dx in enumerate((0.12, 0.32) if lantai == 0 else (-0.25, 0.2)):
            if lantai == 0 and j == 1:
                continue
            kaca = mat("KacaTerang" if (nyala and j == 0) else "KacaGelap", (1.0, 0.72, 0.3, 1) if (nyala and j == 0) else (0.05, 0.08, 0.16, 1), 0.2)
            box("Kusen", (0.27, 0.025, 0.4), (x + dx * lebar, y - 0.005, zj), kayu, bevel=0.004)
            kc = box("Kaca", (0.22, 0.02, 0.35), (x + dx * lebar, y - 0.012, zj), kaca, bevel=0)
            if nyala and j == 0:
                em = kc.data.materials[0]
                bsdf = em.node_tree.nodes.get("Principled BSDF")
                if bsdf is not None:
                    bsdf.inputs["Emission Color" if "Emission Color" in bsdf.inputs else "Emission"].default_value = (1.0, 0.65, 0.25, 1)
                    bsdf.inputs["Emission Strength"].default_value = 3.0
            box("Palang", (0.22, 0.026, 0.012), (x + dx * lebar, y - 0.014, zj), kayu, bevel=0)
            box("PalangV", (0.012, 0.026, 0.35), (x + dx * lebar, y - 0.014, zj), kayu, bevel=0)
            box("Ambang", (0.3, 0.06, 0.025), (x + dx * lebar, y - 0.03, zj - 0.2), kayu, bevel=0.003)


def lampu_gas(loc):
    x, y, z = loc
    besi = mat("BesiHitam", (0.03, 0.035, 0.04, 1), 0.4, metal=0.6)
    cyl("TiangLampu", 0.02, 1.25, (x, y, z + 0.625), besi, verts=12)
    cyl("KakiLampu", 0.045, 0.12, (x, y, z + 0.06), besi, verts=12)
    box("Lentera", (0.13, 0.13, 0.17), (x, y, z + 1.33), mat("KacaLentera", (1.0, 0.85, 0.5, 1), 0.2), bevel=0.01)
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.12, radius2=0.01, depth=0.1, location=(x, y, z + 1.47), rotation=(0, 0, math.pi / 4))
    bpy.context.active_object.data.materials.append(besi)
    bpy.ops.object.light_add(type="POINT", location=(x, y - 0.1, z + 1.33))
    l = bpy.context.active_object
    l.data.energy = 45
    l.data.color = (1.0, 0.7, 0.35)
    l.data.shadow_soft_size = 0.08


def jalan_inggris(fajar=False):
    sc = bpy.context.scene
    sc.render.film_transparent = False
    w = bpy.data.worlds["Dunia"]
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.35, 0.3, 0.45, 1) if fajar else (0.03, 0.05, 0.12, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.6 if fajar else 0.35
    box("Langit", (14, 0.05, 6), (0, 4.0, 3), mat("LangitMalam", (0.6, 0.45, 0.55, 1) if fajar else (0.04, 0.07, 0.18, 1), 1.0), bevel=0)
    if not fajar:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.18, location=(1.1, 3.9, 2.6))
        bl = bpy.context.active_object
        mb = mat("Bulan", (0.95, 0.93, 0.8, 1), 0.5)
        bsdf = mb.node_tree.nodes.get("Principled BSDF")
        bsdf.inputs["Emission Color" if "Emission Color" in bsdf.inputs else "Emission"].default_value = (0.95, 0.93, 0.8, 1)
        bsdf.inputs["Emission Strength"].default_value = 2.0
        bl.data.materials.append(mb)
    box("Jalan", (10, 6, 0.02), (0, 0, -0.01), mat("Batu", (0.18, 0.18, 0.2, 1), 0.85, noise=0.3, scale=25), bevel=0)
    box("Trotoar", (10, 0.35, 0.05), (0, 0.42, 0.0), mat("TrotoarBatu", (0.36, 0.35, 0.34, 1), 0.8, noise=0.15, scale=20), bevel=0)
    warna = [(0.45, 0.18, 0.12, 1), (0.38, 0.16, 0.12, 1), (0.5, 0.24, 0.15, 1), (0.42, 0.2, 0.14, 1)]
    for i, xx in enumerate((-1.85, -0.92, 0.0, 0.92, 1.85)):
        rumah_bata(xx, 0.9, 1.45 + (i % 2) * 0.1, y=0.6, terang=(i % 2, (i + 1) % 2 if i != 2 else 0), warna=warna[i % 4])
    lampu_gas((0.62, 0.35, 0.0))
    bpy.ops.object.light_add(type="SUN", location=(0, 0, 5))
    sun = bpy.context.active_object
    sun.data.energy = 1.2 if fajar else 0.35
    sun.data.color = (1.0, 0.75, 0.6) if fajar else (0.55, 0.65, 1.0)
    sun.rotation_euler = (math.radians(55), 0, math.radians(25))
    lights(target=(0, 0.6, 0.7), strength=0.35 if not fajar else 0.6)


def scene_jalan_inggris(res):
    jalan_inggris(False)
    c = camera((0.0, -3.4, 0.75), (0.0, 0.6, 0.95), lens=30)
    return (int(res), int(res * 16 / 9))


def scene_jendela_malam(res):  # close-up jendela lantai 2 (target ketukan)
    jalan_inggris(False)
    c = camera((0.25, -1.1, 0.9), (0.0, 0.6, 1.02), lens=32)
    return (int(res), int(res * 16 / 9))


def pabrik19():
    sc = bpy.context.scene
    sc.render.film_transparent = False
    w = bpy.data.worlds["Dunia"]
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.55, 0.45, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.6
    box("Langit", (14, 0.05, 6), (0, 4.0, 3), mat("LangitFajar", (0.85, 0.55, 0.42, 1), 1.0), bevel=0)
    bata = mat("BataPabrik", (0.42, 0.17, 0.11, 1), 0.9, noise=0.25, scale=50)
    box("Tanah", (12, 8, 0.02), (0, 0, -0.01), mat("TanahAbu", (0.3, 0.28, 0.26, 1), 0.9, noise=0.2, scale=15), bevel=0)
    box("Pabrik", (2.6, 0.8, 1.2), (0, 1.2, 0.6), bata, bevel=0.01)
    box("AtapPabrik", (2.66, 0.84, 0.08), (0, 1.2, 1.24), mat("AtapPabrik", (0.18, 0.18, 0.2, 1), 0.7), bevel=0.01)
    box("TulisanPapan", (1.0, 0.03, 0.16), (0, 0.78, 1.38), mat("PapanPabrik", (0.12, 0.1, 0.09, 1), 0.6), bevel=0.005)
    text("PABRIK TENUN", 0.07, (0, 0.76, 1.355), material=mat("TeksKrem", (0.92, 0.85, 0.65, 1), 0.5))
    for xx, h in ((-0.9, 2.4), (0.95, 2.0)):
        cyl("Cerobong", 0.12, h, (xx, 1.45, h / 2), bata, verts=24)
        for k in range(4):  # asap
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.13 + k * 0.05, location=(xx + k * 0.16, 1.5, h + 0.12 + k * 0.17))
            bpy.context.active_object.data.materials.append(mat("Asap", (0.45, 0.43, 0.42, 1), 1.0))
    for i in range(6):
        for z in (0.35, 0.85):
            box("JendelaPabrik", (0.22, 0.02, 0.3), (-1.05 + i * 0.42, 0.79, z), mat("KacaPabrik", (0.95, 0.75, 0.35, 1), 0.3), bevel=0)
    box("Gerbang", (0.5, 0.03, 0.55), (0, 0.78, 0.27), mat("GerbangBesi", (0.08, 0.08, 0.09, 1), 0.5, metal=0.5), bevel=0.005)
    # jam besar di fasad
    cyl("PapanJam", 0.2, 0.03, (0, 0.77, 1.0 + 0.0), mat("BatuJam", (0.6, 0.57, 0.52, 1), 0.8), rot=(math.pi / 2, 0, 0), verts=40)
    cyl("MukaJam", 0.16, 0.01, (0, 0.75, 1.0), mat("MukaJamBesar", (0.95, 0.93, 0.86, 1), 0.5), rot=(math.pi / 2, 0, 0), verts=40)
    hitam = mat("JarumBesar", (0.03, 0.03, 0.03, 1), 0.4)
    box("JarumJam", (0.016, 0.01, 0.09), (0.0, 0.742, 0.955), hitam, bevel=0)
    box("JarumMenit", (0.01, 0.01, 0.13), (0.0, 0.742, 1.065), hitam, bevel=0)
    bpy.ops.object.light_add(type="SUN", location=(0, 0, 5))
    sun = bpy.context.active_object
    sun.data.energy = 2.2
    sun.data.color = (1.0, 0.72, 0.52)
    sun.rotation_euler = (math.radians(60), 0, math.radians(-30))
    lights(target=(0, 1.0, 0.8), strength=0.5)


def scene_pabrik19(res):
    pabrik19()
    camera((0.0, -3.2, 0.7), (0.0, 1.0, 1.05), lens=28)
    return (int(res), int(res * 16 / 9))


def kamar_tidur(bangun=False):
    """Kamar sempit pekerja: dinding berkertas, jendela malam, ranjang, penidur di bawah selimut."""
    sc = bpy.context.scene
    sc.render.film_transparent = False
    w = bpy.data.worlds["Dunia"]
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.1, 0.12, 0.2, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.25
    box("Dinding", (6, 0.05, 3), (0, 1.0, 1.5), mat("KertasDinding", (0.42, 0.5, 0.45, 1), 0.85, noise=0.15, scale=30), bevel=0)
    for i in range(-8, 9):
        box("Garis", (0.02, 0.01, 3), (i * 0.18, 0.97, 1.5), mat("GarisDinding", (0.36, 0.44, 0.39, 1), 0.85), bevel=0)
    box("Lantai", (6, 6, 0.02), (0, 0, -0.01), mat("LantaiKayu", (0.35, 0.22, 0.12, 1), 0.6, noise=0.2, scale=12), bevel=0)
    # jendela
    box("KusenJendela", (0.62, 0.04, 0.72), (0.55, 0.96, 1.25), mat("KusenKayu", (0.45, 0.3, 0.16, 1), 0.6), bevel=0.01)
    box("KacaJendela", (0.54, 0.03, 0.64), (0.55, 0.955, 1.25), mat("MalamBiru", (0.05, 0.1, 0.25, 1), 0.2), bevel=0)
    box("PalangJendela", (0.54, 0.035, 0.02), (0.55, 0.95, 1.25), mat("KusenKayu", (0.45, 0.3, 0.16, 1), 0.6), bevel=0)
    box("PalangJendelaV", (0.02, 0.035, 0.64), (0.55, 0.95, 1.25), mat("KusenKayu", (0.45, 0.3, 0.16, 1), 0.6), bevel=0)
    # ranjang
    kayu = mat("RanjangKayu", (0.38, 0.22, 0.1, 1), 0.6)
    box("Ranjang", (1.0, 1.4, 0.3), (-0.2, 0.25, 0.15), kayu, bevel=0.02)
    box("Kasur", (0.94, 1.34, 0.12), (-0.2, 0.25, 0.36), mat("Kasur", (0.9, 0.88, 0.8, 1), 0.9), bevel=0.04)
    box("Sandaran", (1.0, 0.06, 0.7), (-0.2, 0.95, 0.35), kayu, bevel=0.02)
    # penidur: karakter dibuat lalu diputar telentang
    sebelum = set(bpy.data.objects)
    karakter3d("penidur", "kaget" if bangun else "berdiri", "buka" if bangun else "tutup", "kaget" if bangun else None)
    baru = [o for o in bpy.data.objects if o not in sebelum and o.parent is None]
    bpy.ops.object.empty_add(location=(0, 0, 0))
    induk = bpy.context.active_object
    for o in baru:
        o.parent = induk
    induk.rotation_euler = (math.radians(-90 + (35 if bangun else 0)), 0, 0)
    induk.location = (-0.2, -0.02 + (0.18 if bangun else 0), 0.46)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.2, location=(-0.2, 0.86, 0.47))
    bt = bpy.context.active_object
    bt.scale = (1.3, 0.55, 0.35)
    bt.data.materials.append(mat("Bantal", (0.97, 0.96, 0.92, 1), 0.9))
    sl = box("Selimut", (0.98, 0.95, 0.2 if not bangun else 0.14), (-0.2, 0.08, 0.5), mat("Selimut", (0.55, 0.14, 0.18, 1), 0.9, noise=0.1, scale=20), bevel=0.06)
    bpy.ops.object.light_add(type="AREA", location=(0.55, 0.7, 1.3))
    l = bpy.context.active_object
    l.data.energy = 25
    l.data.color = (0.55, 0.65, 1.0)
    l.data.size = 0.6
    lights(target=(-0.2, 0.5, 0.5), strength=0.55)


def scene_kamar_tidur(res):
    kamar_tidur(False)
    camera((0.6, -1.5, 1.9), (-0.2, 0.55, 0.45), lens=32)
    return (int(res), int(res * 16 / 9))


def scene_kamar_bangun(res):
    kamar_tidur(True)
    camera((0.6, -1.5, 1.9), (-0.2, 0.55, 0.45), lens=32)
    return (int(res), int(res * 16 / 9))


def _benda(fn, tinggi=0.2, jarak=1.0):
    def f(res):
        fn()
        lights(target=(0, 0, tinggi), strength=0.9)
        camera((0.18 * jarak, -1.0 * jarak, tinggi + 0.12 * jarak), (0, 0, tinggi), lens=50)
        return (res, res)
    return f


SCENES.update({
    "jalan_inggris": scene_jalan_inggris, "jendela_malam": scene_jendela_malam, "pabrik19": scene_pabrik19,
    "kamar_tidur": scene_kamar_tidur, "kamar_bangun": scene_kamar_bangun,
    "jam_weker": _benda(lambda: jam_weker((0, 0, 0)), 0.2, 1.0),
    "jam_weker_sombong": _benda(lambda: jam_weker((0, 0, 0), wajah="sombong", jam=(5, 0)), 0.2, 1.0),
    "buku_utang": _benda(lambda: buku_utang((0, 0, 0.14)), 0.14, 0.9),
})
for _t, _poses in {
    "knocker": ["galah_senyum", "sumpit_senyum", "berdiri_senyum", "bingung_sedih", "kaget_kaget", "kertas_sedih"],
    "buruh": ["kaget_kaget", "berdiri_sedih"],
    "juragan": ["lipat_senyum", "buku_senyum", "tunjuk_marah", "hp_senyum", "bingung_sedih", "kaget_kaget"],
}.items():
    for _pe in _poses:
        _p, _e = _pe.rsplit("_", 1)
        SCENES[f"{_t}_{_pe}"] = scene_karakter(_t, _p, "buka", _e)
        SCENES[f"{_t}_{_pe}_kedip"] = scene_karakter(_t, _p, "tutup", _e)



# ═══════════════════ Lapisan realistis (12 Des 2026, permintaan pemilik) ═══════════════════
# Urutan: warna dasar → tekstur prosedural (per jenis bahan) → shading (bump, kekasaran bervariasi, oklusi sudut,
# subsurface kulit, kilau kain) → suasana (kabut kedalaman, pendar lampu, halo lentera, bayangan lembut).
# Semua prosedural (tanpa gambar tekstur dari luar). Koordinat = posisi dunia agar skala tekstur seragam walau kotak diskalakan.
LEWATI = ("Teks", "Langit", "Bulan", "KacaTerang", "KacaLentera", "KacaPabrik", "Mata", "Pipi", "Mulut", "Gigi", "Alis",
          "DalamMulut", "Kilau", "Cahaya", "Lampu", "Asap", "Bintang", "Layar", "Tinta", "Garis", "Malam", "Noda", "Jarum", "Kacang", "Genangan", "ApiLilin")
JENIS = [
    ("bata", ("Bata",)), ("genteng", ("AtapSlate", "AtapPabrik")), ("batujalan", ("Batu", "Trotoar", "Tangga", "Tanah", "ListBatu")),
    ("lantaikayu", ("LantaiKayu",)), ("kayu", ("Kayu", "Kusen", "Ranjang", "Galah", "Pintu", "Papan", "Gerbang")),
    ("kain", ("Baju", "Celana", "Syal", "Selimut", "Kasur", "Bantal", "Topi", "Lengan", "Kerah", "Celemek", "Rok", "Handuk", "Jilbab", "Kostum", "BolaTopi", "Karpet", "Sandal")),
    ("kulit", ("Kulit", "Tangan")), ("rambut", ("Rambut", "Wig", "Kumis")), ("kertas", ("Kertas", "Dinding", "Sampul", "Selotip")),
    ("logam", ("Krom", "Besi", "Logam", "Emas", "Perak")),
]


def _jenis(nama):
    if any(nama.startswith(k) for k in LEWATI):
        return None
    for j, kunci in JENIS:
        if any(k in nama for k in kunci):
            return j
    return "umum"


def _perkaya(m):
    j = _jenis(m.name)
    if j is None or not m.use_nodes:
        return
    nt = m.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    if bsdf is None or bsdf.inputs["Emission Strength"].default_value > 0:
        return
    N, L = nt.nodes, nt.links
    bc = bsdf.inputs["Base Color"]
    if bc.is_linked:
        dasar = bc.links[0].from_socket
    else:
        rgb = N.new("ShaderNodeRGB"); rgb.outputs[0].default_value = bc.default_value; dasar = rgb.outputs[0]
    geo = N.new("ShaderNodeNewGeometry")
    pos = geo.outputs["Position"]
    sep = N.new("ShaderNodeSeparateXYZ"); L.new(pos, sep.inputs[0])
    xz = N.new("ShaderNodeCombineXYZ"); L.new(sep.outputs[0], xz.inputs[0]); L.new(sep.outputs[2], xz.inputs[1]); L.new(sep.outputs[1], xz.inputs[2])
    xy = pos

    def noise(skala, detail=6, vec=None, rough=0.55):
        n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = skala; n.inputs["Detail"].default_value = detail
        n.inputs["Roughness"].default_value = rough; L.new(vec or pos, n.inputs["Vector"]); return n.outputs["Fac"]

    def kali(a, b, fac=1.0, mode="MULTIPLY"):
        mx = N.new("ShaderNodeMixRGB"); mx.blend_type = mode; mx.inputs["Fac"].default_value = fac
        L.new(a, mx.inputs["Color1"])
        if isinstance(b, tuple): mx.inputs["Color2"].default_value = b
        else: L.new(b, mx.inputs["Color2"])
        return mx.outputs["Color"]

    def rentang(x, a, b, c, d):
        r = N.new("ShaderNodeMapRange"); L.new(x, r.inputs[0])
        r.inputs[1].default_value, r.inputs[2].default_value, r.inputs[3].default_value, r.inputs[4].default_value = a, b, c, d
        return r.outputs[0]

    def abu(v):
        c = N.new("ShaderNodeCombineColor"); L.new(v, c.inputs[0]); L.new(v, c.inputs[1]); L.new(v, c.inputs[2]); return c.outputs[0]

    warna = dasar
    tinggi = None
    kuat = 0.08
    rough0 = bsdf.inputs["Roughness"].default_value
    # 1) variasi warna besar (tidak rata seperti plastik)
    warna = kali(warna, abu(rentang(noise(3.0, 4), 0.3, 0.7, 0.9, 1.08)))
    # 2) tekstur per jenis bahan
    if j == "bata":
        br = N.new("ShaderNodeTexBrick"); L.new(xz.outputs[0], br.inputs["Vector"])
        br.inputs["Scale"].default_value = 1.0; br.inputs["Brick Width"].default_value = 0.075; br.inputs["Row Height"].default_value = 0.032
        br.inputs["Mortar Size"].default_value = 0.0045; br.inputs["Mortar Smooth"].default_value = 0.3; br.inputs["Bias"].default_value = 0.0
        L.new(warna, br.inputs["Color1"]); L.new(kali(warna, (0.72, 0.66, 0.62, 1)), br.inputs["Color2"])
        br.inputs["Mortar"].default_value = (0.42, 0.39, 0.36, 1)
        warna = br.outputs["Color"]
        inv = N.new("ShaderNodeMath"); inv.operation = "SUBTRACT"; inv.inputs[0].default_value = 1.0; L.new(br.outputs["Fac"], inv.inputs[1])
        tinggi = inv.outputs[0]; kuat = 0.35
    elif j == "genteng":
        br = N.new("ShaderNodeTexBrick"); L.new(xy, br.inputs["Vector"])
        br.inputs["Scale"].default_value = 1.0; br.inputs["Brick Width"].default_value = 0.09; br.inputs["Row Height"].default_value = 0.045
        br.inputs["Mortar Size"].default_value = 0.003
        L.new(warna, br.inputs["Color1"]); L.new(kali(warna, (0.8, 0.82, 0.86, 1)), br.inputs["Color2"]); br.inputs["Mortar"].default_value = (0.05, 0.05, 0.06, 1)
        warna = br.outputs["Color"]
        inv = N.new("ShaderNodeMath"); inv.operation = "SUBTRACT"; inv.inputs[0].default_value = 1.0; L.new(br.outputs["Fac"], inv.inputs[1])
        tinggi = inv.outputs[0]; kuat = 0.3
    elif j == "batujalan":
        vo = N.new("ShaderNodeTexVoronoi"); vo.inputs["Scale"].default_value = 28; L.new(xy, vo.inputs["Vector"])
        vo.feature = "DISTANCE_TO_EDGE"
        warna = kali(warna, abu(rentang(noise(25, 3), 0.3, 0.7, 0.8, 1.12)))
        tinggi = rentang(vo.outputs["Distance"], 0.0, 0.08, 0.0, 1.0); kuat = 0.4
    elif j in ("kayu", "lantaikayu"):
        wv = N.new("ShaderNodeTexWave"); wv.wave_type = "BANDS"; wv.bands_direction = "X" if j == "kayu" else "Y"
        wv.inputs["Scale"].default_value = 9; wv.inputs["Distortion"].default_value = 6; wv.inputs["Detail"].default_value = 3
        L.new(pos, wv.inputs["Vector"])
        warna = kali(warna, abu(rentang(wv.outputs["Fac"], 0.0, 1.0, 0.78, 1.1)))
        tinggi = wv.outputs["Fac"]; kuat = 0.12
        if j == "lantaikayu":
            br = N.new("ShaderNodeTexBrick"); L.new(xy, br.inputs["Vector"]); br.inputs["Scale"].default_value = 1.0
            br.inputs["Brick Width"].default_value = 0.6; br.inputs["Row Height"].default_value = 0.09; br.inputs["Mortar Size"].default_value = 0.003
            L.new(warna, br.inputs["Color1"]); L.new(kali(warna, (0.85, 0.82, 0.8, 1)), br.inputs["Color2"]); br.inputs["Mortar"].default_value = (0.08, 0.05, 0.03, 1)
            warna = br.outputs["Color"]
            mx = N.new("ShaderNodeMath"); mx.operation = "SUBTRACT"; mx.inputs[0].default_value = 1.0; L.new(br.outputs["Fac"], mx.inputs[1])
            tinggi = mx.outputs[0]; kuat = 0.25
    elif j == "kain":
        # serat kain halus + kerut besar
        serat = noise(220, 2)
        kerut = noise(18, 3, rough=0.4)
        gab = N.new("ShaderNodeMath"); gab.operation = "MULTIPLY_ADD"; L.new(kerut, gab.inputs[0]); gab.inputs[1].default_value = 2.5; L.new(serat, gab.inputs[2])
        tinggi = gab.outputs[0]; kuat = 0.22
        warna = kali(warna, abu(rentang(kerut, 0.3, 0.7, 0.88, 1.05)))
        bsdf.inputs["Sheen Weight"].default_value = 0.35
        bsdf.inputs["Roughness"].default_value = max(rough0, 0.85)
    elif j == "kulit":
        bsdf.inputs["Subsurface Weight"].default_value = 0.12
        bsdf.inputs["Subsurface Radius"].default_value = (0.02, 0.008, 0.005)
        bsdf.inputs["Roughness"].default_value = 0.5
        tinggi = noise(260, 3); kuat = 0.03
    elif j == "rambut":
        wv = N.new("ShaderNodeTexWave"); wv.inputs["Scale"].default_value = 160; wv.inputs["Distortion"].default_value = 2; L.new(pos, wv.inputs["Vector"])
        tinggi = wv.outputs["Fac"]; kuat = 0.1; bsdf.inputs["Sheen Weight"].default_value = 0.2
    elif j == "kertas":
        tinggi = noise(180, 4); kuat = 0.05
        warna = kali(warna, abu(rentang(noise(14, 5), 0.35, 0.75, 0.86, 1.05)))
    elif j == "logam":
        tinggi = noise(300, 2); kuat = 0.02
    else:
        tinggi = noise(150, 3); kuat = 0.04
    # 3) shading: oklusi sudut (debu menumpuk di celah), kekasaran bervariasi, bump
    ao = N.new("ShaderNodeAmbientOcclusion"); ao.inputs["Distance"].default_value = 0.06; ao.samples = 8
    L.new(warna, ao.inputs["Color"])
    warna = kali(warna, ao.outputs["Color"], 0.65, "MIX")
    L.new(warna, bsdf.inputs["Base Color"])
    if j not in ("kulit",):
        L.new(rentang(noise(40, 3), 0.3, 0.7, max(0.05, bsdf.inputs["Roughness"].default_value - 0.12), min(1.0, bsdf.inputs["Roughness"].default_value + 0.12)), bsdf.inputs["Roughness"])
    if tinggi is not None:
        bp = N.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = kuat; bp.inputs["Distance"].default_value = 0.004
        L.new(tinggi, bp.inputs["Height"]); L.new(bp.outputs["Normal"], bsdf.inputs["Normal"])


# suasana per latar: (warna kabut, kekuatan, mulai, kedalaman, pendar)
SUASANA = {
    "rumah_nyala": ((0.03, 0.1, 0.09), 0.25, 3.5, 6.0, 1.0), "rumah_gelap": ((0.03, 0.1, 0.09), 0.25, 3.5, 6.0, 0.8),
    "kamar_mandi_lambaiA": ((0.85, 0.9, 0.88), 0.08, 1.2, 3.0, 0.6), "kamar_mandi_lambaiB": ((0.85, 0.9, 0.88), 0.08, 1.2, 3.0, 0.6), "kamar_mandi_diam": ((0.85, 0.9, 0.88), 0.08, 1.2, 3.0, 0.6),
    "jalan_inggris": ((0.06, 0.09, 0.18), 0.42, 2.2, 6.0, 1.0),
    "jendela_malam": ((0.06, 0.09, 0.18), 0.3, 0.9, 3.5, 1.0),
    "pabrik19": ((0.92, 0.68, 0.55), 0.5, 2.0, 7.0, 0.6),
    "kamar_tidur": ((0.10, 0.12, 0.22), 0.25, 1.4, 3.5, 0.8),
    "kamar_bangun": ((0.10, 0.12, 0.22), 0.25, 1.4, 3.5, 0.8),
    "latar_toko": ((0.92, 0.9, 0.86), 0.25, 2.0, 6.0, 0.4),
}


def _halo_lampu():
    """Halo volumetrik kecil di sekitar setiap lampu titik (lentera) — murah karena hanya bola kecil."""
    for l in [o for o in bpy.data.objects if o.type == "LIGHT" and o.data.type == "POINT"]:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.32, location=l.location, segments=24, ring_count=12)
        b = bpy.context.active_object; b.name = "HaloLampu"
        m = bpy.data.materials.new("VolHalo"); m.use_nodes = True
        nt = m.node_tree; nt.nodes.remove(nt.nodes["Principled BSDF"])
        v = nt.nodes.new("ShaderNodeVolumePrincipled"); v.inputs["Density"].default_value = 0.9
        v.inputs["Color"].default_value = (1.0, 0.8, 0.6, 1)
        gr = nt.nodes.new("ShaderNodeTexGradient"); gr.gradient_type = "SPHERICAL"
        tc = nt.nodes.new("ShaderNodeTexCoord"); nt.links.new(tc.outputs["Object"], gr.inputs["Vector"])
        mm = nt.nodes.new("ShaderNodeMath"); mm.operation = "POWER"; mm.inputs[1].default_value = 2.0
        nt.links.new(gr.outputs["Fac"], mm.inputs[0]); nt.links.new(mm.outputs[0], v.inputs["Density"])
        nt.links.new(v.outputs[0], nt.nodes["Material Output"].inputs["Volume"])
        b.data.materials.append(m)


def realistis(sc, nama):
    for m in list(bpy.data.materials):
        try:
            _perkaya(m)
        except Exception as e:  # satu material gagal tidak boleh menghentikan render
            print("lewati material", m.name, e)
    for o in bpy.data.objects:  # bayangan lebih lembut & alami
        if o.type == "LIGHT":
            if o.data.type == "SUN": o.data.angle = math.radians(4)
            if o.data.type == "AREA": o.data.size = max(o.data.size, 1.0)
    sc.cycles.max_bounces = 6
    sua = SUASANA.get(nama)
    if not sua:
        return
    warna, kuat, mulai, dalam, pendar = sua
    sc.render.film_transparent = False
    _halo_lampu()
    vl = sc.view_layers[0]; vl.use_pass_mist = True
    sc.world.mist_settings.start = mulai; sc.world.mist_settings.depth = dalam; sc.world.mist_settings.falloff = "QUADRATIC"
    sc.use_nodes = True
    nt = sc.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    rl = nt.nodes.new("CompositorNodeRLayers")
    kali_m = nt.nodes.new("CompositorNodeMath"); kali_m.operation = "MULTIPLY"; kali_m.inputs[1].default_value = kuat
    nt.links.new(rl.outputs["Mist"], kali_m.inputs[0])
    mx = nt.nodes.new("CompositorNodeMixRGB"); nt.links.new(kali_m.outputs[0], mx.inputs[0])
    nt.links.new(rl.outputs["Image"], mx.inputs[1]); mx.inputs[2].default_value = warna + (1,)
    gl = nt.nodes.new("CompositorNodeGlare"); gl.glare_type = "FOG_GLOW"; gl.quality = "HIGH"; gl.threshold = 0.9; gl.size = 8
    gl.mix = -1 + 0.35 * pendar
    nt.links.new(mx.outputs[0], gl.inputs[0])
    bc = nt.nodes.new("CompositorNodeBrightContrast"); bc.inputs["Contrast"].default_value = 8
    nt.links.new(gl.outputs[0], bc.inputs[0])
    out = nt.nodes.new("CompositorNodeComposite"); nt.links.new(bc.outputs[0], out.inputs[0])



# ================================================================ Video Lampu Sensor (Des 2026) — semua fiktif
TOKOH.update({
    "bapak": dict(baju=(0.86, 0.78, 0.6, 1), celana=(0.2, 0.18, 0.16, 1), kulit=(0.6, 0.36, 0.22, 1), rambut="pendek",
                  celemek=False, kumis=True),
    "anak": dict(baju=(0.9, 0.45, 0.08, 1), celana=(0.1, 0.12, 0.25, 1), kulit=(0.66, 0.4, 0.25, 1), rambut="pendek", celemek=False),
    "istri": dict(baju=(0.55, 0.14, 0.28, 1), celana=(0.12, 0.1, 0.12, 1), kulit=(0.66, 0.4, 0.25, 1), rambut="jilbab", celemek=False),
    "tamu": dict(baju=(0.1, 0.3, 0.6, 1), celana=(0.08, 0.08, 0.1, 1), kulit=(0.5, 0.28, 0.16, 1), rambut="pendek", celemek=False),
})


def _emisi(nama, warna, kuat):
    m = mat(nama, warna, 0.4)
    b = m.node_tree.nodes.get("Principled BSDF")
    b.inputs["Emission Color" if "Emission Color" in b.inputs else "Emission"].default_value = warna
    b.inputs["Emission Strength"].default_value = kuat
    return m


def lampu_plafon(loc, nyala, energi=10):
    x, y, z = loc
    cyl("FittingLampu", 0.05, 0.03, (x, y, z - 0.015), mat("FittingPutih", (0.92, 0.92, 0.9, 1), 0.4), verts=24)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.045, location=(x, y, z - 0.06))
    bpy.context.active_object.data.materials.append(_emisi("LampuBohlam", (1.0, 0.86, 0.6, 1), 6.0) if nyala else mat("BohlamMati", (0.85, 0.85, 0.82, 1), 0.2))
    # sensor gerak kecil di samping lampu
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.022, location=(x + 0.09, y, z - 0.02))
    bpy.context.active_object.data.materials.append(mat("SensorKubah", (0.95, 0.95, 0.93, 1), 0.3))
    if nyala:
        bpy.ops.object.light_add(type="POINT", location=(x, y, z - 0.12))
        l = bpy.context.active_object
        l.data.energy = energi
        l.data.color = (1.0, 0.82, 0.58)
        l.data.shadow_soft_size = 0.1


def _toilet(loc, rotz=0.0):
    x, y, z = loc
    putih = mat("KeramikToilet", (0.95, 0.95, 0.93, 1), 0.15)
    cyl("KeramikToilet", 0.11, 0.22, (x, y, z + 0.11), putih, verts=32, bevel=0.02)
    box("KeramikToilet", (0.26, 0.09, 0.26), (x, y + 0.14, z + 0.33), putih, bevel=0.02)
    cyl("KeramikToilet", 0.12, 0.02, (x, y - 0.01, z + 0.23), putih, verts=32, bevel=0.008)


def rumah_potong(nyala):
    """Rumah boneka dipotong depan: 4 ruangan (kamar anak, kamar mandi, dapur, ruang tamu), lampu semua nyala atau gelap."""
    sc = bpy.context.scene
    sc.render.film_transparent = False
    w = bpy.data.worlds["Dunia"]
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.02, 0.05, 0.05, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.35
    box("Langit", (14, 0.05, 8), (0, 3.5, 3), mat("LangitMalam", (0.02, 0.09, 0.08, 1), 1.0), bevel=0)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.2, location=(1.0, 3.4, 3.2))
    bpy.context.active_object.data.materials.append(_emisi("Bulan", (0.9, 0.95, 0.85, 1), 2.0))
    box("Tanah", (12, 8, 0.02), (0, 0, -0.01), mat("TanahRumput", (0.08, 0.2, 0.1, 1), 0.9, noise=0.25, scale=20), bevel=0)
    W2, D, H = 1.2, 0.9, 1.0
    tembok = mat("TembokLuar", (0.88, 0.84, 0.76, 1), 0.85)
    box("TembokBelakang", (2 * W2 + 0.06, 0.05, 2 * H + 0.06), (0, D, H), tembok, bevel=0)
    for sx in (-1, 1):
        box("TembokSamping", (0.06, D, 2 * H + 0.06), (sx * (W2 + 0.03), D / 2, H), tembok, bevel=0.004)
    box("LantaiDasar", (2 * W2, D, 0.06), (0, D / 2, 0.03), mat("LantaiKayu", (0.45, 0.3, 0.17, 1), 0.6), bevel=0)
    box("PelatLantai", (2 * W2 + 0.12, D + 0.02, 0.07), (0, D / 2, H), mat("ListBatu", (0.8, 0.78, 0.72, 1), 0.8), bevel=0.004)
    box("Plafon", (2 * W2 + 0.12, D + 0.02, 0.07), (0, D / 2, 2 * H), mat("ListBatu", (0.8, 0.78, 0.72, 1), 0.8), bevel=0.004)
    box("SekatTengah", (0.05, D, 2 * H), (0, D / 2, H), tembok, bevel=0)
    # atap
    atap = mat("AtapGenteng", (0.45, 0.16, 0.1, 1), 0.7)
    for sx in (-1, 1):
        a = box("AtapGenteng", (W2 * 1.22, D + 0.25, 0.06), (0, 0, 0), atap, bevel=0.01)
        a.rotation_euler = (0, math.radians(28 * sx), 0)
        a.location = (sx * W2 * 0.52, D / 2, 2 * H + 0.32)
    # warna dinding per ruangan + jendela belakang
    ruang = {"kamar": (-W2 / 2, H * 1.5, (0.55, 0.7, 0.85, 1)), "mandi": (W2 / 2, H * 1.5, (0.75, 0.88, 0.86, 1)),
             "dapur": (-W2 / 2, H * 0.5, (0.95, 0.85, 0.6, 1)), "tamu": (W2 / 2, H * 0.5, (0.78, 0.86, 0.7, 1))}
    for nama, (cx, cz, wr) in ruang.items():
        box("Dinding" + nama, (W2 - 0.06, 0.01, H - 0.08), (cx, D - 0.03, cz), mat("Dinding" + nama, wr, 0.85), bevel=0)
        jx = cx - 0.3 if nama in ("kamar", "tamu") else cx + 0.32
        box("KusenJendela", (0.32, 0.02, 0.32), (jx, D - 0.04, cz + 0.12), mat("KusenPutih", (0.95, 0.95, 0.92, 1), 0.6), bevel=0.004)
        box("KacaJendelaMalam", (0.27, 0.015, 0.27), (jx, D - 0.05, cz + 0.12), _emisi("MalamJendela", (0.05, 0.14, 0.2, 1), 0.6), bevel=0)
        lampu_plafon((cx, D / 2, cz + H / 2 - 0.04), nyala)
    # kamar anak (atas kiri): kasur, meja belajar
    box("RanjangKayu", (0.5, 0.75, 0.18), (-0.88, 0.5, H + 0.13), mat("KayuRanjang", (0.5, 0.33, 0.18, 1), 0.6), bevel=0.01)
    box("Kasur", (0.48, 0.72, 0.07), (-0.88, 0.5, H + 0.25), mat("Selimut", (0.2, 0.45, 0.75, 1), 0.9), bevel=0.02)
    box("Bantal", (0.3, 0.12, 0.05), (-0.88, 0.8, H + 0.31), mat("Bantal", (0.95, 0.95, 0.92, 1), 0.9), bevel=0.02)
    box("KayuMeja", (0.38, 0.28, 0.03), (-0.28, 0.7, H + 0.3), mat("KayuMeja", (0.6, 0.42, 0.24, 1), 0.6), bevel=0.004)
    for sx in (-1, 1):
        box("KayuMeja", (0.03, 0.26, 0.27), (-0.28 + sx * 0.17, 0.7, H + 0.165), mat("KayuMeja", (0.6, 0.42, 0.24, 1), 0.6), bevel=0.003)
    box("SampulBuku", (0.12, 0.09, 0.02), (-0.3, 0.68, H + 0.325), mat("SampulBuku", (0.85, 0.3, 0.2, 1), 0.7), bevel=0.002)
    box("KertasPoster", (0.22, 0.01, 0.28), (-0.6, D - 0.04, H + 0.6), mat("KertasPoster", (0.95, 0.75, 0.2, 1), 0.8), bevel=0)
    # kamar mandi (atas kanan): toilet, wastafel, cermin, handuk
    box("KeramikDinding", (W2 - 0.06, 0.012, 0.42), (W2 / 2, D - 0.04, H + 0.25), mat("KeramikDinding", (0.86, 0.95, 0.94, 1), 0.2), bevel=0)
    _toilet((0.85, 0.62, H + 0.035))
    box("KeramikWastafel", (0.24, 0.18, 0.06), (0.32, 0.75, H + 0.42), mat("KeramikWastafel", (0.95, 0.95, 0.93, 1), 0.15), bevel=0.02)
    cyl("KeramikWastafel", 0.03, 0.38, (0.32, 0.78, H + 0.2), mat("KeramikWastafel", (0.95, 0.95, 0.93, 1), 0.15), verts=16)
    box("CerminMandi", (0.2, 0.01, 0.24), (0.32, D - 0.05, H + 0.66), mat("LogamCermin", (0.8, 0.85, 0.88, 1), 0.05, metal=1.0), bevel=0.004)
    box("Handuk", (0.12, 0.03, 0.26), (0.6, D - 0.06, H + 0.5), mat("Handuk", (0.95, 0.5, 0.45, 1), 0.9), bevel=0.01)
    # dapur (bawah kiri): meja dapur, kulkas, kompor, panci
    box("KayuLemari", (0.75, 0.3, 0.42), (-0.62, 0.72, 0.27), mat("KayuLemari", (0.3, 0.45, 0.38, 1), 0.6), bevel=0.006)
    box("BatuMeja", (0.78, 0.32, 0.03), (-0.62, 0.72, 0.495), mat("BatuMeja", (0.9, 0.88, 0.84, 1), 0.4), bevel=0.003)
    box("LogamKulkas", (0.3, 0.3, 0.8), (-1.0 + 0.0, 0.3, 0.46), mat("LogamKulkas", (0.85, 0.87, 0.88, 1), 0.3, metal=0.3), bevel=0.02)
    cyl("LogamPanci", 0.07, 0.08, (-0.5, 0.72, 0.55), mat("LogamPanci", (0.7, 0.7, 0.72, 1), 0.3, metal=1.0), verts=24)
    box("KayuRak", (0.6, 0.18, 0.03), (-0.6, 0.8, 0.78), mat("KayuRak", (0.6, 0.42, 0.24, 1), 0.6), bevel=0.003)
    for k in range(4):
        cyl("Toples", 0.03, 0.08, (-0.82 + k * 0.14, 0.8, 0.835), mat("Toples", [(0.9, 0.4, 0.2, 1), (0.95, 0.85, 0.3, 1), (0.3, 0.6, 0.3, 1), (0.85, 0.85, 0.8, 1)][k], 0.3), verts=16)
    # ruang tamu (bawah kanan): sofa, TV, karpet, tanaman
    sofa = mat("KainSofa", (0.15, 0.4, 0.35, 1), 0.85)
    box("KainSofa", (0.62, 0.26, 0.16), (0.6, 0.66, 0.16), sofa, bevel=0.03)
    box("KainSofa", (0.62, 0.08, 0.3), (0.6, 0.78, 0.3), sofa, bevel=0.03)
    for sx in (-1, 1):
        box("KainSofa", (0.07, 0.26, 0.22), (0.6 + sx * 0.33, 0.66, 0.2), sofa, bevel=0.03)
    box("Karpet", (0.7, 0.4, 0.008), (0.62, 0.35, 0.065), mat("Karpet", (0.75, 0.55, 0.3, 1), 0.95), bevel=0)
    box("KayuMejaTV", (0.3, 0.2, 0.18), (1.0, 0.3, 0.15), mat("KayuMeja", (0.5, 0.33, 0.18, 1), 0.6), bevel=0.005)
    box("LayarTV", (0.28, 0.02, 0.17), (1.0, 0.3, 0.33), mat("LayarTVMati", (0.03, 0.03, 0.04, 1), 0.2), bevel=0.004)
    cyl("PotTanah", 0.05, 0.1, (0.18, 0.35, 0.11), mat("PotTanah", (0.5, 0.27, 0.16, 1), 0.75), verts=20)
    _tanaman((0.18, 0.35, 0.22), r=0.06, acak=_acak.Random(3), n=4)
    # taman depan
    for x in (-1.6, 1.6):
        _tanaman((x, 0.2, 0.08), r=0.12, acak=_acak.Random(int(x * 10 + 50)), n=6)
    bpy.ops.object.light_add(type="SUN", location=(0, 0, 5))
    sun = bpy.context.active_object
    sun.data.energy = 0.25
    sun.data.color = (0.55, 0.7, 0.9)
    sun.rotation_euler = (math.radians(50), 0, math.radians(20))
    lights(target=(0, 0.4, 1.0), strength=0.18 if not nyala else 0.3)


def _cetak_ruang(cam):
    """Cetak kotak tiap ruangan dalam koordinat gambar (0..1, kiri-atas) agar Remotion bisa menyorot per ruangan."""
    from bpy_extras.object_utils import world_to_camera_view
    sc = bpy.context.scene
    for nama, (x0, x1, z0, z1) in {"kamar": (-1.2, 0, 1.0, 2.0), "mandi": (0, 1.2, 1.0, 2.0), "dapur": (-1.2, 0, 0.03, 1.0), "tamu": (0, 1.2, 0.03, 1.0)}.items():
        a = world_to_camera_view(sc, cam, Vector((x0, 0.0, z1)))
        b = world_to_camera_view(sc, cam, Vector((x1, 0.0, z0)))
        print("RUANG", nama, round(a.x, 4), round(1 - a.y, 4), round(b.x, 4), round(1 - b.y, 4))


def scene_rumah(nyala):
    def f(res):
        rumah_potong(nyala)
        camera((0.0, -4.8, 1.15), (0.0, 0.4, 1.15), lens=35)
        return (int(res), int(res * 16 / 9))
    return f


def kamar_mandi(pose):
    """Kamar mandi: bapak duduk di balik sekat setengah (hanya badan atas terlihat), lampu plafon + sensor."""
    sc = bpy.context.scene
    sc.render.film_transparent = False
    w = bpy.data.worlds["Dunia"]
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.1, 0.12, 0.12, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.3
    keramik = mat("KeramikDinding", (0.82, 0.93, 0.92, 1), 0.2)
    box("KeramikDinding", (4, 0.05, 3), (0, 0.8, 1.5), keramik, bevel=0)
    box("KeramikDindingKiri", (0.05, 3, 3), (-0.9, 0, 1.5), keramik, bevel=0)
    for i in range(-10, 11):  # nat keramik
        box("GarisNat", (0.006, 0.01, 3), (i * 0.2, 0.774, 1.5), mat("GarisNat", (0.6, 0.7, 0.7, 1), 0.6), bevel=0)
    for k in range(15):
        box("GarisNat", (4, 0.01, 0.006), (0, 0.774, k * 0.2), mat("GarisNat", (0.6, 0.7, 0.7, 1), 0.6), bevel=0)
    box("LantaiKeramik", (4, 4, 0.02), (0, 0, -0.01), mat("KeramikLantai", (0.55, 0.62, 0.62, 1), 0.3, noise=0.1, scale=10), bevel=0)
    box("Plafon", (4, 4, 0.04), (0, 0, 1.5), mat("PlafonPutih", (0.92, 0.92, 0.9, 1), 0.8), bevel=0)
    _toilet((0, 0.45, 0.0))
    # bapak "duduk": tokoh diturunkan, badan bawah tertutup sekat
    sebelum = set(bpy.data.objects)
    karakter3d("bapak", pose, "buka", "sedih" if pose != "berdiri" else "senyum")
    baru = [o for o in bpy.data.objects if o not in sebelum and o.parent is None]
    bpy.ops.object.empty_add(location=(0, 0, 0))
    induk = bpy.context.active_object
    for o in baru:
        o.parent = induk
    induk.location = (0, 0.36, -0.1)
    pintu = mat("KayuSekat", (0.35, 0.55, 0.5, 1), 0.5)
    box("KayuSekat", (0.9, 0.04, 0.42), (0.05, 0.05, 0.21), pintu, bevel=0.01)
    box("LogamPegangan", (0.04, 0.03, 0.02), (0.38, 0.02, 0.34), mat("LogamPegangan", (0.75, 0.75, 0.78, 1), 0.2, metal=1.0), bevel=0.004)
    # tisu, handuk, jendela kecil, rak sabun
    cyl("KertasTisu", 0.04, 0.09, (-0.86, 0.35, 0.55), mat("KertasTisu", (0.96, 0.96, 0.94, 1), 0.9), rot=(0, math.pi / 2, 0), verts=24)
    box("Handuk", (0.18, 0.03, 0.4), (0.55, 0.76, 0.75), mat("Handuk", (0.95, 0.5, 0.45, 1), 0.9), bevel=0.01)
    box("KusenJendela", (0.34, 0.03, 0.22), (-0.35, 0.775, 1.15), mat("KusenPutih", (0.95, 0.95, 0.92, 1), 0.6), bevel=0.004)
    box("KacaJendelaMalam", (0.3, 0.02, 0.18), (-0.35, 0.77, 1.15), _emisi("MalamJendela", (0.04, 0.12, 0.18, 1), 0.6), bevel=0)
    box("KayuRakSabun", (0.3, 0.1, 0.02), (0.55, 0.73, 1.05), mat("KayuRak", (0.6, 0.42, 0.24, 1), 0.6), bevel=0.003)
    for k, wr in enumerate(((0.95, 0.75, 0.3, 1), (0.4, 0.75, 0.6, 1), (0.95, 0.5, 0.6, 1))):
        cyl("BotolSabun", 0.025, 0.1, (0.45 + k * 0.1, 0.73, 1.11), mat("BotolSabun", wr, 0.3), verts=16)
    lampu_plafon((0.1, 0.2, 1.48), True, energi=6)
    lights(target=(0, 0.3, 0.75), strength=0.45)


def scene_kamar_mandi(pose):
    def f(res):
        kamar_mandi(pose)
        camera((0.4, -1.55, 0.9), (0.02, 0.3, 0.78), lens=32)
        return (int(res), int(res * 16 / 9))
    return f


def lampu_sensor(nyala):
    putih = mat("PlastikPutih", (0.94, 0.94, 0.92, 1), 0.35)
    cyl("PlastikPutih", 0.16, 0.03, (0, 0, 0.3), putih, verts=48, bevel=0.01)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12, location=(0, 0, 0.29))
    bh = bpy.context.active_object
    bh.scale = (1, 1, 0.75)
    bh.data.materials.append(_emisi("LampuBohlam", (1.0, 0.86, 0.6, 1), 2.2) if nyala else mat("BohlamMati", (0.88, 0.88, 0.85, 1), 0.15))
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=0.045, location=(0.0, 0.0, 0.2))
    sn = bpy.context.active_object
    sn.data.materials.append(mat("SensorKubah", (0.96, 0.96, 0.94, 1), 0.25))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.008, location=(0.0, -0.045, 0.21))
    bpy.context.active_object.data.materials.append(_emisi("CahayaLED", (1.0, 0.15, 0.1, 1) if not nyala else (0.2, 1.0, 0.4, 1), 6.0))
    if nyala:
        bpy.ops.object.light_add(type="POINT", location=(0, -0.1, 0.1))
        bpy.context.active_object.data.energy = 0.25


def scene_lampu_sensor(nyala):
    def f(res):
        lampu_sensor(nyala)
        lights(target=(0, 0, 0.25), strength=0.5)
        camera((0.3, -0.9, 0.05), (0, 0, 0.25), lens=50)
        return (res, res)
    return f


SCENES.update({
    "rumah_nyala": scene_rumah(True), "rumah_gelap": scene_rumah(False),
    "kamar_mandi_lambaiA": scene_kamar_mandi("lambaiA"), "kamar_mandi_lambaiB": scene_kamar_mandi("lambaiB"),
    "kamar_mandi_diam": scene_kamar_mandi("berdiri"),
    "lampu_sensor_nyala": scene_lampu_sensor(True), "lampu_sensor_mati": scene_lampu_sensor(False),
})
for _t, _poses in {
    "bapak": ["berdiri_marah", "tunjuk_senyum", "lipat_senyum", "kaget_kaget", "bingung_sedih", "lambaiA_sedih", "lambaiB_sedih"],
    "anak": ["baca_mikir", "lambaiA_sedih", "lambaiB_sedih"],
    "istri": ["baca_senyum", "lambaiA_sedih", "lambaiB_sedih"],
    "tamu": ["berdiri_senyum", "lambaiA_sedih", "lambaiB_sedih"],
}.items():
    for _pe in _poses:
        _p, _e = _pe.rsplit("_", 1)
        SCENES[f"{_t}_{_pe}"] = scene_karakter(_t, _p, "buka", _e)


# ═══════════════════ Tahap 5: detail & sentuhan akhir (12 Des 2026, acuan gambar pemilik) ═══════════════════
# Hanya aktif dengan --realistis. Tokoh: kancing, plaket, saku berjahit, sabuk + gesper, suspender (knocker), jahitan
# lidah topi & sambungan panel topi, rumbai & garis syal. Latar: tanaman, kotak bunga, genangan berkilau, daun & kertas
# berserakan, tong & peti, pagar, pohon kecil, karpet, meja + lilin, bingkai lukisan, sandal.
import random as _acak
DETAIL = [False]
_karakter_tahap4 = karakter3d


def _gelapkan(c, f):
    return tuple(min(1, x * f) for x in c[:3]) + (1,)


def _jahitan(titik, arah, n, panjang, tebal, warna_m, rot=(0, 0, 0)):
    """Garis putus-putus (jahitan) dari titik awal sepanjang vektor arah."""
    for k in range(n):
        t = (k + 0.5) / n
        loc = tuple(titik[i] + arah[i] * t for i in range(3))
        ukuran = (panjang, tebal, tebal) if abs(arah[0]) >= abs(arah[2]) else (tebal, tebal, panjang)
        box("Jahitan", ukuran, loc, warna_m, bevel=0, rot=rot)


def karakter3d(tokoh="pemilik", pose="berdiri", mata="buka", ekspresi=None):  # noqa: F811 — detail tahap 5
    _karakter_tahap4(tokoh, pose, mata, ekspresi)
    if not DETAIL[0]:
        return
    g = TOKOH[tokoh]
    baju = g["baju"]
    benang = mat("JahitanBenang", _gelapkan(baju, 1.6 if sum(baju[:3]) < 1.5 else 0.7), 0.8)
    if not g.get("celemek"):
        # plaket & kancing di depan baju (permukaan depan badan y ≈ -0.101)
        box("Plaket", (0.018, 0.004, 0.25), (0, -0.1005, 0.5), mat("BajuPlaket", _gelapkan(baju, 0.85), 0.7), bevel=0)
        kc = mat("KancingBaju", _gelapkan(baju, 0.45) if sum(baju[:3]) > 1.5 else (0.85, 0.8, 0.7, 1), 0.35)
        for z in (0.6, 0.53, 0.46, 0.39):
            cyl("KancingBaju", 0.0085, 0.006, (0, -0.104, z), kc, rot=(math.pi / 2, 0, 0), verts=16, bevel=0.002)
        if tokoh != "penidur":
            # saku dada kiri (mengikuti lengkung badan: x 0.062 → y -0.090, putar 19°)
            sk = mat("BajuSaku", _gelapkan(baju, 0.92), 0.7)
            box("BajuSaku", (0.05, 0.004, 0.05), (0.062, -0.092, 0.565), sk, bevel=0.002, rot=(0, 0, math.radians(19)))
            box("BajuTutupSaku", (0.054, 0.006, 0.014), (0.062, -0.0935, 0.594), sk, bevel=0.002, rot=(0, 0, math.radians(19)))
            r = math.radians(19)
            for k in range(5):  # jahitan bawah saku
                dx = -0.02 + k * 0.01
                box("Jahitan", (0.006, 0.002, 0.0018), (0.062 + dx * math.cos(r), -0.0945 + dx * math.sin(r), 0.543), benang, bevel=0, rot=(0, 0, r))
            for sx in (-1, 1):  # jahitan sisi saku
                for k in range(4):
                    box("Jahitan", (0.0018, 0.002, 0.006), (0.062 + sx * 0.021 * math.cos(r), -0.0945 + sx * 0.021 * math.sin(r), 0.55 + k * 0.011), benang, bevel=0, rot=(0, 0, r))
    if tokoh in ("knocker", "buruh", "juragan", "bapak", "tamu"):
        # sabuk kulit + gesper logam
        bpy.ops.mesh.primitive_torus_add(major_radius=0.141, minor_radius=0.011, location=(0, 0, 0.352))
        sb = bpy.context.active_object
        sb.scale = (1, 0.73, 1)
        sb.data.materials.append(mat("SabukCokelat", (0.12, 0.07, 0.04, 1), 0.45))
        box("LogamGesper", (0.032, 0.006, 0.026), (0, -0.112, 0.352), mat("LogamKuningan", (0.75, 0.55, 0.25, 1), 0.3, metal=1.0), bevel=0.003)
    if tokoh == "knocker":
        # suspender + gesper kecil (acuan gambar 2)
        tali = mat("KostumSuspender", (0.08, 0.06, 0.05, 1), 0.6)
        for sx in (-1, 1):
            box("KostumSuspender", (0.016, 0.005, 0.27), (sx * 0.062, -0.093, 0.5), tali, bevel=0.001, rot=(0, 0, math.radians(-19 * sx)))
            box("LogamGesper", (0.022, 0.006, 0.016), (sx * 0.062, -0.0975, 0.42), mat("LogamKuningan", (0.75, 0.55, 0.25, 1), 0.3, metal=1.0), bevel=0.002, rot=(0, 0, math.radians(-19 * sx)))
    if g.get("topi"):
        tb = mat("TopiPita", _gelapkan(g["topi"], 0.6), 0.6)
        bpy.ops.mesh.primitive_torus_add(major_radius=0.137, minor_radius=0.007, location=(0, 0.008, 0.872))
        bpy.context.active_object.data.materials.append(tb)
        for rz in (0, math.pi / 2):  # sambungan panel topi
            bpy.ops.mesh.primitive_torus_add(major_radius=0.138, minor_radius=0.0028, location=(0, 0.008, 0.85), rotation=(0, math.pi / 2, rz))
            bpy.context.active_object.data.materials.append(tb)
        bnt = mat("JahitanTopi", _gelapkan(g["topi"], 2.2), 0.8)
        for k in range(9):  # jahitan lidah topi
            box("Jahitan", (0.011, 0.002, 0.002), (-0.072 + k * 0.018, -0.205, 0.889), bnt, bevel=0, rot=(math.radians(-8), 0, 0))
    if g.get("syal"):
        terang = mat("SyalGaris", _gelapkan(g["syal"], 1.7), 0.8)
        for z in (0.535, 0.52):  # dua garis di ekor syal
            box("SyalGaris", (0.062, 0.004, 0.006), (-0.052 + (0.58 - z) * 0.1736, -0.111, z), terang, bevel=0, rot=(0, math.radians(-10), 0))
        rumbai = mat("SyalRumbai", g["syal"], 0.85)
        for k in range(-2, 3):
            box("SyalRumbai", (0.006, 0.006, 0.026), (-0.0364 + k * 0.0118, -0.1, 0.477), rumbai, bevel=0.001, rot=(0, math.radians(-10), 0))


def _tanaman(loc, r=0.07, warna=(0.12, 0.3, 0.1, 1), acak=None, n=5):
    acak = acak or _acak.Random(1)
    dm = mat("DaunSemak", warna, 0.75)
    for k in range(n):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=r * acak.uniform(0.6, 1.0),
                                              location=(loc[0] + acak.uniform(-r, r) * 0.8, loc[1] + acak.uniform(-r, r) * 0.5, loc[2] + acak.uniform(0, r)))
        o = bpy.context.active_object
        o.data.materials.append(dm)
        mod = o.modifiers.new("acak", "DISPLACE")
        tx = bpy.data.textures.new("SemakTex", "CLOUDS"); tx.noise_scale = 0.03
        mod.texture = tx; mod.strength = r * 0.35


def _bunga(loc, lebar, acak, n=7):
    warna = [(0.85, 0.08, 0.12, 1), (0.95, 0.5, 0.65, 1), (0.98, 0.85, 0.25, 1), (0.95, 0.95, 0.9, 1)]
    for k in range(n):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.016, location=(loc[0] - lebar / 2 + lebar * (k + 0.5) / n + acak.uniform(-0.01, 0.01),
                                                                     loc[1] + acak.uniform(-0.015, 0.015), loc[2] + acak.uniform(0.0, 0.03)))
        bpy.context.active_object.data.materials.append(mat("Bunga", warna[k % 4], 0.6))


def _genangan(x, y, sx, sy, z=0.0015, rot=0.0):
    o = cyl("Genangan", 0.25, 0.002, (x, y, z), mat("Genangan", (0.1, 0.11, 0.13, 1), 0.12), rot=(0, 0, rot), verts=48)
    o.scale = (sx, sy, 1)


def _serakan(acak, n, xr, yr, z, warna):
    for k in range(n):
        w = warna[k % len(warna)]
        box("KertasSerak" if w[0] > 0.7 else "DaunKering", (acak.uniform(0.02, 0.05), acak.uniform(0.015, 0.035), 0.002),
            (acak.uniform(*xr), acak.uniform(*yr), z + 0.001), mat("SerakDaun" if w[0] <= 0.7 else "KertasSerak", w, 0.8),
            bevel=0, rot=(acak.uniform(-0.1, 0.1), acak.uniform(-0.1, 0.1), acak.uniform(0, math.pi)))


def _tong(loc, s=1.0):
    x, y, z = loc
    cyl("KayuTong", 0.085 * s, 0.24 * s, (x, y, z + 0.12 * s), mat("KayuTong", (0.36, 0.22, 0.11, 1), 0.7), verts=32, bevel=0.01)
    for dz in (0.04, 0.12, 0.2):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.087 * s, minor_radius=0.005 * s, location=(x, y, z + dz * s))
        bpy.context.active_object.data.materials.append(mat("BesiTong", (0.06, 0.06, 0.065, 1), 0.45, metal=0.8))


def _peti(loc, s=0.18, rotz=0.0):
    x, y, z = loc
    kayu = mat("KayuPeti", (0.55, 0.4, 0.24, 1), 0.8)
    box("KayuPeti", (s, s, s), (x, y, z + s / 2), kayu, bevel=0.004, rot=(0, 0, rotz))
    gelap = mat("KayuPetiGaris", (0.32, 0.22, 0.12, 1), 0.8)
    for dz in (-0.33, 0.0, 0.33):  # celah antar papan
        box("KayuPetiGaris", (s * 1.005, s * 1.005, 0.004), (x, y, z + s / 2 + dz * s), gelap, bevel=0, rot=(0, 0, rotz))


def _pohon(loc, tinggi=0.6):
    x, y, z = loc
    cyl("KayuBatang", 0.025, tinggi, (x, y, z + tinggi / 2), mat("KayuBatang", (0.25, 0.16, 0.09, 1), 0.85), verts=12)
    _tanaman((x, y, z + tinggi), r=0.16, warna=(0.13, 0.32, 0.12, 1), acak=_acak.Random(int(x * 100)), n=6)


def detail_jalan():
    acak = _acak.Random(7)
    pot = mat("PotTanah", (0.5, 0.27, 0.16, 1), 0.75)
    kotak = mat("KayuKotakBunga", (0.28, 0.17, 0.09, 1), 0.7)
    for i, xx in enumerate((-1.85, -0.92, 0.0, 0.92, 1.85)):
        pintu_x = xx - 0.225
        if i % 2 == 0:  # pot tanaman di samping tangga
            cyl("PotTanah", 0.045, 0.09, (pintu_x + 0.17, 0.53, 0.07), pot, verts=20, bevel=0.005)
            _tanaman((pintu_x + 0.17, 0.53, 0.14), r=0.055, acak=acak, n=4)
        else:  # semak rendah di depan rumah
            _tanaman((xx + 0.28, 0.55, 0.07), r=0.07, warna=(0.1, 0.25, 0.09, 1), acak=acak, n=5)
        if i in (0, 2, 3):  # kotak bunga di jendela atas
            wx = xx + (-0.25 if i != 3 else 0.2) * 0.9
            box("KayuKotakBunga", (0.28, 0.07, 0.055), (wx, 0.55, 0.795), kotak, bevel=0.004)
            _tanaman((wx, 0.55, 0.83), r=0.035, warna=(0.12, 0.32, 0.1, 1), acak=acak, n=4)
            _bunga((wx, 0.53, 0.85), 0.24, acak)
    _tong((1.12, 0.48, 0.025))
    _peti((1.3, 0.5, 0.025), 0.16, rotz=0.2)
    _peti((-1.32, 0.5, 0.025), 0.15, rotz=-0.15)
    # genangan memantulkan lampu (jalan basah malam hari)
    _genangan(0.45, -0.25, 1.2, 0.45, rot=0.2)
    _genangan(-0.85, -0.7, 0.9, 0.35, rot=-0.3)
    _genangan(1.35, -1.1, 0.7, 0.3, rot=0.1)
    _serakan(acak, 26, (-1.8, 1.8), (-1.6, 0.2), 0.0, [(0.45, 0.25, 0.08, 1), (0.55, 0.32, 0.1, 1), (0.85, 0.82, 0.74, 1)])
    _serakan(acak, 10, (-1.8, 1.8), (0.27, 0.58), 0.025, [(0.45, 0.25, 0.08, 1), (0.85, 0.82, 0.74, 1)])
    # garis tepi trotoar (batu kerb)
    box("ListBatuKerb", (10, 0.04, 0.035), (0, 0.24, 0.017), mat("ListBatuKerb", (0.48, 0.47, 0.45, 1), 0.8), bevel=0.003)


def detail_pabrik():
    acak = _acak.Random(11)
    for dx, dy in ((0, 0), (0.18, 0.04), (0.09, -0.12)):
        _tong((-1.05 + dx, 0.6 + dy, 0.0))
    _peti((1.0, 0.62, 0.0), 0.2, rotz=0.1)
    _peti((1.22, 0.6, 0.0), 0.17, rotz=-0.2)
    _peti((1.1, 0.6, 0.2), 0.15, rotz=0.35)
    _pohon((-1.7, 0.35, 0.0), 0.7)
    _pohon((1.75, 0.25, 0.0), 0.6)
    _tanaman((-0.55, 0.7, 0.04), r=0.06, acak=acak, n=4)
    _tanaman((0.6, 0.72, 0.04), r=0.06, acak=acak, n=4)
    besi = mat("BesiPagar", (0.05, 0.05, 0.055, 1), 0.45, metal=0.7)
    for sisi in (-1, 1):  # pagar besi, celah di depan gerbang
        for k in range(9):
            x = sisi * (0.45 + k * 0.13)
            cyl("BesiPagar", 0.007, 0.32, (x, 0.42, 0.16), besi, verts=8)
            bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.013, radius2=0.0, depth=0.03, location=(x, 0.42, 0.335))
            bpy.context.active_object.data.materials.append(besi)
        for z in (0.08, 0.27):
            box("BesiPagar", (1.05, 0.01, 0.012), (sisi * 0.97, 0.42, z), besi, bevel=0)
    lampu_gas((0.42, 0.36, 0.0))
    _genangan(-0.4, -0.3, 1.0, 0.4, rot=0.15)
    _genangan(0.9, -0.8, 0.8, 0.35, rot=-0.2)
    _serakan(acak, 22, (-1.8, 1.8), (-1.5, 0.4), 0.0, [(0.35, 0.3, 0.25, 1), (0.85, 0.82, 0.74, 1), (0.45, 0.28, 0.1, 1)])


def detail_kamar():
    acak = _acak.Random(5)
    for o in bpy.data.objects:  # kaca jendela: langit malam bercahaya bulan, bukan hitam pekat
        if o.name.startswith("KacaJendela") and o.data.materials:
            b = o.data.materials[0].node_tree.nodes.get("Principled BSDF")
            b.inputs["Emission Color" if "Emission Color" in b.inputs else "Emission"].default_value = (0.12, 0.2, 0.42, 1)
            b.inputs["Emission Strength"].default_value = 0.8
    # karpet berpola (dasar + bingkai + tengah)
    box("Karpet", (0.62, 0.95, 0.006), (0.42, -0.2, 0.003), mat("Karpet", (0.45, 0.1, 0.1, 1), 0.95), bevel=0.002)
    box("KarpetPinggir", (0.54, 0.87, 0.007), (0.42, -0.2, 0.0035), mat("KarpetPinggir", (0.85, 0.7, 0.4, 1), 0.95), bevel=0)
    box("KarpetTengah", (0.48, 0.81, 0.008), (0.42, -0.2, 0.004), mat("KarpetTengah", (0.4, 0.09, 0.09, 1), 0.95), bevel=0)
    # meja kecil + lilin menyala
    kayu = mat("KayuMeja", (0.4, 0.25, 0.12, 1), 0.6)
    box("KayuMeja", (0.28, 0.26, 0.4), (0.52, 0.78, 0.2), kayu, bevel=0.01)
    box("KayuLaci", (0.22, 0.01, 0.12), (0.52, 0.645, 0.28), mat("KayuLaci", (0.33, 0.2, 0.1, 1), 0.6), bevel=0.004)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.012, location=(0.52, 0.638, 0.28))
    bpy.context.active_object.data.materials.append(mat("LogamKuningan", (0.75, 0.55, 0.25, 1), 0.3, metal=1.0))
    cyl("LogamTatakan", 0.045, 0.01, (0.48, 0.76, 0.405), mat("LogamKuningan", (0.75, 0.55, 0.25, 1), 0.3, metal=1.0), verts=24)
    cyl("LilinPutih", 0.018, 0.1, (0.48, 0.76, 0.46), mat("LilinPutih", (0.95, 0.92, 0.82, 1), 0.5), verts=20)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.01, location=(0.48, 0.76, 0.525))
    api = bpy.context.active_object
    api.scale = (1, 1, 1.9)
    ma = mat("ApiLilin", (1.0, 0.7, 0.3, 1), 0.5)
    b = ma.node_tree.nodes.get("Principled BSDF")
    b.inputs["Emission Color" if "Emission Color" in b.inputs else "Emission"].default_value = (1.0, 0.6, 0.2, 1)
    b.inputs["Emission Strength"].default_value = 12.0
    api.data.materials.append(ma)
    bpy.ops.object.light_add(type="POINT", location=(0.48, 0.74, 0.56))
    l = bpy.context.active_object
    l.data.energy = 6
    l.data.color = (1.0, 0.62, 0.3)
    l.data.shadow_soft_size = 0.02
    # buku di meja
    box("SampulBuku", (0.1, 0.14, 0.025), (0.58, 0.82, 0.413), mat("SampulBuku", (0.15, 0.25, 0.4, 1), 0.7), bevel=0.002, rot=(0, 0, 0.3))
    # bingkai lukisan pemandangan
    box("KayuBingkai", (0.36, 0.02, 0.26), (-0.2, 0.965, 1.3), mat("KayuBingkai", (0.5, 0.33, 0.12, 1), 0.5), bevel=0.006)
    box("KertasLukisanLangit", (0.3, 0.005, 0.1), (-0.2, 0.952, 1.35), mat("KertasLukisanLangit", (0.55, 0.65, 0.75, 1), 0.8), bevel=0)
    box("KertasLukisanBukit", (0.3, 0.005, 0.1), (-0.2, 0.952, 1.25), mat("KertasLukisanBukit", (0.3, 0.45, 0.22, 1), 0.8), bevel=0)
    # sandal di samping ranjang
    for k, dx in enumerate((0.0, 0.08)):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.04, location=(0.42 + dx, -0.42 + k * 0.02, 0.012))
        sd = bpy.context.active_object
        sd.scale = (0.75, 1.6, 0.25)
        sd.rotation_euler = (0, 0, 0.15 * (k - 0.5))
        sd.data.materials.append(mat("Sandal", (0.35, 0.22, 0.4, 1), 0.85))
    _serakan(acak, 3, (0.2, 0.7), (-0.6, -0.5), 0.0, [(0.9, 0.88, 0.8, 1)])


def detail_akhir(nama):
    if nama in ("jalan_inggris", "jendela_malam"):
        detail_jalan()
    elif nama == "pabrik19":
        detail_pabrik()
    elif nama in ("kamar_tidur", "kamar_bangun"):
        detail_kamar()



def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    samples, res, names = 48, 1080, []
    REAL = [False]
    i = 0
    while i < len(argv):
        if argv[i] == "--sampel":
            samples = int(argv[i + 1]); i += 2
        elif argv[i] == "--realistis":
            REAL[0] = True; i += 1
        elif argv[i] == "--ukuran":
            res = int(argv[i + 1]); i += 2
        else:
            names.append(argv[i]); i += 1
    os.makedirs(OUT, exist_ok=True)
    DETAIL[0] = REAL[0]
    for name in names or list(SCENES):
        sc = reset()
        w, h = SCENES[name](res)
        sc.render.resolution_x, sc.render.resolution_y = w, h
        sc.cycles.samples = samples
        if REAL[0]:
            detail_akhir(name)
            realistis(sc, name)
        sc.render.filepath = os.path.join(OUT, name + ".png")
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + ".blend"))
        if name.startswith("rumah_"):
            bpy.context.view_layer.update()
            _cetak_ruang(sc.camera)
        bpy.ops.render.render(write_still=True)
        print("SELESAI", name, sc.render.filepath)


main()
