"""Padang, bukit, langit, gunung, kolam. Bukit punya muka tegak di y=0 (rumah menghadap -Y)."""
from dasar import *
import dasar as D

H_BUKIT = 4.5


def kubah(x, y):
    r = (x / 6.0) ** 2 + ((y - 2.2) / 5.6) ** 2
    return H_BUKIT * max(0, 1 - r) ** 1.15 * (1 + .05 * noise.noise(Vector((x * .5, y * .5, 1)))) if r < 1 else 0


def dasar_z(x, y):
    j = max(0, math.hypot(x, y) - 9)
    return .10 * noise.noise(Vector((x * .22, y * .22, 0))) * min(1, j / 3 + .25) + min(1.6, j * .035) * (1 + noise.noise(Vector((x * .06, y * .06, 4))))


KOLAM = (1.15, -5.6, 1.75, 1.15)  # x, y, rx, ry


def di_kolam(x, y):
    kx, ky, rx, ry = KOLAM
    a = math.atan2(y - ky, x - kx)
    return math.hypot((x - kx) / rx, (y - ky) / ry) / (1 + .13 * math.sin(3 * a + 1) + .07 * math.sin(5 * a))


def tinggi(x, y, muka=True):
    """tinggi tanah. muka=True: bukit terpotong di y=0 (halaman di depannya)"""
    k = kubah(x, y)
    if muka and y < 0:
        k *= halus(2.1, 4.6, abs(x))
    z = dasar_z(x, y) * (1 if y < -2 or abs(x) > 3 else .3) + k
    q = di_kolam(x, y)
    if muka and q < 1.35:
        z -= .3 * halus(1.35, .75, q) if False else .3 * (1 - halus(.75, 1.3, q))
    return z


def rumput_contoh():
    """beberapa rumpun rumput, bunga, semanggi"""
    def g(s, b):
        u = s.xyz(s.koor("UV"))
        o = s.N.new("ShaderNodeObjectInfo").outputs["Random"]
        w = s.campur(s.peta(u[1], 0, 1), "#1F4A12", s.campur(o, "#6FA52E", "#A3C24A"))
        s.isi(b.inputs["Base Color"], w)
        b.inputs["Roughness"].default_value = .5
        b.inputs["Specular IOR Level"].default_value = .25
        b.inputs["Transmission Weight"].default_value = 0
        b.inputs["Subsurface Weight"].default_value = 0
        tr = s.N.new("ShaderNodeBsdfTranslucent")
        s.isi(tr.inputs[0], s.campur(1., w, "#e8ff9a", "MULTIPLY"))
        mx = s.N.new("ShaderNodeMixShader")
        mx.inputs[0].default_value = .35
        s.L.new(b.outputs[0], mx.inputs[1])
        s.L.new(tr.outputs[0], mx.inputs[2])
        s.L.new(mx.outputs[0], s.N["Material Output"].inputs["Surface"])
    mr = bahan("rumput", g)
    objs = []
    R = random.Random(5)
    for k in range(6):
        v, f, uv = [], [], []
        for _ in range(16):
            a, r = R.uniform(0, 6.28), R.uniform(0, .07)
            x0, y0, h, b_ = r * math.cos(a), r * math.sin(a), R.uniform(.10, .21), R.uniform(0, 6.28)
            ln, w = R.uniform(.03, .10), R.uniform(.005, .008)
            sx, sy = -math.sin(b_) * w, math.cos(b_) * w
            i = len(v)
            for q in range(4):
                t = q / 3
                cx, cy = x0 + math.cos(b_) * ln * t * t, y0 + math.sin(b_) * ln * t * t
                l = 1 - t ** 1.6 * .95
                v += [(cx - sx * l, cy - sy * l, h * t), (cx + sx * l, cy + sy * l, h * t)]
                uv += [(0, t), (1, t)]
            f += [(i + 2 * q, i + 2 * q + 1, i + 2 * q + 3, i + 2 * q + 2) for q in range(3)]
        o = mesh(f"rumpun{k}", v, f, mr)
        lu = o.data.uv_layers.new()
        for l in o.data.loops:
            lu.data[l.index].uv = uv[l.vertex_index]
        objs.append(o)
    return koleksi("rumput", objs)


