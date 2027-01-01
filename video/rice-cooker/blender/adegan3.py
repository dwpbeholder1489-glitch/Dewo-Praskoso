"""Shot 27-42."""
from adegan2 import *


def kuku(k, nama, w, u=1., **a):
    """geser badan kambing supaya kuku kaki `nama` tepat di titik dunia w (u = seberapa jauh menuju ke sana)"""
    p, bd = Vector(a.pop("p")), Vector(a.pop("badan", (0, 0, .5)))
    k.atur(tuple(p), badan=tuple(bd), **a)
    bpy.context.view_layer.update()
    d = (Vector(w) - k.kaki[nama][1].matrix_world @ Vector((0, 0, -.265))) * u
    k.atur((p.x + d.x, p.y + d.y, p.z), badan=(bd.x, bd.y, bd.z + d.z), **a)


# ------------------------------------------------------------------ 27-29: magnet
def ruang_makro(dunia="#2A3550"):
    w = bpy.data.worlds.new("gelap")
    D.sc.world = w
    w.use_nodes = True
    b = w.node_tree.nodes["Background"]
    b.inputs[0].default_value, b.inputs[1].default_value = hexa(dunia), .55
    bola((0, 0, 0), 14, polos("latar_makro", "#51657F", .8), None, 32, 20)
    for i in range(16):
        a = math.radians(20 + i * 23)
        bola((9 * math.cos(a), 9 * math.sin(a), -1.6 + 2.6 * ((i * 7) % 5) / 5), .16, pancar(f"bokeh{i % 2}", ("#FFB45E", "#6FC2E8")[i % 2], 9), None, 12, 8)
    A.lathe([(0, -2.0), (2.9, -2.0), (2.9, -1.94), (.12, -1.94), (.12, -1.9), (0, -1.9)], polos("alas_makro", "#6E7278", .5, 1., tonjol=.1, sk=30, variasi=.05), n=80, nama="alas")
    for x, y in ((1.5, -1.1), (1.7, .9), (-1.6, -1.0), (-1.5, 1.2)):
        putar([(.12, 0), (.12, .07), (.09, .09), (0, .09)], polos("sekrup", "#D8DADC", .25, 1.), 20, (x, y, -1.94))
        balok((x, y, -1.848), (.17, .03, .02), polos("celah_sekrup", "#33363A", .5, .8), 0)
    return b, [lampu("AREA", (2.8, -3.2, 2.0), 330, "#FFE8CC", 1.6, (0, 0, -.5)), lampu("AREA", (-3.4, -2.2, -.2), 170, "#8FC4FF", 1.4, (0, 0, -.6)), lampu("AREA", (.8, 3.5, -.6), 200, "#FFFFFF", 1.2, (0, 0, -.6))]


def merah_():
    l = lampu("POINT", (0, -.75, -.12), 0, "#FF3A14", .12)
    l.visible_camera = False
    return l


def kam_makro(a, d, z, tz=-.62, lens=46, fs=.20):
    a = math.radians(a)
    R.bidik((d * math.cos(a), d * math.sin(a), z), (0, 0, tz), lens, fokus=(.25 * math.cos(a), .25 * math.sin(a), -.2), fstop=fs)


@shot(W.lama(27))
def s27():
    m = A.Magnet()
    ruang_makro()
    l = merah_()

    def atur(t):
        p = halus(.35, 2.6, t)
        g = halus(1.6, 3.5, t)
        dt = max(0, math.sin(t * 6.3)) ** 6
        gt = (.007 * math.sin(t * 71) + .005 * math.sin(t * 113)) * g
        m.atur(.075 * halus(2.7, 3.7, t) * (1 + .25 * math.sin(t * 40)), p, gt, regang=-.03 * dt * g)
        l.data.energy = 26 * p * (1 + .25 * dt)
        kam_makro(-74 + 3 * t, campur(4.3, 2.9, halus(-.2, 4.1, t)), campur(-.35, -.28, t / 4), campur(-.62, -.30, halus(0, 4, t)))
    return atur


T_CET = 1.36          # detik kata "cetek" di kalimat 28
@shot(1.10)
def s28a():
    m = A.Magnet()
    ruang_makro()
    l = merah_()
    # tuas di bawah: terdorong turun oleh batang
    tu = kosong("tuas_b", None, (-1.35, 0, -1.62))
    balok((.85, 0, 0), (1.9, .22, .07), polos("tuas_b", "#D8B25A", .3, 1.), .02, induk=tu)
    putar([(.0, .16), (.10, .16), (.10, -.16), (0, -.16)], polos("poros", "#8C9096", .3, 1.), 24, rot=(math.pi / 2, 0, 0), induk=tu)
    Tl = .62

    def atur(t):
        u = t - Tl
        if u < 0:
            m.atur(.08 + .02 * math.sin(t * 50), 1., .012 * math.sin(t * 80) * (1 + t), regang=-.03)
            c = 0
        else:
            c = pegas(u, 0, 5.5, .30)
            m.atur(min(1.24, .08 + .92 * c), 1. - .4 * min(1, u * 2), 0, regang=.12 * math.exp(-u * 14))
        tu.rotation_euler.y = math.radians(campur(-3, 13, c))
        l.data.energy = 26
        g = .05 * math.exp(-max(0, u) * 10) * math.sin(max(0, u) * 70) * (u > 0)
        kam_makro(-72 + 4 * t, campur(3.6, 4.3, halus(.55, .8, t)), -.45 + g, campur(-.42, -.72, halus(.55, .8, t)) + g * .6)
    return atur


@shot(W.lama(28) - 1.10)
def s28b():
    K.kamar("malam")
    mz = K.meja_rendah((0, .10, 0))
    c = A.penanak((0, .10, mz), nyala=True, saklar=True)
    tu = bpy.data.objects[c["tuas"]]
    lp = lampu("POINT", (0, -.12, mz + .115), .10, "#FF3A1E", .01)
    lp.visible_camera = False
    lampu("AREA", (-.4, -.7, mz + .45), 5, "#FFE3BC", .3, (0, -.05, mz + .08))
    U = uap(None, .055, .07, mz + .265, kuat=.4)
    Tk = T_CET - 1.10

    def atur(t):
        a = pegas(t, Tk - .02, 9, .35)
        tu.location.z = campur(-.022, .004, a) - .003 * halus(Tk - .14, Tk - .03, t) * (t < Tk)
        o = halus(Tk + .02, Tk + .10, t)
        setel("lampu_panel", "warna", o)
        setel("lampu_panel", "kuat", campur(7, 9, o) + 9 * math.exp(-max(0, t - Tk) * 9) * (t > Tk))
        lp.data.color = [campur(x, y, o) for x, y in zip(hexa("#FF3A1E")[:3], hexa("#FFA02A")[:3])]
        lp.data.energy = .10 + .25 * o
        g = .0022 * math.exp(-max(0, t - Tk) * 13) * math.sin(max(0, t - Tk) * 85) * (t > Tk)
        c.scale = (1 + g * 4, 1, 1 - g * 6)
        U(t, .14, .010, .6)
        R.bidik((.05, -.47 + .03 * t, mz + .135 + g), (0, -.05, mz + .085 + g), 46, fokus=(0, -.075, mz + .08), fstop=2.8)
    return atur


