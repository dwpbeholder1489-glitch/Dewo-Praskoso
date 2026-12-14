"""Benda & latar untuk "TERNYATA ADA ALASANNYA" Ep01: hero game FIKTIF (bukan aset game mana pun),
arena fiktif, dua toko fiktif, timbangan, dompet. Semua dibangun dari bentuk dasar."""
import math
import random

import bpy
from mathutils import Vector

from gaya import area, bola, garis, halus, kotak, mat, tabung, titik


def _grup(sebelum, nama, posisi=(0, 0, 0), rot=(0, 0, 0)):
    baru = [o for o in bpy.data.objects if o not in sebelum]
    akar = bpy.data.objects.new(nama, None)
    bpy.context.collection.objects.link(akar)
    for o in baru:
        if o.parent is None:
            o.parent = akar
    akar.location = posisi
    akar.rotation_euler = tuple(math.radians(a) for a in rot)
    return akar


def teks3d(isi, loc, ukuran, m, rot=(90, 0, 0), tebal=0.01, rata="CENTER"):
    bpy.ops.object.text_add(location=loc, rotation=tuple(math.radians(a) for a in rot))
    o = bpy.context.active_object
    o.data.body = isi
    o.data.size = ukuran
    o.data.extrude = tebal
    o.data.align_x = rata
    o.data.align_y = "CENTER"
    try:
        o.data.font = bpy.data.fonts.load("/home/user/Dewo-Praskoso/video/ternyata-ep01/public/fonts/Inter-Black.otf")
    except Exception:
        pass
    o.data.materials.append(m)
    return o


