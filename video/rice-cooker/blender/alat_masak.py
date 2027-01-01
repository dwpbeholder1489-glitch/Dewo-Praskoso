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


def penanak(p=(0, 0, 0), hadap=0., tutup=0., potong=False, nyala=False, saklar=False, tahap=4, isi=True):
    """rice cooker krem bulat. tahap: 2 badan luar saja, 3 + tutup, 4 + saklar & lampu. tutup: 0 rapat .. 1 terbuka. g['tutup'], g['tuas'] = nama objek yang bisa digerakkan"""
    g = kosong("penanak", None, p)
    g.rotation_euler.z = math.radians(hadap)
    mk = polos("krem", KREM, .28, kilap=.6, variasi=.03)
    mt = polos("krem_tua", KREM2, .4, variasi=.04)
    a = (0, 180) if potong else (0, 360)
    lathe(_tebal(BADAN, .006), mk, *a, induk=g, nama="badan")
    if isi:
        panci(g, potong)
    for x in (-1, 1):
        pipa([(x * .158, -.035, .150), (x * .192, -.032, .156), (x * .200, 0, .158), (x * .192, .032, .156), (x * .158, .035, .150)], .0105, mt, g, "gagang", 14)
    for x, y in ((-.085, -.085), (.085, -.085), (-.085, .085), (.085, .085)):
        y = abs(y) if potong else y
        bola((x, y, .006), (.014, .014, .008), polos("karet", "#2B2724", .8), g, 12, 8)
    if not potong and tahap >= 4:       # panel depan: lampu + tuas
        q = kosong("panel", g, (0, -.166, .075))
        balok((0, 0, 0), (.062, .012, .082), mt, .006, induk=q)
        balok((0, -.0055, -.010), (.022, .006, .044), polos("lubang", "#3A332B", .7), .003, induk=q)
        t = kosong("tuas", q, (0, -.007, -.010))
        balok((0, -.008, 0), (.018, .020, .014), polos("tuas", "#D9482B", .35), .004, induk=t)
        t.location.z = -.022 if saklar else .004
        bola((0, -.007, .028), (.0075, .005, .0075), lampu_panel(nyala), q, 16, 10, "lampu")
        g["tuas"] = t.name
    if tahap < 3:
        return g
    k = kosong("tutup", g, (0, .148, .204))
    lathe(KUBAH, mk, *a, induk=k, nama="kubah").location.y = -.148
    if not potong:
        balok((0, -.148, .070), (.020, .068, .016), mt, .007, induk=k)
        cincin_ = lathe([(.006, .0), (.011, .0), (.011, .008), (.006, .008)], polos("karet", "#2B2724", .8), induk=k, nama="lubang_uap", n=20)
        cincin_.location = (.055, -.178, .050)
    k.rotation_euler.x = -math.radians(100 * tutup)
    g["tutup"] = k.name
    return g


def lampu_panel(nyala=False):
    """lampu depan: setel('lampu_panel', 'warna', 0 merah .. 1 oranye), ('lampu_panel', 'kuat', 0..)"""
    def f(s, b):
        s.isi(b.inputs["Base Color"], "#5A241A")
        b.inputs["Roughness"].default_value = .2
        s.isi(b.inputs["Emission Color"], s.campur(s.nilai("warna", 0.), "#FF2A12", "#FF9A1E"))
        s.isi(b.inputs["Emission Strength"], s.nilai("kuat", 6. if nyala else 0.))
    return bahan("lampu_panel", f)


