"""Shot Eps 4. Tiap @shot(lama) membangun set lalu mengembalikan atur(t) yang menggerakkan tokoh, benda, dan kamera."""
import dasar as D, render as R, waktu as W
from dasar import *
from orang import *
from gerak import Main
from kambing import Kambing
import alat_masak as A
import kos as K
import perabot as F
from barang import *

SHOT = {}


def shot(lama):
    def f(g):
        SHOT[g.__name__] = (g, lama)
        return g
    return f


def pegas(t, t0=0., hz=4.2, red=.32):
    """0 -> 1, melewati sedikit lalu diam"""
    u = t - t0
    if u <= 0:
        return 0.
    w = 2 * math.pi * hz
    d = w * math.sqrt(1 - red * red)
    return 1 - math.exp(-red * w * u) * (math.cos(d * u) + red * w / d * math.sin(d * u))


def kunyah(t, hz=2.6):
    return .5 + .5 * math.sin(2 * math.pi * hz * t)


def uap(induk, x, y, z, warna="#FFFFFF", kuat=.5):
    """kepulan uap = bola volume lembut yang naik; kembalikan fungsi atur(t)"""
    def f(s, b):
        s.N.remove(b)
        c = s.koor("Object")
        r = s.N.new("ShaderNodeVectorMath")
        r.operation = "LENGTH"
        s.L.new(c, r.inputs[0])
        lw = s.N.new("ShaderNodeLayerWeight")
        lw.inputs[0].default_value = .5
        n = s.bising(s.posisi(), 26, 4, .6)
        a = s.hit("MULTIPLY", s.hit("MULTIPLY", s.hit("POWER", s.peta(lw.outputs[1], 1., .0), 2.), s.peta(n, .35, .7)), s.nilai("kuat", kuat))
        e, tr, mx = s.N.new("ShaderNodeEmission"), s.N.new("ShaderNodeBsdfTransparent"), s.N.new("ShaderNodeMixShader")
        e.inputs[0].default_value, e.inputs[1].default_value = hexa(warna), .9
        s.L.new(a, mx.inputs[0]), s.L.new(tr.outputs[0], mx.inputs[1]), s.L.new(e.outputs[0], mx.inputs[2])
        s.L.new(mx.outputs[0], s.N["Material Output"].inputs["Surface"])
    m = bahan("uap" + warna, f)
    B = [bola((0, 0, 0), 1., m, induk, 20, 12, "uap") for _ in range(9)]
    for o in B:
        o.visible_shadow = o.visible_diffuse = False

    def atur(t, tinggi=.12, lebar=.012, laju=.55):
        for i, o in enumerate(B):
            u = (t * laju + i / len(B)) % 1
            r = lebar * (.5 + 1.6 * u) * math.sin(math.pi * u) ** .5
            o.location = (x + .5 * lebar * math.sin(i * 2.4 + u * 7), y + .3 * lebar * math.cos(i * 1.7 + u * 5), z + tinggi * u)
            o.scale = (r, r, r * 1.7)
    return atur


