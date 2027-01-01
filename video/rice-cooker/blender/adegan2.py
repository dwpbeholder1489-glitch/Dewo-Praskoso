"""Video ibu di HP + shot 14-25."""
from adegan1 import *
IBU = "/tmp/claude-0/s/952685976591/scratchpad/ibu"      # hasil render ibu1..3 (film.py ibu1 <IBU> 400 6 12 0/1)


def dapur_ibu():
    m = polos("dinding_ibu", "#F1D9A8", .85, tonjol=.1, sk=12, variasi=.05)
    balok((0, 1.0, 1.3), (4, .06, 3), m, 0)
    balok((0, .95, .86), (4, .5, .05), kayu("meja_ibu", "#A97544", "#7A4E28", (1, 12, 12), .45), .01)
    balok((0, .90, 1.86), (1.7, .20, .03), kayu("rak_ibu", "#8A5A33", "#5A3519", (1, 12, 12)), .005)
    for i, (x, w) in enumerate(((-.62, "#C8443A"), (-.38, "#E9B23C"), (.36, "#2F6E73"), (.62, "#E9E2D2"))):
        putar([(0, 0), (.07, 0), (.08, .13), (.075, .13), (.066, .006), (0, .006)], polos(f"wadah{i}", w, .3), 28, (x, .90, 1.875))
    bola((-.62, .92, 1.15), (.16, .05, .16), polos("wajan", "#2A2C30", .4, .8), None, 28, 16)
    wd = bpy.data.worlds.new("w")
    D.sc.world = wd
    wd.use_nodes = True
    b = wd.node_tree.nodes["Background"]
    b.inputs[0].default_value, b.inputs[1].default_value = hexa("#FFE9C8"), .6
    lampu("AREA", (-1.0, -1.5, 2.1), 46, "#FFE9CC", .9, (0, 0, 1.3))
    lampu("AREA", (1.3, -.8, 1.7), 16, "#FFD0A0", .7, (0, 0, 1.3))


def ibu_():
    return Orang("ibu", baju="#2F7F86", dua="#F6E7B8", ibu=True)


@shot(W.lama(14))
def ibu1():
    dapur_ibu()
    o = ibu_()
    P = dict(tl=(.24, -.02, .84), arl=(-.8, -.4, -.4), jl=.6, sl=(1, .3, 0), sk=(-1, .2, -.4))
    d, a = dict(tk=(-.25, -.05, .84), ark=(.8, -.4, -.4), jk=.6), dict(tk=(-.215, -.32, 1.13), ark=(.05, -.1, 1), jk=1., jt_k=1.)
    M = Main([(0, rasa("senang", **P, **d, kepala=(0, 4, 4))), (.6, rasa("heran", **P, **d, kepala=(0, 0, -7))), (1.35, rasa("sombong", **P, **d, kepala=(0, 6, 4), mata=.8)),
              (2.40, rasa("sombong", **P, **a, kepala=(-3, 6, 8), mata=.85, alis=.8)), (3.10, rasa("senang", **P, **{**a, "tk": (-.215, -.36, 1.16)}, kepala=(-3, -2, -5), mata=.95, alis=1.))], kedip=(1.0, 2.1, 3.7))

    def atur(t):
        o.atur(M(t))
        R.bidik((-.01, -1.42, 1.36), (-.02, 0, 1.32), 40, fokus=(0, 0, 1.4), fstop=6)
    return atur


@shot(W.lama(15))
def ibu2():
    dapur_ibu()
    o = ibu_()
    pn = kosong("pn", None, (0, -.36, .93))
    A.panci(pn)
    A.permukaan(kosong("i", pn), .135, .120, A.nasi(), 90000, "#F6F1E2", 3, .075)
    balok((0, -.36, .90), (1.4, .5, .05), kayu("meja_ibu", "#A97544", "#7A4E28", (1, 12, 12), .45), .01)
    tt = putar([(0, .035), (.016, .035), (.018, .012), (.12, .010), (.140, 0), (.12, .004), (0, .004)], polos("tutup_ibu", "#D9DCDF", .25, 1.), 48)
    em = lampu("POINT", (0, -.36, 1.12), 0, "#FFC85A", .05)
    em.visible_glossy = False
    sinar = []
    for i in range(14):
        a = i * 2 * math.pi / 14
        sinar.append(balok((0, .55, 1.32), (.05, .002, 1.7), pancar("sinar", "#FFE08A", .9), 0, (0, a, 0)))
    U = uap(None, .02, -.38, 1.08, kuat=.18)
    P = dict(condong=5, sk=(-1, .1, -.2), sl=(1, .2, 0), tl=(.24, -.24, 1.02), arl=(-.6, -.6, 0), jl=.5)
    M = Main([(0, rasa("senang", **P, tk=(-.05, -.38, 1.15), ark=(.6, -.6, -.2), jk=.8, kepala=(0, -18, 0), lihat=(0, -.6))), (.30, rasa("senang", **P, tk=(-.36, -.30, 1.25), ark=(.4, -.6, .4), jk=.8, kepala=(0, -14, 5), lihat=(0, -.6))),
              (.85, rasa("sombong", **P, tk=(-.36, -.30, 1.22), ark=(.4, -.6, .4), jk=.8, kepala=(0, 8, -6), mata=.62, alis_b=.6, serong=.5))], kedip=(.8,))

    def atur(t):
        q = M(t)
        o.atur(q)
        T_ = Vector(o.titik_tangan("k"))
        u = halus(.22, .42, t)
        tt.location = Vector((0, -.36, 1.082)).lerp(T_ + Vector((.03, -.02, -.05)), u)
        tt.rotation_euler = (0, 1.0 * u, 0)
        g = pegas(t, .38, 1.6, .6)
        em.data.energy = 7 * max(0, g)
        for i, s in enumerate(sinar):
            s.rotation_euler.y = i * 2 * math.pi / 14 + t * .5
            s.scale = (max(.001, g),) * 3
        U(t, .24, .03, .6)
        R.bidik((0, -1.62, 1.44), (0, 0, 1.27), 40, fokus=(0, -.1, 1.3), fstop=6)
    return atur


