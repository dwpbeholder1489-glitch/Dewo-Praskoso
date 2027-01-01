"""Rumah di dalam bukit per tahap: gua -> atap kayu -> lengkung bata -> lapisan -> muka depan -> cerobong."""
from dasar import *
from alam import *

R_, S_ = 1.72, 1.0            # jari-jari lengkung, tinggi tumpuan
DALAM = 3.2


def profil(jenis, n=36):
    """garis tepi ruang (x, z) dari kiri bawah ke kanan bawah"""
    if jenis == "gua":
        return [(-1.45 * math.cos(math.pi * i / n) * (1 + .05 * noise.noise(Vector((i * .5, 3, 0)))), max(0, 1.95 * math.sin(math.pi * i / n) ** .72 * (1 + .07 * noise.noise(Vector((i * .6, 0, 0)))))) for i in range(n + 1)]
    if jenis == "datar":
        return [(-1.62, 0), (-1.62, 2.42), (1.62, 2.42), (1.62, 0)]
    r = R_ + (.24 if jenis == "lengkung_luar" else 0)
    return [(-r, 0)] + [(-r * math.cos(math.pi * i / n), S_ + r * math.sin(math.pi * i / n)) for i in range(n + 1)] + [(r, 0)]


def potongan(prof, bawah=-4.6):
    """muka irisan bukit di y=0 dengan lubang ruang"""
    from mathutils.geometry import tessellate_polygon
    xs = rentang(-9, 9, .2)
    luar = [Vector((x, bawah, 0)) for x in (-9, 9)][::-1]
    atas = [Vector((x, tinggi(x, .001, False), 0)) for x in xs]
    # satu poligon: luar menyusuri tanah, turun ke lantai lewat celah? -> pakai lubang
    lub = [Vector((x, z, 0)) for x, z in prof]
    p = atas + luar
    tri = tessellate_polygon([p, lub])
    semua = p + lub
    v = [(q.x, 0, q.y) for q in semua]
    o = mesh("potongan", v, [t for t in tri], tanah("tanah_potong", "#855A38", "#5A3A23", True), False)
    # pastikan normal menghadap kamera
    for q in o.data.polygons:
        if q.normal.y > 0:
            q.flip()
    # lapisan humus gelap di bawah rumput
    mh = tanah("humus", "#3A2618", "#24170E")
    v, f = [], []
    for i, x in enumerate(xs):
        z = tinggi(x, .001, False)
        t = .16 + .06 * noise.noise(Vector((x * 2, 0, 0)))
        v += [(x, -.012, z + .005), (x, -.012, z - t)]
        if i:
            f.append((2 * i - 2, 2 * i - 1, 2 * i + 1, 2 * i))
    mesh("humus", v, f, mh, False)
    return o


def batu_tanam(prof, seed=2, n=46):
    """batu & kerikil menonjol dari irisan"""
    R = random.Random(seed)
    mb = polos("batu_tanam", "#A08D78", .85, tonjol=.5, sk=14)
    from mathutils.geometry import intersect_point_tri_2d
    lx = max(x for x, z in prof) + .35
    lz = max(z for x, z in prof) + .4
    k = 0
    while k < n:
        x, z = R.uniform(-5, 5), R.uniform(-4, 3.6)
        if (abs(x) < lx and -.15 < z < lz) or z > tinggi(x, .01, False) - .3:
            continue
        r = R.uniform(.03, .12)
        o = batu(f"tanam{k}", (r * R.uniform(1, 1.5), r * .6, r), mb, k)
        o.location, o.rotation_euler.y = (x, 0, z), R.uniform(-.6, .6)
        k += 1


