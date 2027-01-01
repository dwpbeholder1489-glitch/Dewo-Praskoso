"""Properti: perkakas, jemuran, ember, perabot rumah. Semua dibuat dari kode, tanpa merek."""
from dasar import *
from rumah import *
from orang import Lunak

V = Vector


def pegang(o, p, arah=(0, 0, 1), putar_=0.):
    """letakkan benda di titik p dengan sumbu Z lokal searah `arah`"""
    o.location = p
    q = V(arah).to_track_quat("Z", "Y") @ Euler((0, 0, putar_)).to_quaternion()
    o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = q


def sekop():
    g = kosong("sekop")
    m, b = kayu("gagang", "#B98B56", "#7E5831", (8, 8, 1), .5), polos("baja", "#8E969E", .32, .9, tonjol=.2)
    putar([(.014, -.75), (.017, -.7), (.016, .35), (.014, .36)], m, 14, induk=g)
    pipa([(-.055, 0, .36), (-.05, 0, .42), (.05, 0, .42), (.055, 0, .36), (0, 0, .33), (-.055, 0, .36)], .011, m, g)
    n, k = 8, 9
    v = []
    for j in range(k):
        t = j / (k - 1)
        w = .095 * (1 if t < .55 else math.sqrt(max(0, 1 - ((t - .55) / .45) ** 2)))
        for i in range(n):
            x = -1 + 2 * i / (n - 1)
            v.append((x * w, .03 * (1 - x * x) - .02 + .02 * t, -.72 - .27 * t))
    o = mesh("daun_sekop", v, [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(k - 1) for i in range(n - 1)], b, True, g)
    q = o.modifiers.new("s", "SOLIDIFY")
    q.thickness = .006
    return g


def dompet():
    g = kosong("dompet")
    m = polos("kulit_dompet", "#5A3420", .45, tonjol=.4, sk=40)
    d = polos("dalam_dompet", "#A67C52", .7)
    for s in (-1, 1):
        h = kosong("sayap", g)
        h.rotation_euler.z = s * .5
        balok((s * .055, 0, 0), (.105, .009, .085), m, .004, induk=h)
        balok((s * .053, -.007, -.004), (.092, .005, .066), d, .002, induk=h)
    return g


def ngengat():
    """keluar dari dompet kosong"""
    g = kosong("ngengat")
    m = polos("sayap_ngengat", "#C9B48F", .8)
    bola((0, 0, 0), (.005, .013, .005), polos("badan_ngengat", "#6B5537", .8), g, 8, 6)
    s_ = []
    for s in (-1, 1):
        h = kosong("sy", g)
        mesh("sy", [(0, -.012, 0), (s * .030, -.020, 0), (s * .032, .004, 0), (s * .016, .018, 0), (0, .012, 0)], [(0, 1, 2, 3, 4)], m, False, h)
        s_.append((h, s))
    g_ = g
    return g_, s_


def hp():
    g = kosong("hp")
    balok((0, 0, 0), (.072, .009, .15), polos("badan_hp", "#1B1D22", .3), .006, induk=g)
    balok((0, -.0052, 0), (.064, .001, .138), pancar("layar_hp", "#9FD4FF", 1.6), 0, induk=g)
    for i in range(4):
        balok((0, -.006, .05 - i * .034), (.052, .001, .024), pancar(f"kartu_hp{i % 2}", ("#FFFFFF", "#FFC46B")[i % 2], 1.3), 0, induk=g)
    return g


def palu():
    g = kosong("palu")
    putar([(.012, -.09), (.014, -.08), (.012, .2)], kayu("gagang", "#B98B56", "#7E5831", (8, 8, 1), .5), 12, induk=g)
    m = polos("baja", "#8E969E", .32, .9, tonjol=.2)
    balok((0, 0, .21), (.11, .035, .035), m, .006, induk=g)
    return g


def obeng():
    g = kosong("obeng")
    putar([(.012, -.10), (.017, -.09), (.015, -.05), (.017, -.01), (.010, .005)], polos("gagang_obeng", "#D83A2E", .3), 14, induk=g)
    putar([(.004, 0), (.004, .10), (.006, .115), (.0015, .13)], polos("baja", "#8E969E", .32, .9), 10, induk=g)
    return g


