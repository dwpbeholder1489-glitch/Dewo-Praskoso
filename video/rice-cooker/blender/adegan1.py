"""Shot 1-11: panci, gosong, pemanas listrik, badan luar."""
from adegan import *
W_ = W


def tangan(q, o, k, w, ar=None, s_=None):
    """paksa pergelangan tangan ke titik dunia w"""
    q["t" + k] = lok3(q, w)
    if ar:
        q["ar" + k] = ar


def uap_alir(titik, warna="#FFFFFF", kuat=.5, n=16):
    """uap mengalir sepanjang titik-titik dunia; atur(t, lebar, laju, ada=1)"""
    f0 = uap(None, 0, 0, 0, warna, kuat)
    B = [o for o in D.sc.collection.objects if o.name.startswith("uap") and not o.get("alir")][-9:]
    B += [taruh(bpy.data.objects.new("uap", B[0].data)) for _ in range(n - 9)]
    for o in B:
        o["alir"] = 1
        o.visible_shadow = o.visible_diffuse = False
    P = [Vector(p) for p in titik]

    def atur(t, lebar=.05, laju=.4, ada=1.):
        for i, o in enumerate(B):
            u = (t * laju + i / n) % 1
            x = u * (len(P) - 1)
            j = min(len(P) - 2, int(x))
            c = P[j].lerp(P[j + 1], x - j)
            r = lebar * (.35 + 1.4 * u) * math.sin(math.pi * u) ** .5 * ada
            o.location = c + Vector((math.sin(i * 2.4 + u * 7), math.cos(i * 1.7 + u * 5), math.sin(i + u * 6))) * lebar * .45
            o.scale = (r, r, r * 1.35)
            o.hide_render = r < 1e-4
    return atur


def kuping(o, q, u):
    """tempelkan kedua tangan ke cuping telinga, mengikuti gerak kepala (u = 0..1)"""
    if u <= 0:
        return
    bpy.context.view_layer.update()
    A_ = {}
    for k, x in (("k", -1), ("l", 1)):
        A_[k] = o.kepala.matrix_world @ Vector((x * .200, -.035, -.115)), lok3(dict(q, p=(0, 0, 0)), o.kepala.matrix_world.to_3x3() @ Vector((-x * .28, -.05, 1)))
    for k, (w, d) in A_.items():
        q["t" + k] = tuple(Vector(q["t" + k]).lerp(Vector(lok3(q, w)), u))
        q["ar" + k] = d
        q["j" + k] = .55
        q["s" + k] = (-1 if k == "k" else 1, -.35, -.35)
    o.atur(q)


def dagu(k, w, **a):
    """letakkan kambing supaya dagunya tepat di titik dunia w"""
    p, bd = Vector(a.pop("p")), Vector(a.pop("badan", (0, 0, .5)))
    for _ in range(2):
        k.atur(tuple(p), badan=tuple(bd), **a)
        bpy.context.view_layer.update()
        d = Vector(w) - k.rahang.matrix_world @ Vector((0, -.07, -.035))
        p += Vector((d.x, d.y, 0))
        bd.z += d.z
    k.atur(tuple(p), badan=tuple(bd), **a)


def jatuhan(n, asal, dasar, r, mulai, lama, seed=1, kol=None, sebar_=.012):
    """butir beras jatuh dari `asal`(t) ke sekitar `dasar`; kembalikan atur(t)"""
    kol = kol or A.beras()
    Q = random.Random(seed)
    L = []
    for i in range(n):
        o = taruh(bpy.data.objects.new("jatuh", kol.objects[i % 3].data))
        o.scale = (1.5,) * 3
        t0 = mulai + lama * i / n
        a = Vector(asal(t0) if callable(asal) else asal)
        q, d = 2 * math.pi * Q.random(), r * math.sqrt(Q.random())
        b = Vector(dasar) + Vector((d * math.cos(q), d * math.sin(q), 0))
        L.append((o, t0, a, b, math.sqrt(max(.01, 2 * (a.z - b.z) / 9.8)), Q.uniform(0, 6)))

    def atur(t):
        for o, t0, a, b, T_, f in L:
            u = (t - t0) / T_
            o.hide_render = u < 0
            u = min(1, max(0, u))
            o.location = (a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, a.z + (b.z - a.z) * u * u)
            o.rotation_euler = (f + u * 9, f * 2, u * 5)
    return atur