def panci_masak(p=(0, 0, 0)):
    """panci aluminium bertelinga. setel('panci_masak', 'naik', tinggi m) = batas panas oranye yang merambat"""
    def f(s, b):
        c = s.koor()
        z = s.xyz(c)[2]
        n1 = s.bising(s.skala(c, (1, 1, 9)), 14, 4)
        b.inputs["Metallic"].default_value = 1.
        s.isi(b.inputs["Roughness"], s.peta(n1, .3, .7, .22, .40))
        k = s.peta(s.hit("ADD", z, s.hit("MULTIPLY", s.bising(c, 16, 3), .03)), s.nilai("naik", -1.), s.hit("SUBTRACT", s.nilai("naik2", -1.), .15))
        s.isi(b.inputs["Emission Color"], s.campur(k, "#B01000", "#FF4A08"))
        s.isi(b.inputs["Emission Strength"], s.hit("MULTIPLY", k, 1.0))
        s.isi(b.inputs["Base Color"], s.campur(k, s.campur(s.peta(n1, .3, .7), "#B9BDC2", "#D9DCDF"), "#7A2408"))
    g = kosong("panci_masak", None, p)
    m = bahan("panci_masak", f)
    lathe(_tebal([(0, 0), (.115, 0)] + busur(.115, .02, .02, -90, 0, 5) + [(.135, .145), (.142, .149)], .003), m, induk=g, nama="panci")
    for x in (-1, 1):
        pipa([(x * .134, -.035, .115), (x * .168, -.032, .120), (x * .176, 0, .121), (x * .168, .032, .120), (x * .134, .035, .115)], .008, m, g, "telinga", 12)
    return g


def panas_panci(h):
    setel("panci_masak", "naik", h)
    setel("panci_masak", "naik2", h)


def kompor(p=(0, 0, 0)):
    """kompor gas portabel. g['api'] = induk lidah api (atur skala z)"""
    g = kosong("kompor", None, p)
    m, mt = polos("kompor", "#3F7F74", .35, kilap=.6), polos("besi_kompor", "#24262A", .5, .8, tonjol=.3, sk=50)
    balok((0, 0, .032), (.36, .30, .05), m, .012, induk=g)
    lathe([(.05, .057), (.125, .057), (.130, .064), (.05, .064)], polos("tatakan", "#C9CCD0", .3, 1.), induk=g)
    lathe([(0, .057), (.042, .057), (.046, .078), (.030, .084), (0, .084)], mt, induk=g, n=36)
    for i in range(4):
        a = math.pi / 4 + i * math.pi / 2
        balok((.082 * math.cos(a), .082 * math.sin(a), .094), (.095, .010, .010), mt, .002, (0, 0, a), g)
        balok((.124 * math.cos(a), .124 * math.sin(a), .076), (.010, .010, .036), mt, .002, (0, 0, a), g)
    putar([(.026, 0), (.026, .016), (.020, .022), (0, .022)], polos("knob", "#E9E4D6", .35), 28, (.115, -.150, .034), (math.pi / 2, 0, 0), g)
    for x in (-.14, .14):
        for y in (-.11, .11):
            putar([(.012, 0), (.012, .01), (0, .01)], mt, 16, (x, y, 0), induk=g)
    a_ = kosong("api", g, (0, 0, .078))
    for i in range(18):
        a = i * 2 * math.pi / 18
        P = [Vector((r * math.cos(a), r * math.sin(a), z)) for r, z in ((.040, 0), (.056, .008), (.066, .020), (.069, .034))]
        pipa(P, [.0065, .0085, .0055, .0005], pancar("api_biru", "#3C7BFF", 7), a_, "api", 8)
        pipa([P[0], P[1], P[2]], [.004, .0045, .0008], pancar("api_dalam", "#BFE3FF", 9), a_, "api", 6)
    g["api"] = a_.name
    return g


def pelat(p=(0, 0, 0)):
    """pemanas listrik. setel('pelat_nyala', 'panas', 0..1)"""
    g = kosong("pelat", None, p)
    balok((0, 0, .026), (.34, .30, .042), polos("pelat_badan", "#ECEAE3", .35, kilap=.6, variasi=.03), .014, induk=g)
    lathe([(0, .046), (.128, .046), (.134, .050), (.134, .060), (0, .060)], panas_("pelat_nyala", "#4A4C50", .6, .5), induk=g, nama="piring_panas")
    for r in (.035, .065, .095):
        lathe([(r, .060), (r + .004, .060), (r + .004, .0612), (r, .0612)], polos("alur", "#26282B", .6), induk=g)
    putar([(.022, 0), (.022, .016), (0, .018)], polos("knob_pelat", "#D9482B", .35), 28, (.12, -.150, .026), (math.pi / 2, 0, 0), g)
    pipa([(0, .15, .02), (.02, .30, .006), (-.10, .50, .006), (-.25, .85, .006)], .005, polos("kabel", "#22201E", .5), g, "kabel")
    return g