# ------------------------------------------------------------------ 12: bawah matang, atas masih beras
@shot(1.25)
def s12a():
    K.kamar("sore")
    mz = K.meja_rendah((0, .25, 0))
    A_ = A.penanak((0, .25, mz), potong=True)
    A.isi_potongan(A_, .049, .112, A.nasi(), 150000, "#EDE8DA", 2)
    A.isi_potongan(A_, .112, .158, A.beras(), 260000, "#CDBE90", 5)
    K.kecap((-.34, .32, mz))
    lampu("AREA", (.5, -.7, mz + .55), 9, "#FFF3E0", .35, (0, .25, mz + .1))
    lampu("AREA", (-.7, -.3, mz + .3), 3, "#BFD8FF", .4, (0, .25, mz + .1))
    U = [uap(A_, x, -.012, .085, kuat=.10) for x in (-.07, -.02, .03, .08)]
    # beberapa butir keras yang melompat kecil di atas
    kb = A._butir("lompat", "#E9DDB4", .0042, .38, .3, .3)
    L = [taruh(bpy.data.objects.new("l", kb.objects[i % 3].data)) for i in range(16)]
    r = random.Random(3)
    B = [(r.uniform(-.10, .10), r.uniform(0, .06), r.uniform(0, 1.0), r.uniform(.020, .050)) for _ in L]
    for o in L:
        o.parent = A_

    def atur(t):
        for i, u in enumerate(U):
            u(t + i * .37, .10, .017, .8)
        for o, (x, y, f, h) in zip(L, B):
            u = ((t + f) / .30) % 1
            o.location = (x + .004 * u, y - .004, .161 + 4 * h * u * (1 - u))
            o.rotation_euler = (u * 7 + f * 9, f * 20, u * 4)
        q = halus(0, 1.25, t)
        z = mz + campur(.085, .122, q)
        R.bidik((campur(.12, -.07, q), campur(-.62, -.30, q), z + campur(.10, .05, q)), (campur(0, .02, q), .25, z + .004), campur(48, 62, q), campur(-2, 2, q), fokus=(0, .25, z), fstop=2.4)
    return atur


@shot(W.lama(12) - 1.25)
def s12b():
    K.kamar("sore")
    o, k = Orang(jelaga=1.), Kambing(False)
    lampu("AREA", (-.9, -1.3, 1.9), 24, "#FFE6C4", .8, (0, .1, 1.35))
    lampu("AREA", (1.1, -.6, 1.5), 12, "#BFD8FF", .7, (0, .1, 1.35))
    dsr = dict(p=(0, .15, 0), condong=4, tk=(-.13, -.27, 1.02), ark=(.5, -.2, .8), jk=.8, tl=(.26, -.10, .78), bahu=.2)
    KN = [(0, rasa("senang", **dsr, kepala=(6, 2, 4), lihat=(-.2, .3)))]
    t = 0.
    for i in range(4):       # mengunyah lahap: rahang berputar, pipi naik turun
        KN += [(t, rasa("senang", **dsr, mulut=.0, lebar=.62, serong=.9, senyum=.5, gkep=-.035, kepala=(6, 2, 7), lihat=(-.2, .3), rona=.7)),
               (t + .13, rasa("senang", **dsr, mulut=.32, lebar=.55, serong=-.9, senyum=.4, gkep=.04, kepala=(4, -2, 1), lihat=(-.2, .3), rona=.7))]
        t += .26
    KN += [(1.14, rasa("kaget", **dsr, mulut=.0, lebar=.5, serong=.7, senyum=-.3, gkep=-.02, alis=.9, kepala=(5, 0, 4), lihat=(-.1, .1), mata=1.25, ciut=.8)),     # KRIUK: berhenti
           (1.50, rasa("datar", **dsr, mata=.95, serong=.5, senyum=-.35, lebar=.55, alis=.2, alis_b=.8, alis_m=.3, kepala=(5, 0, 5), lihat=(.12, -.05), ciut=.9))]     # hanya mata ke kamera
    M = Main(KN, kedip=(1.36,), hidup=.35)

    def atur(t):
        o.atur(M(t))
        y = kunyah(t, 3.1)
        k.atur((.47, .62, .55), -20, kepala=(6 * math.sin(t * 9), 8 + 5 * y, 7 * math.sin(t * 9.7)), rahang=.15 + .85 * y, mata=.28 + .1 * y, telinga=10 * math.sin(t * 8), badan=(0, 0, .50 + .012 * y))
        q = halus(1.1, 1.4, t)
        z = 1.455
        R.bidik((campur(.10, .04, q), campur(-1.52, -1.16, pegas(t, 1.12, 2.6, .6)), z + .02), (.075, .1, z - .06), 50, fokus=(0, -.02, z), fstop=2.0)
    return atur