def ember():
    g = kosong("ember")
    m = polos("seng", "#A9B4BB", .3, .85, tonjol=.25, sk=16)
    putar([(.105, 0), (.112, .005), (.150, .22), (.158, .228), (.150, .232), (.142, .22), (.106, .012)], m, 32, induk=g)
    putar([(0.001, .16), (.128, .16)], polos("air_ember", "#6FA9B8", .04, kilap=1.), 28, induk=g)
    pipa([(.152 * math.cos(a), .02, .22 - .0 + .10 * math.sin(a) * -1 + .0) for a in [math.pi * i / 14 for i in range(15)]], .004, m, g)
    return g


def baju_jemur(w, sk=1., jenis="kaus"):
    """kaus/celana tergantung (bidang tipis berlipat). Lokal: tergantung dari z=0 ke bawah"""
    if jenis == "kaus":
        P = [(-.13, 0), (-.06, -.02), (.06, -.02), (.13, 0), (.27, -.10), (.215, -.21), (.155, -.16), (.16, -.52), (-.16, -.52), (-.155, -.16), (-.215, -.21), (-.27, -.10)]
    else:
        P = [(-.14, 0), (.14, 0), (.17, -.62), (.055, -.62), (.0, -.20), (-.055, -.62), (-.17, -.62)]
    P = [(x * sk, z * sk) for x, z in P]
    import bmesh
    bm = bmesh.new()
    bm.faces.new([bm.verts.new((x, 0, z)) for x, z in P])
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    for _ in range(3):
        bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=1, use_grid_fill=True)
    d = bpy.data.meshes.new("jemur")
    bm.to_mesh(d)
    bm.free()
    for q in d.vertices:
        q.co.y = .025 * math.sin(q.co.x * 28) * min(1, -q.co.z * 4) + .02 * noise.noise(q.co * 6)
    d.polygons.foreach_set("use_smooth", [True] * len(d.polygons))
    o = taruh(bpy.data.objects.new("jemur", d), kain("jemur" + w, w, 1, .2))
    q = o.modifiers.new("s", "SOLIDIFY")
    q.thickness = .012
    return o


def jemuran(x0, x1, y, fz, warna=("#F2F2EE", "#4F86C6", "#E9C24A")):
    """dua tiang + tali + pakaian. Mengembalikan daftar pakaian"""
    m = kayu("kayu_tiang", "#A5764A", "#6D4527", (8, 8, 1), .7)
    h = 1.32
    for x in (x0, x1):
        balok((x, y, fz(x, y) + h / 2 - .1), (.07, .07, h + .2), m, .012)
        balok((x, y, fz(x, y) + h - .06), (.05, .4, .05), m, .01)
    a, b = V((x0, y, fz(x0, y) + h - .04)), V((x1, y, fz(x1, y) + h - .04))
    pts = [a.lerp(b, i / 16) - V((0, 0, .10 * 4 * (i / 16) * (1 - i / 16))) for i in range(17)]
    pipa(pts, .006, polos("tambang", "#D9CDB2", .9))
    out = []
    mj = kayu("jepit", "#D9A866", "#A87B45")
    for k, w in enumerate(warna):
        t = (k + .75) / (len(warna) + .5)
        p = a.lerp(b, t) - V((0, 0, .10 * 4 * t * (1 - t)))
        o = baju_jemur(w, .95, "celana" if k == 1 else "kaus")
        o.location = p
        out.append(o)
        for s in (-.1, .1):
            balok(p + V((s, 0, .01)), (.014, .024, .055), mj, .003)
    return out


# ------------------------------------------------------------------ perabot
def kain_kursi():
    return kain("beludru", "#2F6E62", .7, .15)


