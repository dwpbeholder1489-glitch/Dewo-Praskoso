"""Alat dasar: bahan PBR prosedural, bentuk, instancing. Butuh `pip install bpy==5.3.1` (Python 3.13). Satuan meter."""
import bpy, math, random
import numpy as np
from mathutils import Vector, Matrix, Euler, noise

sc = None
_m = {}


def mulai():
    global sc
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _m.clear()
    random.seed(7)
    sc = bpy.context.scene
    return sc


def hexa(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (1,)


def campur(a, b, t):
    return a + (b - a) * t


def halus(a, b, x):
    t = min(1, max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


# ------------------------------------------------------------------ simpul bahan
class Simpul:
    """Pembungkus kecil agar pohon simpul bisa ditulis pendek."""

    def __init__(s, t):
        s.t, s.N, s.L = t, t.nodes, t.links

    def isi(s, sok, v):
        if hasattr(v, "node"):
            s.L.new(v, sok)
        elif isinstance(v, str):
            sok.default_value = hexa(v)
        else:
            sok.default_value = v

    def bising(s, vek, sk, det=4, kas=.6, dist=0):
        z = s.N.new("ShaderNodeTexNoise")
        z.inputs["Scale"].default_value, z.inputs["Detail"].default_value = sk, det
        z.inputs["Roughness"].default_value, z.inputs["Distortion"].default_value = kas, dist
        s.L.new(vek, z.inputs["Vector"])
        return z.outputs[0]

    def voronoi(s, vek, sk, keluar="Distance", fitur="F1"):
        z = s.N.new("ShaderNodeTexVoronoi")
        z.feature = fitur
        z.inputs["Scale"].default_value = sk
        s.L.new(vek, z.inputs["Vector"])
        return z.outputs[keluar]

    def peta(s, x, a, b, c=0., d=1., jenis="SMOOTHSTEP"):
        r = s.N.new("ShaderNodeMapRange")
        r.interpolation_type = jenis
        for k, v in (("Value", x), ("From Min", a), ("From Max", b), ("To Min", c), ("To Max", d)):
            s.isi(r.inputs[k], v)
        return r.outputs[0]

    def hit(s, op, a, b=0.):
        q = s.N.new("ShaderNodeMath")
        q.operation = op
        s.isi(q.inputs[0], a)
        s.isi(q.inputs[1], b)
        return q.outputs[0]

    def campur(s, f, a, b, jenis="MIX"):
        m = s.N.new("ShaderNodeMix")
        m.data_type, m.blend_type = "RGBA", jenis
        q = [i for i in m.inputs if i.type == "RGBA"]
        s.isi(m.inputs[0], f)
        s.isi(q[0], a)
        s.isi(q[1], b)
        return [i for i in m.outputs if i.type == "RGBA"][0]

    def skala(s, vek, v):
        m = s.N.new("ShaderNodeMapping")
        m.inputs["Scale"].default_value = v
        s.L.new(vek, m.inputs[0])
        return m.outputs[0]

    def timbul(s, h, kuat, jarak, normal=None):
        u = s.N.new("ShaderNodeBump")
        u.inputs["Strength"].default_value, u.inputs["Distance"].default_value = kuat, jarak
        s.L.new(h, u.inputs["Height"])
        if normal is not None:
            s.L.new(normal, u.inputs["Normal"])
        return u.outputs[0]

    def koor(s, k="Object"):
        return s.N.new("ShaderNodeTexCoord").outputs[k]

    def posisi(s):
        return s.N.new("ShaderNodeNewGeometry").outputs["Position"]

    def xyz(s, v):
        q = s.N.new("ShaderNodeSeparateXYZ")
        s.L.new(v, q.inputs[0])
        return q.outputs

    def nilai(s, nama, v=0.):
        n = s.N.new("ShaderNodeValue")
        n.name = nama
        n.outputs[0].default_value = v
        return n.outputs[0]


def bahan(n, buat):
    if n in _m:
        return _m[n]
    m = bpy.data.materials.new(n)
    m.use_nodes = True
    s = Simpul(m.node_tree)
    b = s.N["Principled BSDF"]
    buat(s, b)
    _m[n] = m
    return m


def setel(n, simpul, v):
    """mengubah simpul nilai di bahan (untuk animasi: basah, hanyut, dll.)"""
    if n in _m:
        _m[n].node_tree.nodes[simpul].outputs[0].default_value = v


def polos(n, warna, kasar=.5, logam=0, pancar=0, tonjol=.0, sk=40, sss=0, kilap=.5, variasi=.12):
    def f(s, b):
        c = s.koor()
        z = s.bising(c, sk * .15, 5)
        s.isi(b.inputs["Base Color"], s.campur(1., warna, s.campur(z, (1 - variasi,) * 3 + (1,), (1 + variasi,) * 3 + (1,)), "MULTIPLY"))
        s.isi(b.inputs["Roughness"], s.peta(s.bising(c, sk, 4), .3, .7, max(.02, kasar - .08), min(1, kasar + .08)))
        b.inputs["Metallic"].default_value = logam
        b.inputs["Specular IOR Level"].default_value = kilap
        if tonjol:
            s.isi(b.inputs["Normal"], s.timbul(s.bising(c, sk, 6), tonjol, .01))
        if pancar:
            b.inputs["Emission Color"].default_value = hexa(warna)
            b.inputs["Emission Strength"].default_value = pancar
        if sss:
            b.inputs["Subsurface Weight"].default_value = sss
            b.inputs["Subsurface Radius"].default_value = (1, .35, .2)
            b.inputs["Subsurface Scale"].default_value = .03
    return bahan(n, f)


def kayu(n, a="#8A5A33", b_="#5A3519", arah=(1, 1, 12), kasar=.62, sk=1.):
    """serat kayu; arah = sumbu yang dirapatkan TIDAK, nilai kecil = searah serat"""
    def f(s, b):
        o = s.N.new("ShaderNodeObjectInfo").outputs["Random"]
        ad = s.N.new("ShaderNodeVectorMath")
        s.L.new(s.koor(), ad.inputs[0])
        k = s.N.new("ShaderNodeCombineXYZ")
        s.isi(k.inputs[0], s.hit("MULTIPLY", o, 31.)), s.isi(k.inputs[1], s.hit("MULTIPLY", o, 17.)), s.isi(k.inputs[2], s.hit("MULTIPLY", o, 53.))
        s.L.new(k.outputs[0], ad.inputs[1])
        v = s.skala(ad.outputs[0], tuple(x * sk for x in arah))
        serat = s.bising(v, 5, 6, .65, 1.2)
        halus_ = s.bising(v, 22, 4, .7)
        w = s.campur(s.peta(serat, .32, .68), b_, a)
        w = s.campur(.6, w, s.campur(s.peta(halus_, .3, .7), "#8c8c8c", "#ffffff"), "MULTIPLY")
        w = s.campur(1., w, s.campur(o, "#c4b8ad", "#ffffff"), "MULTIPLY")
        s.isi(b.inputs["Base Color"], w)
        s.isi(b.inputs["Roughness"], s.peta(serat, .3, .7, kasar - .12, kasar + .15))
        s.isi(b.inputs["Normal"], s.timbul(halus_, .5, .006, s.timbul(serat, .5, .012)))
    return bahan(n, f)


def tanah(n, a="#7A5233", b_="#4A2F1C", strata=False):
    """tanah: butir, kerikil, lapisan (potongan bukit). Simpul `basah` 0..1 menggelapkan & mengilapkan dari atas."""
    def f(s, b):
        p = s.posisi()
        z = s.xyz(p)[2]
        besar, butir, pasir = s.bising(p, 1.1, 5), s.bising(p, 9, 6, .7), s.bising(p, 48, 4, .8)
        w = s.campur(s.peta(besar, .35, .65), b_, a)
        if strata:
            gel = s.hit("ADD", z, s.hit("MULTIPLY", s.bising(s.skala(p, (.35, .35, .1)), 1.4, 3), 1.3))
            for lo, hi, col in ((-1.2, -1.5, "#5B3B26"), (-2.1, -2.3, "#8B6A4A"), (-3., -3.3, "#4B3427")):
                w = s.campur(s.peta(gel, lo + .6, hi + .6), w, col)
            kr = s.voronoi(p, 5.5)
            acak = s.voronoi(p, 5.5, "Color")
            w = s.campur(s.hit("MULTIPLY", s.peta(kr, .24, .16), s.peta(s.xyz(acak)[0], .62, .68)), w, "#9C8E7E")
        w = s.campur(.75, w, s.campur(s.peta(butir, .3, .7), "#6e6a66", "#ffffff"), "MULTIPLY")
        w = s.campur(.5, w, s.campur(s.peta(pasir, .3, .7), "#777777", "#ffffff"), "MULTIPLY")
        bs = s.nilai("basah")
        s.isi(b.inputs["Base Color"], s.campur(bs, w, s.campur(1., w, "#a0968c", "MULTIPLY")))
        s.isi(b.inputs["Roughness"], s.hit("SUBTRACT", .95, s.hit("MULTIPLY", bs, s.peta(butir, .35, .65, .25, .7))))
        s.isi(b.inputs["Normal"], s.timbul(pasir, .5, .012, s.timbul(butir, .7, .05)))
    return bahan(n, f)


def bata(n, uv=True, a="#B4573A", b_="#8E3F2A", siar="#C9B9A3", lebar=.24, tinggi=.085):
    def f(s, b):
        c = s.koor("UV" if uv else "Object")
        br = s.N.new("ShaderNodeTexBrick")
        for k, v in (("Color1", hexa(a)), ("Color2", hexa(b_)), ("Mortar", hexa(siar)), ("Scale", 1), ("Brick Width", lebar), ("Row Height", tinggi), ("Mortar Size", .008), ("Mortar Smooth", .35), ("Bias", 0)):
            br.inputs[k].default_value = v
        d = s.N.new("ShaderNodeVectorMath")
        g = s.N.new("ShaderNodeVectorMath")
        g.operation = "SCALE"
        g.inputs["Scale"].default_value = .012
        nz = s.N.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = 14
        s.L.new(c, nz.inputs["Vector"])
        s.L.new(nz.outputs["Color"], g.inputs[0])
        s.L.new(c, d.inputs[0])
        s.L.new(g.outputs[0], d.inputs[1])
        s.L.new(d.outputs[0], br.inputs["Vector"])
        n1, n2 = s.bising(c, 5, 5), s.bising(c, 60, 5, .75)
        w = s.campur(.8, br.outputs["Color"], s.campur(s.peta(n1, .3, .7), "#8f8580", "#ffffff"), "MULTIPLY")
        w = s.campur(.5, w, s.campur(s.peta(n2, .3, .7), "#777777", "#ffffff"), "MULTIPLY")
        s.isi(b.inputs["Base Color"], w)
        s.isi(b.inputs["Roughness"], s.peta(n2, .3, .7, .6, .92))
        u = s.timbul(s.hit("SUBTRACT", 1., br.outputs["Fac"]), .9, .018)
        s.isi(b.inputs["Normal"], s.timbul(n2, .45, .008, u))
    return bahan(n, f)


def bata_satu():
    """bata satuan (pasak lengkung): warna acak per bata"""
    def f(s, b):
        c = s.koor()
        o = s.N.new("ShaderNodeObjectInfo").outputs["Random"]
        n2 = s.bising(c, 45, 5, .75)
        w = s.campur(o, "#8E3F2A", "#C2674A")
        w = s.campur(.6, w, s.campur(s.peta(n2, .3, .7), "#777777", "#ffffff"), "MULTIPLY")
        s.isi(b.inputs["Base Color"], w)
        b.inputs["Roughness"].default_value = .8
        s.isi(b.inputs["Normal"], s.timbul(n2, .5, .012))
    return bahan("bata_satu", f)


def kain(n, warna, sk=1., lipat=.0, dua=None, bunga=False):
    """kain: anyaman halus + lipatan lebar"""
    def f(s, b):
        c = s.koor()
        an = s.bising(s.skala(c, (1, 1, 1)), 190 * sk, 2)
        lp = s.bising(s.skala(c, (1, 1, .45)), 5, 3, .5, .6)
        w = warna if not dua else s.campur(s.peta(s.hit("SINE", s.hit("MULTIPLY", s.xyz(c)[2], 46.)), -.1, .1), warna, dua)
        if bunga:      # daster: bercak bunga
            w = s.campur(s.peta(s.bising(c, 21, 1), .60, .63), warna, dua)
            w = s.campur(s.peta(s.bising(c, 21, 1), .70, .72), w, "#E2453A")
        s.isi(b.inputs["Base Color"], s.campur(.35, w, s.campur(an, "#9a9a9a", "#ffffff"), "MULTIPLY"))
        b.inputs["Roughness"].default_value = .88
        b.inputs["Sheen Weight"].default_value = .35
        b.inputs["Sheen Roughness"].default_value = .4
        u = s.timbul(lp, .5 + lipat, .035)
        s.isi(b.inputs["Normal"], s.timbul(an, .25, .003, u))
    return bahan(n, f)


def pancar(n, warna, kuat):
    def f(s, b):
        s.N.remove(b)
        e = s.N.new("ShaderNodeEmission")
        e.inputs[0].default_value = hexa(warna)
        kk = s.nilai("kuat", kuat)
        s.L.new(kk, e.inputs[1])
        s.L.new(e.outputs[0], s.N["Material Output"].inputs["Surface"])
    return bahan(n, f)


# ------------------------------------------------------------------ bentuk
KOL = [None]


def taruh(o, m=None):
    (KOL[0] or sc.collection).objects.link(o)
    if m:
        o.data.materials.append(m)
    return o


def kosong(n, induk=None, p=(0, 0, 0)):
    o = bpy.data.objects.new(n, None)
    taruh(o)
    o.parent, o.location = induk, p
    return o


def mesh(n, v, f, m=None, hal=True, induk=None):
    d = bpy.data.meshes.new(n)
    d.from_pydata([tuple(q) for q in v], [], f)
    d.update()
    if hal:
        d.polygons.foreach_set("use_smooth", [True] * len(d.polygons))
    o = taruh(bpy.data.objects.new(n, d), m)
    o.parent = induk
    return o


def balok(p, u, m, tumpul=.012, rot=(0, 0, 0), induk=None, n="balok"):
    """p = tengah, u = ukuran"""
    a, b, c = (x / 2 for x in u)
    v = [(i * a, j * b, k * c) for k in (-1, 1) for j in (-1, 1) for i in (-1, 1)]
    o = mesh(n, v, [(2, 3, 1, 0), (4, 5, 7, 6), (0, 1, 5, 4), (3, 2, 6, 7), (1, 3, 7, 5), (2, 0, 4, 6)], m, False, induk)
    o.location, o.rotation_euler = p, rot
    if tumpul:
        q = o.modifiers.new("t", "BEVEL")
        q.width, q.segments = tumpul, 3
        o.data.polygons.foreach_set("use_smooth", [True] * 6)
        q.harden_normals = True
    return o


def putar(prof, m, n=32, p=(0, 0, 0), rot=(0, 0, 0), induk=None, nama="putar", tajam=.7):
    """profil [(r, z)] diputar terhadap z"""
    v = [(r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), h) for r, h in prof for i in range(n)]
    f = [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for k in range(len(prof) - 1) for i in range(n)]
    o = mesh(nama, v, f + [tuple(range(n))[::-1], tuple(range((len(prof) - 1) * n, len(prof) * n))], m, True, induk)
    o.data.set_sharp_from_angle(angle=tajam)
    o.location, o.rotation_euler = p, rot
    return o


def bola(p, r, m, induk=None, n=24, n2=14, nama="bola", rot=(0, 0, 0)):
    r = (r,) * 3 if isinstance(r, (int, float)) else r
    v = [(0, 0, r[2])]
    for j in range(1, n2):
        t = math.pi * j / n2
        v += [(r[0] * math.sin(t) * math.cos(2 * math.pi * i / n), r[1] * math.sin(t) * math.sin(2 * math.pi * i / n), r[2] * math.cos(t)) for i in range(n)]
    v.append((0, 0, -r[2]))
    f = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]
    f += [(1 + j * n + i, 1 + (j + 1) * n + i, 1 + (j + 1) * n + (i + 1) % n, 1 + j * n + (i + 1) % n) for j in range(n2 - 2) for i in range(n)]
    f += [(1 + (n2 - 2) * n + i, len(v) - 1, 1 + (n2 - 2) * n + (i + 1) % n) for i in range(n)]
    o = mesh(nama, v, f, m, True, induk)
    o.location, o.rotation_euler = p, rot
    return o