@shot(W.lama(36))
def ibu3():
    dapur_ibu()
    o = ibu_()
    P = dict(tk=(.03, -.21, .98), tl=(-.03, -.25, 1.03), ark=(1, .1, .1), arl=(-1, .1, .1), jk=.6, jl=.6, sk=(-1, -.1, -.3), sl=(1, -.1, -.3), bahu=.2)
    KN = [(0, rasa("sombong", **P, kepala=(0, 6, 0), mata=.7))]
    for i in range(3):
        KN += [(.45 + .8 * i, rasa("sombong", **P, kepala=(0, -12, 0), mata=.35, alis=.5)), (.85 + .8 * i, rasa("sombong", **P, kepala=(0, 8, 0), mata=.7, alis=.6))]
    M = Main(KN, kedip=())

    def atur(t):
        o.atur(M(t))
        R.bidik((0, -1.36, 1.36), (0, 0, 1.31), 40, fokus=(0, 0, 1.4), fstop=6)
    return atur


# ------------------------------------------------------------------ 14: satu ruas jari
@shot(W.lama(14))
def s14():
    K.kamar("sore")
    mz = K.meja_rendah((0, -.05, 0), (1.05, .50, .30))
    g, layar = hp_besar((-.235, -.10, mz), IBU + "/ibu1", .46, -10, 10)
    balok((-.235, .0, mz + .02), (.16, .10, .04), polos("dudukan_hp", "#D9482B", .5), .008)
    cl = lampu("AREA", (-.15, -.16, mz + .3), 1.2, "#FFE9C8", .2, (.2, .5, .9))
    cl.visible_camera = False
    c = A.penanak((.20, -.05, mz), tahap=2)
    air = lathe_air(c, .125)
    o, k = Orang(jelaga=1.), Kambing(False)
    lampu("AREA", (-.9, -1.4, 1.7), 18, "#FFE6C4", .8, (0, .4, 1.))
    PP = (.18, .56, 0)
    P = dict(p=PP, hadap=0, **{**JONGKOK, "pinggul": (0, 0, .46), "condong": 6}, sk=(-1, .1, -.2), sl=(1, .2, 0), tl=(.30, -.30, .58), jl=.4)
    ank = dict(tk=(-.26, -.24, .98), ark=(.05, -.1, 1), jk=1., jt_k=1.)
    cel = dict(tk=lok(PP, 0, (.18, -.01, mz + .335)), ark=(.0, -.12, -1), jk=1., jt_k=1.)
    M = Main([(0, rasa("heran", **P, tk=(-.30, -.26, .72), ark=(-.2, -.6, .6), jk=.1, kepala=(-26, -8, 7), lihat=(-.4, -.3))), (.95, rasa("senang", **P, tk=(-.30, -.26, .70), ark=(-.2, -.6, .5), jk=.3, kepala=(-28, -8, -4), lihat=(-.5, -.3))),
              (2.62, rasa("senang", **P, **ank, kepala=(-22, -4, 8), lihat=(-.4, -.2), mata=1.2, alis=.9)), (3.22, rasa("datar", **{**P, "condong": 24}, **cel, kepala=(0, -20, -3), lihat=(0, -.7), mata=.9, alis=-.5, alis_m=-.5, senyum=-.2))], kedip=(.8, 2.3))

    def atur(t):
        layar(t * 12)
        o.atur(M(t))
        n = pegas(t, 2.78, 1.6, .5)
        k.atur((-.44, .80, .10), 14, **{**KDUDUK, 'kaki': dict(KDUDUK['kaki'], dl=(34 - 128 * n, 60 * n))}, kepala=(8, 0, 6 * n), mata=.5 + .25 * n, lihat=(.2, -.1), rahang=.1, telinga=8 * n)
        R.bidik((-.01, -1.50 + .03 * t, .82), (-.02, .2, .68), 38, fokus=(-.05, .1, .7), fstop=6)
    return atur


def lathe_air(induk, z, r=.120, warna="#8CCBEA"):
    return putar([(r, z), (r * .5, z + .0004), (0, z)], A.air_("air_atas", warna, .55), 48, induk=induk, nama="air_atas")


# ------------------------------------------------------------------ 15: jari ibu selalu pas
@shot(W.lama(15))
def s15():
    K.kamar("sore")
    mz = K.meja_rendah((0, -.05, 0), (1.05, .50, .30))
    g, layar = hp_besar((0, -.05, mz), IBU + "/ibu2", .46, -10, 0)
    e = lampu("AREA", (0, -.25, mz + .28), 0, "#FFD27A", .3, (0, -1, .5))
    e.visible_camera = False

    def atur(t):
        layar(t * 12)
        e.data.energy = 2 * halus(.35, .6, t)
        q = halus(-.2, 2.1, t)
        R.bidik((campur(.05, 0, q), campur(-.95, -.66, q), mz + campur(.32, .27, q)), (0, -.05, mz + campur(.225, .245, q)), 42, campur(-2.5, 0, q), fokus=(0, -.03, mz + .25), fstop=5)
    return atur


