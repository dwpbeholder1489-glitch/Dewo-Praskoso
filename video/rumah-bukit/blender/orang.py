"""Tokoh "Kamu": pria 25 tahun, kaus oranye, celana abu gelap, sepatu bot cokelat. Rangka IK sendiri; badan dibentuk ulang tiap frame.
Ruang lokal: menghadap -Y, kaki di z=0, tangan KANAN tokoh di -X."""
from dasar import *
import dasar as D
import bmesh
from mathutils.bvhtree import BVHTree

DIAM = dict(p=(0, 0, 0), hadap=0., rot=(0, 0, 0), pinggul=(0, 0, .80), condong=0., miring=0., putar=0., bungkuk=0.,
            kepala=(0, 0, 0), tk=(-.27, -.04, .74), tl=(.27, -.04, .74), sk=(-.6, .5, 0), sl=(.6, .5, 0),
            ak=(-.105, 0, 0), al=(.105, 0, 0), lk=(0, -1, 0), ll=(0, -1, 0), jk=0., jl=0.,
            ark=(0, 0, -1), arl=(0, 0, -1), alis=0., alis_m=0., mata=1., lihat=(0, 0), mulut=0., senyum=.35, lebar=1., bahu=0.)
# condong: badan maju (derajat); bungkuk: lengkung punggung; tk/tl: posisi pergelangan; sk/sl: arah siku; ak/al: kaki; lk/ll: arah lutut
# jk/jl: 0 terbuka .. 1 menggenggam; ark/arl: arah jari; alis: naik; alis_m: + sedih/cemas, - marah


def pose(**k):
    q = dict(DIAM)
    q.update(k)
    return q


def _campur(a, b, t):
    if isinstance(a, (tuple, list)):
        return tuple(x + (y - x) * t for x, y in zip(a, b))
    return a + (b - a) * t


def antara(kunci, t, lompat=("",)):
    """kunci = [(detik, pose)], gerak halus antar kunci (mulai/berhenti pelan)"""
    if t <= kunci[0][0]:
        return dict(kunci[0][1])
    for (t0, a), (t1, b) in zip(kunci, kunci[1:]):
        if t < t1:
            u = (t - t0) / (t1 - t0)
            u = u * u * u * (u * (6 * u - 15) + 10)
            return {k: _campur(a[k], b[k], u) for k in a}
    return dict(kunci[-1][1])


def ik(a, c, l1, l2, arah):
    """dua ruas: kembalikan titik tengah (siku/lutut) dan ujung yang terjangkau"""
    d = c - a
    L = min(max(d.length, abs(l1 - l2) + .01), l1 + l2 - .004)
    u = d.normalized()
    c = a + u * L
    x = (l1 * l1 - l2 * l2 + L * L) / (2 * L)
    h = math.sqrt(max(0, l1 * l1 - x * x))
    w = Vector(arah) - u * Vector(arah).dot(u)
    w = w.normalized() if w.length > 1e-4 else Vector((0, 1, 0))
    return a + u * x + w * h, c


def lengan_halus(a, b, c, n=5, bulat=.35):
    """garis a-b-c dengan sudut membulat"""
    P = [a.lerp(b, i / n * (1 - bulat)) for i in range(n)]
    p0, p1 = a.lerp(b, 1 - bulat), b.lerp(c, bulat)
    for i in range(5):
        t = i / 4
        P.append(p0 * (1 - t) ** 2 + b * 2 * t * (1 - t) + p1 * t * t)
    P += [b.lerp(c, bulat + (1 - bulat) * (i + 1) / n) for i in range(n)]
    return P


def ganti(o, v, f):
    """mengganti isi mesh tanpa membuat objek baru"""
    d = o.data
    d.clear_geometry()
    d.from_pydata([tuple(q) for q in v], [], f)
    d.polygons.foreach_set("use_smooth", [True] * len(d.polygons))
    d.update()