# ---------------------------------------------------------------- hero fiktif "Ksatria"
def hero(skin=False, nama="H", posisi=(0, 0, 0), rot=(0, 0, 0)):
    """Ksatria chibi. skin=False: zirah abu polos, jubah cokelat, pedang & perisai kayu.
    skin=True: zirah gelap bergaris emas + cahaya biru, tanduk emas, jubah merah tua, pedang menyala, aura."""
    sebelum = set(bpy.data.objects)
    if skin:
        zirah = mat(f"Zirah{nama}", (0.04, 0.05, 0.08, 1), rough=0.25, metal=0.9, coat=0.5)
        hias = mat(f"Hias{nama}", (1.0, 0.68, 0.18, 1), rough=0.2, metal=1.0)
        nyala = mat(f"Nyala{nama}", (0.05, 0.6, 1.0, 1), emis=(0.05, 0.65, 1.0, 1), estr=4)
        jubah = mat(f"Jubah{nama}", (0.35, 0.02, 0.04, 1), rough=0.6, sss=0.1, noise=0.2)
    else:
        zirah = mat(f"Zirah{nama}", (0.45, 0.47, 0.5, 1), rough=0.45, metal=0.7)
        hias = mat(f"Hias{nama}", (0.32, 0.33, 0.35, 1), rough=0.5, metal=0.6)
        nyala = mat(f"Celah{nama}", (0.01, 0.01, 0.015, 1), rough=0.3)
        jubah = mat(f"Jubah{nama}", (0.3, 0.18, 0.08, 1), rough=0.85, noise=0.3)
    kain = mat(f"Kain{nama}", (0.12, 0.1, 0.09, 1), rough=0.8)

    # kaki & badan
    for sx in (-1, 1):
        garis(f"HKaki{sx}", [(sx * 0.11, 0, 0.55), (sx * 0.12, 0, 0.3), (sx * 0.12, 0, 0.12)], 0.085, kain)
        bola(f"HSepatu{sx}", (sx * 0.12, -0.04, 0.07), (0.1, 0.15, 0.075), zirah)
        bola(f"HLutut{sx}", (sx * 0.12, -0.06, 0.33), (0.075, 0.05, 0.07), hias)
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.24, depth=0.5, location=(0, 0, 0.82))
    b = bpy.context.active_object; b.scale = (1, 0.75, 1)
    bv = b.modifiers.new("B", "BEVEL"); bv.width = 0.12; bv.segments = 6
    b.data.materials.append(zirah); halus(b, 1)
    kotak("Sabuk", (0, -0.005, 0.62), (0.47, 0.37, 0.07), hias, lvl=1, bevel=0.02)
    bola("Lambang", (0, -0.18, 0.88), (0.07, 0.02, 0.08), nyala if skin else hias)
    for sx in (-1, 1):
        bola(f"Bahu{sx}", (sx * 0.27, 0, 1.05), (0.15, 0.14, 0.1), hias if skin else zirah)
    # jubah di belakang
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0.2, 0.68))
    j = bpy.context.active_object
    j.scale = (0.52, 1, 0.85)
    j.rotation_euler = (math.radians(95), 0, 0)
    sd = j.modifiers.new("Tebal", "SOLIDIFY"); sd.thickness = 0.02
    j.data.materials.append(jubah)
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.subdivide(number_cuts=8); bpy.ops.object.mode_set(mode="OBJECT")
    for v in j.data.vertices:
        v.co.z += 0.06 * math.sin(v.co.x * 9) * (0.5 - v.co.y)
    halus(j, 1)
    # kepala-helm
    bola("Helm", (0, 0, 1.33), (0.25, 0.24, 0.25), zirah)
    kotak("Visor", (0, -0.235, 1.31), (0.3, 0.03, 0.07), nyala, lvl=1, bevel=0.01)
    kotak("Hidung", (0, -0.245, 1.25), (0.03, 0.02, 0.12), hias, lvl=0, bevel=0.005)
    if skin:
        for sx in (-1, 1):
            garis(f"Tanduk{sx}", [(sx * 0.2, 0, 1.45), (sx * 0.32, -0.02, 1.58), (sx * 0.3, -0.05, 1.75)], 0.03, hias)
        garis("Jambul", [(0, -0.12, 1.55), (0, 0.05, 1.63), (0, 0.22, 1.55), (0, 0.32, 1.38)], 0.035, nyala)
    else:
        bola("Pucuk", (0, 0, 1.6), (0.035, 0.035, 0.035), hias)
    # lengan
    for sx in (-1, 1):
        garis(f"HLengan{sx}", [(sx * 0.27, 0, 1.0), (sx * 0.33, -0.04, 0.82), (sx * 0.3, -0.14, 0.7)], 0.07, kain)
        bola(f"HSarung{sx}", (sx * 0.3, -0.17, 0.68), (0.07, 0.07, 0.07), zirah)
    # pedang (tangan kanan, tegak ke depan-atas)
    pedang = nyala if skin else mat(f"Bilah{nama}", (0.75, 0.77, 0.8, 1), rough=0.2, metal=1.0)
    kotak("Bilah", (0.3, -0.22, 1.08), (0.06, 0.015, 0.7), pedang, rot=(math.radians(-15), 0, 0), lvl=0, bevel=0.008)
    kotak("Pelindung", (0.3, -0.18, 0.74), (0.2, 0.04, 0.035), hias, rot=(math.radians(-15), 0, 0), lvl=0, bevel=0.01)
    if skin:
        titik("CahayaPedang", (0.3, -0.35, 1.1), 15, (0.3, 0.8, 1.0), r=0.1)
        titik("CahayaVisor", (0, -0.45, 1.32), 4, (0.3, 0.8, 1.0), r=0.1)
        aura = mat(f"Aura{nama}", (1, 0.8, 0.3, 1), emis=(1.0, 0.75, 0.3, 1), estr=15)
        random.seed(3)
        for i in range(26):
            a = random.uniform(0, 2 * math.pi); r = random.uniform(0.42, 0.62)
            s = random.uniform(0.008, 0.02)
            bola(f"Aura{i}", (r * math.cos(a), r * math.sin(a) * 0.6, random.uniform(0.1, 1.7)), (s, s, s), aura, lvl=0)
    else:
        kayu = mat(f"Perisai{nama}", (0.35, 0.2, 0.08, 1), rough=0.7, noise=0.5)
        bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.22, depth=0.05, location=(-0.36, -0.2, 0.8), rotation=(math.radians(80), 0, math.radians(-15)))
        bpy.context.active_object.data.materials.append(kayu)
        bola("Paku", (-0.37, -0.25, 0.8), (0.05, 0.03, 0.05), hias)
    return _grup(sebelum, f"Hero{nama}", posisi, rot)