# ------------------------------------------------------------------ 16: bubur
@shot(W.lama(16))
def s16():
    K.kamar("sore")
    mz = K.meja_rendah((0, -.05, 0))
    c = A.penanak((0, -.05, mz), tahap=2)
    mb = polos("bubur", "#F3EBD6", .22, sss=.4, kilap=.8, tonjol=.25, sk=30)
    putar([(.120, .150), (.07, .153), (0, .151)], mb, 48, induk=c, nama="bubur")
    sd = sendok("#D9A95E")
    L = Lunak("jatuh", mb, None, .010, 5)
    gb = bola((0, 0, 0), .03, mb, None, 20, 12, "gumpal")
    o, k = Orang(jelaga=1.), Kambing(False)
    sr = pipa([(0, 0, 0), (0, 0, .30)], .008, polos("sedotan", "#E2453A", .4), None, "sedotan", 12)
    mk = putar([(0, 0), (.06, 0), (.095, .07), (.09, .07), (.056, .006), (0, .006)], polos("mangkuk_k", "#3F6FA8", .3), 36, (.42, .66, .0))
    mj = balok((.42, .66, .20), (.26, .26, .40), kayu("dus", "#C9975A", "#A8763A", (1, 1, 12), .8), .01)
    mk.location.z = .40
    lampu("AREA", (-.9, -1.4, 1.6), 20, "#FFE6C4", .8, (0, .3, .9))
    PP = (-.04, .52, 0)
    P = dict(p=PP, **{**JONGKOK, "pinggul": (0, 0, .40), "condong": 4}, sk=(-1, .1, -.2), sl=(1, .2, -.4))
    sdk = dict(tk=lok(PP, 0, (-.27, -.02, mz + .37)), ark=(.8, -.5, .1), jk=1.)
    j0, j1 = dict(tl=(.28, -.26, .56), arl=(-.3, -.8, 0), jl=.5), dict(tl=(.19, -.34, .82), arl=(-.1, .1, 1), jl=1., jt_l=1.)
    M = Main([(0, rasa("cemas", **P, **sdk, **j0, kepala=(-6, -18, 0), lihat=(-.1, -.7))), (1.02, rasa("heran", **P, **sdk, **j1, kepala=(6, -12, 8), lihat=(.35, -.3), mata=1.1)),
              (1.52, rasa("sedih", **P, **sdk, **j1, kepala=(12, -14, -9), lihat=(.45, -.25), mata=1.0, alis_m=1.8, mulut=.08))], kedip=(1.42,))

    def atur(t):
        q = M(t)
        o.atur(q)
        T_ = Vector(o.titik_tangan("k"))
        sd.location = T_ + Vector((.10, 0, 0))
        rt = math.radians(campur(62, 105, halus(.0, .8, t)))
        sd.rotation_euler = (0, math.radians(92), 0)
        uj = T_ + Vector((.205, -.005, .0))
        # untaian bubur: menipis lalu putus, gumpalan jatuh ke panci
        jt = uj.z - (mz + .152)
        u = halus(.05, .75, t)
        v = min(1, max(0, (t - .55) / .30)) ** 2
        z1 = campur(uj.z - .02, mz + .155, max(u * .75, v))
        r0 = campur(.034, .010, halus(.1, .8, t))
        L.v, L.f = [], []
        P_ = [Vector((uj.x + .004 * math.sin(i * 1.3 + t * 5), uj.y, campur(uj.z - .004, z1, i / 7))) for i in range(8)]
        L.tabung(P_, [campur(r0, .007 + .014 * abs(math.sin(i * 2.1 + t * 3)), min(1, i / 4)) * (1 if t < .86 else max(.25, 1 - (t - .86) * 1.4)) + .002 for i in range(8)], Vector((0, 1, 0)), 12)
        L.jadi()
        L.o.hide_render = t > 1.05
        gb.location = (uj.x, uj.y, z1)
        r = .028 * (1 - .7 * halus(.80, .95, t))
        gb.scale = (r / .03 * 1.0, r / .03, r / .03 * 1.25)
        dagu(k, (.385, .57, .66), p=(.55, 1.05, 0), hadap=-18, badan=(0, 0, .5), kepala=(0, -8, 0), leher=16, rahang=.10 + .12 * abs(math.sin(t * 11)), mata=.12, telinga=5 * math.sin(t * 8))
        sr.location, sr.rotation_euler = (.418, .64, .43), (math.radians(10), math.radians(-7), 0)
        q_ = pegas(t, .78, 1.45, .8)
        R.bidik((campur(.10, .04, q_), campur(-.80, -1.02, q_), campur(mz + .34, 1.02, q_)), (campur(.0, .05, q_), campur(-.02, .4, q_), campur(mz + .27, .98, q_)), campur(46, 38, q_), fokus=(0, campur(-.03, .28, q_), campur(mz + .3, 1.0, q_)), fstop=2.6)
    return atur