class Lunak:
    """gabungan tabung & bola yang dilebur jadi satu kulit mulus"""

    def __init__(s, nama, m, induk, vox, hal=6, kuat=.5):
        s.v, s.f = [], []
        s.o = mesh(nama, [(0, 0, 0), (.1, 0, 0), (0, .1, 0)], [(0, 1, 2)], m, True, induk)
        q = s.o.modifiers.new("lebur", "REMESH")
        q.mode, q.voxel_size, q.use_smooth_shade = "VOXEL", vox, True
        q = s.o.modifiers.new("halus", "SMOOTH")
        q.factor, q.iterations = kuat, hal

    def tabung(s, P, R, acu=Vector((0, 1, 0)), n=14):
        """tabung dengan ujung membulat"""
        P, R = list(P), [r if isinstance(r, tuple) else (r, r) for r in R]
        t0, t1 = (P[0] - P[1]).normalized(), (P[-1] - P[-2]).normalized()
        r0, r1 = min(R[0]), min(R[-1])
        P = [P[0] + t0 * r0 * .55, P[0] + t0 * r0 * .4] + P + [P[-1] + t1 * r1 * .4, P[-1] + t1 * r1 * .55]
        k = lambda r, q: (r[0] * q, r[1] * q)
        R = [k(R[0], .35), k(R[0], .75)] + R + [k(R[-1], .75), k(R[-1], .35)]
        v, f = selongsong(P, R, n, acu)
        i = len(s.v)
        s.v += v
        s.f += [tuple(x + i for x in q) for q in f]

    def bola(s, p, r, n=14, m=9):
        r = r if isinstance(r, tuple) else (r,) * 3
        i = len(s.v)
        s.v.append(Vector(p) + Vector((0, 0, r[2])))
        for j in range(1, m):
            t = math.pi * j / m
            s.v += [Vector(p) + Vector((r[0] * math.sin(t) * math.cos(6.2832 * q / n), r[1] * math.sin(t) * math.sin(6.2832 * q / n), r[2] * math.cos(t))) for q in range(n)]
        s.v.append(Vector(p) - Vector((0, 0, r[2])))
        s.f += [(i, i + 1 + q, i + 1 + (q + 1) % n) for q in range(n)]
        s.f += [(i + 1 + j * n + q, i + 1 + (j + 1) * n + q, i + 1 + (j + 1) * n + (q + 1) % n, i + 1 + j * n + (q + 1) % n) for j in range(m - 2) for q in range(n)]
        e = len(s.v) - 1
        s.f += [(e - n + q, e, e - n + (q + 1) % n) for q in range(n)]

    def jadi(s):
        ganti(s.o, s.v, s.f)
        s.v, s.f = [], []

    def beku(s):
        """terapkan pengubah (untuk bagian yang tidak berubah bentuk)"""
        s.jadi()
        dg = bpy.context.evaluated_depsgraph_get()
        d = bpy.data.meshes.new_from_object(s.o.evaluated_get(dg))
        s.o.modifiers.clear()
        s.o.data = d
        d.polygons.foreach_set("use_smooth", [True] * len(d.polygons))
        return s.o


def kulit_():
    def f(s, b):
        c = s.koor()
        n1, n2 = s.bising(c, 7, 4), s.bising(c, 130, 3)
        s.isi(b.inputs["Base Color"], s.campur(s.peta(n1, .3, .7), "#B9744C", "#CB8A5F"))
        s.isi(b.inputs["Roughness"], s.peta(n2, .3, .7, .42, .58))
        b.inputs["Specular IOR Level"].default_value = .4
        b.inputs["Subsurface Weight"].default_value = .25
        b.inputs["Subsurface Radius"].default_value = (1, .3, .15)
        b.inputs["Subsurface Scale"].default_value = .02
        s.isi(b.inputs["Normal"], s.timbul(n2, .12, .002))
    return bahan("kulit", f)