# ---------------------------------------------------------------- arena fiktif
def arena():
    tanah = mat("Tanah", (0.16, 0.24, 0.12, 1), rough=0.9, noise=0.6)
    batu = mat("Batu", (0.3, 0.3, 0.33, 1), rough=0.8, noise=0.6)
    lajur = mat("Lajur", (0.2, 0.17, 0.13, 1), rough=0.85, noise=0.6)
    kotak("Tanah", (0, 4, -0.01), (30, 30, 0.02), tanah, lvl=0)
    kotak("Lajur", (0, 4, 0.0), (2.6, 30, 0.02), lajur, lvl=0)
    random.seed(11)
    for i in range(40):
        x = random.choice([-1, 1]) * random.uniform(1.6, 7); y = random.uniform(-1, 16)
        s = random.uniform(0.12, 0.45)
        bola(f"Batu{i}", (x, y, s * 0.4), (s, s * 0.9, s * 0.7), batu)
    rumput = mat("Rumput", (0.12, 0.35, 0.1, 1), rough=0.7)
    for i in range(70):
        x = random.choice([-1, 1]) * random.uniform(1.4, 6); y = random.uniform(-1, 12)
        bola(f"Rumpun{i}", (x, y, 0.08), (0.18, 0.18, 0.12), rumput)
    # menara kristal fiktif di kejauhan
    kristal = mat("Kristal", (0.3, 0.7, 1.0, 1), emis=(0.3, 0.75, 1.0, 1), estr=8)
    for x, y in ((-3.2, 10), (3.4, 13)):
        tabung(f"Tiang{x}", (x, y, 0), (x, y, 2.2), 0.45, batu)
        bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=0.35, depth=1.0, location=(x, y, 2.75))
        bpy.context.active_object.data.materials.append(kristal)
        titik(f"CahayaKristal{x}", (x, y - 0.6, 2.8), 300, (0.3, 0.7, 1.0), r=0.3)
    sc = bpy.context.scene
    nt = sc.world.node_tree
    bg = nt.nodes["Background"]
    grad = nt.nodes.new("ShaderNodeTexSky") if False else None
    langit = nt.nodes.new("ShaderNodeTexSky")
    langit.sky_type = "NISHITA"
    langit.sun_elevation = math.radians(6)
    langit.sun_rotation = math.radians(200)
    nt.links.new(langit.outputs["Color"], bg.inputs["Color"])
    bg.inputs[1].default_value = 0.25
    bpy.ops.object.light_add(type="SUN", rotation=(math.radians(70), 0, math.radians(-40)))
    sun = bpy.context.active_object; sun.data.energy = 2.5; sun.data.color = (1.0, 0.62, 0.35); sun.data.angle = math.radians(8)