# ------------------------------------------------------------------ 17: garis takaran
@shot(W.lama(17))
def s17():
    K.kamar("sore")
    mz = K.meja_rendah((0, .10, 0))
    c = A.penanak((0, .10, mz), potong=True, tahap=2)
    A.isi_potongan(c, .049, .080, A.beras(), 130000, "#D8CBA0", 4)
    air = A.air_potongan(c, .078)
    G = []
    for i in range(5):
        z = .092 + i * .020
        l = 58 if i % 2 == 0 else 36
        G.append(A.lathe([(.1190, z), (.1190, z + .003), (.1226, z + .003), (.1226, z)], polos("garis", "#3A3E45", .5) if i != 2 else pancar("garis_pas", "#E2453A", .8), 90 - l, 90 + l, induk=c, n=16))
    lampu("AREA", (.5, -.7, mz + .6), 11, "#FFF3E0", .35, (0, .1, mz + .1))
    lampu("AREA", (-.7, -.4, mz + .3), 4, "#BFD8FF", .4, (0, .1, mz + .1))
    o, k = Orang(jelaga=1.), Kambing(False)
    PP = (.46, .34, 0)
    P = dict(p=PP, hadap=-55, **{**JONGKOK, "pinggul": (0, 0, .46), "condong": 4}, tl=(.30, -.30, .55), sk=(-1, .1, .2))
    M = Main([(0, rasa("senang", **P, kepala=(0, -14, 0), lihat=(-.2, -.5))), (2.1, rasa("sombong", **P, kepala=(4, -10, 8), lihat=(-.4, -.4))), (2.62, rasa("kaget", **P, kepala=(0, 0, -5), lihat=(-.3, 0), mulut=.4))], kedip=(1.0,))
    Z = [1.10, 1.33, 1.56, 1.79, 1.99]

    def atur(t):
        for i, x in enumerate(G):
            s_ = pegas(t, Z[i], 4.5, .4)
            x.hide_render = s_ <= .01
            x.scale = (1, 1, 1)
        air(campur(.080, .1325, halus(.25, 2.15, t)) + .0014 * math.sin(t * 16) * (1 - halus(2.1, 2.4, t)))
        q = M(t)
        w = Vector((.40, .12, mz + .42)).lerp(Vector((.075, .115, mz + .31)), halus(1.95, 2.40, t))
        d = pegas(t, 2.62, 2.6, .5)
        w = w.lerp(Vector((.36, .12, mz + .45)), d)
        tangan(q, o, "k", w, (-.45, -.05, -1))
        q["jk"], q["jt_k"] = 1., 1.
        o.atur(q)
        # kaki kambing dari kiri menepis
        n = halus(2.25, 2.62, t)
        m = .10 * math.exp(-max(0, t - 2.62) * 5) * math.sin(max(0, t - 2.62) * 20)
        k.atur((campur(-1.35, -.62, n) + m, .34, .10), 90, kepala=(0, -4, 0), rahang=0, mata=.5, kaki=dict(dk=(-86 + 14 * math.sin(math.pi * halus(2.4, 2.9, t)), 6), dl=(0, 0)))
        q_ = halus(0, 2.0, t)
        z_ = halus(2.0, 2.6, t)
        R.bidik((0, campur(campur(-.78, -.46, q_), -.72, z_), mz + campur(campur(.24, .16, q_), .155, z_)), (0, .1, mz + campur(campur(.13, .125, q_), .19, z_)), 46, fokus=(0, .12, mz + .12), fstop=4)
    return atur


# ------------------------------------------------------------------ 18: melawan kantuk
def jari_mata(o, q, u):
    """dua telunjuk menahan kelopak mata tetap terbuka"""
    bpy.context.view_layer.update()
    W2 = {}
    M3 = o.kepala.matrix_world.to_3x3().normalized()
    for k, x in (("k", -1), ("l", 1)):
        W2[k] = o.kepala.matrix_world @ Vector((x * .200, -.165, -.060)), lok3(dict(q, p=(0, 0, 0)), M3 @ Vector((-x * .62, .10, .80)))
    for k, (w, d) in W2.items():
        q["t" + k] = tuple(Vector(q["t" + k]).lerp(Vector(lok3(q, w)), u))
        q["ar" + k] = d
        q["j" + k], q["jt_" + k] = 1., 1.
    o.atur(q)


@shot(W.lama(18))
def s18():
    K.kamar("malam")
    o, k = Orang(gaya="acak"), Kambing(False)
    c = A.penanak((-.30, -.30, 0), hadap=14, nyala=True, saklar=True)
    setel("lampu_panel", "kuat", 7)
    U = uap(None, -.24, -.33, .262, kuat=.5)
    lampu("POINT", (-.26, -.62, .14), .5, "#FF4A20", .03)
    lampu("AREA", (.7, -1.5, .9), 9, "#FFC890", .7, (0, .1, .35))
    P = dict(p=(.02, 1.06, .13), **TELUNGKUP, pinggul=(0, 0, .80), condong=-26, bungkuk=-22, sk=(-1, -.3, .4), sl=(1, -.3, .4), tk=(-.26, -.12, 1.3), tl=(.26, -.12, 1.3))
    kp = dict(mulut=.10, lebar=.8, senyum=-.5, alis_m=1.0, rona=.25)
    KN = [(0, pose(**P, **kp, mata=1.30, ciut=.75, alis=1.2, kepala=(0, 38, 0), lihat=(0, -.1))), (.70, pose(**P, **kp, mata=.95, ciut=.9, alis=.7, kepala=(2, 30, 9), lihat=(0, .3))),
          (1.18, pose(**P, **kp, mata=.72, ciut=1., alis=.3, kepala=(4, 18, 16), lihat=(0, .6))), (1.62, pose(**P, **{**kp, "mulut": .3}, mata=1.42, ciut=.6, alis=1.6, kepala=(-3, 44, -4), lihat=(0, -.1))),
          (2.25, pose(**P, **kp, mata=.9, ciut=.9, alis=.6, kepala=(0, 32, -11), lihat=(-.2, .3)))]
    M = Main(KN, kedip=(), hidup=1.3)

    def atur(t):
        q = M(t)
        o.atur(q)
        jari_mata(o, q, 1.)
        U(t, .24, .012, .5)
        k.atur((.95, .72, .10), -30, badan=(0, 0, .16), kaki=dict(dk=(-80, 20), dl=(-80, 20), bk=(-80, 20), bl=(-80, 20)), leher=46, kepala=(-8, -16 + 3 * math.sin(t * 2), 6), mata=0., rahang=.1 * max(0, math.sin(t * 2)))
        x = campur(-.20, .10, halus(-.4, 3.2, t))
        R.bidik((x, -1.62, .46), (x * .55 - .02, .0, .37), 35, fokus=(0, -.10, .4), fstop=3.5)
    return atur