# ------------------------------------------------------------------ 26: magnet menempel
@shot(W.lama(26))
def s26():
    m = A.Magnet()
    w = bpy.data.worlds.new("gelap")
    D.sc.world = w
    w.use_nodes = True
    b = w.node_tree.nodes["Background"]
    b.inputs[0].default_value, b.inputs[1].default_value = hexa("#2A3550"), .55
    # latar buram: lantai & dinding ruang mesin hangat
    bola((0, 0, 0), 14, polos("latar_makro", "#51657F", .8), None, 32, 20)
    for i in range(16):
        a = math.radians(20 + i * 23)
        bola((9 * math.cos(a), 9 * math.sin(a), -1.6 + 2.6 * ((i * 7) % 5) / 5), .16, pancar(f"bokeh{i % 2}", ("#FFB45E", "#6FC2E8")[i % 2], 9), None, 12, 8)
    lathe_ = A.lathe([(0, -2.0), (2.9, -2.0), (2.9, -1.94), (.12, -1.94), (.12, -1.9), (0, -1.9)], polos("alas_makro", "#6E7278", .5, 1., tonjol=.1, sk=30, variasi=.05), n=80, nama="alas")
    for x, y in ((1.5, -1.1), (1.7, .9), (-1.6, -1.0), (-1.5, 1.2)):
        putar([(.12, 0), (.12, .07), (.09, .09), (0, .09)], polos("sekrup", "#D8DADC", .25, 1.), 20, (x, y, -1.94))
        balok((x, y, -1.848), (.17, .03, .02), polos("celah_sekrup", "#33363A", .5, .8), 0)
    lampu("AREA", (2.8, -3.2, 2.0), 330, "#FFE8CC", 1.6, (0, 0, -.5))
    lampu("AREA", (-3.4, -2.2, -.2), 170, "#8FC4FF", 1.4, (0, 0, -.6))
    lampu("AREA", (.8, 3.5, -.6), 200, "#FFFFFF", 1.2, (0, 0, -.6))
    Tk = .98           # detik menempel: TAK

    def atur(t):
        if t < Tk:                                       # menunggu, mundur sedikit (ancang-ancang), lalu melesat
            c = 1 + .10 * halus(.35, .72, t)
            c = c - (c + .0) * halus(.74, Tk, t) ** 2.2
            m.atur(max(0, c), .0, .006 * math.sin(t * 70) * halus(.5, .74, t), regang=.10 * halus(.76, .95, t))
            g = 0
        else:
            u = t - Tk
            g = math.exp(-u * 9) * math.sin(u * 62)
            m.atur(0, .0, 0, regang=-.10 * math.exp(-u * 11) * math.cos(u * 48))
        m.g.location.z = .035 * g
        a = math.radians(campur(-128, -74, halus(-.3, 3.1, t)))
        d = campur(5.4, 4.3, halus(.3, 2.8, t))
        R.bidik((d * math.cos(a), d * math.sin(a), campur(-1.0, -.35, halus(0, 2.8, t)) + .02 * g), (0, 0, -.62), 46, fokus=(.25 * math.cos(a), .25 * math.sin(a), -.2), fstop=.20)
    return atur


