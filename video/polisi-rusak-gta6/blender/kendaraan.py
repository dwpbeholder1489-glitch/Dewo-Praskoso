"""Mobil bergaya asli (sedan patroli & coupe) dan bangunan gaya Miami. Bentuk umum dunia nyata, tanpa merek dan tanpa menyalin aset game mana pun."""
def lubangi(o, pemotong):
    for c in pemotong: b = o.modifiers.new("b", "BOOLEAN"); b.operation = "DIFFERENCE"; b.object = c; b.solver = "EXACT"
    bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); o.modifiers.clear(); o.data = me; [bpy.data.objects.remove(c) for c in pemotong]; return o
def profil(p, lebar, m, tumpul=.05, seg=4):
    """profil samping (x, z, faktor lebar) ditarik selebar mobil, sudut membulat"""
    n = len(p); o = mesh("bodi", [(x, s * lebar * w, z) for s in (-1, 1) for x, z, w in p], [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [((i + 1) % n, i, n + i, n + (i + 1) % n) for i in range(n)], m); q = o.modifiers.new("t", "BEVEL"); q.width = tumpul; q.segments = seg; q.limit_method = "ANGLE"; q.angle_limit = .35; return o
def tulis(teks, x, y, z, s, m, rot, tebal=.006):
    c = bpy.data.curves.new("tl", "FONT"); c.body = teks; c.size = s; c.align_x = "CENTER"; c.align_y = "CENTER"; c.extrude = tebal; c.offset = .008 * s; o = bpy.data.objects.new("tl", c); c.materials.append(m); (KOL or sc.collection).objects.link(o); o.location = (x, y, z); o.rotation_euler = rot; return o
def roda(x, y, r, l, gaya=5):
    s = -1 if y < 0 else 1; bn = mat("banm", "#17181C", .75, noda=.15); pr = mat("velg", "#C9CDD4", .25, .85, noda=.08); ge = mat("gelapr", "#0D0E12", .6)
    o = putar(x, y + l / 2, r, [(r * .55, 0), (r * .94, 0), (r, l * .12), (r, l * .88), (r * .94, l), (r * .55, l)], bn, 44); o.rotation_euler.x = math.pi / 2
    o = putar(x, y + l * .4, r, [(.001, 0), (r * .66, 0), (r * .66, l * .8), (.001, l * .8)], ge, 36); o.rotation_euler.x = math.pi / 2
    o = putar(x, y + s * l * .5 + .015, r, [(r * .56, 0), (r * .67, 0), (r * .67, .03), (r * .56, .03)], pr, 40); o.rotation_euler.x = math.pi / 2; o = putar(x, y + s * l * .5 + .02, r, [(.001, 0), (r * .16, 0), (r * .16, .04), (.001, .04)], pr, 20); o.rotation_euler.x = math.pi / 2
    for i in range(gaya): a = i / gaya * 6.283; batang([((x + math.cos(a) * r * .08, y + s * l * .5, r + math.sin(a) * r * .08), (x + math.cos(a) * r * .62, y + s * l * .48, r + math.sin(a) * r * .62))], r * .085, pr)
def mobil(nama, cat, jenis="sedan", polisi=False):
    """satuan asli meter, dikecilkan jadi panjang 1.55; depan = +x"""
    k = kumpul(nama); c = mat("cat" + cat, cat, .16, noda=.06, skala=3); hi = mat("hitamcat", "#101218", .18, noda=.05); kc = licin("kacamobil", "#0E1622", .04); ge = mat("gelapr", "#0D0E12", .6); kr = mat("krom", "#D8DCE2", .18, .9); lp = mat("lampudepan", "#FFF6DC", .15, pancar=2.4); lm = mat("lampubelakang", "#E01818", .2, pancar=1.2); W_ = .93; S_ = jenis == "sport"
    if S_: B = [(2.2, .3, .9), (2.3, .5, .9), (2.15, .64, .92), (1.1, .84, .95), (.7, .88, .95), (-1.3, .98, .97), (-2.1, 1.0, .92), (-2.25, .8, .93), (-2.2, .32, .93), (-1.9, .22, .95), (1.9, .2, .95)]; rr, xf, xb = .36, 1.38, -1.35; K = [(1.0, .86), (.1, 1.24), (-.55, 1.26), (-1.75, .99)]
    else: B = [(2.42, .34, .92), (2.52, .52, .92), (2.46, .82, .93), (2.3, .9, .93), (1.05, 1.03, .95), (-1.55, 1.07, .95), (-2.35, 1.03, .92), (-2.5, .84, .93), (-2.46, .36, .93), (-2.1, .24, .96), (2.1, .22, .96)]; rr, xf, xb = .36, 1.5, -1.45; K = [(1.12, 1.02), (.35, 1.5), (-1.0, 1.52), (-1.85, 1.05)]
    P = []
    for x in (xf, xb): o = putar(x, 1.2, rr, [(.001, 0), (rr + .075, 0), (rr + .075, 2.4), (.001, 2.4)], ge, 40); o.rotation_euler.x = math.pi / 2; P.append(o)
    b = profil([(x, z, w * W_) for x, z, w in B], 1, c, .07); lubangi(b, P); b.data.polygons.foreach_set("use_smooth", [False] * len(b.data.polygons)); balok(0, 0, .26, 4.0, 1.35, .5, ge, .02)
    # kabin: kaca gelap menerus, atap & pilar sewarna bodi
    (x0, z0), (x1, z1), (x2, z2), (x3, z3) = K; lb, la = W_ * .9, W_ * .7; v = [(x, s * w, z) for s in (-1, 1) for (x, z), w in zip(K, (lb, la, la, lb))]; g = mesh("kabin", v, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], kc); q = g.modifiers.new("t", "BEVEL"); q.width = .06; q.segments = 3
    ca = c; a = profil([(x1 + .1, z1 - .02, .98), (x1 - .05, z1 + .035, .95), (x2 + .05, z2 + .035, .95), (x2 - .1, z2 - .02, .98)], la * 1.03, ca, .03)
    for s in (-1, 1):
        batang([((x0, s * lb, z0), (x1, s * la, z1)), ((x3, s * lb, z3), (x2, s * la, z2))], .05, ca)
        if not S_: batang([((-.28, s * lb * 1.0, z0 + .02), (-.3, s * la * 1.01, z1))], .045, hi)
        if not S_: batang([((-1.12, s * lb * 1.0, z0 + .02), (-1.02, s * la * 1.01, z2))], .05, ca)
        for x in ((.92, -.3, -1.12) if not S_ else (.75, -.75)): balok(x, s * W_ * .953, .4, .014, .02, .6, ge, 0)
        balok(-.1, s * W_ * .962, .33, 2.4, .02, .05, ge, 0); balok(.88, s * 1.0, z0 + .02, .16, .2, .14, ca if not polisi else hi, .04)
        for x in ((.02, -.82) if not S_ else (-.55,)): balok(x, s * W_ * .955, .82, .2, .03, .035, kr, .01)
        roda(xf, s * .8, rr, .25); roda(xb, s * .8, rr, .25)
        o = balok(B[2][0] - .02, s * .62, .62 if not S_ else .5, .12, .44, .17 if not S_ else .1, lp, .04); o.rotation_euler = (s * .1, 0, -s * .22); o = balok(-2.46 if not S_ else -2.2, s * .62, .76, .08, .46, .17, lm, .04); o.rotation_euler.z = s * .1
    if S_: balok(2.24, 0, .36, .1, 1.0, .14, ge, .03); balok(-2.0, 0, 1.17, .34, 1.75, .04, c, .015); [balok(-1.98, s * .6, 1.0, .1, .05, .18, c, .01) for s in (-1, 1)]; [balok(-.4, s * .3, .2, 4.3, .22, .001, ge, 0) for s in (-1, 1)]
    else: balok(2.47, 0, .56, .1, .78, .24, ge, .03); [balok(2.52, 0, .59 + i * .055, .03, .74, .014, kr, 0) for i in range(4)]; balok(2.5, 0, .32, .14, 1.7, .16, ge, .05); balok(-2.5, 0, .36, .1, .5, .13, mat("pelat", "#EDEFF2", .4), .01)
    if polisi:
        for s in (-1, 1):  # pintu depan-belakang putih di bodi hitam
            balok(-.1, s * W_ * .948, .36, 2.0, .025, .64, mat("putihpol", "#F4F5F7", .2, noda=.08), .01); balok(-.3, s * W_ * .955, .4, .014, .03, .6, ge, 0); tulis("POLISI", .36, s * (W_ * .948 + .02), .64, .27, mat("hurufpol", "#12151C", .4), (math.pi / 2, 0, 0 if s < 0 else math.pi)); [balok(x, s * W_ * .965, .86, .2, .03, .035, ge, .01) for x in (.02, -.82)]
        bi, me = mat("sirb", "#1238FF", .15, pancar=2.6), mat("sirm", "#FF0A0A", .15, pancar=2.6); balok(-.3, 0, 1.56, .3, 1.24, .05, ge, .02)
        for i in range(8): y = (i - 3.5) * .15; balok(-.3, y, 1.61, .27, .14, .11, me if i > 3 else bi, .03)
        balok(-.3, 0, 1.61, .24, .1, .1, kr, .02)
        for y in (-.42, .42): balok(2.66, y, .26, .06, .07, .62, ge, .02)
        for z in (.34, .62, .82): o = balok(2.67, 0, z, .05, 1.0, .055, ge, .02)
        # rusak: kap terangkat miring, bemper lepas sebelah, asap lewat aksi
        if polisi != "baik":
            o = balok(1.72, 0, 1.0, 1.25, 1.5, .035, hi, .015); o.rotation_euler = (.05, -.17, .02); o = balok(2.6, .1, .2, .1, 1.75, .13, hi, .04); o.rotation_euler = (.13, 0, .05)
    akar = bpy.data.objects.new("akar" + nama, None); k.objects.link(akar)
    for o in list(k.objects):
        if o != akar and o.parent is None: o.parent = akar
    akar.scale = (.31,) * 3; selesai(k); return k