# ---------------------------------------------------------------- dua toko fiktif (siang)
def toko_depan(x, nama_toko, warna_tenda, ramai=True):
    dinding = mat(f"DindingToko{x}", (0.85, 0.8, 0.7, 1), rough=0.85, noise=0.2)
    kayu = mat(f"KayuToko{x}", (0.3, 0.16, 0.07, 1), rough=0.6, noise=0.4)
    tenda = mat(f"Tenda{x}", warna_tenda, rough=0.7)
    putih = mat(f"TendaPutih{x}", (0.92, 0.9, 0.85, 1), rough=0.7)
    gelap = mat(f"Dalam{x}", (0.06, 0.05, 0.045, 1), rough=0.9)
    kotak(f"Dinding{x}", (x, 0.6, 1.6), (2.6, 1.2, 3.2), dinding, lvl=0)
    kotak(f"Pintu{x}", (x, 0.0, 1.05), (2.0, 0.05, 2.0), gelap, lvl=0)
    # tenda bergaris
    for i in range(8):
        m = tenda if i % 2 == 0 else putih
        kotak(f"Garis{x}{i}", (x - 1.3 + 0.1625 + i * 0.325, -0.35, 2.3), (0.325, 0.8, 0.04), m, rot=(math.radians(-18), 0, 0), lvl=0)
    papan = mat(f"Papan{x}", (0.07, 0.25, 0.2, 1) if ramai else (0.25, 0.1, 0.1, 1), rough=0.6)
    kotak(f"Papan{x}", (x, -0.02, 2.75), (2.2, 0.06, 0.42), papan, lvl=0, bevel=0.01)
    teks3d(nama_toko, (x, -0.06, 2.75), 0.24, mat(f"TeksPapan{x}", (1, 0.95, 0.85, 1), rough=0.4))
    # rak & barang di dalam
    warna = [(0.75, 0.12, 0.05, 1), (0.95, 0.62, 0.08, 1), (0.12, 0.35, 0.7, 1), (0.15, 0.55, 0.25, 1), (0.85, 0.83, 0.78, 1)]
    for r in range(4):
        z = 0.35 + r * 0.42
        kotak(f"Rak{x}{r}", (x, 0.35, z), (1.9, 0.3, 0.03), kayu, lvl=0)
        xx = x - 0.9
        while xx < x + 0.9:
            w = random.uniform(0.06, 0.13); h = random.uniform(0.1, 0.25)
            kotak(f"B{x}{r}{xx:.2f}", (xx, 0.33, z + h / 2 + 0.015), (w, 0.12, h), mat("BT", random.choice(warna), rough=0.45), lvl=0, bevel=0.003)
            xx += w + 0.015
    kotak(f"Meja{x}", (x, -0.45, 0.45), (1.6, 0.5, 0.9), kayu, lvl=0, bevel=0.02)
    titik(f"LampuDalam{x}", (x, 0.2, 1.9), 60, (1.0, 0.85, 0.65), r=0.3)


def dua_toko():
    random.seed(5)
    jalan = mat("Trotoar", (0.55, 0.53, 0.5, 1), rough=0.85, noise=0.4)
    kotak("Trotoar", (0, -2, -0.02), (14, 6, 0.04), jalan, lvl=0)
    toko_depan(-1.45, "TOKO MAWAR", (0.75, 0.15, 0.12, 1))
    toko_depan(1.45, "TOKO MELATI", (0.15, 0.4, 0.75, 1))
    sc = bpy.context.scene
    bg = sc.world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.55, 0.72, 0.95, 1)
    bg.inputs[1].default_value = 1.0
    bpy.ops.object.light_add(type="SUN", rotation=(math.radians(50), math.radians(10), math.radians(-30)))
    sun = bpy.context.active_object; sun.data.energy = 3.2; sun.data.color = (1.0, 0.92, 0.8); sun.data.angle = math.radians(3)


# ---------------------------------------------------------------- timbangan
def timbangan(miring=0.0, nama="Tb"):
    """miring derajat: + = piring kiri (layar) lebih berat/turun."""
    sebelum = set(bpy.data.objects)
    kuning = mat(f"Kuningan{nama}", (0.85, 0.58, 0.2, 1), rough=0.25, metal=1.0)
    kayu = mat(f"Alas{nama}", (0.2, 0.1, 0.05, 1), rough=0.4, coat=0.5, noise=0.3)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.42, depth=0.1, location=(0, 0, 0.05))
    a = bpy.context.active_object; a.data.materials.append(kayu)
    bv = a.modifiers.new("B", "BEVEL"); bv.width = 0.02; bv.segments = 3
    tabung("Tiang", (0, 0, 0.1), (0, 0, 1.5), 0.04, kuning, 0)
    bola("Puncak", (0, 0, 1.55), (0.07, 0.07, 0.07), kuning)
    th = math.radians(miring)
    L = 0.85
    kiri = Vector((-L * math.cos(th), 0, 1.5 - L * math.sin(th)))
    kanan = Vector((L * math.cos(th), 0, 1.5 + L * math.sin(th)))
    tabung("Lengan", tuple(kiri), tuple(kanan), 0.025, kuning, 0)
    for nm, uj in (("Kiri", kiri), ("Kanan", kanan)):
        bola(f"Ujung{nm}", tuple(uj), (0.04, 0.04, 0.04), kuning)
        piring = uj + Vector((0, 0, -0.62))
        for dx, dy in ((-0.2, -0.1), (0.2, -0.1), (0, 0.2)):
            tabung(f"Tali{nm}{dx}{dy}", tuple(uj), (piring.x + dx, piring.y + dy, piring.z + 0.03), 0.004, kuning, 0)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=0.3, location=tuple(piring + Vector((0, 0, 0.1))))
        p = bpy.context.active_object
        p.scale = (1, 1, 0.3)
        p.data.materials.append(kuning)
        bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="DESELECT"); bpy.ops.object.mode_set(mode="OBJECT")
        for v in p.data.vertices:
            v.select = v.co.z > 0
        bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.delete(type="VERT"); bpy.ops.object.mode_set(mode="OBJECT")
        sd = p.modifiers.new("T", "SOLIDIFY"); sd.thickness = 0.02
        bpy.ops.object.shade_smooth()
    return _grup(sebelum, f"Timbangan{nama}")


