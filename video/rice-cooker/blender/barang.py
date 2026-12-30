"""Barang kecil: aksesori kambing, sendok, kaleng beras, HP besar berlayar gambar, batang panas, dan pose siap pakai."""
import os, glob
from dasar import *
from orang import pose, rasa, ganti

SILA = dict(pinggul=(0, 0, .15), ak=(.13, -.27, -.03), al=(-.13, -.21, -.03), lk=(-1, -.45, .30), ll=(1, -.45, .30))
JONGKOK = dict(pinggul=(0, .10, .33), ak=(-.14, 0, 0), al=(.14, 0, 0), lk=(-.55, -1, .1), ll=(.55, -1, .1), condong=8)
BERLUTUT = dict(pinggul=(0, .10, .40), ak=(-.12, .34, -.07), al=(.12, .34, -.07), lk=(0, -1, -.6), ll=(0, -1, -.6))
TELUNGKUP = dict(rot=(90, 0, 0), ak=(-.10, .05, .02), al=(.10, .05, .02))
KDUDUK = dict(badan=(0, 0, .37), rot=(-34, 0, 0), kaki=dict(dk=(34, 0), dl=(34, 0), bk=(-52, 96), bl=(-52, 96)))


def lok(p, hadap, w):
    """titik dunia -> ruang lokal tokoh (akar di p, menghadap `hadap` derajat, tanpa rot lain)"""
    d = Vector(w) - Vector(p)
    return tuple(Matrix.Rotation(-math.radians(hadap), 3, "Z") @ d)


def lok3(q, w):
    """titik dunia -> ruang lokal tokoh dengan pose q (termasuk rot)"""
    r = math.radians
    M = Euler((r(q["rot"][0]), r(q["rot"][1]), r(q["hadap"] + q["rot"][2]))).to_matrix()
    return tuple(M.transposed() @ (Vector(w) - Vector(q["p"])))


def serbet(k):
    """serbet terikat di leher kambing"""
    m = kain("serbet", "#F4F1E8", 1, .3, "#D9482B")
    v, f = [], []
    n = 14
    for j in range(n + 1):
        u = j / n
        for i in range(n + 1):
            x = 2 * i / n - 1
            v.append((x * .115 * (1 - .85 * u), -.158 - .035 * (1 - x * x) - .02 * u + .012 * math.sin(x * 9) * u, .17 - .20 * u + .03 * x * x * (1 - u)))
    f = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(n) for i in range(n)]
    o = mesh("serbet", v, f, m, True, k.leher)
    o.modifiers.new("t", "SOLIDIFY").thickness = .008
    pipa([(.115 * math.cos(a), -.06 + .112 * math.sin(a), .175 - .02 * math.sin(a)) for a in [i * 2 * math.pi / 24 for i in range(25)]], .016, m, k.leher, "ikat")


def jepitan(k):
    """jepitan jemuran di moncong"""
    g = kosong("jepitan", k.kepala, (0, -.222, -.004))
    m = kayu("jepit", "#D9A95E", "#A8763A", (12, 1, 1), .5)
    for x in (-1, 1):
        balok((x * .032, -.006, .018), (.014, .020, .105), m, .003, (0, x * .18, 0), g)
    cincin_ = pipa([(-.022, -.018, .03), (0, -.022, .034), (.022, -.018, .03)], .004, polos("per_jepit", "#C9CCD0", .3, 1.), g)
    return g


def sendok(warna="#F2EFE6"):
    g = kosong("sendok")
    m = polos("sendok" + warna, warna, .3)
    bola((0, 0, .10), (.036, .010, .052), m, g, 24, 14)
    pipa([(0, 0, .06), (0, .004, 0), (0, 0, -.10)], [.010, .009, .011], m, g)
    return g