@shot(W.lama(29))
def s29():
    m = A.Magnet()
    b, L = ruang_makro()
    l = merah_()
    dn = lampu("POINT", (.7, -1.1, -.1), 0, "#4FA6FF", .2)
    dn.visible_camera = False
    w0 = [tuple(x.data.color) for x in L]

    def atur(t):
        # dingin: mendekat lalu menempel (.68) ; panas: berpisah pelan (2.0)
        r = halus(1.35, 1.95, t)
        if t < .66:
            c = campur(.62, 0, halus(.05, .66, t) ** 2.2)
        else:
            c = .86 * halus(1.98, 2.95, t)
        u = t - .66
        e = math.exp(-max(0, u) * 7) * (u > 0)
        m.atur(c, r, .010 * math.sin(t * 60) * r * (t < 2.1), regang=.07 * halus(.4, .62, t) * (t < .66) - .10 * e * math.cos(u * 34))
        m.mag.rotation_euler = (0, .16 * halus(2.0, 2.9, t) * math.sin(t * 2.2) + .05 * math.sin(t * 5) * (t < .5), 0)      # berpaling / bersandar
        l.data.energy = 30 * r
        dn.data.energy = 26 * (1 - r)
        for x, a in zip(L, w0):
            k = campur(hexa("#8FC8FF")[0], 1, 0)
            tj = hexa("#7DBBFF")[:3] if r < .5 else hexa("#FF8A6A")[:3]
            f = abs(r - .5) * 2 * .75
            x.data.color = [campur(q, y, f) for q, y in zip(a, tj)]
        b.inputs[0].default_value = tuple(campur(x, y, r) for x, y in zip(hexa("#1E4A86"), hexa("#7A2418")))
        kam_makro(-82, 4.1, -.42, -.56)
    return atur


# ------------------------------------------------------------------ 30: kayak hubungan yang terakhir
@shot(W.lama(30))
def s30():
    L = K.kamar("malam")
    L["bohlam"].data.energy = 16
    L["isi"].data.energy = 9
    L["jendela"].data.energy = 42
    o, k = Orang(gaya="acak"), Kambing(False)
    lampu("AREA", (-1.0, -.6, 1.5), 13, "#8FB4FF", .6, (.7, .6, .6))
    lampu("AREA", (.4, -1.3, 1.5), 7, "#FFD0A0", .7, (.7, .6, .6))
    P = dict(p=(.76, .34, .11), hadap=-4, **SILA, tk=(-.12, -.36, .13), tl=(.12, -.37, .13), ark=(.4, -.7, -.3), arl=(-.4, -.7, -.3), jk=.3, jl=.3, bungkuk=20, bahu=-1.)
    w = dict(mata=.86, senyum=-.9, lebar=.7, alis=.5, alis_m=1.6, rona=.4)
    M = Main([(0, pose(**P, **w, kepala=(0, -4, 3), lihat=(0, -.1))), (1.35, pose(**{**P, "miring": 3}, **{**w, "senyum": -1.3}, kepala=(0, -7, 5), lihat=(0, -.15)))], kedip=(2.3,), hidup=.5)
    K.bantal((1.27, .30, .185), (.12, 0, -.12), "#F0E8D8", 5)

    def atur(t):
        q = M(t)
        o.atur(q)
        bpy.context.view_layer.update()
        a = pegas(t, 1.02, 1.6, .55)
        bh = o.akar.matrix_world @ Vector((-.165, -.03, .43))
        # kaki depan kiri kambing diletakkan di bahu kanan tokoh
        kuku(k, "dl", bh + Vector((.0, .0, .06)), a, p=(bh.x - .34, bh.y + .16, .0), hadap=52, **{**KDUDUK, "kaki": dict(KDUDUK["kaki"], dl=(34 - 84 * a, 22 * (1 - a) + 4))}, kepala=(-24 * a, -10, 6), mata=.40, lihat=(-.3 * a, 0), rahang=.04, telinga=-14)
        R.bidik((.52 - .02 * t, campur(-1.05, -1.55, halus(-.2, 3.4, t)), campur(.72, .80, t / 3)), (campur(.62, .60, t / 3), .5, campur(.60, .52, t / 3)), campur(34, 30, t / 3), fokus=(.76, .2, .62), fstop=2.6)
    return atur


# ------------------------------------------------------------------ 31: ketiduran, dari atas
@shot(W.lama(31))
def s31():
    L = K.kamar("malam")
    for x in ("bohlam", "isi"):
        L[x].data.energy *= .35
    for x in list(D.sc.collection.objects):
        if x.name.startswith("lampu_gantung"):
            for y in [x] + list(x.children_recursive):
                y.hide_render = True
    pagi = lampu("AREA", (-1.6, .35, 1.6), 0, "#FFF0D0", .9, (.8, .6, .1))
    bulan = lampu("AREA", (-.9, -.6, 2.3), 24, "#86A8F0", 1.2, (.6, .6, .1))
    o, k = Orang(gaya="acak"), Kambing(False)
    c = A.penanak((.24, -.16, 0), hadap=0, tahap=4)
    U = uap(None, .295, -.19, .262, kuat=.7)
    sl = F.selimut(None, (.95, .52, .30), (.95, 1.05), .10, "#B5462F", 2)
    TL = dict(pinggul=(0, 0, .80), sk=(-1, .2, 0), sl=(1, .2, 0))
    ps = [  # (detik, x, putar badan, pose)
        (0.0, 1.00, 0, dict(tk=(-.30, -.05, .72), tl=(.30, -.05, .72))),
        (.55, 1.05, 55, dict(tk=(-.10, -.36, .95), tl=(.05, -.38, 1.0), ak=(-.10, -.20, .10), al=(.10, -.12, .05))),
        (1.10, .98, -6, dict(tk=(-.34, .02, 1.02), tl=(.52, -.02, 1.34), ak=(-.26, -.05, .04), al=(.26, -.05, .04))),
        (1.65, .98, -60, dict(tk=(-.05, -.38, 1.05), tl=(.12, -.34, .85), ak=(-.08, -.10, .05), al=(.10, -.28, .14))),
        (2.20, .98, 10, dict(tk=(-.20, -.12, 1.62), ark=(.4, 0, 1), tl=(.40, .0, .92), ak=(-.10, -.30, .20), al=(.16, 0, .0), lk=(-.8, -1, 0))),
        (2.85, .98, 62, dict(tk=(-.02, -.30, .98), tl=(.06, -.27, 1.08), ak=(-.10, -.42, .32), al=(.10, -.38, .30), jk=.8, jl=.8))]      # menggigil meringkuk
    KN = []
    for i, (t0, x, r, d) in enumerate(ps):
        KN.append((t0, rasa("lelah" if i < 5 else "sedih", p=(x, -.32, .26), rot=(-90, r, 0), **TL, **d, kepala=((-1) ** i * 14, -4, (-1) ** i * 10), mata=0., mulut=.35 if i % 2 else .1, tawa=.3)))
    M = Main(KN, kedip=(), hidup=.4)
    KX = [(0, .42, .02), (.8, .46, .10), (1.5, .50, .22), (2.1, .50, .34), (2.7, .48, .48)]

    def atur(t):
        q = M(t)
        if t > 2.9:
            q["miring"] += 1.6 * math.sin(t * 44)
        o.atur(q)
        g = halus(.2, 2.9, t)
        U(t * 1.5, campur(.34, .05, g), .030 * (1 - halus(1.2, 2.6, t)) + 1e-5, .7)
        # selimut ditarik sedikit demi sedikit ke kambing
        h = sum(.25 * pegas(t, x, 2.2, .6) for x in (.75, 1.30, 1.85, 2.45))
        sl.location = (campur(1.0, .36, h), campur(.42, .50, h), campur(.66, .60, h))      # dilihat dari atas: selimut cukup tinggi supaya lutut & tangan tidak menembus
        sl.scale = (.90, .90, 1)
        sl.rotation_euler = (0, campur(0, .10, h), campur(0, .22, h) + .05 * math.sin(t * 8) * (1 - h))
        k.atur((.36, .56, .0), 176 if False else 168, badan=(0, 0, .19 + .008 * math.sin(t * 5)), kaki=dict(dk=(-78, 20), dl=(-78, 20), bk=(-78, 20), bl=(-78, 20)), leher=40, kepala=(10 * math.sin(t * 1.5), -10, 0), mata=0., rahang=.08 + .08 * math.sin(t * 5), telinga=4 * math.sin(t * 7))
        d = halus(1.5, 3.6, t)
        pagi.data.energy = 46 * d
        bulan.data.energy = 24 * (1 - d)
        L["dunia"].inputs[0].default_value = tuple(campur(x, y, d) for x, y in zip(hexa("#1C2B52"), hexa("#E6EEFF")))
        L["dunia"].inputs[1].default_value = campur(.45, .9, d)
        R.bidik((.74, .28, 2.50), (.74, .45, .1), 30, fokus=(.7, .5, .3), fstop=8)
    return atur