def piring_timbangan(miring):
    """posisi tengah atas piring kiri/kanan (untuk menaruh ikon di Remotion)."""
    th = math.radians(miring)
    L = 0.85
    return (Vector((-L * math.cos(th), 0, 1.5 - L * math.sin(th) - 0.52)),
            Vector((L * math.cos(th), 0, 1.5 + L * math.sin(th) - 0.52)))


# ---------------------------------------------------------------- dompet berwajah
def dompet(ekspresi="pasrah", nama="D"):
    sebelum = set(bpy.data.objects)
    kulit = mat(f"KulitDompet{nama}", (0.16, 0.06, 0.025, 1), rough=0.6, noise=0.35)
    jahit = mat(f"Jahitan{nama}", (0.7, 0.55, 0.3, 1), rough=0.8)
    putih = mat(f"PutihD{nama}", (0.92, 0.9, 0.86, 1), rough=0.15, coat=0.6)
    hitam = mat(f"HitamD{nama}", (0.0, 0.0, 0.0, 1), rough=0.1)
    kotak("Dompet", (0, 0, 0.13), (0.36, 0.05, 0.26), kulit, rot=(math.radians(-8), 0, 0), lvl=0, bevel=0.02)
    kotak("Lipatan", (0, -0.027, 0.13), (0.36, 0.004, 0.006), mat(f"Gelap{nama}", (0.05, 0.02, 0.01, 1), rough=0.7), rot=(math.radians(-8), 0, 0), lvl=0)
    for z in (0.017, 0.243):
        kotak(f"Jahitan{z}", (0, -0.03 - (z - 0.13) * 0.14, z), (0.33, 0.003, 0.003), jahit, lvl=0)
    kaget = ekspresi == "kaget"
    for s in (-1, 1):
        x = s * 0.06
        r = 0.034 if kaget else 0.03
        bola(f"Mata{s}", (x, -0.04, 0.17), (r, 0.012, r), putih)
        bola(f"Pupil{s}", (x, -0.052, 0.163 if not kaget else 0.17), (0.012, 0.004, 0.012), hitam, lvl=0)
        if not kaget:
            kotak(f"Kelopak{s}", (x, -0.05, 0.188), (0.068, 0.008, 0.03), kulit, lvl=1)
        miring = -s * (18 if not kaget else -10)
        kotak(f"Alis{s}", (x, -0.048, 0.225 if kaget else 0.212), (0.05, 0.005, 0.008), hitam, rot=(0, math.radians(miring), 0), lvl=1)
    if kaget:
        bola("Mulut", (0, -0.045, 0.085), (0.022, 0.006, 0.028), hitam, lvl=0)
    else:
        garis("Mulut", [(-0.035, -0.045, 0.085), (0, -0.046, 0.094), (0.035, -0.045, 0.085)], 0.004, hitam)
    return _grup(sebelum, f"Dompet{nama}")