def bola_mata(induk, p, r, iris="#4A2A16", datar=False):
    """bola mata: putih + iris + pupil + kornea mengilap (satu bahan berdasarkan arah)"""
    def f(s, b):
        c = s.koor()
        x, y, z = s.xyz(c)
        d = s.hit("SQRT", s.hit("ADD", s.hit("POWER", x, 2.), s.hit("POWER", z, 2.)))
        d = s.hit("DIVIDE", d, r)
        w = s.campur(s.peta(d, .60, .64), iris, "#F6F3EE")
        w = s.campur(s.peta(d, .47, .55), w if False else s.campur(s.peta(d, .25, .5), "#8A5A32", iris), w)
        if datar:
            pp = s.hit("MAXIMUM", s.hit("DIVIDE", s.hit("ABSOLUTE", x), r * .42), s.hit("DIVIDE", s.hit("ABSOLUTE", z), r * .16))
            w = s.campur(s.peta(pp, .85, 1.), "#050505", w)
        else:
            w = s.campur(s.peta(d, .33, .37), "#050505", w)
        depan = s.peta(y, 0., .001)
        s.isi(b.inputs["Base Color"], s.campur(depan, w, "#F6F3EE"))
        b.inputs["Roughness"].default_value = .06
        b.inputs["Specular IOR Level"].default_value = .8
    return bola(p, r, bahan(f"mata{iris}{datar}", f), induk, 28, 18, "mata")


