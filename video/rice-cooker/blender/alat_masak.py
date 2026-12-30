"""Rice cooker, panci potongan, nasi, dan mekanisme magnet. Satuan meter; alas di z=0, depan = -Y."""
from dasar import *
from orang import ganti

KREM, KREM2 = "#F1E3C4", "#D9C49A"


def lathe(prof, m, a0=0., a1=360., n=64, induk=None, nama="lathe", tajam=.6):
    """profil TERTUTUP [(r, z)] diputar dari a0 ke a1 derajat; ujung ditutup bila tidak penuh (untuk potongan)"""
    penuh = abs(a1 - a0) >= 359.9
    k, N = len(prof), n if penuh else n + 1
    v = [(r * math.cos(q), r * math.sin(q), z) for i in range(N) for q in [math.radians(a0 + (a1 - a0) * i / n)] for r, z in prof]
    f = [(i * k + j, ((i + 1) % N) * k + j, ((i + 1) % N) * k + (j + 1) % k, i * k + (j + 1) % k) for i in range(n) for j in range(k)]
    if not penuh:
        f += [tuple(range(k)), tuple(range(n * k, n * k + k))[::-1]]
    o = mesh(nama, v, f, m, True, induk)
    o.data.set_sharp_from_angle(angle=tajam)
    return o


def _tebal(luar, t):
    """profil luar (dari tengah bawah ke bibir) -> profil tertutup setebal t"""
    P = [Vector((r, z)) for r, z in luar]
    dl = []
    for i, p in enumerate(P):
        a = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
        q = p + Vector((-a.y, a.x)) * t
        dl.append((max(q.x, 0), q.y))
    return luar + dl[::-1]


def busur(cx, cz, r, a, b, n=6):
    return [(cx + r * math.cos(math.radians(a + (b - a) * i / n)), cz + r * math.sin(math.radians(a + (b - a) * i / n))) for i in range(n + 1)]


PANCI = [(0, .045), (.09, .045)] + busur(.095, .075, .03, -90, 0) + [(.125, .12), (.125, .195), (.140, .199)]
BADAN = [(0, .010), (.12, .010)] + busur(.128, .045, .035, -90, 0) + [(.166, .09), (.168, .14), (.164, .185), (.152, .203), (.142, .205)]

KUBAH = [(.140 * math.sin(math.pi / 2 * i / 14), .050 * math.cos(math.pi / 2 * i / 14)) for i in range(15)] + [(.151, 0), (.154, .005)] + [(.152 * math.cos(math.pi / 2 * i / 14), .010 + .056 * math.sin(math.pi / 2 * i / 14)) for i in range(1, 15)]


def logam_():
    return polos("aluminium", "#C9CCD0", .28, 1., kilap=.5, variasi=.05)


def panci(induk=None, potong=False):
    return lathe(_tebal(PANCI, .003), logam_(), *((0, 180) if potong else (0, 360)), induk=induk, nama="panci")


def penanak(p=(0, 0, 0), hadap=0., tutup=0., potong=False, nyala=False, saklar=False):
    """rice cooker krem bulat. tutup: 0 rapat .. 1 terbuka. g['tutup'], g['tuas'] = nama objek yang bisa digerakkan"""
    g = kosong("penanak", None, p)
    g.rotation_euler.z = math.radians(hadap)
    mk = polos("krem", KREM, .28, kilap=.6, variasi=.03)
    mt = polos("krem_tua", KREM2, .4, variasi=.04)
    a = (0, 180) if potong else (0, 360)
    lathe(_tebal(BADAN, .006), mk, *a, induk=g, nama="badan")
    panci(g, potong)
    for x in (-1, 1):
        pipa([(x * .158, -.035, .150), (x * .192, -.032, .156), (x * .200, 0, .158), (x * .192, .032, .156), (x * .158, .035, .150)], .0105, mt, g, "gagang", 14)
    for x, y in ((-.085, -.085), (.085, -.085), (-.085, .085), (.085, .085)):
        y = abs(y) if potong else y
        bola((x, y, .006), (.014, .014, .008), polos("karet", "#2B2724", .8), g, 12, 8)
    if not potong:       # panel depan: lampu + tuas
        q = kosong("panel", g, (0, -.166, .075))
        balok((0, 0, 0), (.062, .012, .082), mt, .006, induk=q)
        balok((0, -.0055, -.010), (.022, .006, .044), polos("lubang", "#3A332B", .7), .003, induk=q)
        t = kosong("tuas", q, (0, -.007, -.010))
        balok((0, -.008, 0), (.018, .020, .014), polos("tuas", "#D9482B", .35), .004, induk=t)
        t.location.z = -.022 if saklar else .004
        bola((0, -.007, .028), (.0075, .005, .0075), pancar("lampu_masak", "#FF3B1E", 6) if nyala else polos("lampu_mati", "#6B2A1E", .2), q, 16, 10, "lampu")
        g["tuas"] = t.name
    k = kosong("tutup", g, (0, .148, .204))
    lathe(KUBAH, mk, *a, induk=k, nama="kubah").location.y = -.148
    if not potong:
        balok((0, -.148, .070), (.020, .068, .016), mt, .007, induk=k)
        cincin_ = lathe([(.006, .0), (.011, .0), (.011, .008), (.006, .008)], polos("karet", "#2B2724", .8), induk=k, nama="lubang_uap", n=20)
        cincin_.location = (.055, -.178, .050)
    k.rotation_euler.x = -math.radians(100 * tutup)
    g["tutup"] = k.name
    return g