# ------------------------------------------------------------------ 32: pemanas kecil
@shot(W.lama(32))
def s32():
    K.kamar("siang")
    mz = K.meja_rendah((0, .10, 0))
    c = A.penanak((0, .10, mz), potong=True)
    A.isi_potongan(c, .049, .128, A.nasi(), 150000, "#F1ECDE", 6)
    A.lathe([(.030, .012), (.085, .012), (.085, .020), (.030, .020)], polos("dudukan_pn", "#8C9096", .4, .8), 0, 180, induk=c)
    for r in (.040, .055, .070):
        pipa([(r * math.cos(math.radians(a)), r * math.sin(math.radians(a)), .026) for a in range(0, 181, 9)], .0046, A.panas_("hangat_kecil", "#7A6A5C", .3, .5), c, "gulung", 10)
    setel("hangat_kecil", "panas", 0.)
    ht = lampu("POINT", (0, .06, mz + .030), 0, "#FF9A3E", .02)
    ht.visible_camera = False
    h2 = lampu("AREA", (0, -.05, mz + .03), 0, "#FFAE5A", .16, (0, .12, mz + .1))
    h2.visible_camera = False
    lampu("AREA", (.5, -.7, mz + .6), 7, "#FFF3E0", .35, (0, .1, mz + .1))
    B = [(bola((0, 0, 0), .0032, pancar("butir_hangat", "#FFB45E", 3.0), c, 10, 8, "hangat"), random.Random(i).uniform(-.095, .095), i / 26) for i in range(26)]
    U = uap(c, 0, -.02, .150, kuat=.55)

    def atur(t):
        n = halus(1.42, 1.80, t)
        nn = n * (1 + .05 * math.sin(t * 8))
        setel("hangat_kecil", "panas", .62 * nn)
        ht.data.energy, h2.data.energy = .42 * nn, .8 * nn
        for o, x, f in B:
            u = (t * .28 + f) % 1
            o.location = (x + .006 * math.sin(u * 8 + f * 20), -.004, campur(.034, .135, u))
            r = math.sin(math.pi * u) ** .6 * halus(1.8, 2.5, t)
            o.scale = (r, r, r)
            o.hide_render = r < .02
        U(t, .075, .014 * halus(2.6, 3.3, t) + 1e-5, .6)
        q = halus(.2, 1.7, t) - .75 * halus(2.3, 3.8, t)
        R.bidik((0, campur(-.72, -.36, q), mz + campur(.20, .085, q)), (0, .1, mz + campur(.13, .062, q)), 42, fokus=(0, .1, mz + campur(.12, .04, q)), fstop=4)
    return atur


# ------------------------------------------------------------------ 33: ada yang nungguin
@shot(W.lama(33))
def s33():
    wd = bpy.data.worlds.new("malam")
    D.sc.world = wd
    wd.use_nodes = True
    b = wd.node_tree.nodes["Background"]
    b.inputs[0].default_value, b.inputs[1].default_value = hexa("#33406B"), .5
    balok((0, 1.0, 1.0), (5, .06, 3), K.cat_(), 0)
    balok((0, .20, .055), (4.2, 1.35, .11), kain("kasur", "#6E8FB8", .7, .4, None), .045)
    K.bantal((.20, .06, .155), (0, 0, .05), "#F0E8D8", 1)
    K.bantal((-.26, -.26, .150), (0, 0, -.08), "#F0E8D8", 5)
    o = Orang(gaya="acak")
    zc = .225
    c = A.penanak((-.235, -.27, zc), hadap=-10, nyala=True, saklar=False)
    setel("lampu_panel", "warna", 1.)
    setel("lampu_panel", "kuat", 9)
    lp = lampu("POINT", (-.24, -.50, zc + .10), .35, "#FFA24A", .03)
    lp.visible_camera = False
    lampu("AREA", (1.0, -1.1, 1.3), 9, "#8FB0FF", .7, (0, 0, .35))
    lampu("AREA", (-.9, -1.2, 1.2), 10, "#FFC890", .6, (0, 0, .35))
    U = uap(None, -.185, -.30, zc + .264, kuat=.35)
    P = dict(p=(-1.24, .02, .40), rot=(0, 90, 0), kepala=(0, -8, -24), sk=(-1, .1, -.3), sl=(1, -.3, -.3), jk=.25, jl=.2)
    M = Main([(0, rasa("nikmat", **P, senyum=.9, tawa=.6, lebar=.85)), (.75, rasa("nikmat", **{**P, "kepala": (0, -10, -29)}, senyum=1.2, tawa=.6, lebar=.9, gkep=.03))], kedip=(), hidup=1.4)

    def atur(t):
        q = M(t)
        tangan(q, o, "k", (-.30, -.20, zc + .325), lok3(dict(q, p=(0, 0, 0)), (-.30, -.75, -.25)))
        tangan(q, o, "l", (-.13, -.42, zc + .02), lok3(dict(q, p=(0, 0, 0)), (-1, -.15, .1)))
        o.atur(q)
        U(t, .12, .010, .5)
        lp.data.energy = .35 + .05 * math.sin(t * 5)
        R.bidik((-.02, -1.35 + .02 * t, .52), (-.02, 0, .40), 42, 0, fokus=(.1, -.2, .4), fstop=3.2)
    return atur


# ------------------------------------------------------------------ 34: dapur lama di Jepang (tanpa orang, tanpa magnet)
def penanak_lama(p):
    g = kosong("lama", None, p)
    m = polos("putih_lama", "#F4F1E8", .25, kilap=.7, variasi=.02)
    h = polos("hitam_lama", "#23211F", .35, kilap=.6)
    lathe = A.lathe
    lathe([(0, .012), (.118, .012), (.128, .022), (.130, .150), (.134, .156), (.134, .164), (.128, .168), (0, .168)], m, induk=g)
    lathe([(0, .168), (.132, .168), (.132, .176), (.112, .196), (.060, .212), (0, .216)], polos("tutup_alu", "#D3D6D9", .28, 1., variasi=.05), induk=g)
    lathe([(0, .214), (.012, .214), (.012, .222), (.022, .230), (.022, .242), (.0, .246)], h, induk=g)
    for a in range(3):
        q = math.radians(90 + a * 120)
        putar([(.014, 0), (.011, .014), (0, .014)], h, 14, (.09 * math.cos(q), .09 * math.sin(q), 0), induk=g)
    for x in (-1, 1):
        balok((x * .146, 0, .128), (.030, .062, .016), h, .006, induk=g)
    balok((0, -.131, .048), (.034, .010, .030), h, .004, induk=g)
    balok((0, -.143, .046), (.009, .020, .007), polos("tuas_lama", "#B8322A", .35), .002, (.3, 0, 0), g)
    pipa([(.12, .06, .03), (.20, .12, .008), (.34, .16, .006), (.55, .26, .006)], .0045, h, g, "kabel")
    return g


def debu(n, kotak, seed=1):
    m = pancar("debu", "#FFF0CC", 1.1)
    Q = random.Random(seed)
    B = [(bola((0, 0, 0), Q.uniform(.0014, .0032), m, None, 6, 4, "debu"), Vector([Q.uniform(*k) for k in kotak]), Q.uniform(0, 6)) for _ in range(n)]

    def atur(t):
        for o, p, f in B:
            o.location = p + Vector((.05 * math.sin(t * .35 + f), .04 * math.cos(t * .3 + f * 2), .035 * math.sin(t * .28 + f * 3)))
    return atur