# ------------------------------------------------------------------ 1: dari dalam kulkas
@shot(W.lama(1))
def s01():
    K.kamar("siang")
    m = polos("dalam_kulkas", "#E9F1F3", .3, kilap=.6, variasi=.02)
    y0, y1 = -1.75, -1.18
    for p, u in (((-.275, (y0 + y1) / 2, .62), (.03, y1 - y0, .84)), ((.275, (y0 + y1) / 2, .62), (.03, y1 - y0, .84)), ((0, (y0 + y1) / 2, .215), (.58, y1 - y0, .03)), ((0, (y0 + y1) / 2, 1.03), (.58, y1 - y0, .03))):
        balok(p, u, m, .012)
    balok((0, y1 - .10, .40), (.52, .22, .008), bahan("rak_kaca", lambda s, b: (setattr(b.inputs["Base Color"], "default_value", hexa("#BFE0E6")), setattr(b.inputs["Alpha"], "default_value", .35), setattr(b.inputs["Roughness"], "default_value", .05))), .002)
    balok((0, y1 + .01, .404), (.52, .012, .022), polos("lis_rak", "#C9D6DA", .2), .003)
    kc = K.kecap((.115, y1 - .09, .404))
    lampu("AREA", (0, -1.66, .98), 3.2, "#CFEBFF", .3, (0, -.7, .75)).visible_camera = False
    ld = lampu("AREA", (0, -1.30, .95), 5.5, "#CFEBFF", .3, (0, -.4, .75))
    ld.visible_camera = False
    # pintu berengsel di kanan
    pt = kosong("pintu", None, (.29, y1 + .02, .62))
    balok((-.29, .025, 0), (.60, .05, .86), polos("kulkas", "#DCE6E6", .22, kilap=.6), .012, induk=pt)
    for z in (-.25, .05):
        balok((-.29, -.045, z), (.50, .07, .02), m, .004, induk=pt)
        balok((-.29, -.082, z + .035), (.50, .008, .07), m, .004, induk=pt)
    o, k = Orang(), Kambing(False)
    P = dict(p=(-.06, -.40, 0), **{**BERLUTUT, "pinggul": (0, .14, .27), "condong": 14}, tk=(-.20, -.30, .34), tl=(.36, -.42, .56), arl=(.3, -1, .1), jl=.7)
    M = Main([(0, rasa("senang", **P, kepala=(0, 6, 5), mata=1.25, ciut=1.25, alis=1.1)), (.55, rasa("gembira", **P, tawa=0., mata=1.2, ciut=1.3, mulut=.4, lebar=1.25, kepala=(3, 5, -6), lihat=(.25, -.4))),
              (1.35, rasa("heran", **P, kepala=(6, -4, -9), lihat=(.45, -.75), mata=1.1)), (2.05, rasa("sedih", **P, kepala=(6, -6, 8), lihat=(.4, -.6), bahu=-1., alis_m=1.4)),
              (2.75, rasa("datar", **P, kepala=(22, -2, 9), lihat=(.8, .1), bahu=-1.))], kedip=(.40, 1.75, 2.6))

    def atur(t):
        pt.rotation_euler.z = math.radians(-128 * pegas(t, .02, 1.1, .6))
        o.atur(M(t))
        q = pegas(t, 1.15, 1.9, .5)
        g = halus(2.3, 2.55, t)
        k.atur((.43, -.36, -.36 + .30 * q), -14, kepala=(-34 * g + 6, -14 + 14 * q, 5 * math.sin(t * 3)), mata=.42, lihat=(-.7 * g - .3 * (1 - g), -.5 * (1 - g)), rahang=.12, telinga=22 * math.exp(-((t - 1.3) * 7) ** 2))
        R.bidik((.0, -1.70 + .05 * t, .66), (.075, -.4, .78), 26, fokus=(0, campur(-.55, -.55, 0), .8), fstop=5)
    return atur


# ------------------------------------------------------------------ 2: beras segenggam
@shot(W.lama(2))
def s02():
    K.kamar("siang")
    mz = K.meja_rendah((0, .1, 0))
    A.panci_masak((0, .1, mz))
    o = Orang()
    kl = kaleng()
    lampu("AREA", (-.9, -1.1, 1.6), 20, "#FFF1DA", .8, (0, .2, .8))
    P = dict(p=(0, .72, 0), **{**JONGKOK, "pinggul": (0, .05, .34)}, jk=.45, tl=(.24, -.34, .60), sk=(-1, .2, .1))
    A1, A2 = dict(tk=(-.05, -.42, .80), ark=(.9, -.4, -.2)), dict(tk=(-.36, -.34, .56), ark=(.6, -.6, .3))
    M = Main([(0, rasa("senang", **P, **A1, kepala=(0, -20, 4), lihat=(0, -.6))), (.45, rasa("cemas", **P, **A1, kepala=(0, -24, -5), lihat=(0, -.7), mulut=.1)),
              (.80, rasa("datar", **P, **A2, kepala=(0, -12, 0), lihat=(0, -.2), mata=.8, senyum=-.5)), (1.08, rasa("sombong", **P, **A2, kepala=(0, -20, 0), mata=.35, alis=.5, serong=.2)), (1.28, rasa("senang", **P, **A2, kepala=(0, 8, 0), mata=1.1, alis=.6))], kedip=(.8,))
    mul = (.045, .165, mz + .345)
    J = jatuhan(110, mul, (0, .1, mz + .012), .07, .02, .34, 3)
    J1 = jatuhan(1, mul, (.03, .06, mz + .012), .0, .60, .01, 5)

    def atur(t):
        o.atur(M(t))
        J(t), J1(t)
        gy = .06 * math.sin(t * 38) * halus(.3, .4, t) * (1 - halus(.6, .7, t))
        kl.location = (.075, .235, mz + .43) if t < .78 else Vector(o.titik_tangan("k")) + Vector((.05, -.05, -.02))
        kl.rotation_euler = (math.radians(118) + gy, .32, 0)
        q = halus(.66, .98, t)
        R.bidik((campur(.20, .05, q), campur(-.78, -1.05, q), campur(.86, .92, q)), (campur(.03, 0, q), campur(.12, .45, q), campur(mz + .17, .95, q)), campur(48, 44, q), fokus=(0, campur(.14, .42, q), campur(mz + .2, .95, q)), fstop=2.6)
    return atur


