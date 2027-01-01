"""Kambing putih, satu telinga cokelat, muka datar, buntalan merah di punggung. Lokal: menghadap -Y, kaki di z=0."""
from dasar import *
import dasar as D
from orang import Lunak, bola_mata, ganti


class Kambing:
    def __init__(s, buntal=True):
        s.akar = kosong("kambing")
        s.badan = kosong("badan_k", s.akar, (0, 0, .50))
        def bulu_(w):
            def f(q, b):
                o = q.N.new("ShaderNodeObjectInfo").outputs["Random"]
                q.isi(b.inputs["Base Color"], q.campur(1., w, q.campur(o, "#d9d2c6", "#ffffff"), "MULTIPLY"))
                b.inputs["Roughness"].default_value = .8
                b.inputs["Sheen Weight"].default_value = .3
            return f
        mp, mc = bahan("bulu_putih", bulu_("#F1ECE2")), bahan("bulu_cokelat", bulu_("#8A5630"))
        md = polos("kulit_kambing", "#E3B9A4", .55, sss=.2)
        mt = polos("tanduk", "#8D7B66", .55, tonjol=.5, sk=30)
        mk = polos("kuku", "#3A2E28", .5)
        R = random.Random(9)

        def helai(m, nama, pj):
            objs = []
            for k in range(4):
                vv, ff = [], []
                for h in range(6):
                    x0, y0, l = R.uniform(-.012, .012), R.uniform(-.012, .012), pj * R.uniform(.7, 1.2)
                    b_ = R.uniform(-.4, .4)
                    P = [Vector((x0 + b_ * l * .3 * q * q, y0 - l * q, l * (.4 * q - .2 * q * q))) for q in (0, .4, .75, 1)]
                    v, f = selongsong(P, [.0026, .0028, .0020, .0005], 4)
                    i = len(vv)
                    vv += v
                    ff += [tuple(x + i for x in q) for q in f]
                objs.append(mesh(f"{nama}{k}", vv, ff, m))
            return koleksi(nama, objs)
        kp, kk, kc = helai(mp, "buluA", .05), helai(mp, "buluB", .024), helai(mc, "buluC", .035)

        def bagian(nama, induk, isi, vox=.014, kol=kp, rapat=6500, m=mp, topeng=None):
            L = Lunak(nama, m, induk, vox, 6)
            isi(L)
            o = L.beku()
            if topeng:
                atribut(o, 'rapat', [topeng(q.co) for q in o.data.vertices])
            if kol:
                sebar(o, kol, rapat, (.8, 1.3), .3, 4, 'rapat' if topeng else None, tegak=0.)
            return o
        V = Vector
        bagian("tubuh", s.badan, lambda L: (L.tabung([V((0, .27, .02)), V((0, .1, 0)), V((0, -.1, -.005)), V((0, -.25, .03))], [(.125, .13), (.155, .155), (.15, .15), (.115, .13)], V((0, 0, 1)), 20)))
        s.ekor = kosong("ekor", s.badan, (0, .37, .09))
        bagian("ekor", s.ekor, lambda L: L.tabung([V((0, -.02, 0)), V((0, .04, .05)), V((0, .06, .11))], [.03, .032, .02]), kol=kp)
        s.leher = kosong("leher_k", s.badan, (0, -.25, .06))
        bagian("leher_", s.leher, lambda L: L.tabung([V((0, .05, -.03)), V((0, -.05, .10)), V((0, -.09, .22))], [(.10, .11), (.08, .085), (.068, .072)]), kol=kp)
        s.kepala = kosong("kepala_k", s.leher, (0, -.10, .26))
        def kep(L):
            L.bola((0, .0, .03), (.088, .098, .088), 20, 12)
            L.tabung([V((0, -.05, .015)), V((0, -.13, -.02)), V((0, -.185, -.035))], [(.072, .066), (.058, .052), (.050, .042)], V((0, 0, 1)))
        def wajah(p):
            d = min((p - V((x * .066, -.078, .050))).length for x in (-1, 1))
            return halus(.040, .062, d) * campur(.0, 1., halus(-.115, -.055, p.y))
        bagian("kepala_", s.kepala, kep, .011, kk, 11000, topeng=wajah)
        L = Lunak("moncong", md, s.kepala, .008, 5)
        L.tabung([V((0, -.175, -.030)), V((0, -.212, -.034))], [(.047, .036), (.036, .026)], V((0, 0, 1)))
        L.beku()
        for x in (-1, 1):
            bola((x * .017, -.232, -.022), (.0075, .005, .0045), polos("lubang", "#5E3329", .7), s.kepala, 10, 6, rot=(0, x * .5, 0))
        s.rahang = kosong("rahang", s.kepala, (0, -.10, -.055))
        L = Lunak("rahang_", md, s.rahang, .008, 5)
        L.tabung([V((0, .03, .005)), V((0, -.05, -.010)), V((0, -.105, -.006))], [(.036, .022), (.035, .020), (.029, .015)], V((0, 0, 1)))
        L.beku()
        jg = bagian("janggut", s.rahang, lambda L: L.tabung([V((0, -.075, -.02)), V((0, -.075, -.055)), V((0, -.065, -.10))], [.022, .017, .006]), .008, kk, 9000)
        s.kup = []
        for x, m, kol in ((-1, mp, kk), (1, mc, kc)):
            g = kosong("telinga", s.kepala, (x * .078, .015, .055))
            o = bagian("telinga_", g, lambda L: L.tabung([V((0, 0, 0)), V((x * .06, 0, -.008)), V((x * .125, -.01, -.035)), V((x * .155, -.012, -.055))], [(.014, .022), (.014, .036), (.012, .032), (.007, .012)], V((0, 0, 1)).cross(V((1, 0, 0)))), .008, kol, 8000, m)
            s.kup.append((g, x))
            pipa([(x * .035, .015, .10), (x * .045, .03, .155), (x * .055, .065, .20), (x * .06, .11, .22)], [.021, .018, .013, .005], mt, s.kepala, "tanduk", 12)
        s.mata, s.klp = [], []
        for x in (-1, 1):
            g = kosong("rongga", s.kepala, (x * .061, -.071, .052))
            g.rotation_euler.z = x * .42
            r = .036
            s.mata.append(bola_mata(g, (0, 0, 0), r, "#C98A2B", True))
            for atas in (1, -1):
                v, n, m = [], 16, 7
                rr = r * 1.1
                for j in range(m + 1):
                    t = math.pi * (j / m) * .62
                    v += [(-rr * math.cos(math.pi * i / n), -rr * math.sin(math.pi * i / n) * math.cos(t), atas * rr * math.sin(math.pi * i / n) * math.sin(t)) for i in range(n + 1)]
                f = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(m) for i in range(n)]
                k = mesh("kelopak", v, f, polos("kelopak_k", "#D9C3B0", .7), True, g)
                q = k.modifiers.new("t", "SOLIDIFY")
                q.thickness, q.offset = .004, 1
                s.klp.append((k, atas))
        s.kaki = {}
        for nama, x, y in (("dk", -.085, -.20), ("dl", .085, -.20), ("bk", -.085, .22), ("bl", .085, .22)):
            g = kosong("kaki", s.badan, (x, y, -.03))
            b = nama[0] == "b"
            bagian("paha", g, lambda L: L.tabung([V((0, 0, .03)), V((0, .01 if b else 0, -.10)), V((0, .025 if b else -.005, -.20))], [(.055, .075 if b else .06), (.045, .05), (.030, .032)]), .011, kk, 9000)
            lt = kosong("lutut", g, (0, .025 if b else -.005, -.20))
            bagian("betis", lt, lambda L: L.tabung([V((0, 0, .02)), V((0, .01 if b else 0, -.12)), V((0, 0, -.20))], [.029, .022, .024]), .009, kk, 9000)
            for q in (-1, 1):
                L = Lunak("kuku", mk, lt, .007, 3)
                L.tabung([V((q * .012, 0, -.20)), V((q * .015, -.012, -.262))], [(.014, .022), (.017, .028)])
                o = L.beku()
                for v_ in o.data.vertices:
                    v_.co.z = max(v_.co.z, -.27)
            s.kaki[nama] = (g, lt)
        s.buntal = kosong("buntalan", s.badan, (0, .04, .19))
        if buntal:
            buntalan(s.buntal)
        s.atur()

    def atur(s, p=(0, 0, 0), hadap=0., kepala=(0, 0, 0), leher=0., rahang=0., mata=.45, lihat=(0, 0), kaki=None, badan=(0, 0, .50), rot=(0, 0, 0), telinga=0., ekor=0.):
        """kaki: {nama: (ayun, tekuk)} derajat; leher: + menunduk"""
        r = math.radians
        s.akar.location, s.akar.rotation_euler.z = p, r(hadap)
        s.badan.location, s.badan.rotation_euler = badan, tuple(r(x) for x in rot)
        s.leher.rotation_euler.x = r(leher)
        y, pt, rl = kepala
        s.kepala.rotation_euler = (r(-pt - leher * .55), r(rl), r(y))
        s.rahang.rotation_euler.x = r(16 * rahang)
        for k, x in s.kup:
            k.rotation_euler = (0, r(x * (8 + telinga)), 0)
        s.ekor.rotation_euler.y = r(ekor)
        for m in s.mata:
            m.rotation_euler = (r(-20 * lihat[1]), 0, r(28 * lihat[0]))
        for k, atas in s.klp:
            k.rotation_euler.x = -r((-4 + 44 * mata) if atas > 0 else (4 - 20 * min(1, mata + .3)))
        kaki = kaki or {}
        for n, (g, l) in s.kaki.items():
            a, t = kaki.get(n, (0, 0))
            g.rotation_euler.x, l.rotation_euler.x = r(a), r(t)

    def jalan(s, fase, besar=22):
        k = {}
        for n, d in (("dk", 0), ("bl", .1), ("dl", .5), ("bk", .6)):
            a = 2 * math.pi * (fase + d)
            k[n] = (besar * math.sin(a), max(0, math.cos(a)) * besar * (1.1 if n[0] == "b" else 1.1))
        return k

    def objek(s):
        return [o for o in s.akar.children_recursive if o.type == "MESH"]