# ------------------------------------------------------------------ 19: snooze
def _19():
    K.kamar("malam")
    g, _ = hp_besar((-.17, .10, 0), None, .19, -14, 0)
    m = polos("layar_mati", "#0B0D12", .15, kilap=.9)
    bpy.data.materials["layar_hp"]
    e = lampu("AREA", (-.15, -.05, .12), 0, "#9FD4FF", .12, (.05, .1, .14))
    e.visible_camera = False
    bl = balok((0, -.192, .104), (.0, .0, .0), m, 0)
    # ikon lonceng alarm dari bentuk sederhana, tanpa tulisan
    ik_ = kosong("ikon", g, (0, -.0095, .105))
    mi = pancar("ikon", "#FF8A2A", 3.2)
    putar([(.0, .030), (.012, .028), (.017, .016), (.019, .0), (.026, -.010), (0, -.010)], mi, 28, induk=ik_).scale = (1, .06, 1)
    bola((0, 0, -.015), (.006, .001, .006), mi, ik_, 12, 8)
    o, k = Orang(gaya="acak"), Kambing(False)
    lampu("AREA", (.6, -1.2, .7), 5, "#FFC890", .6, (0, .1, .15))

    def nyala(u, t):
        g.rotation_euler.z = .09 * u * math.sin(t * 62)
        g.location.x = -.17 + .004 * u * math.sin(t * 74)
        setel("layar_hp", "kuat", 1.0 * u + .012)
        setel("ikon", "kuat", 1.6 * u)
        e.data.energy = 1.3 * u
        ik_.rotation_euler.y = .5 * u * math.sin(t * 40)
    return o, k, nyala


def tidur_(p=(.16, 1.77, .10), **a):
    return dict(p=p, **TELUNGKUP, pinggul=(0, 0, .80), condong=-6, sk=(-1, -.6, .3), sl=(1, -.6, .3), **a)


@shot(1.37)
def s19a():
    o, k, nyala = _19()
    P = tidur_(tl=(.34, -.02, 1.30), arl=(0, 0, 1))
    M = Main([(0, rasa("lelah", **P, tk=(-.36, .0, 1.3), kepala=(-6, 62, 12), mata=0.)), (.70, rasa("kesal", **P, tk=(-.36, .0, 1.3), kepala=(-6, 62, 12), mata=0.))], kedip=(), hidup=.6)

    def atur(t):
        k.atur((-.95, .75, 0), 14, badan=(0, 0, .16), kaki=dict(dk=(-80, 20), dl=(-80, 20), bk=(-80, 20), bl=(-80, 20)), leher=62, kepala=(0, -22, 0), mata=0., rahang=.05)
        nyala(1. if .10 < t < .98 else 0, t)
        q = M(t)
        u = halus(.62, .84, t)
        w = Vector((-.16, .36, .06)).lerp(Vector((-.16, .28, .44)), u).lerp(Vector((-.168, .195, .245)), halus(.84, .97, t))
        tangan(q, o, "k", w, (.0, -1, -.35))
        q["jk"] = .1
        o.atur(q)
        R.bidik((-.10, -.84, .16), (-.03, .1, .20), 36, 2.5, fokus=(-.1, .01, .11), fstop=3.2)
    return atur


@shot(W.lama(19) - 1.37)
def s19b():
    o, k, nyala = _19()
    P = tidur_((.07, 1.79, .10), tl=(.34, -.02, 1.30), arl=(0, 0, 1))
    M = Main([(0, rasa("kesal", **P, tk=(-.36, .0, 1.3), kepala=(-6, 62, 12), mata=0.)), (.95, rasa("nikmat", **P, tk=(-.36, .0, 1.3), kepala=(-6, 62, 12), tawa=.4))], kedip=(), hidup=.6)

    def atur(t):
        nyala(1. if t > .06 else 0, t)
        a = halus(.95, 1.08, t)
        gc = .02 * math.exp(-max(0, t - .74) * 9) * math.sin(max(0, t - .74) * 45) * (t > .74)
        dagu(k, (-.36, .36, .035 + gc), p=(-.4, .8, 0), hadap=10, badan=(0, 0, .17), kaki=dict(dk=(-80, 20), dl=(-80, 20), bk=(-80, 20), bl=(-80, 20)), leher=40, kepala=(-10, -16, 0), mata=0., rahang=.05)
        for (kl, ats) in k.klp[2:4] if False else k.klp[0:2]:      # hanya satu mata terbuka
            kl.rotation_euler.x = math.radians(campur(kl.rotation_euler.x * 57.3, -40 if ats > 0 else -16, a))
        q = M(t)
        w = Vector((-.14, .30, .10)).lerp(Vector((-.26, .28, .46)), halus(.30, .55, t)).lerp(Vector((-.315, .315, .30)), halus(.60, .74, t))
        if t > .84:
            w.z += .035 * abs(math.sin((t - .84) * 9)) * math.exp(-(t - .84) * 2.0)
        tangan(q, o, "k", w, (-.12, -1, -.45))
        q["jk"] = .1
        o.atur(q)
        R.bidik((-.04 - .17 * halus(.3, .7, t), -.80, .16), (-.005 - .17 * halus(.3, .7, t), .1, .20), 36, 2.5, fokus=(-.2, .0, .11), fstop=3.5)
    return atur