# ---------- kota gaya Miami ----------
NEON = lambda c: mat("neon" + c, c, .3, pancar=1.7)
def palem(x, y, h, benih=0, tajuk=.32):
    r = random.Random(benih); lx, ly = r.uniform(-.5, .5), r.uniform(-.2, .3); lengkung([(x, y, 0), (x + lx * .2, y + ly * .2, h * .4), (x + lx, y + ly, h)], .045 + h * .012, mat("batangpalem", "#9A7B5A", .85, noda=.4, skala=9, tonjol=.4)); m = licin("daunpalem", "#3E9A44", .5, .2); u = tajuk * h
    for i in range(15):  # pelepah: tulang melengkung + anak daun di dua sisi
        a = i / 15 * 6.283 + r.uniform(-.12, .12); L_ = u * r.uniform(1.0, 1.25); up = (.55, .3, .08)[i % 3]; ca, sa = math.cos(a), math.sin(a); V, F = [], []
        P = [(L_ * t, h + L_ * (up * 2 * t - (up * 1.1 + .75) * t * t)) for t in [q / 11 for q in range(12)]]
        for q, (d, z) in enumerate(P[1:], 1):
            t = q / 11; w = L_ * .3 * math.sin(math.pi * min(1, t * .8 + .12)); st = L_ / 11 * .55
            for s in (-1, 1): n = len(V); V += [(x + lx + ca * d, y + ly + sa * d, z), (x + lx + ca * (d + st), y + ly + sa * (d + st), z - st * .3), (x + lx + ca * (d + w * .75) - sa * s * w, y + ly + sa * (d + w * .75) + ca * s * w, z - w * .5)]; F.append((n, n + 1, n + 2))
        mesh("pelepah", V, F, m); lengkung([(x + lx + ca * d, y + ly + sa * d, z) for d, z in P], .012 * u, m)
    butiran([(x + lx + math.cos(i * 2.1) * .09, y + ly + math.sin(i * 2.1) * .09, h - .08, .055) for i in range(4)], mat("kelapa", "#6A4526", .7), 2)