def shoji(p, u, n=(3, 4), rot=0.):
    """pintu/jendela kisi kayu berkertas yang diterangi dari luar"""
    g = kosong("shoji", None, p)
    g.rotation_euler.z = rot
    ky = kayu("kisi", "#8A6238", "#5E4022", (1, 1, 12), .6)
    balok((0, .012, 0), (u[0], .004, u[1]), pancar("kertas_shoji", "#FFEBC4", 1.0), 0, induk=g)
    for i in range(n[0] + 1):
        w = .035 if i in (0, n[0]) else .014
        balok((-u[0] / 2 + u[0] * i / n[0], 0, 0), (w, .022, u[1]), ky, .002, induk=g)
    for i in range(n[1] + 1):
        w = .035 if i in (0, n[1]) else .014
        balok((0, 0, -u[1] / 2 + u[1] * i / n[1]), (u[0], .022, w), ky, .002, induk=g)
    return g


@shot(W.lama(34))
def s34():
    ky, kt = kayu("ky_lama", "#8F6538", "#5A3C1E", (1, 12, 12), .6), kayu("tiang_lama", "#5E4126", "#38240F", (12, 12, 1), .6)
    balok((0, 1.3, 1.3), (5, .06, 2.8), polos("dinding_lama", "#D8C39A", .95, tonjol=.35, sk=26, variasi=.10), 0)
    for i in range(16):
        balok((-2.4 + i * .32, 0, -.01), (.315, 3.4, .03), ky, .004)
    for x in (-1.45, .52, 1.75):
        balok((x, 1.24, 1.3), (.09, .09, 2.8), kt, .006)
    balok((0, 1.22, 2.05), (5, .10, .10), kt, .006)
    shoji((-.48, 1.24, 1.42), (1.70, 1.05), (4, 3))
    # rak & perabot tanah liat
    for z in (1.18, 1.62):
        balok((1.12, 1.12, z), (1.10, .24, .028), ky, .004)
    Q = random.Random(3)
    ML = ["#5F7F8C", "#A8573A", "#E6DCC4", "#3F5A4A", "#C9A05A"]
    for z in (1.194, 1.634):
        x = .66
        while x < 1.60:
            r, h = Q.uniform(.045, .075), Q.uniform(.06, .17)
            putar([(0, 0), (r * .6, 0), (r, h * .45), (r * .85, h * .9), (r * .9, h), (r * .8, h), (r * .75, h * .88), (0, h * .5)], polos(f"gerabah{ML.index(w)}" if (w := Q.choice(ML)) else "", w, .35, variasi=.15), 28, (x + r, 1.12, z))
            x += 2 * r + .02
    # meja kerja
    balok((0, .30, .74), (2.3, .78, .05), kayu("meja_lama", "#A5763F", "#6E4A22", (1, 12, 12), .5), .008)
    for x in (-1.0, 1.0):
        for y in (.0, .60):
            balok((x, y, .36), (.07, .07, .72), kt, .006)
    penanak_lama((.02, .22, .765))
    mk = polos("mangkuk_lama", "#F2EEE2", .25, kilap=.7)
    def mangkuk(p, r=.058, m=mk, isi=True):
        putar([(0, 0), (r * .42, 0), (r * .45, .010), (r * .85, .030), (r, .052), (r * .96, .052), (r * .8, .032), (0, .014)], m, 32, p)
        if isi:
            bola((p[0], p[1], p[2] + .040), (r * .84, r * .84, .024), polos("nasi_m", "#F7F3E8", .7, sss=.3, tonjol=.9, sk=70), None, 24, 14)
    mangkuk((-.42, .10, .765)), mangkuk((-.30, .30, .765), .052)
    mangkuk((.40, .06, .765), .055, polos("mangkuk_b", "#4E7284", .25, kilap=.7), False)
    pipa([(.52, -.02, .772), (.70, .16, .772)], .0042, polos("sumpit", "#7A2E1E", .35)), pipa([(.545, -.03, .772), (.72, .145, .772)], .0042, polos("sumpit", "#7A2E1E", .35))
    # vas dengan ranting
    putar([(0, 0), (.035, 0), (.050, .05), (.028, .12), (.034, .14), (.026, .138), (.02, .11), (0, .05)], polos("vas", "#5F7F8C", .3), 28, (-.72, .42, .765))
    rt = polos("ranting", "#4A3320", .8)
    pipa([(-.72, .42, .86), (-.70, .42, 1.05), (-.62, .40, 1.22)], [.005, .004, .002], rt), pipa([(-.71, .42, 1.0), (-.80, .42, 1.14), (-.84, .43, 1.24)], [.004, .003, .0015], rt)
    for i in range(22):
        u = Q.random()
        a = Vector((-.70, .42, 1.05)).lerp(Vector((-.62, .40, 1.22)), u) if i % 2 else Vector((-.76, .42, 1.08)).lerp(Vector((-.84, .43, 1.24)), u)
        bola(a + Vector((Q.uniform(-.02, .02), Q.uniform(-.02, .02), Q.uniform(-.01, .02))), Q.uniform(.008, .014), polos("bunga", "#F2B8C0", .6, sss=.3), None, 10, 6)
    # celemek tergantung
    balok((-1.12, 1.22, 1.62), (.30, .02, .03), kt, .004)
    K.baju_gantung(-1.12, 1.60, "#E8E0CE", 1.22)
    wd = bpy.data.worlds.new("pagi")
    D.sc.world = wd
    wd.use_nodes = True
    b = wd.node_tree.nodes["Background"]
    b.inputs[0].default_value, b.inputs[1].default_value = hexa("#FFE3B8"), .42
    lampu("AREA", (-.5, 1.12, 1.45), 44, "#FFE2AE", 1.2, (0, .1, .8))
    l = lampu("SPOT", (-1.9, -.9, 2.5), 420, "#FFD08A", .12, (.05, .3, .8))
    lampu("AREA", (1.3, -1.2, 1.5), 12, "#BFD4FF", .8, (0, .3, .9))
    db = debu(90, ((-1., 1.), (-.5, 1.0), (.75, 1.7)))
    U = uap(None, .02, .22, .985, kuat=.35)

    def atur(t):
        db(t)
        U(t, .20, .022, .35)
        q = t / W.lama(34)
        q = q * .7 + .3 * halus(0, 1, q)
        R.bidik((campur(-.46, .34, q), -1.42 + .10 * q, 1.18), (campur(-.14, .10, q), .4, campur(.92, .88, q)), 37, fokus=(.02, .16, .87), fstop=3.2)
    return atur