# ------------------------------------------------------------------ 20: wawancara kerja
@shot(W.lama(20))
def s20():
    K.kamar("malam")
    o, k = Orang(gaya="acak"), Kambing(False)
    mz = K.meja_rendah((0, -.55, 0), (.50, .40, .26))
    c = A.penanak((0, -.55, mz), hadap=180, tahap=3)
    U = uap(None, 0, -.55, mz + .27, kuat=.2)
    lampu("SPOT", (0, .1, 2.0), 90, "#FFD59A", .1, (0, .1, .4))
    lampu("AREA", (0, -1.8, 1.3), 10, "#FFD2A0", .9, (0, .2, .6))
    P = dict(p=(-.36, .28, 0), hadap=16, **SILA, sk=(-1, 0, -.3), sl=(1, 0, -.3))
    TG_ = dict(tk=(-.035, -.33, .42), tl=(.035, -.34, .42), ark=(.45, -.1, .8), arl=(-.45, -.1, .8), jk=.55, jl=.55)
    M = Main([(0, rasa("datar", **P, **TG_, condong=6, kepala=(4, -6, 0), mata=.8, lihat=(.2, -.2))), (.50, rasa("heran", **P, **TG_, condong=14, kepala=(4, -10, 8), mata=.9, lihat=(.2, -.3))),
              (1.45, rasa("kesal", **P, **TG_, condong=20, kepala=(4, -8, -4), mata=.62, rona=.3, lihat=(.2, -.3))), (2.20, rasa("heran", **P, **{**TG_, "tk": (-.03, -.27, .53), "ark": (.2, .1, 1)}, condong=4, kepala=(26, -2, 6), mata=1., lihat=(.6, 0))),
              (3.00, rasa("datar", **P, **TG_, condong=16, kepala=(4, -8, 0), mata=.7, lihat=(.2, -.2)))], kedip=(1.2, 2.7))

    def atur(t):
        o.atur(M(t))
        U(t, .16, .012, .4)
        n = halus(2.25, 2.5, t) - halus(3.0, 3.25, t)
        k.atur((.36, .30, 0), -16, **KDUDUK, kepala=(-4 - 26 * n, -4 + 9 * n * math.sin(t * 14), 8 * math.exp(-((t - 1.0) * 3) ** 2)), mata=.62, lihat=(-.3, -.3), rahang=.06, telinga=6 * math.exp(-((t - 1.2) * 5) ** 2))
        R.bidik((0, -2.10 + .04 * t, .82), (0, .1, .56), 34, fokus=(0, .15, .7), fstop=5)
    return atur


# ------------------------------------------------------------------ 21: panci nggak punya mata
@shot(W.lama(21))
def s21():
    K.kamar("malam")
    o, k = Orang(gaya="acak"), Kambing(False)
    lampu("AREA", (0, -.75, 1.25), 7, "#FFD9A8", .5, (0, .1, 1.0))
    lampu("AREA", (-.8, -.4, 1.5), 5, "#9FC4FF", .5, (0, .1, 1.0))
    P = dict(p=(-.14, .50, 0), pinggul=(0, 0, .62), ak=(-.12, .1, 0), al=(.12, .1, 0), tk=(-.30, -.15, .45), tl=(.30, -.15, .45), hadap=8)
    M = Main([(0, rasa("heran", **P, condong=4, kepala=(4, 0, 0), lihat=(.1, -.1))), (.55, rasa("heran", **P, condong=22, kepala=(4, 14, 14), mata=1.1, lihat=(.5, .1))), (1.10, rasa("heran", **P, condong=30, kepala=(0, 22, -10), mata=.75, alis_b=1.4, lihat=(-.3, -.2))),
              (1.72, rasa("datar", **P, condong=37, kepala=(2, 30, 4), mata=1.15, ciut=.85, alis=.3, lihat=(.0, .0)))], kedip=(1.45,), hidup=.25)

    def atur(t):
        o.atur(M(t))
        a = pegas(t, .35, 1.3, .7)
        b = pegas(t, 1.72, 1.8, .6)
        g_ = 1 - halus(1.9, 2.1, t)
        dagu(k, (campur(.75, .185, a) - .02 * b, campur(.1, -.13, a) - .07 * b, .90 + .02 * math.sin(t * 5) * g_), p=(.4, .6, 0), hadap=-24, badan=(0, 0, .5), leher=6, kepala=(-6 + 14 * math.sin(t * 4) * g_, 4, 9 * math.sin(t * 3.1) * g_), mata=.55, lihat=(-.2, 0), rahang=.05)
        R.bidik((.02, -.56, .98), (-.015, .2, 1.0), 25, fokus=(0, -.10, 1.), fstop=4)
    return atur


# ------------------------------------------------------------------ 22: masuk ke panci
@shot(1.15)
def s22a():
    K.kamar("malam")
    c = A.penanak((0, .1, K.meja_rendah((0, .1, 0))), hadap=0, nyala=True, saklar=True)
    setel("lampu_panel", "kuat", 7)
    bpy.context.view_layer.update()
    kena, v, nm, *_ = D.sc.ray_cast(bpy.context.evaluated_depsgraph_get(), Vector((.055, .07, 1.2)), Vector((0, 0, -1)))      # titik tepat di permukaan tutup
    R.cam.data.clip_start = .003
    U = uap(None, v.x, v.y, v.z - .004, kuat=.55)
    lampu("AREA", (-.6, -.7, 1.3), 9, "#FFD9A8", .5, (0, .1, .5))
    ht = putar([(0, .0007), (.0066, .0007), (.0066, .0), (0, .0)], pancar("lubang_hitam", "#000000", 0), 28)
    bb = putar([(.0064, .0002), (.0068, .0016), (.0086, .0016), (.0096, -.0006)], polos("bibir_lubang", "#D9C7A2", .45), 28)
    for x in (ht, bb):
        x.location, x.rotation_euler = v, nm.to_track_quat("Z", "Y").to_euler()

    def atur(t):
        U(t, .16, .010, .7)
        q = halus(0, 1.12, t) ** 1.7
        p0, p1, p2 = Vector((.10, -.95, .95)), v + Vector((.02, -.10, .42)), v + nm * .0085      # lewat atas, lalu menukik ke lubang
        p = p0 * (1 - q) ** 2 + p1 * 2 * q * (1 - q) + p2 * q * q
        R.bidik(p, Vector((0, .1, .46)).lerp(v, halus(0, .45, t)), campur(38, 30, q), 22 * q, fokus=v, fstop=8)
    return atur