def deco(x, y, w, d, n, cat, neon, teks=None):
    """hotel art deco: sudut membulat, sirip tengah, garis alis, lampu neon"""
    h = n * .62 + .5; m = mat("deco" + cat, cat, .6, noda=.1, skala=1.5); pt_ = mat("putihdeco", "#FFF9EF", .5, noda=.08); kc = licin("kacadeco", "#2F5F7E", .06); ny = mat("kacanyala2", "#FFE0A0", .4, pancar=1.8); ne = NEON(neon); yf = y - d / 2
    balok(x, y, 0, w, d, h, m, .16); balok(x, y, h, w * .96, d * .96, .1, pt_, .04)
    for k in range(n):
        z = .55 + k * .62; [balok(x + s * w * .32, yf - .05, z + .3, w * .34, .2, .045, pt_, .015) for s in (-1, 1)]; balok(x, yf + .02, z + .36, w * 1.012, d * .02, .02, ne if k == n - 1 else pt_, 0)
        for s in (-1, 1):
            for j in (-.09, .09): balok(x + s * w * .32 + j * w, yf - .006, z, w * .13, .03, .27, ny if random.random() < .45 else kc, .008)
        for q in range(int(d / .6)):
            for s in (-1, 1): balok(x + s * (w / 2 + .004), yf + .4 + q * .6, z, .03, .3, .27, ny if random.random() < .35 else kc, .008)
    balok(x, yf - .06, 0, w * .24, .22, h + .75, pt_, .05); [balok(x + s * w * .07, yf - .18, .5, .025, .03, h + .1, ne, .01) for s in (-1, 0, 1)]; balok(x, yf - .28, .42, w * .62, .55, .07, pt_, .03); balok(x, yf - .56, .44, w * .62, .02, .03, ne, .005); balok(x, yf - .18, 0, w * .16, .02, .38, ny, .01)
    if teks: tulis(teks, x, yf - .3, h + .55, w * .2, ne, (math.pi / 2, 0, 0), .02)