def bunga_contoh():
    objs = []
    tangkai = polos("tangkai", "#4C7A22", .6)
    for k, w in enumerate(("#FFFFFF", "#FFD23F", "#F08BB4")):
        mk, mt = polos(f"kelopak{k}", w, .6, variasi=.05), polos("putik", "#F2A516", .7)
        v, f, mi = [], [], []
        hv, hf = selongsong([Vector((0, 0, 0)), Vector((.01, 0, .1)), Vector((0, 0, .2))], [.004] * 3, 5)
        v += hv
        f += hf
        mi += [0] * len(hf)
        for q in range(7):
            a = 2 * math.pi * q / 7
            c, s_ = math.cos(a), math.sin(a)
            i = len(v)
            v += [Vector((c * r - s_ * t, s_ * r + c * t, .2 + z)) for r, t, z in ((.006, 0, 0), (.028, -.012, .008), (.044, 0, .004), (.028, .012, .008))]
            f.append((i, i + 1, i + 2, i + 3))
            mi.append(1)
        bv, bf = selongsong([Vector((0, 0, .198)), Vector((0, 0, .212))], [.012, .007], 7)
        i = len(v)
        v += bv
        f += [tuple(x + i for x in q) for q in bf]
        mi += [2] * len(bf)
        o = mesh(f"bunga{k}", v, f)
        for m in (tangkai, mk, mt):
            o.data.materials.append(m)
        o.data.polygons.foreach_set("material_index", mi)
        objs.append(o)
    return koleksi("bunga", objs)


def kisi(xs, ys, fz, buang=None):
    v = [(x, y, fz(x, y)) for y in ys for x in xs]
    n = len(xs)
    f = []
    for j in range(len(ys) - 1):
        for i in range(n - 1):
            if buang and buang((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2):
                continue
            f.append((j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i))
    return v, f


def rentang(a, b, d):
    n = max(1, round((b - a) / d))
    return [a + (b - a) * i / n for i in range(n + 1)]


def tanah_atas(nama, y0, y1, muka=True, rapat=230, tumbuh=None, gundul=None, jalan=True, bunga=True, fz=None):
    """permukaan bukit + padang dengan rumput. gundul(x, y) -> 0..1 pengurang rumput"""
    xs = rentang(-14, -6, .5) + rentang(-6, 6, .15)[1:] + rentang(6, 14, .5)[1:]
    ys = rentang(y0, y1, .15)
    fz = fz or (lambda x, y: tinggi(x, y, muka))
    v, f = kisi(xs, ys, fz)
    o = mesh(nama, v, f, tanah("tanah"))
    a = []
    for x, y, z in v:
        r = 1.
        if muka and y < 0:
            r *= halus(1.02, 1.2, di_kolam(x, y))
            if jalan:
                r *= halus(.45, .85, abs(x + .35 * math.sin(y * .8) * (y < -1) + (.9 * halus(-3, -6, y) if y < -3 else 0))) if y > -9 else 1
        if gundul:
            r *= 1 - gundul(x, y)
        a.append(r)
    atribut(o, "rapat", a)
    sebar(o, D.RUMPUT, rapat, (.75, 1.35), .3, 1, "rapat", tumbuh)
    if bunga:
        sebar(o, D.BUNGA, 1.1, (.8, 1.3), .2, 9, "rapat", tumbuh)
    return o


def padang_jauh():
    """padang, bukit kecil, pohon jauh, gunung biru"""
    def g(s, b):
        p = s.posisi()
        n1, n2 = s.bising(p, .12, 4), s.bising(p, 3, 5, .7)
        w = s.campur(s.peta(n1, .35, .65), "#5C8A2B", "#8DB244")
        w = s.campur(.6, w, s.campur(n2, "#8a8a8a", "#ffffff"), "MULTIPLY")
        jauh = s.peta(s.xyz(p)[1], 25, 95)
        s.isi(b.inputs["Base Color"], s.campur(s.hit("MULTIPLY", jauh, .55), w, "#9CC0D8"))
        b.inputs["Roughness"].default_value = 1
        b.inputs["Specular IOR Level"].default_value = 0
    m = bahan("padang", g)
    xs, ys = rentang(-70, 70, 2.5), rentang(8.9, 100, 2.5)
    v, f = kisi(xs, ys, lambda x, y: dasar_z(x, y) - .05 + 2.2 * halus(12, 60, y) * (.5 + noise.noise(Vector((x * .035, y * .03, 2)))))
    mesh("padang", v, f, m)
    for sx in (-1, 1):
        xs = rentang(13.5, 60, 2) if sx > 0 else rentang(-60, -13.5, 2)
        v, f = kisi(xs, rentang(-14, 9, 1.5), lambda x, y: dasar_z(x, y) - .03)
        mesh("padang_sisi", v, f, m)
    for k, (jarak, tg, w, sd) in enumerate(((150, 30, "#7FA6C4", 3), (115, 19, "#7FA9A8", 8), (92, 9, "#86AE74", 5))):
        mg = polos(f"gunung{k}", w, 1, kilap=0, sk=.3)
        xs = rentang(-120, 120, 3)
        v, f = [], []
        for x in xs:
            h = tg * (.42 + .75 * abs(noise.noise(Vector((x * .018 + sd, sd, 0)))) + .22 * noise.noise(Vector((x * .07, sd, 1))) + (.35 if x > 0 and k == 0 else 0) * halus(5, 60, x))
            v += [(x, jarak, -4), (x, jarak + 14, max(1, h))]
        f = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(len(xs) - 1)]
        mesh(f"gunung{k}", v, f, mg)