@shot(W.lama(22) - 1.15)
def s22b():
    """di antara butiran beras raksasa dan air"""
    wd = bpy.data.worlds.new("air")
    D.sc.world = wd
    wd.use_nodes = True
    b = wd.node_tree.nodes["Background"]
    b.inputs[0].default_value, b.inputs[1].default_value = hexa("#8CCBE6"), .75
    kb = A._butir("raksasa", "#EFE6CC", .30, .36, .7, .32)
    Q = random.Random(7)
    BR = []
    for i in range(95):
        a, r, y = Q.uniform(0, 2 * math.pi), Q.uniform(.42, 1.9), Q.uniform(-1.0, 7)
        o = taruh(bpy.data.objects.new("br", kb.objects[i % 3].data))
        p = Vector((r * math.cos(a), y, r * 1.15 * math.sin(a)))
        o.location, o.rotation_euler = p, (Q.uniform(0, 6), Q.uniform(0, 6), Q.uniform(0, 6))
        s_ = Q.uniform(.9, 1.3)
        o.scale = (s_,) * 3
        BR.append((o, p, Q.uniform(0, 6), Vector(o.rotation_euler)))

    def gl(s, b_):
        lw = s.N.new("ShaderNodeLayerWeight")
        lw.inputs[0].default_value = .35
        b_.inputs["Base Color"].default_value = hexa("#F4FCFF")
        b_.inputs["Roughness"].default_value = .03
        s.isi(b_.inputs["Alpha"], s.peta(lw.outputs[1], .15, 1., .10, .85))
        b_.inputs["Emission Color"].default_value = hexa("#CFF0FF")
        b_.inputs["Emission Strength"].default_value = .25
    mg = bahan("gelembung", gl)
    G = [(bola((0, 0, 0), Q.uniform(.025, .10), mg, None, 20, 12, "gel"), Q.uniform(-1.1, 1.1), Q.uniform(-.6, 5), Q.uniform(0, 1), Q.uniform(.5, 1.1)) for _ in range(70)]
    lampu("AREA", (0, 1.5, 4), 420, "#FFF4DC", 3, (0, 2, 0))
    lampu("AREA", (-1, -3, 1), 60, "#CFEBFF", 2, (0, 1, 0))
    lampu("POINT", (0, 5, -1.5), 260, "#FFA85A", .5)

    def atur(t):
        for o, p, f, r in BR:
            o.location = p + Vector((.05 * math.sin(t * 2 + f), 0, .06 * math.sin(t * 2.6 + f * 2)))
            o.rotation_euler = r + Vector((.25 * t, .2 * math.sin(t + f), .15 * t))
        for o, x, y, f, l in G:
            u = (f + t * l) % 1
            o.location = (x + .06 * math.sin(u * 14 + f * 9), y, -2 + 4 * u)
        q = 1 - (1 - min(1, t / (W.lama(22) - 1.15))) ** 2.2
        b.inputs[1].default_value = campur(6, .75, halus(0, .28, t))       # kilat putih uap di awal
        R.bidik((.05 * math.sin(t * 2), campur(-3.4, -.4, q), campur(.35, 0, q)), (0, 4, 0), 24, campur(35, 0, q), fokus=(0, campur(-1.6, 1.4, q), 0), fstop=.35)
    return atur


# ------------------------------------------------------------------ 23-25: batang panas
def didih(induk, z0, z1, n=46, seed=2):
    """gelembung mendidih di muka potongan; atur(t, kuat, z atas)"""
    m = bahan("gelembung_k", lambda s, b: (setattr(b.inputs["Base Color"], "default_value", hexa("#F2FBFF")), setattr(b.inputs["Roughness"], "default_value", .05), setattr(b.inputs["Alpha"], "default_value", .55), setattr(b.inputs["Emission Color"], "default_value", hexa("#CFF0FF")), setattr(b.inputs["Emission Strength"], "default_value", .3)))
    Q = random.Random(seed)
    B = [(bola((0, 0, 0), 1., m, induk, 12, 8, "gb"), Q.uniform(-.108, .108), Q.uniform(0, 1), Q.uniform(.9, 1.7), Q.uniform(.0018, .0048)) for _ in range(n)]

    def atur(t, kuat=1., atas=z1):
        for o, x, f, l, r in B:
            u = (f + t * l) % 1
            o.location = (x + .004 * math.sin(u * 12 + f * 9), .001, z0 + (atas - z0) * u)
            s_ = r * (.4 + .6 * u) * kuat
            o.scale = (s_, s_, s_)
            o.hide_render = s_ < .0004 or atas - z0 < .004 or o.location.z > atas
    return atur


def set_batang(waktu="malam"):
    K.kamar(waktu)
    mz = K.meja_rendah((0, .10, 0))
    c = A.penanak((-.065, .10, mz), potong=True)
    bt = batang_panas((.168, -.05, mz + .015), .235)
    # langit-langit: cincin putih di tabung = batas selagi masih ada air
    cn = F.cincin((.168, -.05, mz + .015 + .148), .031, .040, .006, polos("batas", "#7FC4E8", .3), None) if False else putar([(.0305, 0), (.037, 0), (.037, .006), (.0305, .006)], pancar("batas", "#7FD4FF", 1.6), 36, (.168, -.05, mz + .015 + .143))
    lampu("AREA", (.4, -.8, mz + .7), 13, "#FFF3E0", .4, (0, .1, mz + .1))
    lampu("AREA", (-.8, -.4, mz + .4), 5, "#BFD8FF", .4, (0, .1, mz + .1))
    return mz, c, bt