def pipa(pts, r, m, induk=None, nama="pipa", n=10):
    """pipa/kabel melewati titik-titik; r angka atau daftar"""
    v, f = selongsong([Vector(p) for p in pts], r if isinstance(r, (list, tuple)) else [r] * len(pts), n)
    return mesh(nama, v, f, m, True, induk)


def selongsong(P, R, n=14, acu=Vector((0, 1, 0)), sudut0=0.):
    """tabung tertutup lewat titik P; R = jari-jari atau (rx, ry). rx searah `samping`, ry searah acuan."""
    v, f = [], []
    K = len(P)
    for k in range(K):
        t = (P[min(k + 1, K - 1)] - P[max(k - 1, 0)]).normalized()
        s = acu.cross(t)
        s = s.normalized() if s.length > 1e-4 else Vector((1, 0, 0))
        u = t.cross(s).normalized()
        r = R[k] if isinstance(R[k], (tuple, list)) else (R[k], R[k])
        for i in range(n):
            a = 2 * math.pi * i / n + sudut0
            v.append(P[k] + s * (math.cos(a) * r[0]) + u * (math.sin(a) * r[1]))
    f = [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for k in range(K - 1) for i in range(n)]
    f += [tuple(range(n))[::-1], tuple(range((K - 1) * n, K * n))]
    return v, f