def kaleng(p=(0, 0, 0)):
    g = kosong("kaleng", None, p)
    putar([(0, 0), (.055, 0), (.055, .13), (.052, .13), (.052, .004), (0, .004)], polos("kaleng", "#C9CCD0", .3, 1., variasi=.08), 40, induk=g)
    putar([(.0556, .03), (.0556, .10)], polos("kaleng_label", "#D9482B", .5), 40, induk=g)
    return g


def hp_besar(p, gambar=None, tinggi=.30, rebah=-12, hadap=0.):
    """HP berdiri di penyangga; gambar = folder png (layar video). kembalikan (g, atur(i))"""
    g = kosong("hp_besar", None, p)
    g.rotation_euler = (math.radians(rebah), 0, math.radians(hadap))
    h, w = tinggi, tinggi * .52
    balok((0, 0, h / 2), (w, .014, h), polos("badan_hp", "#1B1D22", .3), .012, induk=g)
    L = sorted(glob.glob(gambar + "/*.jpg")) if gambar else []
    if not L:
        balok((0, -.0078, h / 2), (w * .92, .001, h * .94), pancar("layar_hp", "#9FD4FF", 1.6), 0, induk=g)
        return g, lambda i: None
    a, b = w * .46, h * .47
    o = mesh("layar", [(-a, -.0082, h / 2 - b), (a, -.0082, h / 2 - b), (a, -.0082, h / 2 + b), (-a, -.0082, h / 2 + b)], [(0, 1, 2, 3)], None, False, g)
    lu = o.data.uv_layers.new()
    for q, u in zip(lu.data, ((0, 0), (1, 0), (1, 1), (0, 1))):
        q.uv = u
    m = bpy.data.materials.new("layar_video")
    m.use_nodes = True
    N, K = m.node_tree.nodes, m.node_tree.links
    N.remove(N["Principled BSDF"])
    t, e = N.new("ShaderNodeTexImage"), N.new("ShaderNodeEmission")
    e.inputs[1].default_value = 1.25
    K.new(t.outputs[0], e.inputs[0])
    K.new(e.outputs[0], N["Material Output"].inputs["Surface"])
    o.data.materials.append(m)
    cad = {}

    def atur(i):
        i = max(0, min(len(L) - 1, int(i)))
        if i not in cad:
            cad.clear()
            for im in list(bpy.data.images):
                if im.name.startswith("ibu_"):
                    bpy.data.images.remove(im)
            cad[i] = bpy.data.images.load(L[i])
            cad[i].name = f"ibu_{i}"
        t.image = cad[i]
    atur(0)
    return g, atur


def batang_panas(p, tinggi=.26):
    """tabung kaca + isi membara + langit-langit. kembalikan atur(isi 0..1, merah 0..1)"""
    g = kosong("batang", None, p)
    mk = polos("bingkai_batang", "#3A3E47", .35, .6)

    def kc(s, b):
        b.inputs["Base Color"].default_value = hexa("#DDEBF2")
        b.inputs["Roughness"].default_value, b.inputs["Alpha"].default_value = .05, .16
    putar([(.030, 0), (.030, tinggi)], bahan("kaca_batang", kc), 32, induk=g)
    putar([(0, -.014), (.038, -.014), (.038, .006), (0, .006)], mk, 32, induk=g)
    putar([(0, tinggi - .004), (.038, tinggi - .004), (.038, tinggi + .016), (0, tinggi + .016)], mk, 32, induk=g)

    def isi(s, b):
        s.isi(b.inputs["Base Color"], "#30100A")
        s.isi(b.inputs["Emission Color"], s.campur(s.nilai("merah", 0.), "#FF8A1E", "#FF1E0C"))
        b.inputs["Emission Strength"].default_value = 1.25
    k = putar([(0, 0), (.0225, 0), (.0225, .92), (.018, .985), (0, 1.)], bahan("isi_batang", isi), 28, induk=g)

    def atur(h, merah=0., x=0.):
        k.scale.z = max(.02, h) * (tinggi - .008)
        k.location.x = x
        setel("isi_batang", "merah", merah)
    atur(.1)
    atur.g = g
    return atur