def kursi(p=(0, 0, 0), hadap=0.):
    """kursi berlengan empuk, menghadap -Y; dudukan z=.40"""
    g = kosong("kursi", None, p)
    g.rotation_euler.z = math.radians(hadap)
    m = kain_kursi()

    def empuk(q, u, r=.05, rot=(0, 0, 0)):
        o = balok(q, u, m, r, rot, g)
        o.modifiers["t"].segments = 5
        return o
    empuk((0, 0, .22), (.62, .62, .22), .05)
    empuk((0, -.03, .36), (.56, .60, .13), .055)
    empuk((0, .28, .66), (.62, .16, .74), .07, (-.12, 0, 0))
    empuk((0, .19, .70), (.50, .12, .50), .055, (-.12, 0, 0))
    for s in (-1, 1):
        empuk((s * .37, -.02, .34), (.15, .66, .42), .06)
        putar([(.085, -.33), (.095, -.31), (.095, .31), (.085, .33)], m, 22, (s * .37, -.02, .56), (math.pi / 2, 0, 0), g)
        for y in (-.27, .27):
            putar([(.022, 0), (.032, .10)], kayu("kaki_kursi", "#5A3519", "#3A200E"), 12, (s * .30, y, .0), induk=g)
    for i in range(6):
        bola((-.17 + (i % 3) * .17, .125 - .012 * (i // 3), .62 + .18 * (i // 3)), .013, m, g, 10, 6)
    return g


def ranjang(p=(0, 0, 0), hadap=0.):
    """panjang ke arah Y lokal (kepala di +Y), kasur z=.46"""
    g = kosong("ranjang", None, p)
    g.rotation_euler.z = math.radians(hadap)
    k = kayu("ranjang", "#8A5A33", "#5A3519", (6, 6, 1.5), .5)
    balok((0, 0, .22), (.92, 1.75, .14), k, .02, induk=g)
    for y, h in ((.88, .95), (-.88, .6)):
        balok((0, y, h / 2), (.98, .06, h), k, .025, induk=g)
    o = balok((0, 0, .36), (.86, 1.68, .18), kain("sprei", "#EDE6D8", 1), .06, induk=g)
    b = balok((0, .62, .50), (.62, .34, .14), kain("bantal", "#F6F2EA", 1), .065, induk=g)
    return g


def selimut(induk, p, u, tinggi_=.18, warna="#B5462F", seed=0, bentuk=None):
    """selimut menggembung; u = (lebar, panjang)"""
    def f(s, b):
        x, y, z = s.xyz(s.koor("UV"))
        a = s.hit("MULTIPLY", s.peta(s.hit("SINE", s.hit("MULTIPLY", x, 38.)), .1, .3), .5)
        c = s.hit("MULTIPLY", s.peta(s.hit("SINE", s.hit("MULTIPLY", y, 60.)), .1, .3), .5)
        w = s.campur(s.hit("ADD", a, c), warna, "#E8D9B8")
        s.isi(b.inputs["Base Color"], w)
        b.inputs["Roughness"].default_value = .95
        b.inputs["Sheen Weight"].default_value = .5
        s.isi(b.inputs["Normal"], s.timbul(s.bising(s.koor("UV"), 120, 3), .4, .006))
    m = bahan("selimut" + warna, f)
    n, k = 40, 48
    v, uv = [], []
    for j in range(k + 1):
        for i in range(n + 1):
            x, y = -1 + 2 * i / n, -1 + 2 * j / k
            h = tinggi_ * (1 - abs(x) ** 3) * (1 - abs(y) ** 6) * (.8 + .35 * noise.noise(V((x * 1.5 + seed, y * 1.8, 0))))
            h += .016 * noise.noise(V((x * 5, y * 3 + seed, 1)))
            if bentuk:
                h += bentuk(x, y)
            t = abs(x) ** 8 * .16
            v.append((x * u[0] / 2, y * u[1] / 2, h - t))
            uv.append((i / n, j / k))
    f_ = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(k) for i in range(n)]
    o = mesh("selimut", v, f_, m, True, induk)
    lu = o.data.uv_layers.new()
    for l in o.data.loops:
        lu.data[l.index].uv = uv[l.vertex_index]
    q = o.modifiers.new("s", "SOLIDIFY")
    q.thickness = .02
    o.location = p
    return o


def meja(p=(0, 0, 0), r=.30, h=.55):
    g = kosong("meja", None, p)
    k = kayu("meja", "#9A6B40", "#5F3D22", (1.5, 7, 7), .4)
    putar([(r - .01, h - .035), (r, h - .03), (r, h - .008), (r - .008, h)], k, 36, induk=g)
    putar([(.03, .05), (.045, .12), (.025, .22), (.04, .40), (.09, h - .035)], k, 20, induk=g)
    for i in range(3):
        a = 2.09 * i + .5
        pipa([(0, 0, .12), (.12 * math.cos(a), .12 * math.sin(a), .10), (.22 * math.cos(a), .22 * math.sin(a), .02)], [.03, .024, .018], k, g)
    return g


def lampu_gantung(p, panjang=.45, watt=45, nyala=True):
    g = kosong("lampu_gantung", None, p)
    mb = polos("besi", "#24262A", .42, .9, tonjol=.4, sk=50)
    pipa([(0, 0, panjang), (0, 0, .15)], .006, mb, g)
    putar([(.02, .16), (.09, .12), (.10, .10), (.085, .105), (.02, .145)], mb, 24, induk=g)
    putar([(.075, -.075), (.085, -.07), (.085, -.055), (.02, -.05)], mb, 24, induk=g)
    for i in range(4):
        a = math.pi / 2 * i + .4
        pipa([(.075 * math.cos(a), .075 * math.sin(a), -.06), (.078 * math.cos(a), .078 * math.sin(a), .11)], .005, mb, g)
    bola((0, 0, .015), (.042, .042, .055), pancar("nyala", "#FFB45E", 26 if nyala else 0.), g, 18, 12)
    if nyala:
        lampu("POINT", (0, 0, .0), watt * 3, "#FFB870", .06, induk=g)
    return g


def jam(p=(0, 0, 0), jj=9.6):
    """jam dinding tanpa angka; menghadap -Y"""
    g = kosong("jam", None, p)
    cincin((0, 0, 0), .15, .185, .05, kayu("jam", "#8A5A33", "#5A3519"), g)
    piringan((0, -.005, 0), .152, polos("muka_jam", "#F5EFDF", .6), g)
    mh = polos("jarum", "#1C1A18", .4)
    for i in range(12):
        a = i * math.pi / 6
        balok((.128 * math.sin(a), -.009, .128 * math.cos(a)), (.007, .003, .024 if i % 3 == 0 else .013), mh, 0, (0, a, 0), g)
    j, mn = kosong("jj", g), kosong("mn", g)
    balok((0, -.013, .035), (.013, .003, .08), mh, .001, induk=j)
    balok((0, -.017, .052), (.009, .003, .115), mh, .001, induk=mn)
    j.rotation_euler.y, mn.rotation_euler.y = jj / 12 * 2 * math.pi, (jj % 1) * 2 * math.pi
    bola((0, -.018, 0), .009, mh, g, 10, 6)
    g["mn"] = mn.name
    return g


def termometer(p=(0, 0, 0), t=1., isi=.35, besar=False):
    """tanpa angka: zona biru - hijau - merah. Mengembalikan (induk, ubah(isi 0..1))"""
    g = kosong("termometer", None, p)
    g.scale = (t,) * 3
    k = kayu("papan_termo", "#C89B63", "#8E6537", (6, 6, 1.2), .5)
    balok((0, .012, .5), (.30, .03, 1.16), k, .05, induk=g)
    for i, w in enumerate(("#3E8FD0", "#5FB9C9", "#7DBB5A", "#F0B23C", "#E8632C", "#D42A22")):
        balok((.0, -.006, .255 + i * .118), (.165, .006, .114), polos(f"zona{i}", w, .5, variasi=.04), .003, induk=g)
    for i in range(19):
        balok((.062, -.011, .20 + i * .039), (.034 if i % 3 == 0 else .02, .003, .005), polos("garis_termo", "#FFFFFF", .5), 0, induk=g)
    kc = polos("tabung_termo", "#F3F6F8", .12, kilap=1.)
    putar([(.022, .15), (.022, .93), (.012, .945)], kc, 18, (0, -.02, 0), induk=g)
    mm = polos("raksa", "#D11F1A", .15, pancar=.5, kilap=1.)
    bola((0, -.022, .11), .058, mm, g, 24, 16)
    r = mesh("raksa", [(0, 0, 0)] * 3, [(0, 1, 2)], mm, True, g)
    from orang import ganti

    def ubah(x):
        z = .12 + .80 * x
        ganti(r, *selongsong([V((0, -.0265, .11)), V((0, -.0265, z)), V((0, -.0265, z + .008))], [.0185, .0185, .008], 16))
    ubah(isi)
    return g, ubah


def karpet(p, r=(.95, .62), w="#A8402F"):
    def f(s, b):
        x, y, z = s.xyz(s.koor("UV"))
        d = s.hit("SQRT", s.hit("ADD", s.hit("POWER", x, 2.), s.hit("POWER", y, 2.)))
        k = s.peta(s.hit("SINE", s.hit("MULTIPLY", d, 26.)), .2, .4)
        s.isi(b.inputs["Base Color"], s.campur(k, w, "#E3C99A"))
        b.inputs["Roughness"].default_value = 1
        s.isi(b.inputs["Normal"], s.timbul(s.bising(s.koor(), 160, 3), .8, .01))
    n = 48
    v = [(0, 0, .014)] + [(r[0] * math.cos(2 * math.pi * i / n), r[1] * math.sin(2 * math.pi * i / n), .012) for i in range(n)]
    o = mesh("karpet", v, [(0, i + 1, (i + 1) % n + 1) for i in range(n)], bahan("karpet", f))
    lu = o.data.uv_layers.new()
    for l in o.data.loops:
        q = v[l.vertex_index]
        lu.data[l.index].uv = (q[0] / r[0], q[1] / r[1])
    o.location = p
    return o


def lukisan(p, w=.42, h=.32):
    """lukisan bukit kecil"""
    g = kosong("lukisan", None, p)
    k = kayu("bingkai", "#B98646", "#7D5424", (3, 3, 3), .4)
    for q, u in (((0, 0, h / 2), (w + .05, .035, .035)), ((0, 0, -h / 2), (w + .05, .035, .035)), ((-w / 2, 0, 0), (.035, .035, h)), ((w / 2, 0, 0), (.035, .035, h))):
        balok(q, u, k, .006, induk=g)
    balok((0, .005, 0), (w, .01, h), polos("cat_langit", "#9CCBE6", .7), 0, induk=g)
    n = 20
    v = [(-w / 2 + .01 + (w - .02) * i / n, -.002, -h / 2 + .015) for i in range(n + 1)] + [(-w / 2 + .01 + (w - .02) * i / n, -.002, -h / 2 + .06 + .13 * math.sin(math.pi * i / n) ** 1.5) for i in range(n + 1)]
    mesh("bukit_cat", v, [(i, i + 1, n + 2 + i, n + 1 + i) for i in range(n)], polos("cat_hijau", "#5E9A3C", .8), False, g)
    piringan((w * .28, -.003, h * .25), .035, polos("cat_matahari", "#F6B93B", .7), g)
    return g


def rak_buku(p, w=.8):
    k = kayu("rak", "#8A5A33", "#5A3519", (1.5, 7, 7), .5)
    balok(p, (w, .2, .035), k, .006)
    R = random.Random(6)
    x = p[0] - w / 2 + .06
    ws = ("#A33A2C", "#2E6B62", "#D9A441", "#35507A", "#7A4A78", "#C9C2B0")
    while x < p[0] + w / 2 - .22:
        t, h = R.uniform(.025, .045), R.uniform(.16, .23)
        balok((x + t / 2, p[1], p[2] + .018 + h / 2), (t - .002, .14, h), polos("buku" + str(R.randrange(6)), ws[R.randrange(6)], .7), .004, (0, R.uniform(-.02, .02), 0))
        x += t
    pt = kosong("pot", None, (p[0] + w / 2 - .12, p[1], p[2] + .018))
    putar([(.045, 0), (.062, .10), (.068, .10), (.06, .115)], polos("tembikar", "#B5623E", .8), 20, induk=pt)
    for i in range(9):
        a = i * 2.4
        pipa([(0, 0, .1), (.03 * math.cos(a), .03 * math.sin(a), .18 + .01 * i), (.085 * math.cos(a), .085 * math.sin(a), .20 + .012 * i)], [.004, .010, .002], polos("daun_pot", "#4C8A35", .5), pt)


def tangga(h=1.9):
    """tangga lipat"""
    g = kosong("tangga")
    k = kayu("tangga", "#C49A63", "#8E6537", (8, 8, 1), .6)
    for s in (-1, 1):
        o = balok((s * .20, -.19, h / 2), (.05, .035, h * 1.02), k, .008, (-.20, 0, 0), g)
        balok((s * .20, .19, h / 2), (.045, .03, h * 1.02), k, .008, (.20, 0, 0), g)
    n = 6
    for i in range(1, n + 1):
        t = i / (n + .3)
        balok((0, -.38 * (1 - t), h * t), (.40, .10, .026), k, .006, induk=g)
    g["anak"] = [h * i / (n + .3) for i in range(1, n + 1)]
    return g


def isi_kamar(kambing_tidur=False, lamp=38):
    """isi ruang lengkap (adegan 8 ke atas)"""
    lantai_kayu()
    karpet((0, 1.25, .025))
    lampu_gantung((.0, 1.5, 2.12), .55, lamp)
    lukisan((-.62, DALAM - .03, 1.55))
    rak_buku((.72, DALAM - .12, 1.42), .85)