def buntalan(induk, sk=1.):
    def f(s, b):
        c = s.koor()
        v = s.voronoi(c, 16)
        s.isi(b.inputs["Base Color"], s.campur(s.peta(v, .24, .27), "#F3DDB8", "#C22A22"))
        b.inputs["Roughness"].default_value = .85
        s.isi(b.inputs["Normal"], s.timbul(s.bising(s.skala(c, (1, 1, .3)), 9, 3), .8, .03))
    m = bahan("kain_merah", f)
    L = Lunak("buntal", m, induk, .010, 4)
    L.bola((0, 0, .06 * sk), (.115 * sk, .105 * sk, .088 * sk), 20, 12)
    L.tabung([Vector((0, 0, .13 * sk)), Vector((0, 0, .165 * sk))], [.04 * sk, .026 * sk])
    for x, y in ((-1, .2), (1, -.2), (.2, 1), (-.2, -1)):
        L.tabung([Vector((0, 0, .16 * sk)), Vector((x * .05, y * .05, .195 * sk)), Vector((x * .095, y * .095, .18 * sk))], [(.02, .012), (.03, .009), (.008, .006)])
    o = L.beku()
    pipa([(.158 * math.cos(a), 0, -.19 + .175 * math.sin(a)) for a in [2 * math.pi * i / 30 for i in range(31)]], .011, m, induk, "tali_buntal", 8)
    return o