def batu(n, r, m, seed=0, kasar=.35, induk=None):
    o = bola((0, 0, 0), r, m, induk, 16, 10, n)
    for q in o.data.vertices:
        q.co *= 1 + kasar * noise.noise(q.co / max(r if isinstance(r, float) else r[0], .01) * 1.1 + Vector((seed * 7.3, 0, 0)))
    return o


def lampu(jenis, p, watt, warna, uk=1., ke=None, induk=None, nama="lampu"):
    l = bpy.data.lights.new(nama, jenis)
    l.energy, l.color = watt, hexa(warna)[:3]
    if jenis == "AREA":
        l.size = uk
    elif jenis == "SUN":
        l.angle = uk
    else:
        l.shadow_soft_size = uk
    o = taruh(bpy.data.objects.new(nama, l))
    o.parent, o.location = induk, p
    if ke is not None:
        o.rotation_euler = (Vector(ke) - Vector(p)).to_track_quat("-Z", "Y").to_euler()
    return o


# ------------------------------------------------------------------ instancing prosedural (Geometry Nodes)
def koleksi(n, objs):
    """kumpulan contoh yang disalin berkali-kali; tidak tampil sendiri"""
    k = bpy.data.collections.new(n)
    for o in objs:
        for c in list(o.users_collection):
            c.objects.unlink(o)
        k.objects.link(o)
    return k