class Orang:
    BA, BB, KA, KB = .25, .235, .36, .345

    def __init__(s, nama="kamu"):
        s.akar = kosong(nama)
        ku = s.kulit = kulit_()
        s.baju = Lunak("baju", kain("kaus", "#E8641B", 1, .3), s.akar, .017, 9)
        s.celana = Lunak("celana", kain("celana", "#3A3E47", .8, .3), s.akar, .018, 7)
        s.tgn = {"k": Lunak("tangan_k", ku, s.akar, .0085, 5), "l": Lunak("tangan_l", ku, s.akar, .0085, 5)}
        s.leher = mesh("leher", [(0, 0, 0)] * 3, [(0, 1, 2)], ku, True, s.akar)
        s.kepala = kosong("kepala", s.akar)
        s._kepala()
        s.bot = {k: s._bot(k) for k in "kl"}
        s.alat = {}

    # ---------------------------------------------------------- kepala
    def _kepala(s):
        L = Lunak("muka", s.kulit, s.kepala, .0085, 14)
        L.bola((0, .012, .035), (.150, .158, .155), 28, 18)           # tengkorak
        L.bola((0, -.028, -.050), (.126, .110, .108), 24, 14)         # rahang
        L.bola((0, -.075, -.118), (.052, .045, .036))                 # dagu
        for x in (-1, 1):
            L.bola((x * .062, -.088, -.040), (.056, .044, .050))      # pipi
            L.bola((x * .055, -.122, .066), (.060, .026, .022))       # tulang alis
            L.tabung([Vector((x * .148, .012, .035)), Vector((x * .172, .024, .030)), Vector((x * .158, .018, -.040))], [(.030, .014), (.036, .013), (.018, .013)])  # telinga
        L.tabung([Vector((0, -.140, .045)), Vector((0, -.162, .005)), Vector((0, -.176, -.022))], [.013, .017, .024])  # hidung
        for x in (-1, 1):
            L.bola((x * .020, -.158, -.024), (.016, .016, .013))
        o = s.muka = L.beku()
        s.bvh = BVHTree.FromPolygons([v.co.copy() for v in o.data.vertices], [tuple(p.vertices) for p in o.data.polygons])
        # telinga dalam
        # mata + kelopak
        s.mata, s.klp = [], []
        for x in (-.060, .060):
            g = kosong("rongga", s.kepala, (x, -.104, .026))
            r = .042
            s.mata.append(bola_mata(g, (0, 0, 0), r))
            bola((-.013, -.0415, .015), .0062, pancar("kilat", "#FFFFFF", 2.5), g, 10, 6, "kilat")
            for atas in (1, -1):
                v, f = [], []
                n, m = 18, 8
                rr = r * 1.05
                for j in range(m + 1):       # kulit bola: sumbu X, membuka ke -Y
                    t = math.pi * (j / m) * .62
                    for i in range(n + 1):
                        a = math.pi * i / n
                        v.append((-rr * math.cos(a), -rr * math.sin(a) * math.cos(t), atas * rr * math.sin(a) * math.sin(t)))
                f = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)]
                k = mesh("kelopak", v, f, s.kulit, True, g)
                q = k.modifiers.new("t", "SOLIDIFY")
                q.thickness, q.offset = .004, 1
                s.klp.append((k, atas))
            bl = pipa([(.041 * 1.1 * math.cos(math.pi * i / 12) * -1, -.041 * 1.12 * math.sin(math.pi * i / 12), .001) for i in range(13)], [.0012 + .0022 * math.sin(math.pi * i / 12) for i in range(13)], polos("bulu", "#120D0B", .6), s.klp[-2][0], "bulumata", 6)
        # alis
        mb = polos("rambut", "#1A1412", .62, tonjol=.7, sk=90)
        s.alis = []
        for x in (-1, 1):
            o = mesh("alis", [(0, 0, 0)] * 3, [(0, 1, 2)], mb, True, s.kepala)
            s.alis.append((o, x))
        # rambut: kulit kepala + ribuan helai
        v, f, a = [], [], []
        n, m = 40, 22
        for j in range(m + 1):
            t = math.pi * .66 * j / m
            for i in range(n):
                p = 2 * math.pi * i / n
                d = Vector((math.sin(t) * math.cos(p), math.sin(t) * math.sin(p), math.cos(t)))
                v.append(Vector((0, .014, .038)) + Vector((d.x * .156, d.y * .165, d.z * .163)))
                q = v[-1]
                batas = .134 + .010 * math.cos(q.x * 25) if q.y < -.075 else (.085 if q.y < -.03 else .050 if q.y < .035 else .02 if q.y < .075 else -.05)
                
                a.append(1. if q.z > batas else 0.)
        f = [(j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n) for j in range(m) for i in range(n)]
        f = [q for q in f if sum(a[i] for i in q) >= 3]
        o = mesh("rambut", v, f, mb, True, s.kepala)
        atribut(o, "rapat", a)
        hel = []
        R = random.Random(2)
        for k in range(5):
            vv, ff = [], []
            for h in range(5):
                x0, y0, b_, pj = R.uniform(-.012, .012), R.uniform(-.012, .012), R.uniform(-.25, .25), R.uniform(.035, .055)
                P = [Vector((x0 + math.sin(b_) * pj * q * q * .5, y0 - pj * .95 * q, pj * (.42 * q - .22 * q * q))) for q in (0, .35, .7, 1)]
                hv, hf = selongsong(P, [.0030, .0032, .0024, .0006], 4)
                i = len(vv)
                vv += hv
                ff += [tuple(x + i for x in q) for q in hf]
            hel.append(mesh(f"helai{k}", vv, ff, mb))
        t = sebar(o, koleksi("helai", hel), 17000, (.8, 1.25), .22, 3, "rapat", tegak=0.)
        s._arah_sisir(t)
        # mulut
        s.mlt = mesh("mulut", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("mulut_dalam", "#3A0F0E", .6), True, s.kepala)
        s.gigi = mesh("gigi", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("gigi", "#F4EFE4", .25, variasi=.03), True, s.kepala)
        s.lidah = mesh("lidah", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("lidah", "#C2504A", .4), True, s.kepala)
        s.bibir = mesh("bibir", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("bibir", "#9C4F3C", .42, variasi=.05), True, s.kepala)

    def _arah_sisir(s, t):
        """semua helai menghadap arah sisir (ke depan-samping), bukan acak penuh"""
        for n in t.nodes:
            if n.type == "RANDOM_VALUE":
                for q in n.inputs:
                    if q.enabled and q.name == "Max" and q.type == "VECTOR":
                        q.default_value = (.12, .12, .45)
                    if q.enabled and q.name == "Min" and q.type == "VECTOR":
                        q.default_value = (-.12, -.12, -.75)

    def _muka_y(s, x, z):
        h = s.bvh.ray_cast(Vector((x, -.5, z)), Vector((0, 1, 0)))
        return h[0].y if h[0] else -.12

    def _wajah(s, q):
        for g, m in zip(s.mata, range(2)):
            lx, lz = q["lihat"]
            g.rotation_euler = (math.radians(-24 * lz), 0, math.radians(30 * lx))
        b = q["mata"]
        for k, atas in s.klp:
            # t=0 garis tengah; putar terhadap X: atas menutup saat b=0
            k.rotation_euler.x = math.radians((-4 + 44 * min(b, 1.35)) if atas > 0 else (6 - 46 * min(b, 1.3))) * (-1 if atas > 0 else -1) * (1)
        for o, x in s.alis:
            P, R_ = [], []
            for i in range(9):
                t = i / 8
                px = x * (.024 + .078 * t)
                pz = .090 + .020 * math.sin(math.pi * (.28 + .62 * t)) - .008 + .024 * q["alis"] + q["alis_m"] * .024 * (1 - t * 1.6)
                P.append(Vector((px, s._muka_y(px, pz) - .005, pz)))
                R_.append((.0065 * (1 - .55 * t) + .001, .011 * (1 - .75 * t * t) + .001))
            ganti(o, *selongsong(P, R_, 8, Vector((0, 1, 0))))
        w = .043 * q["lebar"]
        op, sm = max(0, q["mulut"]), q["senyum"]
        cz = -.083
        n = 14
        at, bw = [], []
        for i in range(n + 1):
            u = -1 + 2 * i / n
            lk = 1 - abs(u) ** 2.4
            z = cz + sm * .017 * (abs(u) ** 1.8) - sm * .004
            at.append((u * w, z + op * .012 * lk))
            bw.append((u * w, z - op * .036 * lk))

        def tempel(pts, maju):
            return [Vector((x, s._muka_y(x, z) - maju, z)) for x, z in pts]
        A, B = tempel(at, .004), tempel(bw, .004)
        v = A + B
        k = n + 1
        ganti(s.mlt, v, [(i, i + k, i + k + 1, i + 1) for i in range(n)])
        ada = op > .12
        g = [(x * .9, z) for x, z in at[1:-1]]
        gb = [(x * .9, max(z - .010 * min(1, op * 1.5), zb)) for (x, z), (xb, zb) in zip(at[1:-1], bw[1:-1])]
        GA, GB = tempel(g, .0065), tempel(gb, .0065)
        ganti(s.gigi, GA + GB, [(i, i + n - 1, i + n, i + 1) for i in range(n - 2)])
        lb = [(x * .7, z + .001) for x, z in bw[2:-2]]
        la = [(x * .7, min(z + .014 * op, a[1])) for (x, z), a in zip(bw[2:-2], at[2:-2])]
        LA, LB = tempel(la, .0055), tempel(lb, .0055)
        ganti(s.lidah, LA + LB, [(i, i + n - 3, i + n - 2, i + 1) for i in range(n - 4)])
        s.gigi.hide_render, s.lidah.hide_render = not ada, not op > .35
        P = A + B[::-1][1:-1]
        P = P + [P[0], P[1]]
        ganti(s.bibir, *selongsong([p + Vector((0, .0025, 0)) for p in P], [.0036 + .0022 * (1 - abs(p.x) / (w + 1e-6)) for p in P], 7))

    # ---------------------------------------------------------- sepatu
    def _bot(s, k):
        g = kosong("bot_" + k, s.akar)
        mk = polos("kulit_bot", "#6B3F22", .45, tonjol=.4, sk=30)
        L = Lunak("bot", mk, g, .011, 5)
        L.tabung([Vector((0, .02, .17)), Vector((0, .02, .09)), Vector((0, .005, .055))], [.062, .058, .060])
        L.tabung([Vector((0, .045, .045)), Vector((0, -.04, .05)), Vector((0, -.115, .042)), Vector((0, -.15, .038))], [(.046, .044), (.052, .046), (.056, .040), (.044, .032)], Vector((0, 0, 1)))
        o = L.beku()
        for v in o.data.vertices:
            v.co.z = max(v.co.z, .012)
        ms = polos("sol", "#2A1C14", .8)
        v, f = [], []
        n = 28
        for z in (0, .022):
            for i in range(n):
                a = 2 * math.pi * i / n
                x, y = .058 * math.cos(a), -.05 + .118 * math.sin(a)
                v.append((x * (.92 if y > 0 else 1.05), y, z))
        f = [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)] + [tuple(range(n))[::-1], tuple(range(n, 2 * n))]
        mesh("sol", v, f, ms, False, g)
        putar([(.064, .155), (.068, .16), (.068, .178), (.062, .183)], polos("lipat_bot", "#8A5630", .5), 22, (0, .02, 0), induk=g)
        for i in range(4):
            pipa([(-.03, -.045 - i * .018, .102 - i * .010), (0, -.052 - i * .018, .108 - i * .011), (.03, -.045 - i * .018, .102 - i * .010)], .0045, polos("tali", "#D8C39A", .8), g, "tali", 6)
        return g

    # ---------------------------------------------------------- terapkan pose
    def atur(s, q):
        s.q = q
        s.akar.location = q["p"]
        s.akar.rotation_euler = (math.radians(q["rot"][0]), math.radians(q["rot"][1]), math.radians(q["hadap"] + q["rot"][2]))
        ph = Vector(q["pinggul"])
        M = Euler((math.radians(q["condong"]), math.radians(q["miring"]), 0)).to_matrix()
        Z = Euler((0, 0, math.radians(q["putar"]))).to_matrix()
        # tulang punggung
        T = []
        for i, h in enumerate((0, .09, .18, .27, .345, .385)):
            mm = Euler((math.radians(q["condong"] + q["bungkuk"] * (i / 5) ** 1.3), math.radians(q["miring"]), 0)).to_matrix()
            T.append(ph + mm @ Vector((0, 0, h)))
        dada = Euler((math.radians(q["condong"] + q["bungkuk"] * .7), math.radians(q["miring"]), 0)).to_matrix() @ Z
        s.dada = dada
        acu = dada @ Vector((0, 1, 0))
        B = s.baju
        dn = (T[0] - T[1]).normalized()
        B.tabung([T[0] + dn * .125, T[0] + dn * .04, T[1], T[2], T[3], T[4]], [(.205, .165), (.188, .150), (.152, .116), (.148, .110), (.150, .104), (.095, .080)], acu, 20)
        C = s.celana
        C.tabung([ph + M @ Vector((0, 0, -.06)), ph + M @ Vector((0, 0, .06))], [(.136, .104), (.130, .100)], M @ Vector((0, 1, 0)), 18)
        s.ujung = {}
        for k, tanda in (("k", -1), ("l", 1)):
            bh = T[4] + dada @ Vector((tanda * .148, 0, .0 + q["bahu"] * .05))
            sk, pg = ik(bh, Vector(q["t" + k]), s.BA, s.BB, q["s" + k])
            s.ujung[k] = pg
            P = lengan_halus(bh, sk, pg)
            n = len(P)
            B.tabung([T[4] + dada @ Vector((tanda * .06, 0, -.03)), bh] + [bh.lerp(sk, u) for u in (.25, .5, .72)], [(.075, .075), (.074, .074), .069, .070, .074], acu)
            A = s.tgn[k]
            A.tabung(P, [campur(.052, .034, i / (n - 1)) for i in range(n)], acu)
            s._tangan(A, k, tanda, pg, (pg - sk).normalized(), Vector(q["ar" + k]), q["j" + k])
            A.jadi()
            # kaki
            pa = Vector(q["a" + k]) + Vector((0, 0, 0))
            tl = pa + Vector((0, .02, .13))
            pi = ph + M @ Vector((tanda * .074, 0, -.045))
            lt, tm = ik(pi, tl, s.KA, s.KB, q["l" + k])
            P = lengan_halus(pi, lt, tm)
            n = len(P)
            C.tabung(P, [campur(.084, .062, min(1, i / (n - 1) * 1.15)) for i in range(n)], Vector((0, 1, 0)), 16)
            g = s.bot[k]
            g.location = tm - Vector((0, .02, .13))
            g.rotation_euler = (math.radians(q.get("ujung_" + k, 0)), 0, math.radians(q.get("arah_" + k, tanda * 8)))
        B.jadi()
        C.jadi()
        # leher & kepala
        a = T[5]
        ax = dada @ Vector((0, 0, 1))
        kp = a + ax * .205 + dada @ Vector((0, -.02, 0))
        ganti(s.leher, *selongsong([a - ax * .05, a + ax * .04, a + ax * .13], [.062, .056, .058], 18, acu))
        yaw, pit, rol = q["kepala"]
        s.kepala.location = kp
        R = dada.to_4x4() @ Euler((math.radians(-pit), math.radians(rol), math.radians(yaw)), "XYZ").to_matrix().to_4x4()
        s.kepala.rotation_euler = R.to_euler()
        s.kepala.scale = (1.13,) * 3
        s._wajah(q)

    def _tangan(s, A, k, tanda, pg, lengan, arah, j):
        """telapak + 4 jari + jempol. arah = arah telapak; j = genggam"""
        d = (arah.normalized() * .75 + lengan * .25).normalized()
        sisi = Vector((0, -1, 0)) if abs(d.y) < .8 else Vector((0, 0, 1))      # arah jempol
        sisi = (sisi - d * sisi.dot(d)).normalized()
        tb = d.cross(sisi) * tanda                                             # punggung tangan -> telapak
        A.tabung([pg - d * .01, pg + d * .035, pg + d * .068], [(.030, .024), (.040, .021), (.038, .019)], tb)
        for i in range(4):
            o = (i - 1.5) * -.0185
            a = pg + d * .068 + sisi * o
            pj = (.062, .070, .065, .050)[i]
            P, arahj, p = [a], d.copy(), a
            for r in range(3):
                th = j * (1.25, 1.5, 1.0)[r] + .08
                ax = arahj.cross(tb).normalized()
                arahj = (Matrix.Rotation(th, 3, ax) @ arahj)
                p = p + arahj * pj / 3
                P.append(p)
            A.tabung(P, [.0125, .0118, .011, .0098], n=8)
        p = pg + d * .018 + sisi * .030
        u = (d * .75 + sisi * (.85 - .55 * j) + tb * (.25 + .5 * j)).normalized()
        A.tabung([p, p + u * .032, p + u * .032 + (u * .7 + d * .6 + tb * j * .6).normalized() * .034], [.0165, .0145, .0115], n=8)

    def titik_tangan(s, k):
        """posisi dunia tengah genggaman"""
        bpy.context.view_layer.update()
        q = Vector(s.q["ar" + k]).normalized()
        return s.akar.matrix_world @ (s.ujung[k] + q * .065)

    def objek(s):
        return [o for o in s.akar.children_recursive if o.type == "MESH"]