def menara_kaca(x, y, w, n, cat="#EAF3F6"):
    """apartemen pantai: lantai putih bergelombang, kaca biru"""
    kc = licin("kacatinggi", "#4C9CC0", .05); pt_ = mat("lantaiapt", cat, .5, noda=.05); balok(x, y, 0, w * .86, w * .86, n * .42, kc, .05)
    for k in range(n): g = .1 * math.sin(k * .55 + x); balok(x + g, y, .4 + k * .42, w * (1.0 + .05 * math.cos(k * .4)), w * 1.02, .07, pt_, .03)
    balok(x, y, n * .42 + .3, w * .5, w * .5, .5, pt_, .05)
WARNA_ = [("#F7A8B8", "#FF3E9A"), ("#9FE0D6", "#22E6D8"), ("#FFD58A", "#FF8A1E"), ("#B9C7F2", "#5A7BFF"), ("#FFC2A0", "#FF4A6A"), ("#C9EBC0", "#35F08A")]; NAMA_ = ["HOTEL", "OCEAN", "SUNSET", "PALMA", "FLAMINGO", "MARINA"]
tb = [mat("tbk%d" % k, c, .75, noda=.2, skala=1.5) for k, c in enumerate(("#F6E3BC", "#BFDDE6", "#F2C6B4"))]; gt = mat("genteng", "#C24A2C", .65, noda=.35, skala=5, tonjol=.2)
def genteng_(x, y, r, k, u=1.):
    balok(x, y, 0, 3.4 * u, 3 * u, 1.9 * u, tb[k % 3], .03).rotation_euler.z = r
    for s in (-1, 1): o = balok(x - s * math.sin(r) * 1.0 * u, y + s * math.cos(r) * .95 * u, 2.2 * u, 4.0 * u, 2.3 * u, .14, gt, .04); o.rotation_euler = (-s * .6, 0, r)
    for a in (-.9, .9): balok(x + a * u, y - 1.52 * u, .6 * u, .7 * u, .06, .8 * u, mat("jdk", "#5B7FA0", .2), .01)
def papan_nama(teks, x, y, z, w, h, dasar, huruf, ukuran, tiang=True):
    """papan bertiang menghadap kamera (-y)"""
    balok(x, y, z, w, .1, h, mat("pp" + dasar, dasar, .4, noda=.1), .04); balok(x, y + .01, z - .05, w + .1, .08, h + .1, mat("pptepi", "#FFF9EF", .5), .05); tulis(teks, x, y - .06, z + h / 2, ukuran, mat("hp" + huruf, huruf, .4), (math.pi / 2, 0, 0), .012)
    if tiang: [balok(x + s * w * .36, y + .06, 0, .09, .09, z, mat("tiangp", "#C9CDD4", .3, .7), .02) for s in (-1, 1)]
def daun_gerbang(nama, s):
    """satu daun gerbang papan, engsel di 0,0"""
    k = kumpul(nama); kd = [mat("kardus%d" % i, c, .85, noda=.4, skala=2, tonjol=.15) for i, c in enumerate(("#C99A62", "#B98850", "#D8AD76"))]
    for i in range(5): balok(-s * (.34 + i * .68), 0, .1, .655, .16, 4.3 + .1 * math.sin(i * 3), kd[i % 3], .015)
    for z in (.9, 3.5): balok(-s * 1.7, -.12, z, 3.4, .1, .3, kd[1], .01)
    o = balok(-s * 1.7, -.14, 2.1, 3.9, .08, .28, kd[1], .01); o.rotation_euler.y = s * .65; selesai(k); return k
