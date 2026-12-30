"""Tokoh "Kamu" versi ekspresif: kepala & mata besar, alis tebal, mulut elastis, jambul berayun, celana pendek, sandal jepit. Rangka IK sendiri; badan dibentuk ulang tiap frame.
Ruang lokal: menghadap -Y, kaki di z=0, tangan KANAN tokoh di -X."""
from dasar import *
import dasar as D
import bmesh
from mathutils.bvhtree import BVHTree

MOOD = dict(     # wajah siap pakai: digabung ke pose lewat rasa("kaget", ...)
    senang=dict(mata=1.05, senyum=1., lebar=1., alis=.35, alis_m=0., mulut=0., rona=.5),
    gembira=dict(mata=1., tawa=1., senyum=1.1, lebar=1.45, mulut=1., alis=1., rona=.9),
    kaget=dict(mata=1.45, ciut=.62, senyum=-.2, lebar=.62, mulut=1.5, alis=1.7, alis_m=.3, rona=.2, gkep=-.10),
    heran=dict(mata=1.05, senyum=-.35, lebar=.6, alis=.1, alis_b=1.1, serong=.7, rona=.3),
    datar=dict(mata=.50, senyum=0., lebar=.72, alis=-.75, rona=.2, gkep=.03),
    cemas=dict(mata=1.2, ciut=.8, senyum=-1., lebar=1.15, mulut=.22, alis=.8, alis_m=1.3, rona=.3),
    sombong=dict(mata=.55, senyum=.9, lebar=.95, serong=1., alis=.2, alis_b=.9, rona=.5),
    sedih=dict(mata=.80, senyum=-1.2, lebar=.75, alis=.5, alis_m=1.7, rona=.55, gkep=.04),
    kesal=dict(mata=.72, senyum=-.8, lebar=.8, alis=-.7, alis_m=-1.25, rona=.9),
    sakit=dict(mata=0., tawa=.25, senyum=-.5, lebar=1.4, mulut=.75, alis=-.6, alis_m=.9, rona=1.),
    lelah=dict(mata=.34, senyum=-.4, lebar=.7, mulut=.12, alis=.1, alis_m=.9, rona=.25, gkep=.04),
    nikmat=dict(mata=0., tawa=.8, senyum=.8, lebar=.8, alis=.7, rona=.9))


def rasa(n, **k):
    """ekspresi + perubahan lain (tangan, badan)"""
    q = dict(tawa=0., serong=0., alis_b=0., alis_m=0., mulut=0., ciut=1., gkep=0.)
    q.update(MOOD[n])
    q.update(k)
    return pose(**q)


DIAM = dict(p=(0, 0, 0), hadap=0., rot=(0, 0, 0), pinggul=(0, 0, .80), condong=0., miring=0., putar=0., bungkuk=0.,
            kepala=(0, 0, 0), tk=(-.27, -.04, .74), tl=(.27, -.04, .74), sk=(-.6, .5, 0), sl=(.6, .5, 0),
            ak=(-.105, 0, 0), al=(.105, 0, 0), lk=(0, -1, 0), ll=(0, -1, 0), jk=0., jl=0.,
            ark=(0, 0, -1), arl=(0, 0, -1), alis=0., alis_m=0., mata=1., lihat=(0, 0), mulut=0., senyum=.35, lebar=1., bahu=0.,
            alis_b=0., tawa=0., serong=0., rona=.35, gepeng=0., gkep=0., jambul=0., ciut=1., jt_k=0., jt_l=0.)