def ruang(prof, m, kasar=0, dalam=DALAM, lantai=None, belakang=None, nama="ruang"):
    """dinding dalam (disapu ke arah +Y), lantai, dinding belakang. UV dalam meter."""
    ys = rentang(0, dalam, .2)
    pj = [0]
    for a, b in zip(prof, prof[1:]):
        pj.append(pj[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    v, uv, f = [], [], []
    n = len(prof)
    for y in ys:
        for i, (x, z) in enumerate(prof):
            g = 1 + kasar * (noise.noise(Vector((x * 1.7, y * 1.7, z * 1.7))) + .5 * noise.noise(Vector((x * 5, y * 5, z * 5)))) if kasar and y > 0 else 1
            if kasar:
                g *= 1 - .28 * (y / dalam) ** 2
            v.append((x * g, y, max(0, z * g)))
            uv.append((pj[i], y))
    for j in range(len(ys) - 1):
        for i in range(n - 1):
            f.append((j * n + i, (j + 1) * n + i, (j + 1) * n + i + 1, j * n + i + 1))
    o = mesh(nama, v, f, m)
    lu = o.data.uv_layers.new()
    for l in o.data.loops:
        lu.data[l.index].uv = uv[l.vertex_index]
    # belakang
    k = (len(ys) - 1) * n
    b = mesh(nama + "_belakang", [v[k + i] for i in range(n)], [tuple(range(n))], belakang or m, False)
    lu = b.data.uv_layers.new()
    for l in b.data.loops:
        q = b.data.vertices[l.vertex_index].co
        lu.data[l.index].uv = (q.x, q.z)
    lt = lantai or m
    L = max(abs(x) for x, z in prof)
    v, f = kisi(rentang(-L, L, .15), rentang(0, dalam, .15), lambda x, y: (.03 * noise.noise(Vector((x * 3, y * 3, 0))) if kasar else 0))
    mesh(nama + "_lantai", v, f, lt)
    return o


def lantai_kayu():
    m = kayu("papan_lantai", "#9A6B40", "#6B4526", (9, 1, 9), .5)
    for i in range(13):
        w = 2 * R_ / 13
        balok((-R_ + w * (i + .5), DALAM / 2, .012), (w - .008, DALAM, .024), m, .004, n="papan")


def atap_datar(lendut=0.):
    """tiang, balok, papan atap. Mengembalikan fungsi ubah(lendut)"""
    m = kayu("kayu_tiang", "#A5764A", "#6D4527", (8, 8, 1), .7)
    mp = kayu("kayu_atap", "#B08152", "#74492A", (1, 8, 8), .7)
    b = []
    for y in (.12, 1.6, 3.0):
        for x in (-1.5, 1.5):
            b.append(balok((x, y, 1.12), (.17, .17, 2.24), m, .02, n="tiang"))
    papan = []
    for k, y in enumerate(rentang(.05, 3.05, .25)):
        xs = rentang(-1.68, 1.68, .14)
        v, f = [], []
        for x in xs:
            v += [(x, y - .115, 2.24), (x, y + .115, 2.24), (x, y + .115, 2.4), (x, y - .115, 2.4)]
        for i in range(len(xs) - 1):
            f += [(4 * i + j, 4 * i + (j + 1) % 4, 4 * i + 4 + (j + 1) % 4, 4 * i + 4 + j) for j in range(4)]
        f += [(3, 2, 1, 0), tuple(4 * (len(xs) - 1) + j for j in range(4))]
        o = mesh(f"papanatap{k}", v, f, mp, False)
        o["dasar"] = [q[2] for q in v]
        papan.append(o)

    def ubah(l):
        for o in papan:
            d = o["dasar"]
            for q, z in zip(o.data.vertices, d):
                q.co.z = z - l * max(0, 1 - (q.co.x / 1.62) ** 2) ** 1.2
            o.data.update()
    ubah(lendut)
    ubah.semua = b + papan
    return ubah


def lengkung(y0=-.02, tebal=.24, muncul=None):
    """pasak bata sungguhan mengelilingi bukaan. Mengembalikan daftar bata (urut kiri & kanan bawah -> atas)"""
    m = bata_satu()
    objs = []
    n = 27
    for i in range(n):
        a = math.pi * (i + .5) / n
        r = R_ + tebal / 2
        w = math.pi * r / n
        o = balok((-r * math.cos(a), y0 + .16, S_ + r * math.sin(a)), (w * .93, .36, tebal), m, .014, (0, -(math.pi / 2 - a), 0), n="pasak")
        o["urut"] = min(i, n - 1 - i) + 8
        objs.append(o)
    k = 8
    for i in range(k):
        for s in (-1, 1):
            o = balok((s * (R_ + .008 + tebal / 2), y0 + .16, S_ / k * (i + .5)), (tebal, .36, S_ / k * .92), m, .014, n="pasak")
            o["urut"] = i
            objs.append(o)
    balok_siar = mesh  # siar = cincin tipis di belakang bata
    ms = polos("siar", "#C9B9A3", .95, tonjol=.4, sk=60)
    a, b = profil("lengkung"), profil("lengkung_luar")
    v = [(x, y0 + .012, z) for x, z in a] + [(x, y0 + .012, z) for x, z in b]
    v = [(x * 1.004, y, S_ + (z - S_) * 1.004 if z > S_ else z) if k < len(a) else (x, y, z) for k, (x, y, z) in enumerate(v)]
    v += [(x, y0 + .35, z) for x, _, z in v[:len(a)]]
    q = len(a)
    sr = mesh("siar", v, [(i, i + 1, q + i + 1, q + i) for i in range(q - 1)] + [(i, i + 1, 2 * q + i + 1, 2 * q + i) for i in range(q - 1)], ms, False)
    return objs, sr


def pita(r0, r1, m, y=-.03, a0=0., a1=1., nama="pita", kaki=0.):
    """lapisan mengikuti lengkung (0..1 dari kiri ke kanan)"""
    n = 60
    v, f = [], []

    def titik(r):
        pjg = [(-r, kaki)] + [(-r * math.cos(math.pi * i / n), S_ + r * math.sin(math.pi * i / n)) for i in range(n + 1)] + [(r, kaki)]
        return pjg
    A, B = titik(r0), titik(r1)
    N_ = len(A)
    i0, i1 = int(a0 * (N_ - 1)), int(round(a1 * (N_ - 1)))
    for i in range(i0, i1 + 1):
        v += [(A[i][0], y, A[i][1]), (B[i][0], y, B[i][1]), (A[i][0], y + .12, A[i][1]), (B[i][0], y + .12, B[i][1])]
    for i in range(i1 - i0):
        a, b = 4 * i, 4 * i + 4
        f += [(a, b, b + 1, a + 1), (a + 1, b + 1, b + 3, a + 3), (a, a + 2, b + 2, b)]
    return mesh(nama, v, f, m, False) if f else None


def kerikil(muncul=1., r0=R_ + .30, r1=R_ + .52, seed=3):
    """kerikil di luar lapisan kedap: ratusan salinan dari 4 batu"""
    R = random.Random(seed)
    mk = [polos(f"kerikil{i}", w, .7, tonjol=.3, sk=20) for i, w in enumerate(("#B9B3A8", "#8F8B86", "#CFC4B0", "#77726C"))]
    contoh = [batu(f"kk{i}", (.052, .045, .04), mk[i], i, .3).data for i in range(4)]
    for i in range(4):
        bpy.data.objects.remove(bpy.data.objects[f"kk{i}"])
    objs = []
    pj_ = math.pi * (r0 + r1) / 2 + 2 * S_
    for i in range(1150):
        t = R.random()
        r = R.uniform(r0, r1)
        s = t * pj_
        if s < S_:
            x, z = -r, s
        elif s > pj_ - S_:
            x, z = r, pj_ - s
        else:
            a = (s - S_) / (pj_ - 2 * S_) * math.pi
            x, z = -r * math.cos(a), S_ + r * math.sin(a)
        o = bpy.data.objects.new("kerikil", R.choice(contoh))
        taruh(o)
        o.location, o.rotation_euler = (x, R.uniform(-.07, .0), z), (R.uniform(0, 6), R.uniform(0, 6), R.uniform(0, 6))
        o.scale = (R.uniform(.7, 1.25),) * 3
        o["t"], o["z"] = min(t, 1 - t) * 2, z
        objs.append(o)
    return objs


def pipa_buang():
    m = polos("pipa", "#D9772B", .35, variasi=.05)
    mg = polos("pipa_gelap", "#1a1410", .9)
    objs = []
    for s in (-1, 1):
        x = s * (R_ + .42)
        o = putar([(.10, -.16), (.13, -.16), (.13, .2), (.10, .2)], m, 28, (x, 0, -.13), (math.pi / 2, 0, 0))
        o2 = putar([(.098, -.10), (.098, .1)], mg, 24, (x, 0, -.13), (math.pi / 2, 0, 0))
        objs += [o, o2]
    return objs


def bank(prof=None, m=None):
    """muka tanah tegak bukit (tampak luar) dengan lubang bentuk prof"""
    m = m or tanah("tanah")
    xs = rentang(-4.8, 4.8, .1)
    v, f, a = [], [], []
    nz = 40
    lub = prof or []

    def dlm(x, z):
        if not lub or abs(x) > max(q[0] for q in lub):
            return False
        for (x0, z0), (x1, z1) in zip(lub, lub[1:]):
            if min(x0, x1) <= x <= max(x0, x1) and x1 != x0:
                return z < z0 + (z1 - z0) * (x - x0) / (x1 - x0)
        return False
    for x in xs:
        z0, z1 = tinggi(x, -.02) - .06, tinggi(x, .02)
        for j in range(nz + 1):
            t = j / nz
            z = z0 + (z1 - z0) * t
            g = .13 * noise.noise(Vector((x * 1.3, z * 1.3, 7))) + .05 * noise.noise(Vector((x * 4, z * 4, 7)))
            y = -.30 * (1 - t) - .02 + g * math.sin(math.pi * t) ** .5 + .05
            v.append((x, y, z))
            a.append(halus(.45, .95, t) if lub else 1.)
    n = nz + 1
    for i in range(len(xs) - 1):
        for j in range(nz):
            c = (Vector(v[i * n + j]) + Vector(v[(i + 1) * n + j + 1])) / 2
            if not dlm(c.x, c.z):
                f.append((i * n + j, (i + 1) * n + j, (i + 1) * n + j + 1, i * n + j + 1))
    o = mesh("bank", v, f, m)
    atribut(o, "rapat", a)
    return o


def bibir_gua(prof):
    """gumpalan tanah menutup tepi lubang"""
    m = tanah("tanah")
    R = random.Random(8)
    for k in range(70):
        i = R.randrange(len(prof) - 1)
        x, z = prof[i]
        r = R.uniform(.09, .2)
        o = batu(f"bibir{k}", (r, r * .9, r * .8), m, k, .5)
        o.location = (x * 1.05, -.16 + R.uniform(-.06, .06), z * 1.04)
        o.rotation_euler = (R.uniform(0, 3), R.uniform(0, 3), 0)


PINTU = (.52, 1.02, .80)      # x, z, r pintu bundar
JENDELA = (-1.02, 1.32, .40)


def muka_depan(pintu=True, warna="#E0A21B", jendela_nyala=.0):
    """dinding depan batu + kusen bundar + jendela + daun pintu. Mengembalikan poros pintu (Empty)"""
    from mathutils.geometry import tessellate_polygon
    r = R_ + .02
    luar = [Vector((x, z, 0)) for x, z in profil("lengkung")]
    lub = []
    for cx, cz, q in (PINTU, JENDELA):
        lub.append([Vector((cx + q * math.cos(2 * math.pi * i / 48), cz + q * math.sin(2 * math.pi * i / 48), 0)) for i in range(48)])
    tri = tessellate_polygon([luar] + lub)
    P = luar + lub[0] + lub[1]
    ob = []
    for y, balik in ((-.14, 1), (.10, -1)):
        o = mesh("dinding_depan", [(q.x, y, q.y) for q in P], tri, bata("bata_depan", False) if y > 0 else plester(), False)
        for q in o.data.polygons:
            if q.normal.y * balik > 0:
                q.flip()
        ob.append(o)
    kk = kayu("kusen", "#7A4A28", "#4A2A15", (4, 4, 4), .5)
    for cx, cz, q in (PINTU, JENDELA):
        cincin((cx, -.02, cz), q, q + .11, .34, kk)
    # jendela
    cx, cz, q = JENDELA
    balok((cx, -.05, cz), (.045, .05, 2 * q), kk, .008)
    balok((cx, -.05, cz), (2 * q, .05, .045), kk, .008)
    kaca = bahan("kaca", kaca_)
    piringan((cx, -.04, cz), q, kaca)
    objs = ob
    poros = None
    if pintu:
        poros = daun_pintu(warna)
    return poros


def plester():
    def f(s, b):
        c = s.koor()
        n1, n2 = s.bising(c, 2.4, 6), s.bising(c, 38, 6, .75)
        w = s.campur(s.peta(n1, .3, .7), "#D8C6A2", "#F0E4C8")
        s.isi(b.inputs["Base Color"], s.campur(.4, w, s.campur(n2, "#8a8a8a", "#ffffff"), "MULTIPLY"))
        b.inputs["Roughness"].default_value = .9
        s.isi(b.inputs["Normal"], s.timbul(n2, .5, .012, s.timbul(n1, .4, .05)))
    return bahan("plester", f)


def kaca_(s, b):
    s.N.remove(b)
    g = s.N.new("ShaderNodeBsdfGlossy")
    g.inputs["Roughness"].default_value = .03
    t = s.N.new("ShaderNodeBsdfTransparent")
    mx = s.N.new("ShaderNodeMixShader")
    emb = s.nilai("embun", .12)
    s.L.new(emb, mx.inputs[0])
    s.L.new(t.outputs[0], mx.inputs[1]), s.L.new(g.outputs[0], mx.inputs[2])
    s.L.new(mx.outputs[0], s.N["Material Output"].inputs["Surface"])


def piringan(p, r, m, induk=None, n=48):
    o = mesh("piringan", [(r * math.cos(2 * math.pi * i / n), 0, r * math.sin(2 * math.pi * i / n)) for i in range(n)], [tuple(range(n))], m, False, induk)
    o.location = p
    return o


def cincin(p, r0, r1, tebal, m, induk=None, n=56):
    v, f = [], []
    b = .018
    pr = [(r0, -tebal / 2 + b), (r0 + b, -tebal / 2), (r1 - b, -tebal / 2), (r1, -tebal / 2 + b), (r1, tebal / 2), (r0, tebal / 2)]
    for i in range(n):
        a = 2 * math.pi * i / n
        v += [(r * math.cos(a), y, r * math.sin(a)) for r, y in pr]
    k = len(pr)
    for i in range(n):
        j = (i + 1) % n
        f += [(i * k + q, j * k + q, j * k + (q + 1) % k, i * k + (q + 1) % k) for q in range(k)]
    o = mesh("cincin", v, f, m, True, induk)
    o.data.set_sharp_from_angle(angle=.9)
    o.location = p
    return o


def daun_pintu(warna="#E0A21B", engsel=True, induk=None, p=None):
    """pintu bundar dari papan tegak. Poros di sisi kanan bukaan (x = cx + r)."""
    cx, cz, r = PINTU
    r -= .012
    poros = kosong("poros_pintu", induk, p or (cx + r, -.10, cz))
    badan = kosong("badan_pintu", poros, (-r, 0, 0))
    m = kayu("cat_" + warna, warna, "#%02X%02X%02X" % tuple(int(int(warna[i:i + 2], 16) * .72) for i in (1, 3, 5)), (9, 9, 1), .45)
    n = 7
    w = 2 * r / n
    for i in range(n):
        x0, x1 = -r + w * i + .005, -r + w * (i + 1) - .005
        pts = [(x, math.sqrt(max(0, r * r - x * x))) for x in rentang(x0, x1, .03)]
        lingkar = pts + [(x, -z) for x, z in pts[::-1]]
        k = len(lingkar)
        v = [(x, y, z) for y in (-.035, .035) for x, z in lingkar]
        f = [tuple(range(k)), tuple(range(k, 2 * k))[::-1]] + [(q, q + k, (q + 1) % k + k, (q + 1) % k) for q in range(k)]
        o = mesh("papanpintu", v, f, m, False, badan)
        bpy.context.view_layer.objects.active = o
        q = o.modifiers.new("t", "BEVEL")
        q.width, q.segments, q.limit_method = .007, 2, "ANGLE"
        import bmesh
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(o.data)
        bm.free()
    mk = polos("kuningan", "#D9A441", .22, 1.)
    bola((0, -.085, 0), .05, mk, badan)
    putar([(.03, 0), (.045, .01), (.02, .03), (.02, .06)], mk, 20, (0, -.03, 0), (math.pi / 2, 0, 0), badan)
    if engsel:
        engsel_panjang(poros, r)
    poros["r"] = r
    return poros


def engsel_panjang(poros, r):
    mb = polos("besi", "#24262A", .42, .9, tonjol=.4, sk=50)
    g = kosong("engsel", poros)
    v = [(0, -.05, .045), (0, -.05, -.045), (-1.15 * r, -.05, -.03), (-1.32 * r, -.05, 0), (-1.15 * r, -.05, .03)]
    o = mesh("besi_engsel", v, [(0, 1, 2, 3, 4)], mb, False, g)
    q = o.modifiers.new("s", "SOLIDIFY")
    q.thickness, q.offset = .016, 0
    q = o.modifiers.new("t", "BEVEL")
    q.width, q.segments = .005, 2
    putar([(.03, -.09), (.03, .09)], mb, 18, (.012, -.05, 0), (0, 0, 0), g)
    for i in range(5):
        bola((-.12 - i * .2 * r / .79, -.062, 0), (.018, .012, .018), polos("besi_terang", "#6a6e75", .3, 1.), g, 12, 8)
    return g


def cerobong(tinggi_=2.6, dasar=None):
    """cerobong bata dari puncak lengkung sampai keluar rumput. x=.85"""
    m = bata("bata_cerobong", True)
    x, y = .95, .16
    z0 = dasar if dasar is not None else S_ + math.sqrt(R_ ** 2 - x * x) + .05
    z1 = z0 + tinggi_
    g = kosong("cerobong")
    a = .26
    v, f, uv = [], [], []
    sisi = [(-a, -a), (a, -a), (a, a), (-a, a)]
    for i in range(4):
        (x0, y0), (x1, y1) = sisi[i], sisi[(i + 1) % 4]
        k = len(v)
        v += [(x + x0, y + y0, z0), (x + x1, y + y1, z0), (x + x1, y + y1, z1), (x + x0, y + y0, z1)]
        uv += [(i * 2 * a, z0), ((i + 1) * 2 * a, z0), ((i + 1) * 2 * a, z1), (i * 2 * a, z1)]
        f.append((k, k + 1, k + 2, k + 3))
    o = mesh("cerobong", v, f, m, False, g)
    lu = o.data.uv_layers.new()
    for l in o.data.loops:
        lu.data[l.index].uv = uv[l.vertex_index]
    ms = polos("batu_topi", "#9B948A", .8, tonjol=.4)
    balok((x, y, z1 + .04), (.68, .68, .09), ms, .02, induk=g)
    putar([(.13, 0), (.16, 0), (.14, .28), (.11, .28)], polos("tembikar", "#B5623E", .8), 24, (x, y, z1 + .08), induk=g)
    g["atas"] = z1 + .4
    return g