def daun_contoh():
    objs = []
    R = random.Random(3)
    for k, w in enumerate(("#3F7A22", "#5C9430", "#7DAE3C")):
        def g(s, b, w=w):
            b.inputs["Base Color"].default_value = hexa(w)
            b.inputs["Roughness"].default_value = .45
            tr = s.N.new("ShaderNodeBsdfTranslucent")
            tr.inputs[0].default_value = hexa("#A9CC4A")
            mx = s.N.new("ShaderNodeMixShader")
            mx.inputs[0].default_value = .35
            s.L.new(b.outputs[0], mx.inputs[1])
            s.L.new(tr.outputs[0], mx.inputs[2])
            s.L.new(mx.outputs[0], s.N["Material Output"].inputs["Surface"])
        v = [(0, 0, 0), (.03, .035, .012), (.0, .04, 0), (-.03, .035, .012), (.022, .085, .006), (0, .09, -.006), (-.022, .085, .006), (0, .135, -.02)]
        o = mesh(f"daun{k}", v, [(0, 1, 2), (0, 2, 3), (1, 4, 5, 2), (2, 5, 6, 3), (4, 7, 5), (5, 7, 6)], bahan(f"daun{k}", g))
        objs.append(o)
    return koleksi("daun", objs)


def cabang_pohon(p, t=2.3, seed=1, daun=True, induk=None, rapat=950, besar=1.):
    """pohon prosedural: batang bercabang + daun disebar di gumpalan. Mengembalikan (batang, gumpalan, ujung)"""
    R = random.Random(seed)
    kl = kayu("kulit_kayu", "#6E5138", "#35241A", (9, 9, 1.2), .85)
    akar = kosong("pohon", induk, p)
    ujung = []

    def cabang(a, arah, pjg, r, tk):
        pts, rr, q, d = [a], [r], a.copy(), arah.copy()
        for i in range(5):
            d = (d + Vector((R.uniform(-.18, .18), R.uniform(-.18, .18), .06))).normalized()
            q = q + d * pjg / 5
            pts.append(q.copy())
            rr.append(r * (1 - .11 * (i + 1)))
        o = pipa(pts, rr, kl, akar, "batang", 9)
        if tk == 0:
            ujung.append(q)
            return
        for _ in range(3 if tk > 1 else 2):
            az, el = R.uniform(0, 6.28), R.uniform(.45, .95)
            s = d.cross(Vector((math.cos(az), math.sin(az), .3))).normalized()
            cabang(pts[R.choice((-1, -1, -2))], (d * math.cos(el) + s * math.sin(el) + Vector((0, 0, .15))).normalized(), pjg * R.uniform(.55, .75), rr[-1] * .8, tk - 1)
    cabang(Vector((0, 0, -.1)), Vector((.03, 0, 1)), t * .5, .075 * t / 2.3, 2)
    gump = []
    if daun:
        mk = bahan("tak_tampak", lambda s, b: (s.N.remove(b), s.L.new(s.N.new("ShaderNodeBsdfTransparent").outputs[0], s.N["Material Output"].inputs["Surface"])))
        for k, u in enumerate(ujung):
            g = batu(f"gumpal{k}", .36 * t / 2.3 * besar, mk, k, .5, akar)
            g.location = u
            sebar(g, D.DAUN, rapat, (.7, 1.25), 1.1, k, tegak=.3)
            g2 = batu(f"gumpald{k}", .22 * t / 2.3 * besar, mk, k + 50, .5, akar)
            g2.location = u
            sebar(g2, D.DAUN, rapat * .8, (.7, 1.25), 1.3, k + 90, tegak=.3)
            gump += [g, g2]
    return akar, gump, ujung