# ------------------------------------------------------------------ 35: puluhan mangkuk, catatan, enam pasang sandal
@shot(W.lama(35))
def s35():
    kt = kayu("tiang_lama", "#5E4126", "#38240F", (12, 12, 1), .6)
    for i in range(18):
        balok((-2.4 + i * .28, 0, -.015), (.275, 5, .03), kayu("lantai_lama", "#8F6538", "#5A3C1E", (12, 1, 12), .6), .004)
    zt = .40
    balok((0, .30, zt - .025), (1.16, 1.60, .05), kayu("meja_lama", "#A5763F", "#6E4A22", (12, 1, 12), .5), .010)
    for x in (-.5, .5):
        for y in (-.4, 1.0):
            balok((x, y, zt / 2 - .03), (.07, .07, zt - .05), kt, .006)
    Q = random.Random(9)
    WM = ["#F2EEE2", "#F2EEE2", "#E9E1CC", "#5F7F8C", "#A8573A"]
    nb = [(-.24, .10, .10), (.23, .72, -.14)]
    for j in range(11):
        for i in range(8):
            x, y = -.485 + i * .1385 + Q.uniform(-.004, .004), -.42 + j * .1430 + Q.uniform(-.004, .004)
            if any(abs(x - a) < .245 and abs(y - b) < .185 for a, b, _ in nb):
                continue
            r = .054
            w = Q.choice(WM)
            putar([(0, 0), (r * .42, 0), (r * .45, .010), (r * .85, .030), (r, .050), (r * .95, .050), (r * .8, .032), (0, .014)], polos("mk" + w, w, .25, kilap=.7), 28, (x, y, zt))
            h = Q.uniform(.7, 1.25)
            bola((x, y, zt + .036), (r * .86, r * .86, .022 * h), polos("nasi_m", "#F7F3E8", .7, sss=.3, tonjol=.9, sk=70), None, 22, 12)
    for a, b, r in nb:               # buku catatan terbuka, coretan tak terbaca
        g = kosong("buku", None, (a, b, zt))
        g.rotation_euler.z = r
        balok((0, 0, .003), (.40, .275, .006), polos("sampul", "#7A3B2A", .6), .003, induk=g)
        for s_ in (-1, 1):
            v = [(s_ * (.002 + .190 * i / 8), y, .007 + .014 * math.sin(math.pi * (i / 8) ** .55) + .001) for y in (-.13, .13) for i in range(9)]
            f = [(i, i + 1, i + 10, i + 9) for i in range(8)]
            mesh("kertas", v, f, polos("kertas", "#F6EED8", .9, variasi=.04), True, g)
            for l in range(9):
                y = .105 - l * .025
                x = .026
                while x < .172:
                    p = Q.uniform(.008, .026)
                    zz = lambda x_: .0090 + .014 * math.sin(math.pi * min(1, x_ / .192) ** .55)
                    if x + p < .178:
                        pipa([(s_ * (x + p * u), y + Q.uniform(-.0035, .0035), zz(x + p * u)) for u in (0, .3, .6, 1)], .0011, polos("tinta", "#2A2F45", .7), g, "coret", 5)
                    x += p + Q.uniform(.004, .010)
        if a > 0:
            pipa([(.05, -.17, .010), (.17, -.145, .010)], .0045, polos("pensil", "#D9A032", .4), g, "pensil")
    # enam pasang sandal kecil di dekat pintu
    SW = ["#C8443A", "#3F6FA8", "#E2A93B", "#3F7F74", "#7A4E8A", "#D9785A"]
    balok((0, 1.98, -.045), (3.2, .80, .02), polos("batu_pintu", "#8F8A80", .9, tonjol=.5, sk=20), .004)
    balok((0, 1.60, .03), (3.2, .07, .09), kt, .006)
    for i in range(6):
        sk = 1.06 + .075 * i
        for s_ in (-1, 1):
            g = kosong("sandal", None, (-.56 + i * .224 + s_ * .046, 1.80 + Q.uniform(-.012, .012), -.03))
            g.scale = (sk * .93, sk, 1)
            g.rotation_euler.z = s_ * -.06 + Q.uniform(-.08, .08)
            m_ = kayu("geta", "#C9A05A", "#9A7236", (12, 1, 12), .6)
            balok((0, 0, .022), (.062, .150, .016), m_, .007, induk=g)
            for y in (-.035, .035):
                balok((0, y, .007), (.056, .018, .018), m_, .002, induk=g)
            for x_ in (-1, 1):
                pipa([(0, .046, .030), (x_ * .014, .022, .046), (x_ * .028, -.022, .030)], .0055, polos("tali" + SW[i], SW[i], .6), g, "tali", 8)
    shoji((0, 2.45, .95), (2.6, 1.9), (6, 5))
    wd = bpy.data.worlds.new("musim")
    D.sc.world = wd
    wd.use_nodes = True
    b = wd.node_tree.nodes["Background"]
    b.inputs[1].default_value = .5
    sn = lampu("AREA", (-1.9, 1.2, 1.7), 70, "#FFFFFF", .5, (.1, .4, zt))
    # bayangan ranting menyapu meja: berganti menurut musim
    rt = polos("ranting", "#3A2A1C", .8)
    dg = kosong("dahan", None, (-1.15, .95, 1.22))
    pipa([(-.4, 0, .1), (0, 0, 0), (.32, -.1, -.05)], [.016, .010, .004], rt, dg)
    DN = []
    for i in range(46):
        u = Q.random()
        DN.append((bola((-.4 + .72 * u + Q.uniform(-.05, .05), Q.uniform(-.14, .14), .10 * (1 - u) * (1 - u) + Q.uniform(-.06, .06)), (.030, .018, .004), polos("daun_m", "#6E8F4A", .6), dg, 10, 6, "daun", (Q.uniform(-1, 1), Q.uniform(-1, 1), Q.uniform(0, 3))), Q.random()))
    dg.location = (-1.02, .88, 1.10)
    for o_ in dg.children_recursive:
        o_.visible_camera = False
    # kelopak / daun / salju yang melayang turun
    MS = [("#F2B8C0", .010), ("#7FA84F", .013), ("#D9782E", .014), ("#FFFFFF", .0065)]
    JT = [[(bola((0, 0, 0), (r, r * .7, r * .25) if j < 3 else (r, r, r), polos(f"jatuhan{j}", w, .6), None, 10, 6, "jt"), Q.uniform(-.65, .65), Q.uniform(-.5, 1.5), Q.uniform(0, 1), Q.uniform(0, 6)) for _ in range(16)] for j, (w, r) in enumerate(MS)]
    ML = [("#FFE9D6", "#FFE3E3", 78, 1.), ("#FFFBE6", "#F2FFE0", 96, 1.1), ("#FFC074", "#FFD9A8", 74, .7), ("#CFE0FF", "#D6E4FF", 60, .0)]      # semi, panas, gugur, dingin

    def atur(t):
        L_ = W.lama(35)
        x = min(3.0, max(0, (t - .3) / (L_ - 1.0) * 3.35))
        i = min(2, int(x))
        q = halus(.35, .75, x - i) if x < 3 else 1
        a, c = ML[i], ML[min(3, i + 1)]
        sn.data.color = [campur(p, r, q) for p, r in zip(hexa(a[0])[:3], hexa(c[0])[:3])]
        sn.data.energy = campur(a[2], c[2], q)
        b.inputs[0].default_value = tuple(campur(p, r, q) for p, r in zip(hexa(a[1]), hexa(c[1])))
        ad = campur(a[3], c[3], q)
        for o_, f in DN:
            o_.hide_render = f > ad
        dg.rotation_euler = (.05 * math.sin(t * 1.7), .06 * math.sin(t * 1.3), 0)
        for j, G in enumerate(JT):
            w = max(0, 1 - abs(x - j) * 1.55)
            for o_, x_, y_, f, r in G:
                u = (f + t * .22) % 1
                o_.hide_render = f > w * 1.2 or w <= 0
                o_.location = (x_ + .10 * math.sin(u * 7 + r), y_ + .06 * math.cos(u * 6 + r), campur(1.5, zt + .06, u))
                o_.rotation_euler = (u * 9 + r, u * 7, r)
        z = t / L_
        z = .55 * z + .45 * halus(0, 1, z)
        R.bidik((0, campur(.24, .60, z), campur(1.28, 3.25, z)), (0, campur(.30, 1.02, z), zt), campur(40, 42, z), campur(-6, 0, z), fokus=(0, campur(.3, .8, z), zt), fstop=6)
    return atur


