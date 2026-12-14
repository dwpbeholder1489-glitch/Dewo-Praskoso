"""Dasar Blender Ep02 "AI Juga Punya Cerita": dunia putih, bahan vinyl, bentuk dasar, kamera.

Disalin & disesuaikan dari video/ternyata-ep01/blender/gaya.py (kode buatan sendiri, bukan aset pihak lain).
"""
import math

import bpy
from mathutils import Vector


def reset(transparan=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.use_denoising = False  # build Ubuntu tanpa OpenImageDenoise
    sc.cycles.max_bounces = 6
    # Standard = warna vinyl tetap jenuh (AgX/Filmic memudarkan oranye & hitam)
    sc.view_settings.view_transform = "Standard"
    sc.view_settings.exposure = -0.35
    sc.render.image_settings.file_format = "PNG"
    sc.render.film_transparent = transparan
    sc.render.image_settings.color_mode = "RGBA" if transparan else "RGB"
    w = bpy.data.worlds.new("Putih")
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.92, 0.95, 0.97, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.45
    sc.world = w
    return sc


def mat(name, color, rough=0.35, emis=None, estr=0.0, metal=0.0, coat=0.25, sss=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = color
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    for k in ("Coat Weight", "Clearcoat"):
        if k in b.inputs:
            b.inputs[k].default_value = coat
            break
    for k in ("Subsurface Weight", "Subsurface"):
        if k in b.inputs:
            b.inputs[k].default_value = sss
            break
    if "Subsurface Radius" in b.inputs:
        b.inputs["Subsurface Radius"].default_value = (1.0, 0.4, 0.25)
    if "Subsurface Scale" in b.inputs:
        b.inputs["Subsurface Scale"].default_value = 0.03
    if emis is not None:
        ek = "Emission Color" if "Emission Color" in b.inputs else "Emission"
        b.inputs[ek].default_value = emis
        b.inputs["Emission Strength"].default_value = estr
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

def garis(nama, pts, r, m, order=3):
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
    sp.order_u = min(order, len(pts))
    o = bpy.data.objects.new(nama, cu)
    bpy.context.collection.objects.link(o)
    cu.materials.append(m)
    return o


def lantai_bayangan():
    """Penangkap bayangan: tak terlihat, hanya bayangannya (gambar transparan ditumpuk di UI putih)."""
    bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, 0))
    p = bpy.context.active_object
    p.name = "LantaiBayangan"
    p.is_shadow_catcher = True
    return p


def studio(kuat=1.0):
    area("Kunci", (-2.4, -3.2, 3.4), (0, 0, 0.8), 420 * kuat, 2.6, (1.0, 0.94, 0.86))
    area("Tepi", (2.6, 2.4, 2.8), (0, 0, 0.9), 300 * kuat, 1.8, (0.75, 1.0, 0.88))
    area("Isi", (2.8, -3, 1.0), (0, 0, 0.8), 120 * kuat, 3.5, (0.9, 0.95, 1.0))