# ------------------------------------------------------------------ nasi
def _butir(n, warna, p, gemuk, sss, kasar):
    m = polos(n, warna, kasar, sss=sss, variasi=.06)
    L = []
    for i in range(3):
        o = bola((0, 0, 0), (p * gemuk, p * gemuk * .9, p), m, None, 10, 8, f"{n}{i}")
        for v in o.data.vertices:
            v.co.x += .18 * p * (v.co.z / p) ** 2 * (i - 1)
        L.append(o)
    return koleksi(n, L)


def beras():
    return _butir("beras", "#E9DDB4", .0036, .36, .3, .30)


def nasi():
    return _butir("nasi", "#FBF8EF", .0052, .44, .5, .38)


def isi_potongan(induk, z0, z1, kol, rapat, warna, seed=1, gel=.002):
    """irisan isi panci di bidang y=0 + permukaan atas, dipenuhi butiran"""
    R = lambda z: next((a[0] + (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1] + 1e-9) for a, b in zip(PANCI[1:], PANCI[2:]) if a[1] <= z <= b[1]), .125) - .0042
    m = polos("dasar_" + kol.name, warna, .8)
    n = 14
    v, f = [], []
    for j in range(n + 1):
        z = z0 + (z1 - z0) * j / n
        for i in range(25):
            x = (i / 12 - 1) * R(z)
            v.append((x, .002, z + (gel * math.sin(x * 90 + seed) if j in (0, n) else 0)))
    f = [(j * 25 + i, j * 25 + i + 1, (j + 1) * 25 + i + 1, (j + 1) * 25 + i) for j in range(n) for i in range(24)]
    o = mesh("iris", v, f, m, False, induk)
    sebar(o, kol, rapat, (.85, 1.15), 3.1, seed, tegak=1.)
    v = [(0, .002, z1)] + [(R(z1) * r * math.cos(math.pi * i / 24), .002 + R(z1) * r * math.sin(math.pi * i / 24), z1 + gel * math.sin(i * 2.1 + r * 9)) for r in (.35, .7, 1.) for i in range(25)]
    f = [(0, 1 + i, 2 + i) for i in range(24)] + [(1 + r * 25 + i, 1 + (r + 1) * 25 + i, 2 + (r + 1) * 25 + i, 2 + r * 25 + i) for r in range(2) for i in range(24)]
    q = mesh("atas", v, f, m, False, induk)
    sebar(q, kol, rapat, (.85, 1.15), 3.1, seed + 9, tegak=1.)
    return o, q


def permukaan(induk, z, r, kol, rapat, warna, seed=1, gunung=.0):
    v = [(0, 0, z + gunung)] + [(r * k / 5 * math.cos(2 * math.pi * i / 40), r * k / 5 * math.sin(2 * math.pi * i / 40), z + gunung * (1 - (k / 5) ** 2) + .002 * math.sin(i * 1.7 + k * 3)) for k in range(1, 6) for i in range(40)]
    f = [(0, 1 + i, 1 + (i + 1) % 40) for i in range(40)] + [(1 + k * 40 + i, 1 + (k + 1) * 40 + i, 1 + (k + 1) * 40 + (i + 1) % 40, 1 + k * 40 + (i + 1) % 40) for k in range(4) for i in range(40)]
    o = mesh("permukaan", v, f, polos("dasar_" + kol.name, warna, .8), True, induk)
    sebar(o, kol, rapat, (.85, 1.15), 3.1, seed, tegak=1.)
    return o