# ------------------------------------------------------------------ 3: taruh beras, air, nyalakan api
@shot(W.lama(3))
def s03():
    K.kamar("siang")
    mz = K.meja_rendah((0, .1, 0))
    kp = A.kompor((0, .1, mz))
    zp = mz + .099
    A.panci_masak((0, .1, zp))
    o, k = Orang(), Kambing(False)
    serbet(k)
    api = bpy.data.objects[kp["api"]]
    hangat = lampu("POINT", (0, -.10, zp + .02), 0, "#FF9A4A", .06)
    biru = lampu("POINT", (0, .1, zp - .015), 0, "#5F95FF", .05)
    lampu("AREA", (-1.0, -1.2, 1.5), 16, "#FFF1DA", .8, (0, .4, .9))
    gl = putar([(0, 0), (.040, 0), (.048, .10), (.045, .10), (.037, .005), (0, .005)], polos("gelas0", "#E9B23C", .25), 32)
    PP = (0, .80, 0)
    P = dict(p=PP, **{**JONGKOK, "pinggul": (0, .02, .40), "condong": 6}, sk=(-1, .2, 0), sl=(1, .2, 0))
    tuang = lok(PP, 0, (-.13, .22, mz + .40))
    siap = lok(PP, 0, (-.40, .30, mz + .25))
    knob = lok(PP, 0, (.22, .22, mz + .14))
    g1 = lok(PP, 0, (-.055, .40, .66))
    g2 = lok(PP, 0, (.055, .40, .66))
    KN = [(0, rasa("senang", **P, tk=siap, tl=(.28, -.34, .50), jk=.7, kepala=(-10, -14, 5), lihat=(-.4, -.5))),
          (.85, rasa("senang", **P, tk=tuang, tl=(.28, -.34, .50), jk=.7, ark=(1, -.3, .1), kepala=(0, -24, -6), lihat=(0, -.7), mulut=.15)),
          (2.35, rasa("sombong", **P, tk=siap, tl=knob, jk=.7, arl=(-.4, -1, -.2), kepala=(12, -20, 8), lihat=(.4, -.7), serong=.6)),
          (3.12, rasa("kaget", **P, tk=lok(PP, 0, (-.34, .42, .80)), tl=lok(PP, 0, (.34, .42, .80)), ark=(-.3, -.2, 1), arl=(.3, -.2, 1), kepala=(0, -10, 0), lihat=(0, -.7), mulut=.7))]
    for i in range(5):
        s_ = .025 * (-1) ** i
        KN.append((3.42 + i * .15, rasa("gembira", **P, tawa=0., mata=1.1, ciut=1.2, lebar=1.2, mulut=.35, tk=(g1[0], g1[1], g1[2] + s_), tl=(g2[0], g2[1], g2[2] - s_), ark=(.5, -.5, .8), arl=(-.5, -.5, .8), kepala=(0, -12, 7 * (-1) ** i), lihat=(0, -.6))))
    M = Main(KN, kedip=(.6, 2.2, 3.9))
    J = jatuhan(150, (-.03, .13, mz + .375), (0, .1, zp + .012), .08, 1.12, .34, 4)
    air = pipa([(-.028, .135, mz + .375), (-.018, .125, mz + .34), (-.012, .118, zp + .02)], [.006, .010, .007], A.air_("air_tuang", "#8FCBEA", .55), nama="tuang")

    def atur(t):
        o.atur(M(t))
        J(t)
        air.hide_render = not 1.78 < t < 2.28
        air.scale = (1, 1, 1)
        gl.location = Vector(o.titik_tangan("k")) - Vector((0, 0, .05))
        q = halus(.95, 1.15, t) * (1 - halus(2.3, 2.5, t))
        gl.rotation_euler = (.12 * math.sin(t * 40) * q * (t < 1.6), 1.85 * q, 0)
        n = pegas(t, 3.10, 3.2, .3)
        api.scale = (1, 1, max(.001, n * (1 + .12 * math.sin(t * 47) + .08 * math.sin(t * 31))))
        api.hide_render = t < 3.10
        fl = n * (1 + .10 * math.sin(t * 29))
        hangat.data.energy, biru.data.energy = max(0, 3.2 * fl), max(0, 2.2 * fl)
        k.atur((.62, .66, 0), -24, **KDUDUK, kepala=(-14, 2, 6 * math.sin(t * 2)), rahang=.15, mata=.45 + .35 * math.exp(-((t - 3.25) * 5) ** 2), lihat=(-.6, -.3), telinga=24 * math.exp(-((t - 3.2) * 6) ** 2))
        R.bidik((campur(-.34, -.14, t / 4.3), campur(-1.30, -.92, halus(0, 4.3, t)), mz + .10), (.05, .35, campur(.70, .74, t / 4.3)), 30, campur(-2, 1, t / 4.3), fokus=(0, .3, .8), fstop=4)
    return atur


# ------------------------------------------------------------------ 4: dua penjaga
@shot(W.lama(4))
def s04():
    K.kamar("siang")
    mz = K.meja_rendah((0, .1, 0), (.62, .46, .24))
    kp = A.kompor((0, .1, mz))
    A.panci_masak((0, .1, mz + .099))
    api = bpy.data.objects[kp["api"]]
    lampu("POINT", (0, -.06, mz + .10), 2.6, "#FF9A4A", .06)
    o, k = Orang(), Kambing(False)
    serbet(k)
    U = uap(None, 0, .1, mz + .25, kuat=.22)
    P = dict(p=(-.47, .42, 0), hadap=20, **SILA, tk=(-.24, -.30, .27), tl=(.24, -.30, .27), jk=.5, jl=.5, ark=(.2, -.9, -.2), arl=(-.2, -.9, -.2), sk=(-1, .3, 0), sl=(1, .3, 0), condong=-3)
    b = dict(mata=1.38, ciut=.85, alis=-.4, alis_m=-.5, senyum=-.3, rona=.2, lebar=.6)
    M = Main([(0, pose(**P, **b, kepala=(8, 0, 0), lihat=(.5, -.2))), (.70, pose(**P, **b, kepala=(8, 0, 0), lihat=(-.6, 0))), (1.12, pose(**P, **b, kepala=(8, 0, 0), lihat=(.5, -.2)))], kedip=(), hidup=.6)

    def atur(t):
        o.atur(M(t))
        U(t, .16, .022, .6)
        api.scale.z = 1 + .12 * math.sin(t * 47)
        l = halus(.70, .78, t) - halus(1.12, 1.20, t)
        k.atur((.46, .42, 0), -20, **KDUDUK, kepala=(-8, 0, 0), rahang=.05, mata=.85, lihat=(-.5 + 1.1 * l, -.1), telinga=5 * math.sin(t * 5))
        R.bidik((0, -1.90 + .10 * t, .62), (0, .2, .50), 33, fokus=(0, .3, .7), fstop=5)
    return atur