# ------------------------------------------------------------------ 36: hormat kepada ibu
@shot(W.lama(36))
def s36():
    K.kamar("siang")
    mz = K.meja_rendah((-.40, .10, 0), (.42, .36, .30))
    g, layar = hp_besar((-.38, .08, mz), IBU + "/ibu3", .42, -9, 14)
    balok((-.40, .18, mz + .02), (.16, .10, .04), polos("dudukan_hp", "#D9482B", .5), .008)
    o, k = Orang(gaya="basah"), Kambing(False)
    lampu("AREA", (.9, -1.3, 1.6), 18, "#FFF1DA", .8, (.1, .5, .7))
    P = dict(p=(.13, .66, 0), hadap=-26, **BERLUTUT, sk=(-1, .1, -.1), sl=(1, .1, -.1))
    tg = dict(tk=(-.13, -.20, .42), tl=(.13, -.20, .42), ark=(.5, -.6, -.3), arl=(-.5, -.6, -.3), jk=.1, jl=.1)
    lt = dict(tk=(-.17, -.52, .07), tl=(.17, -.52, .07), ark=(.35, -.9, .0), arl=(-.35, -.9, .0), jk=0., jl=0.)
    M = Main([(0, rasa("heran", **P, **tg, kepala=(-10, 0, 5), lihat=(-.4, -.1))), (.55, rasa("sedih", **P, **tg, kepala=(-10, 4, 0), lihat=(-.4, -.1), mata=1.05, senyum=.2)),
              (1.12, rasa("nikmat", **{**P, "condong": 56, "bungkuk": 26}, **lt, kepala=(0, -18, 0))),
              (2.10, rasa("nikmat", **{**P, "condong": 50, "bungkuk": 24}, **lt, kepala=(0, -14, 0)))], kedip=(.5,))

    def atur(t):
        layar(t * 12)
        o.atur(M(t))
        n = pegas(t, 1.38, 1.5, .55)
        n = min(n, 1.03)
        # kambing: kaki depan menekuk, dahi menyentuh lantai
        k.atur((.66, .92, .06), -24, badan=(0, 0, .50 - .12 * n), rot=(22 * n, 0, 0), leher=12 + 66 * n, kepala=(6 * (1 - n), -4 - 26 * n, 0), mata=.5 * (1 - n), lihat=(-.3, -.2), rahang=.05, telinga=30 * max(0, n), kaki=dict(dk=(-64 * n, 88 * n), dl=(-64 * n, 88 * n), bk=(-20 * n, 0), bl=(-20 * n, 0)))
        R.bidik((.05, -1.72 + .03 * t, .92), (.10, .3, .50), 31, fokus=(-.05, .2, .6), fstop=6)
    return atur


# ------------------------------------------------------------------ 37: pahlawan, saklar masih MATI
def panggung_siang(meja=(0, .0, 0)):
    L = K.kamar("siang")
    mz = K.meja_rendah(meja)
    c = A.penanak((meja[0], meja[1], mz), nyala=False, saklar=False)
    setel("lampu_panel", "kuat", 0.)
    return L, mz, c


@shot(W.lama(37))
def s37():
    L, mz, c = panggung_siang((0, -.10, 0))
    L["isi"].data.energy = 34
    o, k = Orang(gaya="basah"), Kambing(False)
    sr = []
    for i in range(18):                 # berkas sinar kemenangan di dinding
        a = i * 2 * math.pi / 18
        sr.append(balok((0, K.LY - .06, .95), (.10, .002, 5.), pancar("sinar_m", "#FFE9A8", .62), 0, (0, a / 2, 0)))
    lampu("SPOT", (.6, -1.2, 2.3), 170, "#FFE2A8", .10, (0, -.05, .5))
    rim = lampu("AREA", (0, .45, 1.0), 20, "#FFD27A", .5, (0, -.1, .4))
    rim.visible_camera = False
    P = dict(p=(0, .72, 0), tk=(-.255, .02, .80), tl=(.255, .02, .80), ark=(.8, -.4, -.4), arl=(-.8, -.4, -.4), jk=.6, jl=.6, sk=(-1, .3, 0), sl=(1, .3, 0))
    M = Main([(0, rasa("senang", **P, kepala=(0, -8, 0), condong=4)), (.42, rasa("sombong", **P, kepala=(4, 7, -6), condong=-5, bungkuk=-8, bahu=.4, gkep=-.04)), (1.25, rasa("gembira", **P, tawa=0., mata=.9, mulut=.35, lebar=1.2, kepala=(-3, 5, 7), condong=-5, bungkuk=-8, bahu=.3))], kedip=(1.1,))

    def atur(t):
        o.atur(M(t))
        for i, x in enumerate(sr):
            x.rotation_euler.y = i * math.pi / 18 + t * .16
        w = halus(.55, .85, t)
        k.atur((.70, .34, 0), -44, kepala=(-14 * w, -34 * w + 3, 10 * w), leher=22 * w, mata=.62, lihat=(-.5 * w, -.6 * w), rahang=.05, telinga=16 * w)
        a = math.radians(campur(-112, -76, halus(-.4, 2.6, t)))
        R.bidik((1.10 * math.cos(a), -.10 + 1.10 * math.sin(a), .24), (.05, .15, .74), 25, campur(-3, 2, t / 2.3), fokus=(0, -.24, .42), fstop=5)
    return atur


# ------------------------------------------------------------------ 38: menunggu setengah jam, tos
@shot(W.lama(38))
def s38():
    L, mz, c = panggung_siang((0, .10, 0))
    o, k = Orang(gaya="basah"), Kambing(False)
    mn, jj = bpy.data.objects[K.JAM["mn"]], bpy.data.objects[K.JAM["mn"].replace("mn", "jj")]
    j0 = jj.rotation_euler.y
    PP = (-.44, .34, 0)
    P = dict(p=PP, hadap=18, **SILA, sk=(-1, .1, 0), sl=(1, .1, -.3))
    lp = dict(tk=(-.24, -.30, .27), tl=(.24, -.30, .27), jk=.4, jl=.4, ark=(.3, -.8, -.2), arl=(-.3, -.8, -.2))
    KN = [(0, rasa("senang", **P, **lp, kepala=(8, -2, 0), lihat=(.3, -.2)))]
    for i in range(4):
        x = (-1) ** i
        KN.append((.08 + .27 * i, rasa("senang", **P, **lp, miring=11 * x, kepala=(8, -2, 16 * x), lihat=(.3, -.2), lebar=1.2, rona=.8)))
    KN += [(1.16, rasa("heran", **P, **lp, kepala=(30, 0, 6), lihat=(.6, 0))), (1.46, rasa("gembira", **P, **{**lp, "tl": (.34, -.24, .72), "arl": (.1, -.2, 1), "jl": 0.}, kepala=(30, 4, -6), tawa=0., mata=1.1, lebar=1.3, mulut=.6)),
           (1.98, rasa("gembira", **P, **lp, miring=-7, kepala=(16, 4, 10), tawa=1.))]
    M = Main(KN, kedip=(), hidup=1.2)

    def atur(t):
        s_ = halus(0, 2.3, t)
        mn.rotation_euler.y = campur(.2, .2 + math.pi, s_) + 0
        jj.rotation_euler.y = j0 + s_ * math.pi / 12
        L["sun"].rotation_euler = (Vector((campur(.2, 1.1, s_), .3, campur(.0, .5, s_))) - Vector((-K.LX, .35, 1.6))).to_track_quat("-Z", "Y").to_euler()
        q = M(t)
        # kambing menunjuk saklar (dua kali), lalu ditos
        n = halus(.35, .62, t) * (1 - halus(2.12, 2.4, t))
        ketuk = .05 * max(0, math.sin((t - .6) * 15)) * (.6 < t < 1.30)
        w = Vector((.20, -.16, mz + .11 + ketuk))
        tos = halus(1.44, 1.62, t) * (1 - halus(1.9, 2.1, t))
        hit = .05 * math.exp(-max(0, t - 1.66) * 9) * math.sin(max(0, t - 1.66) * 40) * (t > 1.66)
        w = w.lerp(Vector((.13, .02, .70 + hit)), tos)
        if tos > 0:
            e = Vector((.055, .02, .62 + hit)).lerp(Vector(PP) + Vector((.15, -.25, .60)), 1 - halus(1.50, 1.66, t))
            q["tl"] = tuple(Vector(q["tl"]).lerp(Vector(lok3(q, e)), tos))
            q["arl"], q["jl"] = (.25, -.1, 1), 0.
        o.atur(q)
        kuku(k, "dk", w, n, p=(.52, .36, 0), hadap=-38, badan=(0, 0, .40), rot=(-20, 0, 0), kaki=dict(dk=(20 - 86 * n - 30 * tos, 10), dl=(20, 0), bk=(-40, 74), bl=(-40, 74)), kepala=(-20 * tos + 14 * (1 - tos), -8, 6), mata=.5, lihat=(-.4 - .3 * tos, -.3 * (1 - tos)), rahang=.05, telinga=6)
        R.bidik((0, -2.0, .74), (0, .2, .60), 33, fokus=(0, .1, .6), fstop=6)
    return atur