def sebar(o, kol, rapat, sk=(.7, 1.3), miring=.35, seed=1, atr=None, tumbuh=None, tegak=.5):
    """Menyebar salinan `kol` di permukaan o. rapat = per m². atr = nama atribut titik (0..1) pengali rapat.
    tumbuh = nilai awal radius tumbuh (m) dari puncak bukit; diubah lewat o["tumbuh"] -> setel_tumbuh."""
    t = bpy.data.node_groups.new("sebar", "GeometryNodeTree")
    t.interface.new_socket("G", in_out="INPUT", socket_type="NodeSocketGeometry")
    t.interface.new_socket("G", in_out="OUTPUT", socket_type="NodeSocketGeometry")
    N, L = t.nodes, t.links
    gi, go = N.new("NodeGroupInput"), N.new("NodeGroupOutput")
    d = N.new("GeometryNodeDistributePointsOnFaces")
    d.inputs["Density"].default_value = rapat
    d.inputs["Seed"].default_value = seed
    if atr:
        a = N.new("GeometryNodeInputNamedAttribute")
        a.data_type = "FLOAT"
        a.inputs[0].default_value = atr
        k = N.new("ShaderNodeMath")
        k.operation = "MULTIPLY"
        k.inputs[1].default_value = rapat
        L.new(a.outputs[0], k.inputs[0])
        L.new(k.outputs[0], d.inputs["Density"])
    L.new(gi.outputs[0], d.inputs["Mesh"])
    ci = N.new("GeometryNodeCollectionInfo")
    ci.inputs["Collection"].default_value = kol
    ci.inputs["Separate Children"].default_value = True
    ci.inputs["Reset Children"].default_value = True
    i = N.new("GeometryNodeInstanceOnPoints")
    i.inputs["Pick Instance"].default_value = True
    L.new(d.outputs["Points"], i.inputs["Points"])
    L.new(ci.outputs[0], i.inputs["Instance"])

    def acak(jenis, a, b, sd):
        r = N.new("FunctionNodeRandomValue")
        r.data_type = jenis
        ins = [q for q in r.inputs if q.enabled and q.name in ("Min", "Max")]
        ins[0].default_value, ins[1].default_value = a, b
        next(q for q in r.inputs if q.name == "Seed").default_value = sd
        return next(q for q in r.outputs if q.enabled)
    al = N.new("FunctionNodeAlignRotationToVector")
    al.axis = "Z"
    al.inputs["Factor"].default_value = 1 - tegak
    L.new(d.outputs["Normal"], al.inputs["Vector"])
    ro = N.new("FunctionNodeRotateRotation")
    ro.rotation_space = "LOCAL"
    L.new(al.outputs[0], ro.inputs[0])
    e = N.new("FunctionNodeEulerToRotation")
    L.new(acak("FLOAT_VECTOR", (-miring, -miring, 0), (miring, miring, 6.283), seed + 3), e.inputs[0])
    L.new(e.outputs[0], ro.inputs[1])
    L.new(ro.outputs[0], i.inputs["Rotation"])
    s = acak("FLOAT", sk[0], sk[1], seed + 5)
    if tumbuh is not None:
        ps = N.new("GeometryNodeInputPosition")
        jr = N.new("ShaderNodeVectorMath")
        jr.operation = "DISTANCE"
        jr.inputs[1].default_value = (0, 2.5, 4.4)
        nz = N.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = 1.2
        L.new(ps.outputs[0], jr.inputs[0])
        L.new(ps.outputs[0], nz.inputs["Vector"])
        w = N.new("ShaderNodeValue")
        w.name = "tumbuh"
        w.outputs[0].default_value = tumbuh
        k1 = N.new("ShaderNodeMath")       # radius + bising - jarak
        k1.operation = "SUBTRACT"
        L.new(w.outputs[0], k1.inputs[0])
        L.new(jr.outputs["Value"], k1.inputs[1])
        k2 = N.new("ShaderNodeMath")
        k2.operation = "MULTIPLY_ADD"
        k2.inputs[1].default_value = 2.5
        L.new(nz.outputs[0], k2.inputs[0])
        L.new(k1.outputs[0], k2.inputs[2])
        mr = N.new("ShaderNodeMapRange")
        mr.inputs["From Max"].default_value = 1.4
        L.new(k2.outputs[0], mr.inputs["Value"])
        k3 = N.new("ShaderNodeMath")
        k3.operation = "MULTIPLY"
        L.new(mr.outputs[0], k3.inputs[0])
        L.new(s, k3.inputs[1])
        s = k3.outputs[0]
    L.new(s, i.inputs["Scale"])
    j = N.new("GeometryNodeJoinGeometry")
    L.new(i.outputs[0], j.inputs[0])
    L.new(gi.outputs[0], j.inputs[0])
    L.new(j.outputs[0], go.inputs[0])
    md = o.modifiers.new("sebar", "NODES")
    md.node_group = t
    return t


def atribut(o, nama, nilai):
    a = o.data.attributes.new(nama, "FLOAT", "POINT")
    a.data.foreach_set("value", nilai)