# ------------------------------------------------------------------ 5: buka HP sebentar
@shot(W.lama(5))
def s05():
    K.kamar("siang")
    mz = K.meja_rendah((-.42, .75, 0), (.62, .46, .24))
    kp = A.kompor((-.42, .75, mz))
    A.panci_masak((-.42, .75, mz + .099))
    api = bpy.data.objects[kp["api"]]
    U = uap(None, -.42, .75, mz + .25, kuat=.25)
    o = Orang()
    h = F.hp()
    h.scale = (1.5,) * 3
    layar = lampu("AREA", (0, 0, 0), .9, "#9FD4FF", .1)
    layar.visible_camera = False
    lampu("AREA", (.9, -1.4, 1.5), 16, "#FFF1DA", .8, (.2, 0, .8))
    P = dict(p=(.26, .0, 0), hadap=-14, tk=(-.12, -.33, .62), ark=(.2, -.2, 1), jk=.55)
    D1 = dict(**P, **SILA, tl=(.22, -.28, .26))
    M = Main([(0, rasa("datar", **D1, kepala=(-26, -4, 0), lihat=(-.6, 0), mata=.95)), (.42, rasa("heran", **D1, kepala=(-14, -14, 6), lihat=(-.2, -.6))), (.95, rasa("senang", **D1, kepala=(-6, -20, -5), lihat=(-.1, -.6), rona=.7, mata=.95)),
              (1.45, rasa("gembira", **D1, tawa=0., mulut=.4, lebar=1.1, kepala=(-6, -18, 8), lihat=(-.1, -.6))),
              (1.80, rasa("nikmat", **{**D1, "pinggul": (.05, -.10, .11), "condong": -28, "miring": 18, "tl": (.42, .16, .14)}, tawa=0., mata=.85, kepala=(-10, -4, 12), lihat=(-.1, -.5))),
              (2.30, rasa("gembira", **{**D1, "pinggul": (.10, -.18, .10), "condong": -34, "miring": 22, "tl": (.44, .22, .12), "tk": (-.05, -.42, .52)}, tawa=.0, mata=.8, mulut=.5, kepala=(-8, 6, 14), lihat=(-.1, -.5)))], kedip=(.7, 2.0))

    def atur(t):
        q = M(t)
        o.atur(q)
        U(t, .22, .028, .6)
        api.scale.z = 1 + .12 * math.sin(t * 47)
        T_ = Vector(o.titik_tangan("k"))
        h.location = T_ + Vector((0, -.012, .045))
        h.rotation_euler = (math.radians(-18), 0, math.radians(166 + 5 * math.sin(t * 7)))
        wj = o.kepala.matrix_world.translation
        layar.location = T_ + Vector((0, .02, .05))
        layar.rotation_euler = (wj - layar.location).to_track_quat("-Z", "Y").to_euler()
        f = halus(.35, .85, t)
        fk = Vector((-.42, .75, mz + .15)).lerp(Vector(wj) + Vector((0, -.2, 0)), f)
        s_ = halus(1.7, 2.8, t)
        R.bidik((campur(.34, .26, t / 2.85), -1.62, campur(.80, .66, s_)), (campur(-.02, .14, f) + .34 * s_, .2, campur(.62, .58, s_)), 40, fokus=fk, fstop=1.3)
    return atur


# ------------------------------------------------------------------ 6: satu jam, arang
@shot(W.lama(6))
def s06():
    L = K.kamar("siang")
    mz = K.meja_rendah((-.55, .30, 0), (.62, .46, .24))
    kp = A.kompor((-.55, .30, mz))
    zp = mz + .099
    A.panci_masak((-.55, .30, zp))
    A.panas_panci(.04)
    ar = polos("arang", "#15110F", .75, tonjol=.9, sk=60)
    kb = A._butir("arang_b", "#1C1613", .0062, .5, 0, .7)
    A.permukaan(kosong("isi", None, (-.55, .30, zp)), .075, .128, kb, 60000, "#15110F", 3, .012)
    Q = random.Random(5)
    bara = [bola((-.55 + Q.uniform(-.09, .09), .30 + Q.uniform(-.09, .09), zp + .084), .0045, pancar("bara", "#FF5A1E", 5), None, 8, 6) for _ in range(9)]
    api = bpy.data.objects[kp["api"]]
    asap = [uap(None, -.55 + x, .30, zp + .10, "#4A4542", .5) for x in (-.05, .05)]
    o, k = Orang(jelaga=0.), Kambing(False)
    jepitan(k)
    h = F.hp()
    h.scale = (1.5,) * 3
    P = dict(p=(.62, -.42, .20), rot=(-90, 0, 0), hadap=0, ak=(-.10, -.16, .02), al=(.11, -.02, .02), lk=(0, -1, 0), pinggul=(0, 0, .78), tk=(-.10, -.40, 1.18), tl=(.26, .02, 1.42), ark=(.3, -.3, .8), jk=.5, sk=(-1, 0, 0), sl=(1, .2, .3), arl=(-.6, 0, .6))
    M = Main([(0, rasa("senang", **P, kepala=(0, -22, 0), lihat=(-.2, -.5), mata=.8)), (.55, rasa("gembira", **P, tawa=0., mata=.7, mulut=.3, kepala=(0, -20, 8), lihat=(-.2, -.4))),
              (1.02, rasa("heran", **P, kepala=(-12, -14, 8), lihat=(-.5, 0))), (1.36, rasa("kaget", **P, kepala=(-46, -6, 4), lihat=(-.7, 0)))], kedip=(.3, 1.2))
    warna = [("#FFF1D6", 4.2), ("#FFB070", 4.0)]
    jm = K.JAM
    mn = bpy.data.objects[jm["mn"]]

    def atur(t):
        o.atur(M(t))
        q = halus(.05, 1.35, t)
        a, b = hexa(warna[0][0]), hexa(warna[1][0])
        c = [campur(x, y, q) for x, y in zip(a, b)][:3]
        L["sun"].data.color, L["jendela"].data.color = c, c
        L["sun"].rotation_euler = (Vector((campur(.2, 1.3, q), campur(-.1, .9, q), campur(.0, .8, q))) - Vector((-K.LX, .35, 1.6))).to_track_quat("-Z", "Y").to_euler()
        L["isi"].data.energy = campur(58, 40, q)
        L["isi"].data.color = [campur(1, x, .5 * q) for x in c]
        L["dunia"].inputs[0].default_value = tuple(campur(x, y, q) for x, y in zip(hexa("#DDEBFF"), hexa("#FFD0A0")))
        L["dunia"].inputs[1].default_value = campur(1.1, .6, q)
        mn.rotation_euler.y = q * 2 * math.pi * 1.0
        for i, u in enumerate(asap):
            u(t * 1.4 + i * .5, campur(.25, 1.5, q), campur(.01, .11, q), .8)
        api.scale.z = 1 + .15 * math.sin(t * 47)
        T_ = Vector(o.titik_tangan("k"))
        h.location = T_ + Vector((0, .03, .02))
        h.rotation_euler = (math.radians(70), 0, math.radians(180))
        k.atur((.02, .92, 0), -20, kepala=(-8 + 4 * math.sin(t * 2), 0, 4 * math.sin(t * 3)), rahang=0, mata=.35, lihat=(-.3, -.2), telinga=6 * math.sin(t * 6))
        z = halus(1.52, 1.80, t) ** 1.2
        R.bidik(Vector((.10, -2.25, 1.22)).lerp(Vector((-.50, -.10, zp + .42 - .03 * max(0, t - 1.8))), z), Vector((.08, .35, .72)).lerp(Vector((-.55, .30, zp + .07)), z), campur(27, 42, z), 5 * z * math.sin(t * 3), fokus=Vector((.2, .3, .6)).lerp(Vector((-.55, .28, zp + .08)), z), fstop=campur(6, 3.2, z))
    return atur