def langit(waktu="siang"):
    """langit gradasi + awan lembut; matahari. Mengembalikan lampu matahari"""
    W = {"siang": ("#2F7FE0", "#A9D8F8", "#FFFFFF", "#D3E3F0", 1.7, 6.2, "#FFF0DA", (-5, -9, 11), .02),
         "panas": ("#5B9BD8", "#FFE7B0", "#FFFFFF", "#FFE9C4", 1.15, 6.5, "#FFDFA3", (3, -8, 12), .01),
         "hujan": ("#66717F", "#A5AEB8", "#8B95A1", "#606A77", 1.5, 1.6, "#C9D6E6", (-4, -9, 11), .5),
         "senja": ("#35508F", "#FFB26B", "#FFC38A", "#C46A6E", 1.0, 4.8, "#FFA04F", (-8, -7, 3.2), .03),
         "malam": ("#070B18", "#141B33", "#1b2340", "#10162a", .25, .1, "#8FA6E0", (-4, -6, 9), .1)}[waktu]
    w = bpy.data.worlds.new("langit")
    sc_ = bpy.context.scene
    sc_.world = w
    w.use_nodes = True
    s = Simpul(w.node_tree)
    v = s.koor("Generated")
    x, y, z = s.xyz(v)
    dasar_ = s.campur(s.peta(z, 0, .5), W[1], W[0])
    k = s.N.new("ShaderNodeCombineXYZ")
    zz = s.hit("ADD", s.hit("MAXIMUM", z, 0.), .22)
    s.isi(k.inputs[0], s.hit("DIVIDE", x, zz)), s.isi(k.inputs[1], s.hit("DIVIDE", y, zz))
    aw = s.nilai("awan")
    s.isi(k.inputs[2], aw)
    a1, a2 = s.bising(k.outputs[0], 1.15, 7, .55), s.bising(k.outputs[0], 2.6, 6, .55)
    lo = .3 if waktu == "hujan" else .5
    f = s.hit("MULTIPLY", s.peta(a1, lo, lo + .17), s.peta(z, .01, .1))
    warna = s.campur(f, dasar_, s.campur(s.peta(a2, .38, .62), W[3], W[2]))
    bg = s.N["Background"] if "Background" in s.N else s.N.new("ShaderNodeBackground")
    s.L.new(warna, bg.inputs[0])
    bg.inputs[1].default_value = W[4]
    out = next((n for n in s.N if n.type == "OUTPUT_WORLD"), None) or s.N.new("ShaderNodeOutputWorld")
    s.L.new(bg.outputs[0], out.inputs[0])
    w.cycles.sampling_method = "MANUAL"
    w.cycles.sample_map_resolution = 256
    return lampu("SUN", W[7], W[5], W[6], W[8], (0, 1, .5), nama="matahari")


def kolam():
    """air: cermin datar sungguhan (pantulan dilacak sinar) + riak halus"""
    def g(s, b):
        p = s.posisi()
        b.inputs["Base Color"].default_value = hexa("#0E2B2E")
        b.inputs["Roughness"].default_value = .03
        b.inputs["Specular IOR Level"].default_value = 1.
        b.inputs["IOR"].default_value = 1.6
        g1 = s.nilai("waktu")
        ad = s.N.new("ShaderNodeVectorMath")
        k = s.N.new("ShaderNodeCombineXYZ")
        s.L.new(g1, k.inputs[2])
        s.L.new(p, ad.inputs[0]), s.L.new(k.outputs[0], ad.inputs[1])
        s.isi(b.inputs["Normal"], s.timbul(s.bising(s.skala(ad.outputs[0], (1, 2.4, 1)), 2.2, 2), .05, .05))
    m = bahan("air", g)
    kx, ky, rx, ry = KOLAM
    v, f = kisi(rentang(kx - rx * 1.5, kx + rx * 1.5, .3), rentang(ky - ry * 1.5, ky + ry * 1.5, .3), lambda x, y: -.12)
    o = mesh("air", v, f, m)
    mb = polos("batu_kali", "#8D8A84", .75, tonjol=.5, sk=12)
    R = random.Random(4)
    for i in range(26):
        a = R.uniform(0, 6.28)
        r = (1.08 + R.uniform(-.03, .1)) * (1 + .13 * math.sin(3 * a + 1) + .07 * math.sin(5 * a))
        q = batu(f"kali{i}", (R.uniform(.07, .17), R.uniform(.07, .15), R.uniform(.05, .1)), mb, i)
        q.location = (kx + rx * r * math.cos(a), ky + ry * r * math.sin(a), -.04)
        q.rotation_euler.z = a
    return o


def awal_alam(waktu="siang"):
    D.RUMPUT, D.BUNGA, D.DAUN = rumput_contoh(), bunga_contoh(), daun_contoh()
    padang_jauh()
    return langit(waktu)
