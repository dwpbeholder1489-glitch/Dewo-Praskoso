"""Objek 3D seri "TOKO SUBUR — Bagaimana dan Mengapa?".

Membuat gambar 3D DIAM (PNG latar transparan) + file .blend per objek.
Kemasan sengaja generik (tanpa merek pihak lain).

Pakai (dari folder video/toko-subur-ep01):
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
OUT = os.path.normpath(os.path.join(HERE, "..", "public", "3d"))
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


SCENES = {
    "dus_tertutup": scene_dus_tertutup,
    "dus_terbuka": scene_dus_terbuka,
}


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    samples, res, names = 48, 1080, []
    i = 0
    while i < len(argv):
        if argv[i] == "--sampel":
            samples = int(argv[i + 1]); i += 2
        elif argv[i] == "--ukuran":
            res = int(argv[i + 1]); i += 2
        else:
            names.append(argv[i]); i += 1
    os.makedirs(OUT, exist_ok=True)
    for name in names or list(SCENES):
        sc = reset()
        w, h = SCENES[name](res)
        sc.render.resolution_x, sc.render.resolution_y = w, h
        sc.cycles.samples = samples
        sc.render.filepath = os.path.join(OUT, name + ".png")
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, name + ".blend"))
        bpy.ops.render.render(write_still=True)
        print("SELESAI", name, sc.render.filepath)


main()