# ------------------------------------------------------------------ 7: kompor keluar, pelat listrik masuk (dari atas)
@shot(W.lama(7))
def s07():
    K.kamar("sore")
    mz = K.meja_rendah((0, .1, 0), (1.05, .60, .30))
    kp = A.kompor((0, .1, mz))
    pl = A.pelat((0, .1, mz))
    pn = A.panci_masak()
    A.permukaan(kosong("isi", pn), .070, .128, A.beras(), 60000, "#E4D9BD", 3)
    setel("pelat_nyala", "panas", 0.)
    api = bpy.data.objects[kp["api"]]
    api.hide_render = True
    for q in api.children_recursive:
        q.hide_render = True
    o = Orang()
    for q in o.kepala.children_recursive:
        q.hide_render = True
    o.leher.hide_render = True
    lampu("AREA", (.5, -.8, 1.9), 26, "#FFF1DA", .7, (0, .1, .3))
    P = dict(p=(0, .80, 0), condong=16, pinggul=(0, .02, .72))
    M = Main([(0, pose(**P))], kedip=(), hidup=.3)

    def atur(t):
        a = halus(.35, 1.20, t)                               # kompor keluar ke kiri
        x1 = -.80 * a
        b = pegas(t, 1.18, 1.35, .72)                         # pelat masuk dari kanan
        x2 = campur(1.25, 0, b)
        c = halus(2.02, 2.42, t)                              # panci mendarat
        h = campur(.24, 0, c) + .010 * math.exp(-max(0, t - 2.42) * 12) * abs(math.sin(max(0, t - 2.42) * 30)) * (t > 2.42)
        kp.location.x, pl.location.x = x1, x2
        ph = Vector((0, .1 + .75 * (1 - halus(1.85, 2.25, t)), mz + .062 + h))
        pn.location = ph
        pn.hide_viewport = False
        q = M(t)
        # tangan kanan tokoh (kiri layar) mendorong kompor, tangan kiri menarik pelat, lalu dua-duanya memegang panci
        r1 = Vector((-.30, .42, mz + .12)).lerp(Vector((x1 + .16, .22, mz + .10)), halus(.0, .25, t))
        r1 = Vector((max(r1.x, -.52), r1.y, r1.z)).lerp(Vector((-.34, .46, mz + .16)), halus(1.0, 1.3, t))
        r2 = Vector((.34, .46, mz + .16)).lerp(Vector((min(x2 + .20, .56), .24, mz + .10)), halus(.95, 1.2, t))
        r2 = r2.lerp(Vector((.34, .44, mz + .18)), halus(1.75, 1.95, t))
        g = halus(1.80, 2.02, t) * (1 - halus(2.50, 2.75, t))
        r1, r2 = r1.lerp(ph + Vector((-.215, .05, .13)), g), r2.lerp(ph + Vector((.215, .05, .13)), g)
        z = halus(2.6, 3.0, t)
        r1, r2 = r1.lerp(Vector((-.36, .52, mz + .14)), z), r2.lerp(Vector((.36, .52, mz + .14)), z)
        tangan(q, o, "k", r1, (.25, -1, -.25)), tangan(q, o, "l", r2, (-.25, -1, -.25))
        q["jk"] = q["jl"] = .30 + .45 * g
        o.atur(q)
        setel("pelat_nyala", "panas", .85 * halus(2.55, 3.1, t))
        R.bidik((0, -.02, 2.02 - .05 * t), (0, .045, mz), 48, fokus=(0, .1, mz + .08), fstop=5)
    return atur