# jt_k/jt_l: jari yang tetap lurus saat menggenggam: + telunjuk, - kelingking (0..1)
# alis_b: + alis kiri tokoh naik sendiri; tawa: mata melengkung; serong: mulut mencong; rona: pipi merah; gepeng/gkep: badan/kepala memendek (+) atau memanjang (-)
# jambul: ayunan rambut (derajat); ciut: besar pupil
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

    def tabung(s, P, R, acu=Vector((0, 1, 0)), n=14, cekung=False):
        """tabung dengan ujung membulat"""
        P, R = list(P), [r if isinstance(r, tuple) else (r, r) for r in R]
        t0, t1 = (P[0] - P[1]).normalized(), (P[-1] - P[-2]).normalized()
        r0, r1 = min(R[0]), min(R[-1])
        P = [P[0] + t0 * r0 * .55, P[0] + t0 * r0 * .4] + P + [P[-1] + t1 * r1 * .4, P[-1] + t1 * r1 * .55]
        k = lambda r, q: (r[0] * q, r[1] * q)
        R = [k(R[0], .35), k(R[0], .75)] + R + [k(R[-1], .75), k(R[-1], .35)]
        if cekung:       # ujung awal melengkung ke dalam (kelim baju), bukan membulat keluar
            P[0], P[1] = P[2] - t0 * .075, P[2] - t0 * .055
            R[0], R[1] = k(R[2], .62), k(R[2], .82)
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


def kulit_muka():
    """kulit wajah dengan rona pipi yang bisa diatur"""
    def f(s, b):
        c = s.koor()
        n1, n2 = s.bising(c, 7, 4), s.bising(c, 130, 3)
        w = s.campur(s.peta(n1, .3, .7), "#C07B50", "#CE8E62")
        x, y, z = s.xyz(c)
        dx = s.hit("DIVIDE", s.hit("SUBTRACT", s.hit("ABSOLUTE", x), .092), .040)
        dz = s.hit("DIVIDE", s.hit("ADD", z, .046), .030)
        d = s.hit("SQRT", s.hit("ADD", s.hit("POWER", s.hit("ABSOLUTE", dx), 2.), s.hit("POWER", s.hit("ABSOLUTE", dz), 2.)))
        k = s.hit("MULTIPLY", s.hit("MULTIPLY", s.peta(d, 1.15, .2), s.peta(y, -.03, -.06)), s.nilai("rona", .35))
        w = s.campur(k, w, "#E0402E")
        jx = s.hit("DIVIDE", s.hit("SUBTRACT", x, .098), .046)      # noda jelaga di pipi kiri tokoh
        jz = s.hit("DIVIDE", s.hit("ADD", z, .022), .026)
        jd = s.hit("ADD", s.hit("SQRT", s.hit("ADD", s.hit("POWER", s.hit("ABSOLUTE", jx), 2.), s.hit("POWER", s.hit("ABSOLUTE", jz), 2.))), s.hit("MULTIPLY", s.bising(c, 42, 4, .7), 1.1))
        jk = s.hit("MULTIPLY", s.hit("MULTIPLY", s.peta(jd, 1.65, 1.05), s.peta(y, -.02, -.05)), s.nilai("jelaga", 0.))
        s.isi(b.inputs["Base Color"], s.campur(s.hit("MULTIPLY", jk, .85), w, "#241C18"))
        s.isi(b.inputs["Roughness"], s.peta(n2, .3, .7, .42, .58))
        b.inputs["Specular IOR Level"].default_value = .4
        b.inputs["Subsurface Weight"].default_value = .25
        b.inputs["Subsurface Radius"].default_value = (1, .3, .15)
        b.inputs["Subsurface Scale"].default_value = .02
        s.isi(b.inputs["Normal"], s.timbul(n2, .10, .002))
    return bahan("kulit_muka", f)