# ------------------------------------------------------------------ 40: dari dalam panci
@shot(W.lama(40))
def s40():
    """panci direbahkan: sumbunya ke arah +Y, tokoh tetap tegak di depannya"""
    ct = polos("plafon", "#D9E2CC", .9)
    balok((0, 3.1, 1.4), (7, .05, 7), ct, 0)
    w = bpy.data.worlds.new("w")
    D.sc.world = w
    w.use_nodes = True
    b = w.node_tree.nodes["Background"]
    b.inputs[0].default_value, b.inputs[1].default_value = hexa("#E8DFC8"), .55
    # lampu kamar tampak di atas kepala
    bola((.95, 2.7, 2.35), .13, pancar("bohlam", "#FFE2B0", 7), None, 24, 14)
    lampu("AREA", (-1.6, .2, 2.4), 70, "#FFD9A8", 1.0, (0, 1.0, 1.3))
    lampu("AREA", (1.5, .3, 1.6), 30, "#CFE2FF", .9, (0, 1.0, 1.3))
    g = kosong("rebah", None, (0, 0, 1.33))
    g.rotation_euler = (-math.pi / 2, 0, 0)
    s_ = kosong("sk", g)
    s_.scale = (1.3, 1.3, 2.5)
    lathe_ = A.lathe(A._tebal(A.PANCI, .003), polos("alu_dalam", "#D5DADF", .32, .45, variasi=.04), induk=s_, n=96)
    A.lathe(A._tebal(A.BADAN, .006), polos("krem", A.KREM, .28, kilap=.6), induk=s_, n=96)
    lampu("AREA", (0, .17, 1.33), .75, "#EAF2FF", .16, (0, 1, 1.33)).visible_camera = False
    for i in range(5):      # garis takaran
        z = .085 + i * .020
        A.lathe([(.1212, z), (.1212, z + .0014), (.1226, z + .0014), (.1226, z)], polos("garis", "#4A4E55", .5), 60 + 4 * (i % 2), 88, induk=s_, n=12)
    tt = kosong("tutup", s_, (0, .150, .205))
    A.lathe(A.KUBAH, polos("krem", A.KREM, .28), induk=tt, n=80).location.y = -.150
    o, k = Orang(gaya="basah"), Kambing(False)
    # sendok nasi
    sd = kosong("sendok")
    ms = polos("sendok", "#F2EFE6", .3)
    bola((0, 0, .10), (.036, .010, .052), ms, sd, 24, 14)
    pipa([(0, 0, .06), (0, .004, 0), (0, 0, -.10)], [.010, .009, .011], ms, sd)
    P = dict(p=(-.02, 1.12, 0), tk=(-.235, -.30, 1.12), ark=(.1, -.2, 1), jk=1., sk=(-1, .3, -.4), tl=(.24, -.16, 1.02), arl=(-.6, -.3, .4), jl=.6)
    KN = [(0, rasa("senang", **P, condong=-4, kepala=(0, -6, -8), pinggul=(0, .10, .70), mata=.6)),
          (.42, rasa("gembira", **P, condong=14, kepala=(0, 8, 9), pinggul=(0, -.04, .82), tawa=0., mata=1.15, ciut=1.35, mulut=.75, lebar=1.4, gkep=-.04)),       # muncul penuh cinta
          (.85, rasa("gembira", **P, condong=17, kepala=(-4, 8, -8), pinggul=(.01, -.06, .83), tawa=0., mata=1.2, ciut=1.4, mulut=.85, lebar=1.45)),
          (1.42, rasa("gembira", **P, condong=17, kepala=(0, 6, 0), pinggul=(0, -.05, .82), tawa=0., mata=1.42, ciut=.55, mulut=.5, lebar=1.35, senyum=.9, alis=.8, alis_m=.9, rona=.3, gkep=-.05)),   # senyum membeku
          (1.92, rasa("cemas", **P, condong=16, kepala=(0, 5, 3), pinggul=(0, -.05, .82), mata=1.38, ciut=.5, mulut=.12, lebar=1.2, senyum=.15, serong=.5, alis=.6, alis_m=1.5, rona=.15))]
    M = Main(KN, kedip=(.30,), hidup=.4)

    def atur(t):
        tt.rotation_euler.x = math.radians(118 * pegas(t, .10, 1.5, .55))
        o.atur(M(t))
        bpy.context.view_layer.update()
        sd.location = o.titik_tangan("k")
        sd.rotation_euler = (.25, .22 + .12 * math.sin(t * 5) * (t < 1.4), 0)
        q = pegas(t, 1.18, 1.9, .55)
        k.atur((campur(1.1, .40, q), 1.42, .52), -20, kepala=(-6, 3 * math.sin(t * 9), -6 * q), rahang=kunyah(t, 1.5) * .6, mata=.36, lihat=(-.3, 0), telinga=6 * math.sin(t * 5))
        z = campur(.125, .20, halus(0, 1.3, t)) + .055 * pegas(t, 1.42, 2.6, .6)
        R.bidik((.012, z, 1.33 - .03), (.02, 1.6, 1.36), 21, campur(-3, 1.5, halus(0, 1.4, t)), fokus=(0, .95, 1.4), fstop=2.8)
    return atur