# ------------------------------------------------------------------ 8: panas merambat, tangan percaya diri
@shot(W.lama(8))
def s08():
    K.kamar("sore")
    mz = K.meja_rendah((0, .1, 0))
    A.pelat((0, .1, mz))
    A.panci_masak((0, .1, mz + .062))
    setel("pelat_nyala", "panas", .9)
    U = uap(None, 0, .1, mz + .20, kuat=.3)
    o = Orang(jelaga=1.)
    api = lampu("POINT", (0, -.12, mz + .10), 0, "#FF6A2A", .08)
    api.visible_glossy = False
    P = dict(p=(.44, .78, 0), hadap=-32, **{**JONGKOK, "pinggul": (0, 0, .42), "condong": 14}, tl=(.26, -.30, .50), jl=.6, sk=(-1, .1, -.2))
    M = Main([(0, rasa("senang", **P, kepala=(-6, -14, 4), lihat=(-.2, -.6))), (1.2, rasa("sombong", **P, kepala=(-6, -12, -6), lihat=(-.2, -.5)))], kedip=(.6, 2.2))

    def atur(t):
        q = M(t)
        x = halus(1.15, 2.75, t)
        w = Vector((.52, .20, mz + .30)).lerp(Vector((.215, .06, mz + .205)), x)
        w.z += .012 * math.sin(t * 9) * (1 - x)
        tangan(q, o, "k", w, (-1, -.15, .1))
        q["jk"] = .10 + .10 * math.sin(t * 7) * (1 - x)
        o.atur(q)
        A.panas_panci(campur(-.03, .20, halus(.25, 2.5, t)))
        U(t, .22, .028, .7)
        api.data.energy = 2.2 * halus(.2, 2.2, t)
        a = math.radians(campur(-148, -76, halus(-.4, 3.2, t)))
        R.bidik((.98 * math.cos(a), .1 + .98 * math.sin(a), mz + campur(.22, .34, t / 2.9)), (.045, .1, mz + .135), 44, campur(-2, 2, t / 2.9), fokus=(.1 * math.cos(a), .1 + .1 * math.sin(a), mz + .14), fstop=2.8)
    return atur


# ------------------------------------------------------------------ 9: sentuh, lompat, pegang kuping
@shot(W.lama(9))
def s09():
    K.kamar("sore")
    mz = K.meja_rendah((0, -.02, 0))
    A.pelat((0, -.02, mz))
    A.panci_masak((0, -.02, mz + .062))
    setel("pelat_nyala", "panas", .9)
    A.panas_panci(.19)
    o, k = Orang(jelaga=1.), Kambing(False)
    lampu("AREA", (-.9, -1.4, 1.7), 20, "#FFE6C4", .8, (0, .4, 1.2))
    PP = (0, .62, 0)
    J = dict(p=PP, **{**JONGKOK, "pinggul": (0, .0, .42), "condong": 12})
    S_ = dict(p=PP, pinggul=(0, 0, .78))
    kp = lambda x, z: dict(tk=(-.262, -.03 + x, 1.40 + z), tl=(.262, -.03 + x, 1.40 + z), ark=(.55, -.1, .9), arl=(-.55, -.1, .9), jk=.8, jl=.8, sk=(-1, -.2, -.5), sl=(1, -.2, -.5))
    tiup = dict(mata=.0, tawa=0., mulut=.55, lebar=.42, senyum=-.1, alis=-.5, alis_m=1.3, rona=1.)
    KN = [(0, rasa("sombong", **J, tk=(-.30, -.36, .62), ark=(.5, -.8, 0), tl=(.28, -.30, .5), kepala=(-10, -14, -4), lihat=(-.3, -.6))),
          (.24, rasa("senang", **J, tk=lok(PP, 0, (-.20, .02, mz + .19)), ark=(.8, -.6, 0), jk=.5, tl=(.28, -.30, .5), kepala=(-8, -20, -4), lihat=(-.3, -.7))),
          (.60, rasa("kaget", **{**J, "condong": -4}, tk=(-.40, -.34, .92), ark=(-.4, -.2, 1), tl=(.40, -.30, .86), arl=(.4, -.2, 1), kepala=(0, 6, 0), lihat=(-.2, -.4))),
          (.88, rasa("sakit", **S_, tk=(-.42, -.18, 1.30), ark=(-.2, 0, 1), tl=(.42, -.18, 1.30), arl=(.2, 0, 1), kepala=(0, 10, 8), mulut=1.3)),
          (1.20, rasa("sakit", **S_, **kp(0, 0), kepala=(0, 2, -9), mulut=.9, bahu=.6))]
    for i in range(4):
        KN.append((1.55 + .24 * i, rasa("sakit", **{**S_, "pinggul": (.04 * (-1) ** i, 0, .76)}, **kp(0, .01 * (-1) ** i), **{**tiup, "mulut": .55 if i % 2 else .3}, miring=5 * (-1) ** i, kepala=(0, 0, 9 * (-1) ** i), gkep=.03 * (-1) ** i, bahu=.6)))
    KN = [(a, b) for a, b in KN]
    M = Main(KN, kedip=(), lompat=((.92, .40, .24), (1.36, .22, .05)))
    puf = uap(None, 0, 0, 0, kuat=.35)

    def atur(t):
        q = M(t)
        o.atur(q)
        kuping(o, q, halus(.98, 1.18, t))
        s_ = pegas(t, 1.36, 1.5, .7)
        n = .5 + .5 * math.sin(t * 13) if t > 1.7 else 0
        k.atur((campur(1.45, .86, s_), .62, .44), -72, kepala=(-12, 0, 0), leher=2, rahang=.35 * n, mata=.62, lihat=(-.3, .1), telinga=5 * math.sin(t * 6))
        for i, b in enumerate([x for x in D.sc.collection.objects if x.name.startswith("uap")]):
            u = (t * 1.6 + i / 9) % 1
            b.hide_render = t < 1.75
            b.location = (campur(.50, .30, u), .52, 1.36 + .02 * math.sin(i * 3 + u * 4))
            r = .022 * math.sin(math.pi * u) ** .5 + .0001
            b.scale = (r * 1.7, r, r)
        q = pegas(t, .84, 1.7, .55)
        g_ = 9 * math.exp(-max(0, t - .86) * 5) * math.sin(max(0, t - .86) * 22) * (t > .86)
        R.bidik((campur(-.10, .05, q), campur(-1.35, -1.32, q), campur(.86, 1.36, q)), (campur(-.02, .09, q), .5, campur(.72, 1.30, q)), campur(40, 36, q), campur(0, 0, q) + g_ * .6, fokus=(0, .45, campur(.8, 1.4, q)), fstop=3.5)
    return atur