# ------------------------------------------------------------------ mekanisme magnet (skala 10x: 1 cm = .1 m)
def panas_(n, dingin, logam=1., kasar=.3):
    """logam yang bisa membara: setel(n, 'panas', 0..1)"""
    def f(s, b):
        c = s.koor()
        h = s.nilai("panas", 0.)
        s.isi(b.inputs["Base Color"], s.campur(s.peta(s.bising(s.skala(c, (1, 1, 14)), 6, 4), .3, .7), dingin, "#8E9298"))
        b.inputs["Metallic"].default_value = logam
        s.isi(b.inputs["Roughness"], s.peta(s.bising(c, 30, 4), .3, .7, kasar - .08, kasar + .1))
        s.isi(b.inputs["Emission Color"], s.campur(h, "#C21A05", "#FF5A1A"))
        s.isi(b.inputs["Emission Strength"], s.hit("MULTIPLY", h, 2.6))
    return bahan(n, f)


class Magnet:
    """panci (atas, dipotong) + pelat pemanas + magnet bulat berpegas. atur(celah, panas, getar)"""
    RP, Z0 = .30, .0      # jari-jari per, bidang tempel (alas cakram)

    def __init__(s):
        g = s.g = kosong("mekanisme")
        al = polos("alu_makro", "#C4C8CD", .30, 1., tonjol=.15, sk=60, variasi=.08)
        lathe([(0, .10), (2.6, .10), (2.75, .16), (2.8, .30), (2.8, 1.2), (2.68, 1.2), (2.68, .34), (2.6, .22), (0, .22)], al, -20, 200, induk=g, nama="dasar_panci", n=90)
        s.cak = lathe([(0, 0), (.42, 0), (.44, .02), (.44, .14), (0, .14)], panas_("cakram", "#B9BDC3"), induk=g, nama="cakram")
        # pelat pemanas dengan gulungan membara di dalamnya
        lathe([(.62, .085), (.62, -.16), (.70, -.24), (2.3, -.24), (2.42, -.14), (2.42, .085)], polos("pelat", "#A3A19C", .42, 1., tonjol=.2, sk=30), -20, 200, induk=g, nama="pelat", n=90)
        for r in (.95, 1.35, 1.75, 2.1):
            pipa([(r * math.cos(math.radians(a)), r * math.sin(math.radians(a)), -.24) for a in range(-20, 201, 5)], .055, pancar("kawat_panas", "#FF4A12", 1.1), g, "gulungan", 12)
        # rumah magnet
        lathe([(.40, -.30), (.44, -.30), (.44, -1.35), (.12, -1.35), (.12, -1.29), (.40, -1.29)], polos("rumah", "#D8B25A", .3, 1., variasi=.06), 0, 360, induk=g, nama="rumah").hide_render = True
        lathe([(.10, -1.30), (.52, -1.30), (.55, -1.27), (.55, -1.20), (.10, -1.20)], polos("dudukan", "#C79A3C", .3, 1.), induk=g, nama="dudukan")
        s.mag = kosong("magnet", g)
        lathe([(0, 0), (.225, 0), (.24, -.015), (.24, -.36), (.225, -.375), (0, -.375)], polos("magnet", "#34373D", .32, .7, variasi=.1), induk=s.mag, nama="magnet")
        lathe([(.239, -.13), (.247, -.135), (.247, -.225), (.239, -.23)], polos("pita_merah", "#D8321E", .35), induk=s.mag, nama="pita")
        lathe([(.0, -.37), (.34, -.37), (.35, -.39), (.35, -.43), (.0, -.43)], polos("piring_per", "#C79A3C", .3, 1.), induk=s.mag, nama="piring_per")
        lathe([(0, -.42), (.055, -.42), (.055, -1.9), (0, -1.9)], polos("batang", "#BFC3C8", .25, 1.), induk=s.mag, nama="batang")
        s.per = mesh("per", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("baja_per", "#DADDE1", .18, 1.), True, g)
        s.atur(1.)

    def atur(s, celah, panas=0., getar=0., regang=0.):
        """celah: 0 menempel .. 1 turun; per ditarik tegang saat menempel"""
        z = -.52 * celah + getar
        s.mag.location = (getar * .4, 0, z)
        s.mag.scale = (1 - regang * .5, 1 - regang * .5, 1 + regang)
        setel("cakram", "panas", panas)
        a, b, L = -1.19, z - .435, 6.5
        P = [Vector((s.RP * math.cos(2 * math.pi * L * u), s.RP * math.sin(2 * math.pi * L * u), a + (b - a) * u)) for u in [i / 260 for i in range(261)]]
        ganti(s.per, *selongsong(P, [.030] * len(P), 10, Vector((0, 0, 1))))