# ------------------------------------------------------------------ 39: piring siap, kecap siap
def kain_makan(p, u=(.40, .30)):
    balok((p[0], p[1], p[2] + .002), (u[0], u[1], .004), kain("alas_makan", "#3F7F74", 2, .1), .001)


@shot(.98)
def s39a():
    K.kamar("siang")
    mz = K.meja_rendah((0, .0, 0))
    kain_makan((0, -.02, mz))
    pr = K.piring((0, 0, 0), .125)
    o = Orang(gaya="basah")
    lampu("AREA", (.5, -.6, mz + .7), 9, "#FFF3E0", .4, (0, 0, mz))
    P = dict(p=(0, .60, 0), **{**BERLUTUT, "condong": 12}, sk=(-1, .1, 0), sl=(1, .1, 0))
    M = Main([(0, rasa("senang", **P, kepala=(0, -22, 0), lihat=(0, -.7)))], kedip=())
    Tk = .33

    def atur(t):
        q = M(t)
        h = .22 * (1 - halus(0, Tk, t)) ** 1.0 + .006 * math.exp(-max(0, t - Tk) * 16) * abs(math.sin(max(0, t - Tk) * 40)) * (t > Tk)
        pr.location = (0, -.02, mz + .0045 + h)
        pr.rotation_euler = (0, .10 * (h / .22) + .035 * math.exp(-max(0, t - Tk) * 9) * math.sin(max(0, t - Tk) * 45) * (t > Tk), 0)
        l = halus(Tk + .12, .80, t)
        for s_, x in (("k", -1), ("l", 1)):
            tangan(q, o, s_, Vector((x * (.185 + .12 * l), .075 + .10 * l, mz + .045 + h + .06 * l)), (-x * .75, -.6, -.15))
            q["j" + s_] = .35 * (1 - l) + .05
        o.atur(q)
        R.bidik((.0, -.34, mz + .66), (0, .0, mz + .01), 42, fokus=(0, -.10, mz + .02), fstop=4)
    return atur


@shot(W.lama(39) - .98)
def s39b():
    K.kamar("siang")
    mz = K.meja_rendah((0, .0, 0))
    kain_makan((-.05, .02, mz), (.5, .30))
    K.piring((-.165, .06, mz + .0045), .125)
    c = K.kecap((0, 0, 0))
    # gambar polos di label (cabai & kotak) supaya terlihat "menghadap depan"
    bola((0, -.0338, .078), (.013, .0016, .013), polos("bulat_label", "#1E7A46", .5), c, 20, 12)
    bola((0, -.0350, .078), (.006, .0014, .006), polos("bulat_label2", "#F6F1E2", .5), c, 16, 10)
    o = Orang(gaya="basah")
    lampu("AREA", (.5, -.6, mz + .6), 8, "#FFF3E0", .4, (0, 0, mz))
    P = dict(p=(-.02, .62, 0), **{**BERLUTUT, "condong": 10}, sk=(-1, .1, 0), sl=(1, .1, 0), tk=(-.28, -.30, .5))
    M = Main([(0, rasa("senang", **P, kepala=(4, -20, 0), lihat=(.1, -.7)))], kedip=())
    Tk = .20

    def atur(t):
        q = M(t)
        h = .16 * (1 - halus(0, Tk, t)) + .004 * math.exp(-max(0, t - Tk) * 16) * abs(math.sin(max(0, t - Tk) * 40)) * (t > Tk)
        r = 100 * (1 - pegas(t, .36, 2.7, .62))
        c.location = (.055, -.03, mz + .0045 + h)
        c.rotation_euler = (0, .05 * (h / .16), math.radians(r))
        l = halus(.74, .98, t)
        tangan(q, o, "l", Vector((.055 + .115 + .05 * l, .085 + .05 * l, mz + .16 + h + .05 * l + .012 * math.sin(math.radians(r)))), (-.55, -.75, -.05))
        q["jl"] = .62 * (1 - l)
        o.atur(q)
        R.bidik((.10, -.55, mz + .20), (.035, .0, mz + .095), 44, 0, fokus=(.055, -.06, mz + .09), fstop=2.8)
    return atur


# ------------------------------------------------------------------ 41: belum dicetekin
@shot(.88)
def s41a():
    w = bpy.data.worlds.new("dingin")
    D.sc.world = w
    w.use_nodes = True
    b = w.node_tree.nodes["Background"]
    b.inputs[0].default_value, b.inputs[1].default_value = hexa("#D3E4EA"), .7
    A.panci()
    A.permukaan(None or kosong("isi"), .085, .121, A.beras(), 110000, "#E4D6A8", 5, .004)
    n = 56
    air = mesh("air", [(0, 0, 0)] * 3, [(0, 1, 2)], A.air_("air_jernih", "#9FD6EE", .13), True)
    V, F_ = [], []
    for j in range(n + 1):
        r = .1205 * j / n
        for i in range(64):
            V.append((r * math.cos(i * math.pi / 32), r * math.sin(i * math.pi / 32)))
    for j in range(n):
        for i in range(64):
            F_.append((j * 64 + i, j * 64 + (i + 1) % 64, (j + 1) * 64 + (i + 1) % 64, (j + 1) * 64 + i))
    tt = bola((0, 0, 0), (.0042, .0042, .0056), A.air_("tetes", "#8CCBEA", .75), None, 16, 10)
    lampu("AREA", (.25, .35, .55), 2.4, "#F6FAFF", .10, (0, 0, .1))
    lampu("AREA", (-.4, .1, .55), 1.4, "#FFF1DA", .3, (0, 0, .1))
    Tk, c0 = .40, (.018, .012)

    def atur(t):
        v = []
        for x, y in V:
            d = math.hypot(x - c0[0], y - c0[1])
            u = t - Tk - d / .24
            z = .0022 * math.exp(-max(0, u) * 7) * math.sin(max(0, u) * 42) * math.exp(-d * 9) if u > 0 else 0
            v.append((x, y, .118 + z))
        ganti(air, v, F_)
        z = .118 + 4.9 * max(0, (Tk ** 2 - t ** 2)) if t < Tk else 0
        tt.location = (c0[0], c0[1], min(.5, z))
        tt.hide_render = t >= Tk
        R.bidik((0, -.135, .355), (.0, .004, .100), 40, fokus=(0, 0, .105), fstop=5)
    return atur


@shot(.86)
def s41b():
    L, mz, c = panggung_siang((0, .10, 0))
    lampu("AREA", (-.4, -.7, mz + .45), 5, "#FFF1DC", .3, (0, -.05, mz + .08))

    def atur(t):
        R.bidik((.03, -.42, mz + .115), (0, -.05, mz + .080), 50, fokus=(0, -.075, mz + .08), fstop=2.8)
    return atur


@shot(W.lama(41) - 1.74)
def s41c():
    K.kamar("siang")
    o = Orang(gaya="basah")
    lampu("AREA", (-.8, -1.3, 1.8), 18, "#FFF1DA", .7, (0, 0, 1.4))
    w = dict(mata=1.08, ciut=.62, senyum=-.05, lebar=.62, alis=-.15, alis_m=.25, rona=.1, mulut=0.)
    M = Main([(0, pose(**w, kepala=(0, -5, 0), lihat=(0, -.25))), (.50, pose(**{**w, "alis_b": .45}, kepala=(0, -5, 1), lihat=(0, -.25)))], kedip=(), hidup=.12)

    def atur(t):
        q = M(t)
        q["mata"] *= 1 - .10 * max(0, math.sin((t - .62) * 26)) * (t > .62)          # satu kedutan kecil kelopak
        o.atur(q)
        R.bidik((0, -1.02, 1.42), (0, 0, 1.405), 50, fokus=(0, -.12, 1.43), fstop=3)
    return atur