# ------------------------------------------------------------------ 10: badan luar, lalu kelingking sombong
@shot(3.0)
def s10a():
    K.kamar("sore")
    mz = K.meja_rendah((0, .25, 0))
    g = A.penanak((0, .25, mz), potong=True, tahap=2, isi=False)
    pn = kosong("pn", None, (0, .25, mz))
    A.panci(pn, True)
    A.isi_potongan(pn, .049, .120, A.nasi(), 130000, "#EDE8DA", 2)
    lampu("AREA", (.5, -.7, mz + .6), 15, "#FFF3E0", .35, (0, .25, mz + .15))
    lampu("AREA", (-.7, -.3, mz + .3), 3.5, "#BFD8FF", .4, (0, .25, mz + .1))
    pa = [A.panah_celah(pn, x) for x in (-1, 1)]

    def atur(t):
        a = pegas(t, .12, 1.5, .6)                    # badan luar masuk dari kiri
        g.location.x = campur(-.95, 0, a)
        b = halus(1.0, 1.75, t) ** 1.4
        pn.location = (0, .25, mz + campur(.33, 0, b) + .008 * math.exp(-max(0, t - 1.75) * 10) * abs(math.sin(max(0, t - 1.75) * 32)) * (t > 1.75))
        pn.rotation_euler.y = .05 * math.sin(t * 5) * (1 - b)
        for i, o in enumerate(pa):
            o(pegas(t, 1.95 + .12 * i, 3., .4) if t > 1.95 else 0, t)
        q = halus(1.7, 2.9, t)
        R.bidik((0, campur(-.72, -.62, q), mz + .17), (0, .25, mz + campur(.20, .15, q)), 44, fokus=(0, .25, mz + .12), fstop=4)
    return atur


@shot(W.lama(10) - 3.0)
def s10b():
    K.kamar("sore")
    mz = K.meja_rendah((0, -.05, 0))
    o = Orang(jelaga=1.)
    g = A.penanak(tahap=2)
    lampu("AREA", (-.9, -1.4, 1.7), 20, "#FFE6C4", .8, (0, .4, 1.1))
    P = dict(p=(.05, .55, 0), sk=(-1, .1, -.2), jk=1., jt_k=-.72, tl=(.235, .02, .80), arl=(-.8, -.4, -.5), jl=.6, sl=(1, .3, 0))
    M = Main([(0, rasa("senang", **P, condong=10, kepala=(-12, -10, 0), lihat=(-.4, -.6), tk=(-.27, -.38, .78), ark=(.5, -.75, .2))),
              (.16, rasa("sombong", **P, condong=-6, bungkuk=-6, kepala=(10, 10, 10), lihat=(.0, .05), mata=.5, alis_b=1.2, tk=(-.43, -.30, 1.08), ark=(.75, -.65, .1), bahu=.3)),
              (.85, rasa("sombong", **P, condong=-7, bungkuk=-8, kepala=(4, 12, -8), lihat=(.1, .0), mata=.42, alis_b=1.4, alis=.5, tk=(-.43, -.30, 1.11), ark=(.75, -.65, .1), bahu=.3))], kedip=())

    def atur(t):
        q = M(t)
        o.atur(q)
        bpy.context.view_layer.update()
        u = o.akar.matrix_world @ o.ujung["k"]
        ay = .10 * math.exp(-t * 1.4) * math.sin(t * 9)
        d = (o.akar.matrix_world.to_3x3() @ Vector(q["ark"])).normalized()
        g.location = u + d * .150 + Vector((.200 + ay * .3, 0, -.158 - .045))      # gagang kiri tergantung di kelingking
        g.rotation_euler = (0, ay + .10, 0)
        R.bidik((-.04, -1.45, 1.10), (-.08, .4, 1.10), 38, fokus=(-.05, .2, 1.2), fstop=3.5)
    return atur