@shot(W.lama(23))
def s23():
    mz, c, bt = set_batang()
    A.isi_potongan(c, .049, .088, A.beras(), 150000, "#E0D5B2", 4)
    A.air_potongan(c, .049)(.142)
    dd = didih(c, .056, .142)
    U = uap(c, 0, -.02, .15, kuat=.35)
    B = .60

    def atur(t):
        dd(t, 1.)
        U(t, .10, .022, .8)
        h = campur(.12, B, halus(.15, 1.75, t) ** .8)
        x = 0
        for m, a in ((2.05, .10), (2.72, .13), (3.40, .13)):       # mundur, menabrak langit-langit, mental
            u = t - m
            if 0 <= u < .20:
                h = B - a * math.sin(math.pi / 2 * u / .20)
            elif .20 <= u < .30:
                h = B - a * (1 - ((u - .20) / .10) ** 2)
            elif .30 <= u < .62:
                h = B - .05 * math.sin(math.pi * (u - .30) / .32) * math.exp(-(u - .3) * 3)
                x = .0025 * math.sin((u - .3) * 80) * math.exp(-(u - .3) * 14)
        bt(h, .0, x)
        bt.g.location.x = .168 + x
        R.bidik((.0, -.80 + .02 * t, mz + .20), (-.008, .1, mz + .135), 33, fokus=(.02, .09, mz + .13), fstop=5)
    return atur


@shot(W.lama(24))
def s24():
    mz, c, bt = set_batang()
    A.isi_potongan(c, .049, .088, A.beras(), 150000, "#E0D5B2", 4)
    lama_ = [o for o in c.children_recursive if o.type == "MESH"]
    A.isi_potongan(c, .049, .110, A.nasi(), 150000, "#F1ECDE", 6)
    nas = [o for o in c.children_recursive if o.type == "MESH" and o not in lama_]
    ber = lama_[-1:]
    air = A.air_potongan(c, .049)
    dd = didih(c, .056, .142)
    tt = bola((0, 0, 0), .006, A.air_("tetes", "#6FC2E8", .8), c, 16, 10, "tetes")

    def atur(t):
        z = campur(.142, .084, halus(.05, 1.35, t))
        air(max(.0502, z))
        dd(t, 1 - halus(.8, 1.3, t), z)
        g = t > 1.18
        for o in nas:
            o.hide_render = not g
            o.scale = (1, 1, 1)
        for o in ber:
            o.hide_render = g
        u = halus(1.15, 1.62, t)
        tt.location = (0, -.007, campur(.150, .114, u ** 2))
        tt.scale = (1 - .95 * halus(1.55, 1.75, t),) * 3
        tt.hide_render = not 1.0 < t < 1.75
        n = halus(2.22, 2.42, t) ** 1.5
        h = campur(.60, .955, n) - .03 * math.exp(-max(0, t - 2.42) * 7) * abs(math.sin(max(0, t - 2.42) * 26)) * (t > 2.42)
        bt(h, halus(2.25, 2.6, t), .0018 * math.sin(t * 90) * halus(2.4, 2.6, t))
        q = halus(2.10, 2.42, t) ** 1.3
        gy = .004 * math.exp(-max(0, t - 2.42) * 6) * math.sin(max(0, t - 2.42) * 60) * (t > 2.42)
        R.bidik((campur(.0, .145, q), campur(-.80, -.44, q), mz + campur(.20, .165, q) + gy), (campur(-.008, .166, q) + gy, campur(.1, -.05, q), mz + campur(.135, .152, q)), campur(33, 40, q), campur(0, 5, q), fokus=(campur(.02, .168, q), campur(.07, -.07, q), mz + .14), fstop=5)
    return atur


# ------------------------------------------------------------------ 25: menempelkan kuping
@shot(W.lama(25))
def s25():
    K.kamar("malam")
    mz = K.meja_rendah((0, .05, 0))
    c = A.penanak((0, .05, mz), nyala=True, saklar=True)
    setel("lampu_panel", "kuat", 7)
    luar = [o for o in c.children_recursive if o.type == "MESH"]
    pt = A.penanak((0, .05, mz), potong=True)
    A.isi_potongan(pt, .049, .125, A.nasi(), 150000, "#F4EFE2", 6)
    dlm = [o for o in pt.children_recursive if o.type == "MESH"]
    lampu("AREA", (.3, -.6, mz + .6), 7, "#FFE9C8", .4, (0, .05, mz + .1))
    lampu("AREA", (-.8, -1.4, 1.3), 10, "#FFD2A0", .8, (0, .3, .6))
    o, k = Orang(gaya="acak"), Kambing(False)
    P = dict(p=(-.30, .50, 0), hadap=6, **{**JONGKOK, "pinggul": (0, 0, .30), "condong": 30, "miring": 10}, tk=(-.26, -.36, .36), tl=(.10, -.26, .37), ark=(.6, -.6, -.2), arl=(-.4, -.4, -.6), sl=(1, .3, .2))
    M = Main([(0, rasa("nikmat", **P, kepala=(-14, 6, 52), tawa=0., mata=0.)), (.85, rasa("senang", **P, kepala=(-14, 6, 56), mata=.0, senyum=.6)), (1.10, rasa("kaget", **P, kepala=(-14, 6, 52), mata=1.3, mulut=.35, senyum=.6, rona=.7, lihat=(.5, 0)))], kedip=())

    def atur(t):
        a = M(t)
        for _ in range(2):              # telinga kiri tokoh tepat menempel di tutup
            o.atur(a)
            bpy.context.view_layer.update()
            d_ = Vector((-.085, .06, mz + .262)) - o.kepala.matrix_world @ Vector((.170, .0, .0))
            a["p"] = tuple(Vector(a["p"]) + d_)
        o.atur(a)
        q = halus(.10, 1.35, t)
        y = campur(-.16, -1.30, q)
        d = y > -.165 - .012
        for x in luar:
            x.hide_render = d
        for x in dlm:
            x.hide_render = not d
        dagu(k, (.265, -.02, mz + .15), p=(.5, .5, 0), hadap=-46, badan=(0, 0, .3), leher=40, kepala=(-34, -6, -24), mata=.7 - .3 * halus(1.1, 1.2, t), lihat=(-.3, 0), rahang=.05, telinga=12)
        R.bidik((0, y, mz + campur(.14, .36, q)), (0, .3, mz + campur(.105, .24, q)), campur(30, 34, q), fokus=(0, campur(.03, .1, q), mz + .15), fstop=4)
    return atur