# ------------------------------------------------------------------ 42: kambingmu tahu dari tadi
@shot(W.lama(42))
def s42():
    L = K.kamar("malam")
    JY, JZ = .35, 1.45
    L["dunia"].inputs[0].default_value, L["dunia"].inputs[1].default_value = hexa("#4A5C9A"), .42
    L["bohlam"].data.energy = 58
    # dinding luar & langit senja
    ml = polos("dinding_luar", "#9AA0A6", .9, tonjol=.3, sk=10)
    x = -K.LX - .115
    for p, u in (((x, 0, .20), (.03, 9, 1.65)), ((x, 0, 2.36), (.03, 9, .97)), ((x, 2.85, JZ), (.03, 4.1, .84)), ((x, -2.55, JZ), (.03, 5.0, .84))):
        balok(p, u, ml, 0)
    balok((x - .02, JY, JZ - .46), (.12, 1.0, .05), polos("ambang", "#8C97AC", .7), .008)
    for o_ in list(D.sc.collection.objects):
        if o_.type == "MESH" and any(m and m.name.startswith("teralis") for m in o_.data.materials):
            o_.hide_render = True
        if o_.type == "MESH" and abs(o_.location.y - JY) < .01 and abs(o_.location.x + K.LX) < .01 and abs(o_.location.z - JZ) < .01:
            o_.hide_render = True          # tiang tengah jendela
    at = polos("atap_luar", "#7A3F2E", .8, tonjol=.5, sk=30, variasi=.2)
    balok((x - .28, 0, 2.86), (1.0, 9.4, .06), at, .01, (0, -.42, 0))
    balok((x - 4, 0, -.05), (8, 30, .06), polos("halaman", "#4F6B48", .95, tonjol=.6, sk=14, variasi=.25), 0)
    rs = polos("semak", "#3F7040", .8, tonjol=.9, sk=26, variasi=.3)
    for i in range(12):
        bola((x - .35 - .12 * (i % 3), -2.4 + i * .46, .16), (.22, .28, .24 + .05 * (i % 4)), rs, None, 18, 12)
    # daun jendela terbuka
    for s_ in (-1, 1):
        balok((x - .20, JY + s_ * .62, JZ), (.36, .03, .86), kayu("daun_jendela", "#7C5A3A", "#54391F", (1, 12, 1), .6), .006)
    bulan = lampu("AREA", (-5, -2, 5), 105, "#A9BEF2", 2., (x, 0, 1.4))
    mz = K.meja_rendah((-.10, .32, 0), (.56, .86, .52))
    c = A.penanak((-.06, .33, mz), hadap=-90, nyala=False, saklar=False)
    setel("lampu_panel", "kuat", 0.)
    tu = bpy.data.objects[c["tuas"]]
    o, k = Orang(gaya="basah"), Kambing(False)
    lampu("AREA", (-1.45, .25, 2.1), 17, "#FFD9A8", .6, (.3, .3, 1.0))
    # piring rumput + kecap di sisi kambing (y kecil)
    pr = K.piring((-.20, .045, mz), .115)
    K.kecap((-.27, .60, mz))
    rb = polos("rumput", "#5E9A3C", .6, variasi=.3)
    Q = random.Random(4)
    for i in range(60):
        a, r = Q.uniform(0, 6.28), .062 * math.sqrt(Q.random())
        p = Vector((-.20 + r * math.cos(a), .045 + r * math.sin(a), mz + .012 + .022 * Q.random()))
        d = Vector((Q.uniform(-1, 1), Q.uniform(-1, 1), Q.uniform(-.1, .45))) * .035
        pipa([p - d, p + Vector((0, 0, .008)), p + d], [.0024, .0030, .0006], rb, None, "rumput", 5)
    mh = polos("kecap_cair", "#1E0D07", .08, kilap=.9)
    for i in range(9):
        a, r = Q.uniform(0, 6.28), .05 * math.sqrt(Q.random())
        bola((-.20 + r * math.cos(a), .045 + r * math.sin(a), mz + .040), (.012, .009, .004), mh, None, 12, 8)
    gm = [pipa([(0, 0, 0), (x_ * .030, -.03, -.010), (x_ * .055, -.045, -.034)], [.0030, .0034, .0006], rb, k.rahang, "gigit", 6) for x_ in (-1, -.5, .6, 1.1)]
    for q in gm:
        q.location = (0, -.095, .016)
    P = dict(p=(.42, .56, 0), hadap=-90, pinggul=(0, 0, .74), tk=(-.22, -.30, .72), tl=(.22, -.30, .72), ark=(.3, -.8, -.3), arl=(-.3, -.8, -.3), jk=.3, jl=.3)
    b_ = dict(mata=1.05, ciut=.65, senyum=-.05, lebar=.62, alis=-.1, alis_m=.25, rona=.1)
    M = Main([(0, pose(**P, **b_, kepala=(0, -6, 0), lihat=(0, -.3))), (.45, pose(**P, **b_, kepala=(-12, -5, 0), lihat=(-.6, -.1))), (.85, pose(**P, **b_, kepala=(-34, -5, 2), lihat=(-.7, -.1))),
              (1.55, rasa("datar", **P, kepala=(-36, -5, 3), lihat=(-.7, -.1), mata=.62)), (2.35, rasa("sedih", **P, kepala=(-30, -14, 6), lihat=(-.5, -.3), bahu=-1.))], kedip=(1.45,), hidup=.35)
    T1, Tg = 1.92, 4.30                # CETEK ; gelap
    for i in range(70):
        bola((16, Q.uniform(-11, 11), Q.uniform(5.5, 16)), Q.uniform(.018, .045), pancar("bintang", "#FFFFFF", 3.5), None, 6, 4)
    bola((16, 4.2, 10.4), .62, pancar("bulan_b", "#FFF3CE", 1.6), None, 32, 20)

    def atur(t):
        o.atur(M(t))
        y = kunyah(t, 2.4)
        n = halus(1.50, 1.86, t) * (1 - halus(2.15, 2.55, t))
        wk = Vector((-.315, .31, mz + .115 - .030 * halus(1.84, T1, t)))
        kuku(k, "dk", wk, n, p=(.34, -.02, 0), hadap=-78, badan=(0, 0, .56), kaki=dict(dk=(-82 * n, 10), dl=(0, 0)), leher=26 - 10 * halus(1.2, 1.5, t), kepala=(5 * math.sin(t * 7), -4 + 4 * y, 6 * math.sin(t * 7.5)), rahang=.15 + .7 * y, mata=.42, lihat=(-.35, 0), telinga=9 * math.sin(t * 6))
        tu.location.z = campur(.004, -.022, pegas(t, T1 - .02, 9, .4))
        setel("lampu_panel", "kuat", 9 * halus(T1, T1 + .05, t))
        q = halus(2.05, 4.45, t)
        cam = Vector((-1.42, .24, 1.36)).lerp(Vector((-7.4, .30, 1.55)), q ** 1.15)
        R.bidik(cam, Vector((.10, .30, .98)).lerp(Vector((-1.7, .35, 1.72)), halus(2.1, 3.9, t)), campur(24, 34, q), fokus=(-.1, .3, 1.0) if t < 2.6 else (campur(-.1, -1.8, halus(2.6, 3.6, t)), .35, 1.3), fstop=5)
        g = 1 - halus(Tg, Tg + .08, t)
        L["bohlam"].data.energy = 58 * g
        for i in ("jendela", "isi"):
            L[i].data.energy = (14, 16)[i == "isi"] * g
    return atur