# ------------------------------------------------------------------ 11: uapnya kabur
@shot(W.lama(11))
def s11():
    K.kamar("sore")
    o, k = Orang(jelaga=1.), Kambing(False)
    g = A.penanak(tahap=2)
    A.permukaan(kosong("isi", g), .165, .118, A.nasi(), 60000, "#EDE8DA", 3, .01)
    lampu("AREA", (.8, -1.8, 1.9), 26, "#FFE6C4", .9, (-.2, .3, .9))
    PP = (.22, .42, 0)
    U = uap_alir([(.16, .16, .60), (.06, .16, .95), (-.35, .22, 1.35), (-.95, .30, 1.62), (-1.6, .35, 1.62), (-2.3, .35, 1.62)], kuat=.55, n=54)
    U0 = uap(None, .20, .14, .60, kuat=.5)
    pk = dict(tk=(-.215, -.36, .40), tl=(.215, -.36, .40), ark=(.8, -.7, 0), arl=(-.8, -.7, 0), sk=(-1, .2, -.2), sl=(1, .2, -.2), jk=.5, jl=.5)
    P = dict(p=PP, hadap=-6, **SILA)
    KN = [(0, rasa("nikmat", **P, **pk, condong=6, kepala=(4, -8, 10))), (.55, rasa("sombong", **P, **pk, condong=4, kepala=(6, 2, -8), lihat=(.1, 0))),
          (1.40, rasa("kaget", **P, **pk, condong=-2, kepala=(-22, 12, 0), lihat=(-.5, .5)))]
    for i in range(4):
        a, b = (.98, .80) if i % 2 else (.80, 1.0)
        KN.append((1.74 + .26 * i, rasa("cemas", **P, condong=-4, miring=-8, mulut=.6, kepala=(-34, 20, -6), lihat=(-.5, .6), tk=(-.40 - .05 * (i % 2), -.16, a), tl=(-.05 + .1 * (i % 2), -.34, b), ark=(-.4, -.2, .9), arl=(-.6, -.2, .8), jk=.8 * (i % 2), jl=.8 * (1 - i % 2))))
    M = Main(KN, kedip=(1.2,))

    def atur(t):
        o.atur(M(t))
        g.location = (PP[0] - .02, PP[1] - .28, .20)
        g.rotation_euler = (0, .03 * math.sin(t * 3), math.radians(-6))
        ad = halus(.75, 1.5, t)
        U(t, .085, .30, .35 + .65 * ad)
        U0(t, .16, .035 * (1 - halus(.9, 1.3, t)) + 1e-5, .7)
        # kambing: dua lompatan menggigit
        h, sn = 0, 0
        for m in (1.62, 2.22):
            u = (t - m) / .46
            if 0 < u < 1:
                h, sn = 4 * .42 * u * (1 - u), math.sin(math.pi * u)
        k.atur((-.62, .75, h), -8, kepala=(8, 12 + 26 * ad, 5 * math.sin(t * 4)), leher=-14 * ad, rahang=max(0, math.sin(t * 24)) * sn + .15, mata=.5 + .3 * ad, lihat=(.2, .4 * ad), telinga=30 * sn, rot=(-16 * sn, 0, 0),
               kaki=dict(dk=(-50 * sn, 60 * sn), dl=(-40 * sn, 70 * sn), bk=(24 * sn, 20 * sn), bl=(24 * sn, 20 * sn)))
        q = halus(1.0, 2.5, t)
        R.bidik((.12, -2.0, .82), (campur(.06, -.18, q), .3, campur(.58, .98, q)), campur(37, 33, q), fokus=(0, .2, .7), fstop=5)
    return atur


# ------------------------------------------------------------------ 13: tutup mengunci, dagu kambing di atasnya
@shot(W.lama(13))
def s13():
    K.kamar("sore")
    mz = K.meja_rendah((0, .05, 0))
    o, k = Orang(jelaga=1.), Kambing(False)
    g = A.penanak((0, .05, mz), tahap=3)
    tp = bpy.data.objects[g["tutup"]]
    z0 = tp.location.z
    lampu("AREA", (-.9, -1.4, 1.5), 20, "#FFE6C4", .8, (0, .4, .9))
    U0, U1 = uap(None, 0, .05, mz + .2, kuat=.4), uap(None, .055, .02, mz + .265, kuat=.75)
    PP = (-.10, .74, 0)
    P = dict(p=PP, **{**JONGKOK, "pinggul": (0, 0, .42), "condong": 10}, sk=(-1, .1, 0), sl=(1, .1, 0))
    rs = dict(tk=(-.26, -.34, .56), tl=(.27, -.34, .50), jk=.5, jl=.6)
    M = Main([(0, rasa("senang", **P, kepala=(4, -14, 5), lihat=(.1, -.6))), (1.0, rasa("senang", **P, kepala=(4, -20, -4), lihat=(.1, -.7), alis=.9)), (1.56, rasa("sombong", **P, kepala=(4, -12, 6), lihat=(.1, -.5))),
              (2.15, rasa("heran", **P, kepala=(8, -16, 0), lihat=(.2, -.5))), (2.75, rasa("nikmat", **{**P, "condong": 20}, kepala=(4, -4, 8), bahu=.5, gkep=-.05)), (3.5, rasa("nikmat", **{**P, "condong": 16}, kepala=(4, 4, -8), bahu=-.2))], kedip=(.5,))

    def atur(t):
        a = halus(.75, 1.45, t) ** 1.5
        h = campur(.17, 0, a)
        if t > 1.45:
            h = .008 * math.exp(-(t - 1.45) * 14) * abs(math.sin((t - 1.45) * 34))
        tp.location.z = z0 + h
        tp.rotation_euler.y = .10 * math.sin(t * 5) * (1 - a)
        q = M(t)
        e = halus(1.65, 2.0, t)
        w = Vector((0, .05 + .10, mz + .27 + h))
        for s_, x in (("k", -.10), ("l", .10)):
            p0 = Vector(PP) + Vector(rs["t" + s_] if False else ((-.27, -.34, .56) if s_ == "k" else (.27, -.34, .56)))
            tangan(q, o, s_, (w + Vector((x * 1.25, .02, 0))).lerp(p0, e), (-x * 6, -.7, -.35))
            q["j" + s_] = .55
        o.atur(q)
        U0(t, .16, .03, .8)
        for b in [x for x in D.sc.collection.objects if x.name.startswith("uap")][:9]:
            b.hide_render = t > 1.30
        for b in [x for x in D.sc.collection.objects if x.name.startswith("uap")][9:]:
            b.hide_render = t < 2.55
        U1(t, .34 * halus(2.5, 3.0, t) + .01, .0085, .7)
        # kambing masuk dari kanan lalu menaruh dagu
        s_ = pegas(t, 2.75, 1.25, .7)
        d = pegas(t, 3.25, 2., .55)
        dagu(k, (campur(.95, .085, s_), .05, campur(.80, mz + .262, d)), p=(.7, .3, 0), hadap=-80, badan=(0, 0, .3), kepala=(10, -4, 6 * d), leher=campur(0, 26, d), rahang=.05, mata=campur(.45, 1.0, halus(3.35, 3.7, t)), lihat=(0, -.2), telinga=4 * math.sin(t * 5), kaki=dict(dk=(-30, 60), dl=(-30, 60), bk=(-30, 60), bl=(-30, 60)))
        R.bidik((-.06, campur(-1.02, -1.45, halus(1.2, 3.8, t)), mz + .10), (campur(-.02, .06, halus(2.6, 3.4, t)), .3, campur(.68, .72, t / 4)), 33, fokus=(0, .3, .75), fstop=4)
    return atur