def bola_mata(induk, p, r, iris="#4A2A16", datar=False, besar=1.):
    """bola mata: putih + iris + pupil + kornea mengilap (satu bahan berdasarkan arah)"""
    def f(s, b):
        c = s.koor()
        x, y, z = s.xyz(c)
        d = s.hit("SQRT", s.hit("ADD", s.hit("POWER", x, 2.), s.hit("POWER", z, 2.)))
        d = s.hit("DIVIDE", d, s.hit("MULTIPLY", s.nilai("pupil", besar), r))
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

    def __init__(s, nama="kamu", gaya="rapi", jelaga=0., baju="#E25A10", dua=None, ibu=False):
        """gaya rambut: rapi | acak (malam) | basah (disisir). ibu: sanggul, anting, daster"""
        s.gaya, s.ibu = "ibu" if ibu else gaya, ibu
        s.akar = kosong(nama)
        ku = s.kulit = kulit_()
        s.baju = Lunak("baju", kain("kaus" + baju, baju, 1, .3, dua, ibu), s.akar, .017, 9)
        s.celana = Lunak("celana", kain("celana", "#3A3E47", .8, .3), s.akar, .018, 7)
        s.btk = Lunak("kaki", ku, s.akar, .011, 6)
        s.tgn = {"k": Lunak("tangan_k", ku, s.akar, .0085, 5), "l": Lunak("tangan_l", ku, s.akar, .0085, 5)}
        s.leher = mesh("leher", [(0, 0, 0)] * 3, [(0, 1, 2)], ku, True, s.akar)
        s.kepala = kosong("kepala", s.akar)
        s._kepala()
        setel('kulit_muka', 'jelaga', jelaga)
        s.bot = {k: s._bot(k) for k in "kl"}
        s.alat = {}

    # ---------------------------------------------------------- kepala
    def _kepala(s):
        L = Lunak("muka", kulit_muka(), s.kepala, .0085, 14)
        L.bola((0, .012, .045), (.152, .156, .168), 28, 18)           # tengkorak
        L.bola((0, -.026, -.050), (.138, .114, .108), 24, 14)         # rahang
        L.bola((0, -.070, -.122), (.060, .046, .034))                 # dagu
        for x in (-1, 1):
            L.bola((x * .078, -.082, -.052), (.056, .046, .048))      # pipi
            L.bola((x * .058, -.108, .100), (.060, .026, .018))       # tulang alis
            L.tabung([Vector((x * .148, .012, .035)), Vector((x * .172, .024, .030)), Vector((x * .158, .018, -.040))], [(.030, .014), (.036, .013), (.018, .013)])  # telinga
        L.tabung([Vector((0, -.140, -.002)), Vector((0, -.156, -.018)), Vector((0, -.168, -.030))], [.012, .017, .022])  # hidung
        o = s.muka = L.beku()
        s.bvh = BVHTree.FromPolygons([v.co.copy() for v in o.data.vertices], [tuple(p.vertices) for p in o.data.polygons])
        # telinga dalam
        # mata + kelopak
        s.mata, s.klp, s.tw, s.kl = [], [], [], []
        for x in (-.063, .063):
            g = kosong("rongga", s.kepala, (x, -.092, .036))
            r = .0585
            s.mata.append(bola_mata(g, (0, 0, 0), r, "#3A2013", besar=1.12))
            bola((.013, -.0560, -.017), .0045, pancar("kilat", "#FFFFFF", 2.5), g, 10, 6, "kilat")
            bola((-.018, -.0545, .020), .0095, pancar("kilat", "#FFFFFF", 2.5), g, 10, 6, "kilat")
            s.kl += [q for q in g.children if q.name.startswith('kilat')]
            s.tw.append(pipa([(.050 * u, -.0655 + .020 * u * u, .022 - .040 * u * u) for u in [i / 8 - 1 for i in range(17)]], [.0030 + .0045 * (1 - (i / 8 - 1) ** 2) for i in range(17)], polos('bulu', '#120D0B', .6), g, 'tawa', 8))
            s.bl = getattr(s, 'bl', [])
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
            bl = pipa([(.0585 * 1.075 * math.cos(math.pi * i / 12) * -1, -.0585 * 1.085 * math.sin(math.pi * i / 12), .001) for i in range(13)], [.0016 + .0030 * math.sin(math.pi * i / 12) for i in range(13)], polos("bulu", "#120D0B", .6), s.klp[-2][0], "bulumata", 6)
            s.bl.append(bl)
        # alis
        mb = polos("rambut", "#1A1412", .62 if s.gaya != "basah" else .22, tonjol=.7, sk=90)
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
                v.append(Vector((0, .014, .038)) + Vector((d.x * .158, d.y * .165, d.z * .180)))
                q = v[-1]
                batas = .160 + .010 * math.cos(q.x * 25) if q.y < -.075 else (.085 if q.y < -.03 else .050 if q.y < .035 else .02 if q.y < .075 else -.05)
                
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
        # jambul: berkas rambut di ubun-ubun yang berayun menyusul gerak kepala
        s.jbl = kosong("jambul", s.kepala, (0, -.030, .205))
        for i, (a, pj, r) in enumerate(((-34, .085, .017), (-12, .125, .021), (12, .105, .019), (36, .070, .015), (-2, .080, .018))):
            c, w = math.radians(a), Vector((0, -.01 if i < 4 else .03, 0))
            P = [w + Vector((math.sin(c) * pj * q, -.055 * q * q * (1 if i < 4 else -1), pj * math.cos(c) * (q - .28 * q * q))) for q in (0, .3, .6, .85, 1)]
            if s.gaya in ("rapi", "acak"):
                pipa(P, [r, r * .95, r * .7, r * .38, r * .06], mb, s.jbl, "jambul", 10)
        E_ = lambda t, p, k=1.: Vector((.158 * k * math.sin(t) * math.cos(p), .014 + .165 * k * math.sin(t) * math.sin(p), .038 + .180 * k * math.cos(t)))
        if s.gaya == "acak":          # helai mencuat ke segala arah
            Q = random.Random(11)
            for i in range(34):
                t_, p_ = Q.uniform(.15, 1.15), Q.uniform(-.4, 3.5) if i % 3 else Q.uniform(3.7, 5.7)
                a, n_ = E_(t_, p_, .985), (E_(t_, p_, 1.) - Vector((0, .014, .038))).normalized()
                sm = Vector((Q.uniform(-1, 1), Q.uniform(-1, .6), Q.uniform(-.6, .3)))
                pj, r = Q.uniform(.035, .068), Q.uniform(.013, .019)
                pipa([a + n_ * pj * (q - .35 * q * q) + sm * pj * .9 * q * q for q in (0, .3, .6, .85, 1)], [r, r * .95, r * .7, r * .38, r * .08], mb, s.kepala, "acak", 8)
        if s.gaya == "basah":         # belah samping, disisir rapat
            for i in range(15):
                y0 = -.118 + i * .017
                P = []
                for u in range(9):
                    x = -.055 + (.205 * u / 8 if i % 2 == 0 or True else 0)
                    x = min(x, .152)
                    d_ = 1 - (x / .162) ** 2 - ((y0 - .014) / .172) ** 2
                    P.append(Vector((x, y0 + .004 * math.sin(u), .042 + .188 * math.sqrt(max(.03, d_)))))
                pipa(P, [.006, .011, .012, .012, .012, .012, .011, .009, .003], mb, s.kepala, "sisir", 8)
        if s.ibu:
            bola((0, .045, .262), (.080, .072, .062), mb, s.kepala, 28, 16, "sanggul")
            for i in range(5):
                a = i * math.pi / 5
                pipa([(.081 * math.cos(b) * math.cos(a), .045 + .073 * math.cos(b) * math.sin(a), .262 + .063 * math.sin(b)) for b in [j * math.pi / 12 for j in range(13)]], .006, mb, s.kepala, "lilit", 8)
            pipa([(-.13, .03, .275), (0, .0, .270), (.13, .05, .255)], [.004, .006, .010], polos("tusuk", "#E8B83A", .25, 1.), s.kepala, "tusuk")
            for x in (-1, 1):          # rambut samping sampai rahang
                for j in range(4):
                    y = -.055 + j * .040
                    pipa([(x * (.135 + .008 * j), y, .13), (x * (.166 + .004 * j), y, .04), (x * (.170 + .002 * j), y + .004, -.05), (x * (.150), y + .012, -.125 - .008 * j)], [.020, .024, .020, .004], mb, s.kepala, "samping", 10)
            mk = polos("kacamata", "#5A2A6E", .25)
            for x in (-1, 1):
                pipa([(x * .068 + .062 * math.cos(a), -.158 + .018 * abs(math.cos(a)) * (1 if math.cos(a) * x > 0 else 0), .030 + .052 * math.sin(a)) for a in [i * 2 * math.pi / 28 for i in range(29)]], .0042, mk, s.kepala, "bingkai", 8)
                pipa([(x * .130, -.142, .036), (x * .170, -.05, .030)], .0038, mk, s.kepala, "gagang_k", 8)
            pipa([(-.008, -.158, .036), (0, -.162, .040), (.008, -.158, .036)], .004, mk, s.kepala, "jembatan", 8)
            for x in (-1, 1):
                bola((x * .168, .008, -.055), .013, polos("anting", "#E8B83A", .2, 1.), s.kepala, 14, 10, "anting")
        # mulut
        s.mlt = mesh("mulut", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("mulut_dalam", "#3A0F0E", .6), True, s.kepala)
        s.gigi = mesh("gigi", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("gigi", "#F4EFE4", .25, variasi=.03), True, s.kepala)
        s.lidah = mesh("lidah", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("lidah", "#C2504A", .4), True, s.kepala)
        s.bibir = mesh("bibir", [(0, 0, 0)] * 3, [(0, 1, 2)], polos("bibir", "#9C4F3C" if not s.ibu else "#C23A48", .42, variasi=.05), True, s.kepala)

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
        setel('mata#3A2013False', 'pupil', 1.12 * q['ciut'])
        setel('kulit_muka', 'rona', q['rona'])
        s.jbl.rotation_euler = (math.radians(q['jambul'] * .5), math.radians(q['jambul']), 0)
        tt = q['tawa'] > .5
        for o in s.tw:
            o.hide_render = not tt
        for o in s.bl:
            o.hide_render = tt
        for o in s.kl:
            o.hide_render = tt or q['mata'] < .42
        for g, m in zip(s.mata, range(2)):
            lx, lz = q["lihat"]
            g.rotation_euler = (math.radians(-24 * lz), 0, math.radians(30 * lx))
        b = q["mata"]
        for k, atas in s.klp:
            # t=0 garis tengah; putar terhadap X: atas menutup saat b=0
            k.rotation_euler.x = math.radians((-4 + 44 * min(b, 1.45) * (1 - min(1, max(0, q['tawa'])))) if atas > 0 else (6 - 46 * min(b, 1.3) + 66 * q['tawa'])) * -1
        for o, x in s.alis:
            P, R_ = [], []
            for i in range(9):
                t = i / 8
                px = x * (.022 + .092 * t)
                pz = .106 + .022 * math.sin(math.pi * (.25 + .62 * t)) + .026 * q["alis"] + (.034 * q["alis_b"] if x > 0 else -.012 * q["alis_b"]) + q["alis_m"] * .030 * (1 - t * 1.7)
                P.append(Vector((px, s._muka_y(px, min(pz, .150)) - .010, pz)))
                R_.append((.0090 * (1 - .5 * t) + .001, .0155 * (1 - .72 * t * t) + .001))
            ganti(o, *selongsong(P, R_, 8, Vector((0, 1, 0))))
        w = .056 * q["lebar"]
        op, sm = max(0, q["mulut"]), q["senyum"]
        cz = -.088
        bl_ = max(0, min(1, (1 - q['lebar']) * 2.4)) * min(1, op)
        n = 14
        at, bw = [], []
        for i in range(n + 1):
            u = -1 + 2 * i / n
            lk = (1 - bl_) * (1 - abs(u) ** 2.4) + bl_ * math.sqrt(max(0, 1 - u * u))
            z = cz + sm * .026 * (abs(u) ** 1.8) - sm * .007 + q['serong'] * .016 * u
            ux = u * w + q['serong'] * .014
            at.append((ux, z + op * (.014 + .020 * bl_) * lk))
            bw.append((ux, z - op * (.052 - .012 * bl_) * lk))

        def tempel(pts, maju):
            return [Vector((x, s._muka_y(x, z) - maju, z)) for x, z in pts]
        A, B = tempel(at, .004), tempel(bw, .004)
        k, nb = n + 1, 8
        v = [q_ for j in range(nb + 1) for q_ in tempel([(a_[0], a_[1] + (b_[1] - a_[1]) * j / nb) for a_, b_ in zip(at, bw)], .0045)]
        ganti(s.mlt, v, [(j * k + i, (j + 1) * k + i, (j + 1) * k + i + 1, j * k + i + 1) for j in range(nb) for i in range(n)])
        ada = op > .12
        g = [(x * .9, z) for x, z in at[1:-1]]
        gb = [(x * .9, max(z - .010 * min(1, op * 1.5), zb)) for (x, z), (xb, zb) in zip(at[1:-1], bw[1:-1])]
        GA, GB = tempel(g, .0065), tempel(gb, .0065)
        ganti(s.gigi, GA + GB, [(i, i + n - 1, i + n, i + 1) for i in range(n - 2)])
        zb = min(z for _, z in bw)
        rl, tl = w * .58, .020 * min(1, op)
        lb = [(bw[7][0] + rl * u, zb + .004 + .010 * u * u) for u in [i / 5 - 1 for i in range(11)]]
        la = [(x, z + tl * math.sqrt(max(0, 1 - (i / 5 - 1) ** 2))) for i, (x, z) in enumerate(lb)]
        LA, LB = tempel(la, .0055), tempel(lb, .0055)
        ganti(s.lidah, LA + LB, [(i, i + n - 3, i + n - 2, i + 1) for i in range(n - 4)])
        s.gigi.hide_render, s.lidah.hide_render = not ada or bl_ > .5, not op > .35
        P = A + B[::-1][1:-1]
        P = P + [P[0], P[1]]
        ganti(s.bibir, *selongsong([p + Vector((0, .0025, 0)) for p in P], [.0046 + .0026 * (1 - abs(p.x) / (w + 1e-6)) for p in P], 7))

    # ---------------------------------------------------------- kaki + sandal jepit
    def _bot(s, k):
        g = kosong("kaki_" + k, s.akar)
        t = -1 if k == "k" else 1
        L = Lunak("telapak", s.kulit, g, .0085, 5)
        L.tabung([Vector((0, .02, .15)), Vector((0, .025, .08))], [.041, .044])
        L.tabung([Vector((0, .055, .052)), Vector((0, -.01, .058)), Vector((0, -.075, .044)), Vector((0, -.110, .038))], [(.036, .034), (.040, .036), (.046, .022), (.044, .016)], Vector((0, 0, 1)))
        for i in range(5):
            x = -t * (.034 - i * .0165)
            r = .0165 if i == 0 else .0118 - i * .0006
            L.tabung([Vector((x, -.110, .036)), Vector((x * 1.05, -.142 + i * .006, .034))], [r, r * .9])
        L.beku()
        ms, mt = polos("sandal", "#2F6FB0", .7), polos("tali_sandal", "#F0C23A", .5)
        v, f, n = [], [], 32
        for z in (0, .020):
            for i in range(n):
                a = 2 * math.pi * i / n
                x, y = math.cos(a), math.sin(a)
                v.append(((.052 + .008 * -y) * x, -.035 + .130 * y, z))
        f = [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)] + [tuple(range(n))[::-1], tuple(range(n, 2 * n))]
        mesh("sandal", v, f, ms, False, g)
        for x in (-1, 1):
            pipa([(-t * .022, -.118, .022), (-t * .020, -.112, .056), (x * .032, -.070, .068), (x * .052, -.020, .046), (x * .054, .005, .018)], .0065, mt, g, "tali", 8)
        return g

    # ---------------------------------------------------------- terapkan pose
    def atur(s, q):
        s.q = q
        s.akar.location = q["p"]
        gp = q["gepeng"]
        s.akar.scale = (1 + gp * .55, 1 + gp * .55, 1 - gp)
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
        B.tabung([T[0] + dn * .15, T[0] + dn * .10, T[0] + dn * .02, T[1], T[2], T[3], T[4]], [(.232, .192), (.222, .182), (.192, .156), (.152, .116), (.148, .110), (.150, .104), (.095, .080)], acu, 20, True)
        C = s.celana
        C.tabung([ph + M @ Vector((0, 0, -.06)), ph + M @ Vector((0, 0, .06))], [(.128, .098), (.126, .096)], M @ Vector((0, 1, 0)), 18)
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
            s._tangan(A, k, tanda, pg, (pg - sk).normalized(), Vector(q["ar" + k]), q["j" + k], q["jt_" + k])
            A.jadi()
            # kaki
            pa = Vector(q["a" + k]) + Vector((0, 0, 0))
            tl = pa + Vector((0, .02, .13))
            pi = ph + M @ Vector((tanda * .074, 0, -.045))
            lt, tm = ik(pi, tl, s.KA, s.KB, q["l" + k])
            P = lengan_halus(pi, lt, tm)
            n = len(P)
            m_ = int(n * .52)
            C.tabung(P[:m_], [campur(.090, .088, i / (m_ - 1)) for i in range(m_)], Vector((0, 1, 0)), 16)
            s.btk.tabung(P[m_ - 3:], [campur(.060, .040, (i / (n - m_ + 2)) ** .8) for i in range(n - m_ + 3)], Vector((0, 1, 0)), 14)
            g = s.bot[k]
            g.location = tm - Vector((0, .02, .13))
            g.rotation_euler = (math.radians(q.get("ujung_" + k, 0)), 0, math.radians(q.get("arah_" + k, tanda * 8)))
        B.jadi()
        C.jadi()
        s.btk.jadi()
        # leher & kepala
        a = T[5]
        ax = dada @ Vector((0, 0, 1))
        kp = a + ax * .235 + dada @ Vector((0, -.02, 0))
        ganti(s.leher, *selongsong([a - ax * .05, a + ax * .04, a + ax * .13], [.062, .056, .058], 18, acu))
        yaw, pit, rol = q["kepala"]
        s.kepala.location = kp
        R = dada.to_4x4() @ Euler((math.radians(-pit), math.radians(rol), math.radians(yaw)), "XYZ").to_matrix().to_4x4()
        s.kepala.rotation_euler = R.to_euler()
        gk = q['gkep']
        s.kepala.scale = (1.42 * (1 + gk * .6), 1.42 * (1 + gk * .6), 1.42 * (1 - gk))
        s._wajah(q)

    def _tangan(s, A, k, tanda, pg, lengan, arah, j, jt=0.):
        """telapak + 4 jari + jempol. arah = arah telapak; j = genggam"""
        d = (arah.normalized() * .75 + lengan * .25).normalized()
        sisi = Vector((0, -1, 0)) if abs(d.y) < .8 else Vector((0, 0, 1))      # arah jempol
        sisi = (sisi - d * sisi.dot(d)).normalized()
        tb = d.cross(sisi) * tanda                                             # punggung tangan -> telapak
        b_ = 1.28
        A.tabung([pg - d * .01, pg + d * .035 * b_, pg + d * .068 * b_], [(.034, .028), (.050, .029), (.048, .026)], tb)
        for i in range(4):
            o = (i - 1.5) * -.0238
            a = pg + d * .068 * b_ + sisi * o
            pj = (.062, .070, .065, .050)[i]
            P, arahj, p = [a], d.copy(), a
            for r in range(3):
                th = j * (1 - max(0, jt if i == 0 else -jt if i == 3 else 0)) * (1.25, 1.5, 1.0)[r] + .08
                ax = arahj.cross(tb).normalized()
                arahj = (Matrix.Rotation(th, 3, ax) @ arahj)
                p = p + arahj * pj * 1.2 / 3
                P.append(p)
            A.tabung(P, [.0165, .0158, .015, .0135], n=8)
        p = pg + d * .022 + sisi * .040
        u = (d * .75 + sisi * (.85 - .55 * j) + tb * (.25 + .5 * j)).normalized()
        A.tabung([p, p + u * .042, p + u * .042 + (u * .7 + d * .6 + tb * j * .6).normalized() * .042], [.021, .0185, .0155], n=8)

    def titik_tangan(s, k):
        """posisi dunia tengah genggaman"""
        bpy.context.view_layer.update()
        q = Vector(s.q["ar" + k]).normalized()
        return s.akar.matrix_world @ (s.ujung[k] + q * .065)

    def objek(s):
        return [o for o in s.akar.children_recursive if o.type == "MESH"]