def air_(n="air", w="#7FC4E8", a=.42):
    def f(s, b):
        b.inputs["Base Color"].default_value = hexa(w)
        b.inputs["Roughness"].default_value = .05
        b.inputs["Alpha"].default_value = a
        s.isi(b.inputs["Normal"], s.timbul(s.bising(s.koor(), 26, 3), .15, .004))
    return bahan(n, f)


def air_potongan(induk, z0=.049):
    """air di panci terpotong; kembalikan fungsi(z1)"""
    o = mesh("air", [(0, 0, 0)] * 3, [(0, 1, 2)], air_(), False, induk)
    R = lambda z: (.122 if z > .075 else .092 + .030 * math.sqrt(max(0, 1 - ((.075 - z) / .030) ** 2))) - .001

    def atur(z1):
        zs = [z0 + (z1 - z0) * i / 6 for i in range(7)]
        n = 24
        v = [(R(z) * math.cos(math.pi * i / n), .0035 + (R(z) - .004) * math.sin(math.pi * i / n), z) for z in zs for i in range(n + 1)]
        f = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(6) for i in range(n)]
        f += [tuple(6 * (n + 1) + i for i in range(n + 1))]
        f += [(j * (n + 1), (j + 1) * (n + 1), (j + 1) * (n + 1) + n, j * (n + 1) + n) for j in range(6)]
        ganti(o, v, f)
        o.data.polygons.foreach_set("use_smooth", [False] * len(o.data.polygons))
    atur(z0 + .001)
    return atur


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
        # cincin tetap: penahan ujung atas per; magnet lewat di tengahnya
        lathe([(.262, -.145), (.63, -.145), (.64, -.135), (.64, -.105), (.63, -.095), (.262, -.095)], polos("cincin", "#C79A3C", .3, 1.), induk=g, nama="cincin")
        s.mag = kosong("magnet", g)
        lathe([(0, 0), (.225, 0), (.24, -.015), (.24, -.50), (.225, -.51), (0, -.51)], polos("magnet", "#34373D", .32, .7, variasi=.1), induk=s.mag, nama="magnet")
        lathe([(.239, -.025), (.247, -.03), (.247, -.085), (.239, -.09)], polos("pita_merah", "#D8321E", .35), induk=s.mag, nama="pita")
        lathe([(.0, -.50), (.34, -.50), (.35, -.515), (.35, -.55), (.0, -.55)], polos("piring_per", "#C79A3C", .3, 1.), induk=s.mag, nama="piring_per")
        lathe([(0, -.42), (.055, -.42), (.055, -1.9), (0, -1.9)], polos("batang", "#BFC3C8", .25, 1.), induk=s.mag, nama="batang")
        s.per = mesh("per", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("baja_per", "#DADDE1", .18, 1.), True, g)
        s.atur(1.)

    def atur(s, celah, panas=0., getar=0., regang=0.):
        """celah: 0 menempel .. 1 turun; per tertekan saat menempel, memanjang & mendorong magnet turun saat lepas"""
        z = -.52 * celah + getar
        s.mag.location = (getar * .4, 0, z)
        s.mag.scale = (1 - regang * .5, 1 - regang * .5, 1 + regang)
        setel("cakram", "panas", panas)
        a, b, L = -.175, z - .47 * (1 + regang), 4.5
        P = [Vector((s.RP * math.cos(2 * math.pi * L * u), s.RP * math.sin(2 * math.pi * L * u), a + (b - a) * u)) for u in [i / 260 for i in range(261)]]
        ganti(s.per, *selongsong(P, [.030] * len(P), 10, Vector((0, 0, 1))))


def panah_celah(induk, x):
    """penanda celah udara: titik-titik biru muda naik turun di antara panci dan badan luar. atur(ada, t)"""
    B = [bola((0, 0, 0), .0042, pancar("celah", "#7FD4FF", 2.2), induk, 10, 8, "celah") for _ in range(6)]

    def atur(ada, t):
        for i, o in enumerate(B):
            u = (i / 6 + t * .12) % 1
            o.location = (x * (.139 + .003 * math.sin(i * 2 + t * 4)), -.004, .055 + .13 * u)
            r = max(0, ada) * math.sin(math.pi * u) ** .4
            o.scale = (r, r, r)
            o.hide_render = r < .02
    return atur
