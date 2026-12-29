"""Motor khas jalanan Indonesia, digambar dari bentuk umum (tanpa merek, logo, atau nama model). Satuan meter, maju = +x, kiri = +y.
matic(warna, aksen) → objek induk. Dipakai lewat exec setelah dasar.py."""
import numpy as np; from mathutils import Matrix
def bagian(awal, nama):
    """menandai benda yang dibuat sejak `awal` (yang belum bertanda) sebagai bagian yang bisa bergerak"""
    for o in set(bpy.data.objects) - awal:
        if "bagian" not in o: o["bagian"] = nama
def _pch(x, X, Y):  # interpolasi mulus tanpa lonjakan (pchip)
    X, Y = np.array(X, float), np.array(Y, float); h = np.diff(X); d = np.diff(Y) / h; m = np.zeros(len(X)); m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(X) - 1): m[i] = 0 if d[i - 1] * d[i] <= 0 else 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i])
    i = np.clip(np.searchsorted(X, x) - 1, 0, len(h) - 1); t = (x - X[i]) / h[i]
    return (2*t**3-3*t**2+1)*Y[i] + (t**3-2*t**2+t)*h[i]*m[i] + (-2*t**3+3*t**2)*Y[i+1] + (t**3-t**2)*h[i]*m[i+1]
def cat_(n, w, lapisan, kasar=.2, lapis=1.):
    """Cat bodi; lapisan = [(nama atribut, warna, kasar)] digambar bila nilai atribut > 0 (tepinya tajam, tidak bergerigi)."""
    m = bpy.data.materials.new(n); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N["Principled BSDF"]; b.inputs["Coat Weight"].default_value = lapis; b.inputs["Coat Roughness"].default_value = .05
    c = N.new("ShaderNodeRGB"); c.outputs[0].default_value = hexa(w); c = c.outputs[0]; r = N.new("ShaderNodeValue"); r.outputs[0].default_value = kasar; r = r.outputs[0]
    e = None
    for a, w2, k2, *pj in lapisan:
        at = N.new("ShaderNodeAttribute"); at.attribute_name = a; g = N.new("ShaderNodeMath"); g.operation = "GREATER_THAN"; g.inputs[1].default_value = 0; L.new(at.outputs["Fac"], g.inputs[0])
        x = N.new("ShaderNodeMix"); x.data_type = "RGBA"; q = [u for u in x.inputs if u.type == "RGBA"]; L.new(g.outputs[0], x.inputs[0]); L.new(c, q[0]); q[1].default_value = hexa(w2); c = [u for u in x.outputs if u.type == "RGBA"][0]
        y = N.new("ShaderNodeMix"); L.new(g.outputs[0], y.inputs[0]); L.new(r, y.inputs[2]); y.inputs[3].default_value = k2; r = y.outputs[0]
        if pj: e = N.new("ShaderNodeMath"); e.operation = "MULTIPLY"; e.inputs[1].default_value = pj[0]; L.new(g.outputs[0], e.inputs[0]); b.inputs["Emission Color"].default_value = hexa(w2); L.new(e.outputs[0], b.inputs["Emission Strength"])
    L.new(c, b.inputs["Base Color"]); L.new(r, b.inputs["Roughness"]); return m
def sudut_(P, nv, tumpul):
    """penampang menyudut: P = titik (lebar, tinggi) sisi kiri dari bawah ke atas, -1..1; sudutnya ditumpulkan sedikit"""
    Q = np.array(P + [(-a, b) for a, b in P[::-1] if a > 1e-6], float); Q = np.vstack([Q, Q[:1]]); d = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; u = np.linspace(0, d[-1], nv, endpoint=False)
    X = np.c_[np.interp(u, d, Q[:, 0]), np.interp(u, d, Q[:, 1])]
    k = np.arange(-6, 7); w = np.exp(-.5 * (k / tumpul) ** 2); w /= w.sum(); return sum(np.roll(X, a, 0) * c for a, c in zip(k, w))
def kulit(T, bahan_, tegak=False, n=2.6, nu=150, nv=80, y=0., tajam=.6, P=None, tumpul=1.2, lurus=False, atribut=None):
    """Badan dari tabel [(s, bawah, atas, lebar)]; s = x (atau z bila tegak; bawah/atas = x belakang/depan).
    P = penampang menyudut, daftar titik atau fungsi(u 0..1); lurus = garis tabel lurus bersudut; atribut = {nama: fungsi(s, v 0..1, c -1..1)}."""
    T = np.array(T, float); s = np.linspace(T[0, 0], T[-1, 0], nu); V, F = [], []
    if lurus: w_ = np.exp(-.5 * (np.arange(-4, 5) / 1.6) ** 2); w_ /= w_.sum(); f = lambda k: np.convolve(np.pad(np.interp(s, T[:, 0], T[:, k]), 4, "edge"), w_, "valid")
    else: f = lambda k: _pch(s, T[:, 0], T[:, k])
    a, b, w = f(1), f(2), f(3); A = {k: [] for k in (atribut or {})}
    if P is None: t = 2 * math.pi * np.arange(nv) / nv; H_ = np.c_[np.sign(np.cos(t)) * abs(np.cos(t)) ** (2 / n), np.sign(np.sin(t)) * abs(np.sin(t)) ** (2 / n)]
    elif not callable(P): H_ = sudut_(P, nv, tumpul)
    for i in range(nu):
        if callable(P): H_ = sudut_(P(i / (nu - 1)), nv, tumpul)
        for c, q in H_:
            pq = (a[i] + b[i]) / 2 + (b[i] - a[i]) / 2 * q; V.append((pq, y + w[i] * c, s[i]) if tegak else (s[i], y + w[i] * c, pq))
            for k in A: A[k].append(float(atribut[k](s[i], .5 + .5 * q, c)))
    F = [(i*nv+j, i*nv+(j+1)%nv, (i+1)*nv+(j+1)%nv, (i+1)*nv+j) for i in range(nu - 1) for j in range(nv)] + [tuple(range(nv)), tuple(range((nu-1)*nv, nu*nv))]
    o = mesh("kulit", V, F, bahan_[0] if isinstance(bahan_, list) else bahan_, True)
    for k in A: o.data.attributes.new(k, "FLOAT", "POINT").data.foreach_set("value", A[k])
    import bmesh; bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.set_sharp_from_angle(angle=tajam); return o
def pipa(P, r, m, halus=True, tutup=True):
    c = bpy.data.curves.new("pp", "CURVE"); c.dimensions = "3D"; c.bevel_depth = r; c.bevel_resolution = 6; c.use_fill_caps = tutup; c.resolution_u = 14
    s = c.splines.new("BEZIER" if halus else "POLY")
    if halus:
        s.bezier_points.add(len(P) - 1)
        for b, p in zip(s.bezier_points, P): b.co = p; b.handle_left_type = b.handle_right_type = "AUTO"
    else:
        s.points.add(len(P) - 1)
        for b, p in zip(s.points, P): b.co = (*p, 1)
    return taruh(bpy.data.objects.new("pp", c), m)
def poros(x, y, z, prof, m, n=64, cincin=False):  # benda putar dengan sumbu y; prof [(jari, y)]; cincin = tanpa tutup
    o = putar(x, y, z, prof, m, n)
    if cincin:
        import bmesh; bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[f for f in bm.faces if len(f.verts) > 4], context="FACES_ONLY"); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.set_sharp_from_angle(angle=.7)
    o.rotation_euler.x = -math.pi / 2; return o
def pelat(garis, y, tebal, m, tumpul=.004):  # pelat datar di bidang xz
    k = len(garis); o = mesh("pl", [(a, y - tebal/2, b) for a, b in garis] + [(a, y + tebal/2, b) for a, b in garis], [tuple(range(k)), tuple(range(2*k-1, k-1, -1))] + [(i, i+k, (i+1)%k+k, (i+1)%k) for i in range(k)], m)
    q = o.modifiers.new("b", "BEVEL"); q.width = tumpul; q.segments = 3; q.limit_method = "ANGLE"; return o
def bahan_motor(warna, aksen):
    k = warna + aksen
    def cat(n, w, kasar=.22, lapis=1.):
        m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = hexa(w); b.inputs["Roughness"].default_value = kasar; b.inputs["Coat Weight"].default_value = lapis; b.inputs["Coat Roughness"].default_value = .06; return m
    def polos_(n, w, kasar, logam=0., pancar=0.):
        if n in _m: return _m[n]
        m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = hexa(w); b.inputs["Roughness"].default_value = kasar; b.inputs["Metallic"].default_value = logam
        if pancar: b.inputs["Emission Color"].default_value = hexa(w); b.inputs["Emission Strength"].default_value = pancar
        _m[n] = m; return m
    return dict(lampumerah2=polos_("lampumerah2", "#FF3B30", .2, 0, 2.4), alur=polos_("alur", "#050506", .9), cat=cat("cat" + k, warna), aksen=cat("aks" + k, aksen), hitam=cat("ctmhitam" + k, "#121318", .3), doff=polos_("doff", "#23252B", .62), karet=mat("karetban", "#191A1D", .82, noda=.35, skala=30, tonjol=.12), jok=mat("jok", "#1C1C20", .58, noda=.15, skala=160, tonjol=.22),
        krom=polos_("krom", "#D8DADF", .14, 1.), besi=polos_("besi", "#8B8F98", .38, 1.), mesin=mat("mesinabu", "#6E727A", .5, .75, noda=.3, skala=20, tonjol=.1), pelek=polos_("pelekh", "#1A1B20", .3, .5), lensa=polos_("lensa", "#0C0E14", .04), lampu=polos_("lampuputih", "#EAF4FF", .2, 0, 2.2), merah=polos_("lampumerah", "#D5141C", .12, 0, .5), sein=polos_("sein", "#FF8A12", .15, 0, .35), putih=polos_("platputih", "#F1F1EC", .45), kaca=polos_("kacaspion", "#BFD0DC", .03, 1.))
def roda(x, z, r, lebar, B, cakram, jari=6):
    awal = set(bpy.data.objects); h = lebar / 2
    poros(x, 0, z, [(r - .055, -h*.72), (r - .035, -h), (r - .016, -h*.92), (r - .004, -h*.62), (r, 0), (r - .004, h*.62), (r - .016, h*.92), (r - .035, h), (r - .055, h*.72), (r - .055, -h*.72)], B["karet"], 96, True)
    for i in range(40):  # alur ban: garis miring tipis menempel di tapak
        for q in (-1, 1): pipa([(x + (r - e_) * math.cos(a), q * y_, z + (r - e_) * math.sin(a)) for a, y_, e_ in ((2*math.pi*(i + .5*(q > 0))/40, h*.16, .0004), (2*math.pi*(i + .5*(q > 0) + .30)/40, h*.46, .0022), (2*math.pi*(i + .5*(q > 0) + .42)/40, h*.80, .0085))], .0017, B["alur"], False)
    R = r - .05; poros(x, 0, z, [(R - .022, -h*.6), (R, -h*.78), (R + .006, -h*.78), (R + .006, h*.78), (R, h*.78), (R - .022, h*.6), (R - .03, 0), (R - .022, -h*.6)], B["pelek"], 96, True)
    poros(x, 0, z, [(.001, -h*.8), (.034, -h*.8), (.04, -h*.4), (.04, h*.4), (.034, h*.8), (.001, h*.8)], B["pelek"], 40); poros(x, 0, z, [(.001, -h*1.35), (.012, -h*1.35), (.012, h*1.35), (.001, h*1.35)], B["krom"], 6)
    for i in range(jari):  # palang bercabang Y
        a = 2 * math.pi * i / jari; e = lambda t, q: (q * math.cos(a + t), q * math.sin(a + t)); M = R - .02
        for t in (-.24, .24): p = [e(-.16, .034), e(.16, .034), e(.10, M*.45), e(t + .07, M), e(t - .07, M), e(-.10, M*.45)]; o = pelat(p, 0, lebar * .42, B["pelek"], .005); o.location = (x, 0, z)
    if cakram:
        poros(x, -h - .012, z, [(.055, 0), (.095, 0), (.095, .004), (.055, .004), (.055, 0)], B["krom"], 72, True)
        for i in range(24): a = 2*math.pi*i/24; q = .068 + .008 * (i % 3); poros(x + q*math.cos(a), -h - .0135, z + q*math.sin(a), [(.001, 0), (.0035, 0), (.0035, .007), (.001, .007)], B["doff"], 10)
    bagian(awal, "roda_d" if x > 0 else "roda_b"); awal = set(bpy.data.objects)
    if cakram:
        pelat([(x - .10, z + .02), (x - .05, z + .02), (x - .045, z + .085), (x - .095, z + .095)], -h - .012, .04, B["besi"], .008); bagian(awal, "kemudi" if x > 0 else "badan")
def geser(awal, dx=0., dz=0.):  # memindah semua benda yang dibuat sejak `awal`
    for o in set(bpy.data.objects) - awal: o.matrix_world = Matrix.Translation((dx, 0, dz)) @ o.matrix_basis
def batok_(B, warna):
    PK = [(0, -1), (.70, -1), (1, -.30), (.74, .46), (.30, .90), (0, 1)]
    kulit([(.925, .24, .345, .060), (.955, .205, .398, .112), (.995, .182, .425, .150), (1.03, .178, .408, .158), (1.062, .19, .350, .118), (1.088, .215, .295, .055)], cat_("batok" + warna, warna, [("g1", "#17181D", .3)]), tegak=True, P=PK, nu=150, nv=150, tumpul=1.7, lurus=True, tajam=.45, atribut={"g1": lambda s, v, c: .40 - v})
    kulit([(.948, .33, .4035, .040), (.985, .33, .4335, .105), (1.012, .33, .4305, .138), (1.030, .33, .4125, .134)], B["lensa"], tegak=True, P=PK, nu=70, nv=120, lurus=True, tajam=.45)
    for s in (-1, 1):
        pipa([(.4335, 0, .968), (.4225, s*.040, .984), (.394, s*.082, 1.005), (.360, s*.116, 1.027)], .0050, B["lampu"], False); pipa([(.4385, 0, .990), (.4265, s*.036, 1.002), (.408, s*.064, 1.014)], .0032, B["lampu"], False)
def kemudi(B, warna, dx=0., dz=0., batok=True):
    awal = set(bpy.data.objects)
    if batok: batok_(B, warna)
    o = kulit([(-.07, -.03, .03, .05), (0, -.036, .036, .08), (.07, -.02, .02, .05)], B["lensa"], n=3, nu=40, nv=40); o.location = (.235, 0, 1.080); o.rotation_euler = (0, .45, 0); o.scale = (.62, .85, .5)
    # --- setang, grip, tuas, spion, kabel
    for s in (-1, 1):
        pipa([(.255, s*.10, 1.02), (.24, s*.20, 1.035), (.205, s*.335, 1.025)], .0105, B["besi"]); pipa([(.226, s*.245, 1.0335), (.2, s*.355, 1.0235)], .0165, B["karet"]); pipa([(.202, s*.35, 1.024), (.198, s*.366, 1.0225)], .0185, B["besi"])
        o = balok(.234, s*.222, 1.017, .045, .042, .036, B["hitam"], .01); pipa([(.262, s*.215, 1.032), (.285, s*.255, 1.028), (.262, s*.345, 1.018)], .0052, B["krom"])
        pipa([(.243, s*.185, 1.04), (.236, s*.205, 1.12), (.232, s*.262, 1.205)], .0052, B["hitam"])
        o = kulit([(-.063, -.012, .012, .014), (-.045, -.034, .034, .02), (0, -.043, .043, .022), (.045, -.036, .036, .02), (.063, -.012, .012, .012)], B["hitam"], n=2.6, nu=48, nv=48); o.location = (.236, s*.285, 1.235); o.rotation_euler = (0, .12, math.pi/2 + s*.12)
        o = kulit([(-.055, -.010, .010, .003), (-.04, -.029, .029, .004), (0, -.036, .036, .004), (.04, -.030, .030, .004), (.055, -.010, .010, .003)], B["kaca"], n=2.6, nu=40, nv=40); o.location = (.2165, s*.2825, 1.2325); o.rotation_euler = (0, .12, math.pi/2 + s*.12)
        pipa([(.265, s*.21, 1.02), (.33, s*.17, .98), (.36, s*.09, .90)], .0042, B["karet"])
    geser(awal, dx, dz); bagian(awal, "kemudi")
def matic(warna="#E8E9EC", aksen="#D5202B", nopol="B 1234 KG"):
    """matic kecil 110 cc: batang ramping, buritan naik, lampu di batok setang, dek rata, roda 14 inci"""
    awal = set(bpy.data.objects); B = bahan_motor(warna, aksen); XB, XD, Z = -.63, .625, .262
    roda(XB, Z, .262, .092, B, False); roda(XD, Z, .258, .08, B, True)
    # --- badan belakang menyudut: garis bodi naik ke buritan, sayatan aksen, celah panel, bawah hitam
    PB = lambda u: [(0, -1), (.52, -1), (.72, -.80), (1, .42 - .55 * u), (.86, .74 - .10 * u), (.80, 1), (0, 1)]
    g1 = lambda s, v, c: max(min(v - (.44 + .50 * (s + .55)), (.70 + .10 * (s + .16)) - v - .55 * max(0, -.45 - s) * .4, s + .86, -.14 - s - (v - .5) * .30), min(v - (.36 + .50 * (s + .55)), (.40 + .50 * (s + .55)) - v, s + .70, -.24 - s - (v - .5) * .30))
    kulit([(-.955, .722, .742, .006), (-.90, .672, .757, .050), (-.78, .605, .768, .100), (-.60, .520, .768, .134), (-.40, .445, .757, .154), (-.20, .385, .738, .150), (-.10, .362, .69, .126), (-.045, .352, .585, .108), (-.025, .35, .49, .095)],
          cat_("bodi" + warna + aksen, warna, [("g1", aksen, .2), ("g2", "#17181D", .3), ("g3", "#23252B", .55)]), P=PB, nu=260, nv=180, tumpul=1.7, atribut={"g1": g1, "g2": lambda s, v, c: .009 - abs(v - (.30 + .50 * (s + .55))) if -.86 < s < -.09 else -1, "g3": lambda s, v, c: (.17 + .30 * (s + .55)) - v})
    kulit([(-.60, .43, .50, .12), (-.4, .36, .50, .137), (-.2, .30, .46, .135), (-.02, .27, .40, .12)], B["doff"], n=3.4)  # rangka bawah jok
    # --- jok bertingkat + jahitan
    kulit([(-.765, .765, .79, .03), (-.73, .757, .822, .085), (-.60, .753, .846, .124), (-.45, .748, .838, .138), (-.36, .744, .805, .143), (-.22, .735, .785, .146), (-.10, .722, .775, .122), (-.02, .70, .752, .082), (.012, .70, .725, .03)], B["jok"], n=3.1, nu=170, nv=90)
    # --- dek + tekong depan
    kulit([(-.10, .268, .345, .12), (0, .258, .335, .150), (.16, .258, .335, .162), (.30, .27, .345, .155), (.36, .29, .37, .13)], cat_("dek" + warna, "#23252B", [("g1", warna, .2)], .6, 0), n=5, nv=140, atribut={"g1": lambda s, v, c: min(.74 - v, abs(c) - .80, s + .06)})
    for i in range(9): balok(.0 + i * .034, 0, .3345, .012, .24, .004, B["karet"], .002)
    # --- tameng menyudut: sayap depan warna, punggung hitam, garis aksen
    PT = lambda u: [(0, -1), (.80, -1), (.97, -.72), (1, -.38), (.62, .52), (.30, .86), (0, 1)]
    kulit([(.275, .32, .385, .062), (.36, .335, .440, .110), (.50, .335, .486, .172), (.655, .31, .505, .226), (.70, .30, .498, .222), (.80, .272, .448, .172), (.90, .243, .375, .112), (.945, .235, .335, .075)],
          cat_("tameng" + warna + aksen, warna, [("g1", aksen, .2), ("g2", "#17181D", .3), ("g3", "#23252B", .55)]), tegak=True, P=PT, nu=260, nv=200, tumpul=1.7, lurus=True, tajam=.45,
          atribut={"g1": lambda s, v, c: min(.030 - abs(abs(c) * .22 - (.075 + .62 * (s - .40))), .70 - s, v - .36) if s > .36 else -1, "g2": lambda s, v, c: min(.006 - abs(abs(c) * .22 - (.122 + .62 * (s - .40))), v - .32), "g3": lambda s, v, c: .33 - v})
    kulit([(.42, .40, .505, .035), (.50, .42, .548, .080), (.605, .42, .575, .098), (.66, .40, .545, .088), (.80, .36, .462, .030)], B["hitam"], tegak=True, P=[(0, -1), (1, -1), (1, -.1), (.42, .72), (0, 1)], nu=160, nv=100, lurus=True, tajam=.45)  # paruh
    for k in range(4): pelat([(.545 - k*.004, .505 + k*.018), (.557 - k*.004, .505 + k*.018), (.557 - k*.004, .512 + k*.018), (.545 - k*.004, .512 + k*.018)], 0, .10 + k*.012, B["doff"], .001)
    for s in (-1, 1):  # sein di tameng: lensa miring
        o = kulit([(-.075, -.006, .006, .004), (-.03, -.02, .02, .016), (.03, -.024, .024, .018), (.08, -.005, .005, .004)], B["sein"], n=2.2, nu=40, nv=32); o.location = (.452, s * .135, .715); o.rotation_euler = (0, -.75, s * -.98)
        o = kulit([(-.09, -.009, .009, .004), (-.03, -.028, .028, .016), (.03, -.032, .032, .018), (.095, -.007, .007, .004)], B["hitam"], n=2.2, nu=40, nv=32); o.location = (.448, s * .1345, .715); o.rotation_euler = (0, -.75, s * -.98)
    balok(.297, .06, .60, .01, .16, .10, B["hitam"], .02); poros(0, 0, 0, [(.001, 0), (.017, 0), (.017, .012), (.001, .012)], B["krom"], 24).matrix_world = Matrix.Translation((.262, -.085, .80)) @ Matrix.Rotation(math.pi/2, 4, "Z") @ Matrix.Rotation(math.pi/2, 4, "X")
    pipa([(.27, 0, .70), (.235, 0, .695), (.225, 0, .67), (.24, 0, .655)], .005, B["krom"])  # gantungan barang
    kemudi(B, warna)
    # --- garpu, spakbor depan
    garpu(B, XD, Z, .40, .19); spakbor(XD, Z, .292, 38, 166, .058, B["cat"])
    for s in (-1, 1): pelat([(.50, .50), (.60, .53), (.605, .42), (.565, .37), (.53, .41)], s*.064, .006, B["cat"])["bagian"] = "kemudi"
    # --- mesin: blok CVT kiri, silinder, kipas kanan
    pelat([(-.73, .235), (-.70, .33), (-.60, .365), (-.36, .345), (-.20, .335), (-.13, .285), (-.15, .215), (-.24, .175), (-.40, .18), (-.60, .175), (-.70, .19)], .118, .075, B["mesin"], .02); pelat([(-.70, .245), (-.67, .315), (-.59, .34), (-.36, .32), (-.21, .31), (-.165, .275), (-.18, .225), (-.25, .20), (-.60, .20), (-.68, .21)], .160, .02, B["doff"], .008)
    for x, z in ((-.68, .28), (-.60, .325), (-.45, .322), (-.30, .305), (-.19, .29), (-.19, .225), (-.33, .20), (-.52, .198), (-.65, .215)): poros(x, .168, z, [(.001, 0), (.0065, 0), (.0065, .006), (.001, .006)], B["krom"], 6)
    for i in range(5): pelat([(-.60 + i*.03, .23), (-.585 + i*.03, .29), (-.577 + i*.03, .29), (-.592 + i*.03, .23)], .172, .006, B["mesin"], .001)
    pipa([(-.24, .17, .265), (-.24, .195, .265), (-.36, .20, .255), (-.38, .225, .255)], .008, B["besi"])  # selahan
    pelat([(-.36, .20), (-.36, .36), (-.22, .38), (-.10, .33), (-.08, .23), (-.18, .18)], -.02, .17, B["mesin"], .02)
    for i in range(7): pelat([(-.10 + i*.017, .24 + i*.004), (-.10 + i*.017, .355 + i*.004), (-.093 + i*.017, .355 + i*.004), (-.093 + i*.017, .24 + i*.004)], 0, .15, B["besi"], .001)
    poros(-.27, -.125, .275, [(.001, 0), (.085, 0), (.092, .012), (.092, .04), (.001, .04)], B["doff"], 48); [pelat([(-.335, .222 + i*.02), (-.205, .222 + i*.02), (-.205, .230 + i*.02), (-.335, .230 + i*.02)], -.128, .008, B["mesin"], .001) for i in range(6)]
    # --- knalpot kanan
    pipa([(-.06, -.03, .25), (-.12, -.09, .185), (-.28, -.125, .185), (-.42, -.15, .235)], .016, B["besi"])
    o = kulit([(-.46, -.02, .02, .022), (-.43, -.045, .045, .042), (-.36, -.056, .056, .050), (0, -.058, .058, .052), (.05, -.05, .05, .046), (.065, -.022, .022, .022)], B["hitam"], n=2.4, nu=90, nv=60); o.location = (-.47, -.165, .275); o.rotation_euler = (0, .2, 0)
    o = kulit([(-.32, -.02, .02, .003), (-.28, -.045, .045, .006), (-.05, -.048, .048, .006), (0, -.02, .02, .003)], B["besi"], n=3, nu=60, nv=40); o.location = (-.50, -.218, .285); o.rotation_euler = (0, .2, 0)
    for i in range(6): o = balok(-.60 + i*.03, -.2245, .285 + i*-.006, .012, .003, .045, B["doff"], .001)
    o = poros(-.93, -.165, .368, [(.001, 0), (.012, 0), (.012, .006)], B["doff"], 20); o.rotation_euler = (0, -math.pi/2 + .2, 0)
    # --- sokbreker + pegas kiri
    A, C_ = Vector((-.655, .125, .335)), Vector((-.54, .118, .60)); pipa([A, C_], .011, B["krom"], False); pipa([A, A.lerp(C_, .35)], .017, B["hitam"], False)
    d = (C_ - A).normalized(); e1 = d.cross(Vector((0, 1, 0))).normalized(); e2 = d.cross(e1); pipa([A.lerp(C_, .16 + .74 * i / 150) + .026 * (math.cos(i*.4)*e1 + math.sin(i*.4)*e2) for i in range(151)], .0046, B["aksen"], False)
    # --- spakbor belakang, lampu, behel, plat
    V, F = [], []
    for i in range(31):
        a = math.radians(70 + 95 * i / 30); W = .055
        for j in range(9): t = -1 + j / 4; rr = .300 - .02 * abs(t) ** 3; V.append((XB + rr * math.cos(a), W * t, Z + rr * math.sin(a)))
    o = mesh("spb", V, [(i*9+j, i*9+j+1, (i+1)*9+j+1, (i+1)*9+j) for i in range(30) for j in range(8)], B["doff"], True); o.modifiers.new("t", "SOLIDIFY").thickness = .004
    kulit([(-1.015, .455, .475, .055), (-.985, .47, .55, .062), (-.93, .55, .66, .066), (-.86, .60, .70, .07), (-.76, .58, .68, .07)], B["doff"], n=3.2)  # ekor
    kulit([(-.985, .712, .728, .012), (-.955, .690, .744, .050), (-.90, .664, .757, .078), (-.85, .66, .752, .086)], B["merah"], P=[(0, -1), (.6, -1), (1, .15), (.8, 1), (0, 1)], nu=60, nv=80, lurus=True, tajam=.45)
    for s in (-1, 1): pipa([(-.989, 0, .713), (-.962, s*.040, .724), (-.905, s*.0775, .737)], .0032, B["lampumerah2"], False)
    for s in (-1, 1): o = kulit([(-.05, -.008, .008, .006), (0, -.017, .017, .014), (.04, -.012, .012, .01)], B["sein"], n=2.2, nu=30, nv=24); o.location = (-.925, s*.098, .665); o.rotation_euler = (0, 0, s*.5)
    pipa([(-.56, .118, .765), (-.70, .125, .80), (-.86, .095, .825), (-.905, 0, .832), (-.86, -.095, .825), (-.70, -.125, .80), (-.56, -.118, .765)], .0115, B["doff"])
    plat_nomor(B, -1.026, .542, nopol)
    # --- standar samping + pijakan belakang
    a_ = set(bpy.data.objects); pipa([(-.20, .13, .20), (-.10, .175, .10), (-.06, .20, .012)], .009, B["doff"]); balok(-.055, .205, .0, .05, .03, .008, B["doff"], .003); bagian(a_, "standar")
    for s in (-1, 1): balok(-.30, s*.185, .335, .10, .075, .022, B["karet"], .008)
    return akhiri(awal, "matic", XB, XD, Z, .40, .19)

def akhiri(awal, nama, XB, XD, Z, naik, mundur):
    """Menyusun rangka gerak: badan → kemudi (poros miring garpu) → roda depan; badan → roda belakang; standar samping sendiri."""
    baru = set(bpy.data.objects) - awal; bpy.context.view_layer.update(); K = {}
    def simpul(n, M, induk=None): e = bpy.data.objects.new(nama + "_" + n, None); sc.collection.objects.link(e); e.rotation_mode = "ZYX"; e.parent = induk; e.matrix_basis = M; K[n] = (e, (K[induk["n"]][1] if induk else Matrix()) @ M); e["n"] = n; return e
    a = simpul("badan", Matrix()); th = -math.atan2(mundur, naik); k = simpul("kemudi", Matrix.Translation((XD - mundur, 0, Z + naik)) @ Matrix.Rotation(th, 4, "Y"), a)
    simpul("roda_d", K["kemudi"][1].inverted() @ Matrix.Translation((XD, 0, Z)) @ Matrix(), k); simpul("roda_b", Matrix.Translation((XB, 0, Z)), a); simpul("standar", Matrix(), a)
    for o in baru: e, M = K[o.get("bagian", "badan")]; W = o.matrix_basis.copy(); o.parent = e; o.matrix_parent_inverse = M.inverted(); o.matrix_basis = W
    a["jari"] = Z; a["bagian_"] = [K[n][0].name for n in ("kemudi", "roda_d", "roda_b", "standar")]; K["roda_d"][0]["y0"] = K["roda_d"][0].rotation_euler.y; return a
def gerak(m, jarak=0., belok=0., miring=0., standar=False, frame=None):
    """jarak (m) memutar roda; belok (rad, + = kiri) memutar setang + garpu + roda depan; miring (rad, + = ke kiri) merebahkan badan. frame = simpan sebagai kunci animasi."""
    k, d, b, st = (bpy.data.objects[n] for n in m["bagian_"]); q = jarak / m["jari"]
    k.rotation_euler.z = belok; d.rotation_euler.y = d["y0"] + q; b.rotation_euler.y = q; m.rotation_euler.x = -miring
    for o in st.children: o.hide_render = not standar
    if frame is not None:
        for o in (k, d, b, m): o.keyframe_insert("rotation_euler", frame=frame)
def plat_nomor(B, x, z, nopol, miring=-.32):
    M = Matrix.Translation((x, 0, z)) @ Matrix.Rotation(miring, 4, "Y"); o = balok(0, 0, -.0425, .004, .20, .085, B["putih"], .002); o.matrix_world = M @ o.matrix_basis
    for q, u, h in ((nopol, .046, .010), ("12 · 29", .020, -.027)):
        t = bpy.data.curves.new("np", "FONT"); t.body = q; t.size = u; t.align_x = t.align_y = "CENTER"; t.extrude = .0008; t.offset = .0008; o = taruh(bpy.data.objects.new("np", t), B["doff"]); o.matrix_world = M @ Matrix.Translation((-.003, 0, h)) @ Matrix(((0, 0, -1, 0), (-1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
def garpu(B, X, Z, naik, mundur, r=.0145, j=.068):
    awal = set(bpy.data.objects)
    for s in (-1, 1): A, C_ = Vector((X, s*j, Z)), Vector((X - mundur, s*j, Z + naik)); pipa([A, A.lerp(C_, .45)], r * 1.45, B["besi"], False); pipa([A.lerp(C_, .42), C_], r, B["krom"], False); poros(X, s*j - .012, Z, [(.001, 0), (.026, 0), (.026, .024), (.001, .024)], B["besi"], 32)
    bagian(awal, "kemudi")
def spakbor(X, Z, R, a0, a1, W, m, turun=.03):
    V, k, q = [], 44, 14
    for i in range(k + 1):
        a = math.radians(a0 + (a1 - a0) * i / k); u = i / k; w = W * (1 - .45 * max(0, .14 - u) / .14) * (1 - .35 * max(0, u - .86) / .14)
        for j in range(q + 1): t = -1 + 2 * j / q; rr = R - turun * abs(t) ** 3 + (.006 if abs(t) < .12 else 0); V.append((X + rr * math.cos(a), w * t, Z + rr * math.sin(a)))
    o = mesh("spk", V, [(i*(q+1)+j, i*(q+1)+j+1, (i+1)*(q+1)+j+1, (i+1)*(q+1)+j) for i in range(k) for j in range(q)], m, True); o.modifiers.new("t", "SOLIDIFY").thickness = .004
    if X > 0: o["bagian"] = "kemudi"
def sok(B, A, C_, warna="aksen", r=.026):
    A, C_ = Vector(A), Vector(C_); pipa([A, C_], .010, B["krom"], False); pipa([A, A.lerp(C_, .35)], .016, B["hitam"], False); d = (C_ - A).normalized(); e1 = d.cross(Vector((0, 1, 0))).normalized(); e2 = d.cross(e1)
    pipa([A.lerp(C_, .16 + .74 * i / 150) + r * (math.cos(i*.4)*e1 + math.sin(i*.4)*e2) for i in range(151)], .0044, B[warna], False)
def knalpot(B, x0, z0, pj, miring=.2, y=-.165, R=.056):
    M = Matrix.Translation((x0, y, z0)) @ Matrix.Rotation(miring, 4, "Y")
    o = kulit([(-pj, -.4*R, .4*R, .4*R), (-pj + .03, -.8*R, .8*R, .76*R), (-pj*.75, -R, R, .9*R), (-.05, -R, R, .92*R), (0, -.85*R, .85*R, .8*R), (.02, -.4*R, .4*R, .4*R)], B["hitam"], n=2.4, nu=90, nv=60); o.matrix_world = M
    o = kulit([(-pj*.72, -.35*R, .35*R, .003), (-pj*.62, -.8*R, .8*R, .006), (-.10, -.85*R, .85*R, .006), (-.05, -.35*R, .35*R, .003)], B["besi"], n=3, nu=60, nv=40); o.matrix_world = M @ Matrix.Translation((0, -.95*R, 0))
    o = poros(0, 0, 0, [(.001, 0), (.013, 0), (.013, .012)], B["doff"], 20); o.matrix_world = M @ Matrix.Translation((-pj - .006, 0, 0)) @ Matrix.Rotation(math.pi/2, 4, "Z") @ o.matrix_basis
def sein_(B, x, y, z, r=.02):
    for s in (-1, 1): pipa([(x, s*(y - .05), z), (x, s*y, z)], .005, B["doff"], False); o = bola(x, s*(y + .012), z, r, B["sein"], 32); o.scale = (o.scale[0]*.7, o.scale[1]*1.35, o.scale[2]*.8)
def bebek(warna="#1C1E24", aksen="#D5202B", nopol="B 3456 LK"):
    """bebek 110-125 cc: sayap depan, mesin tidur terlihat, roda 17 inci ramping, sok belakang ganda"""
    awal = set(bpy.data.objects); B = bahan_motor(warna, aksen); XB, XD, Z = -.62, .62, .285
    roda(XB, Z, .285, .078, B, False, 5); roda(XD, Z, .282, .068, B, True, 5); garpu(B, XD, Z, .50, .235, .013); spakbor(XD, Z, .315, 36, 158, .055, B["cat"]); spakbor(XB, Z, .325, 62, 172, .058, B["doff"])
    for s in (-1, 1): pelat([(.50, .56), (.60, .585), (.62, .46), (.585, .40), (.535, .45)], s*.060, .006, B["cat"])["bagian"] = "kemudi"
    # badan tengah-belakang ramping
    PB = lambda u: [(0, -1), (.62, -1), (.80, -.7), (1, .30 - .4*u), (.84, .78), (.76, 1), (0, 1)]
    g = {"g1": lambda s, v, c: min(v - (.34 + .45*(s + .5)), (.62 + .35*(s + .5)) - v, s + .84, .02 - s - (v - .5)*.3), "g2": lambda s, v, c: .012 - abs(v - (.26 + .45*(s + .5))) if s > -.84 else -1}
    kulit([(-.96, .735, .757, .008), (-.90, .69, .772, .046), (-.78, .64, .782, .080), (-.60, .575, .778, .104), (-.40, .50, .766, .122), (-.22, .455, .752, .126), (-.06, .47, .715, .108), (.06, .51, .665, .078)], cat_("bb" + warna + aksen, warna, [("g1", aksen, .2), ("g2", "#D9DBE0", .3)]), P=PB, nu=240, nv=160, tumpul=1.6, atribut=g)
    kulit([(-.80, .772, .80, .03), (-.76, .768, .832, .080), (-.60, .765, .852, .112), (-.40, .755, .835, .122), (-.24, .745, .800, .124), (-.08, .728, .788, .108), (.02, .708, .762, .070), (.05, .70, .735, .03)], B["jok"], n=3.1, nu=150, nv=90)
    # tulang tengah miring + sayap kiri kanan
    kulit([(-.04, .44, .62, .070), (.08, .42, .60, .075), (.20, .45, .66, .078), (.30, .55, .80, .078), (.38, .68, .92, .066), (.41, .74, .93, .05)], B["doff"], P=[(0, -1), (.9, -1), (1, .3), (.7, 1), (0, 1)], nu=90, nv=90)
    for s in (-1, 1):
        o = kulit([(.285, .20, .270, .012), (.36, .175, .315, .026), (.48, .185, .395, .034), (.60, .225, .460, .036), (.72, .280, .478, .032), (.82, .315, .452, .024), (.90, .335, .415, .012)], cat_("syp" + warna + aksen + str(s), warna, [("g1", aksen, .2), ("g2", "#D9DBE0", .3)]), tegak=True, y=s*.150, P=[(0, -1), (.8, -.8), (1, 0), (.7, .8), (0, 1)], nu=180, nv=100, lurus=True, tajam=.5,
                  atribut={"g1": lambda q, v, c: min(.075 - abs(v - (.25 + 1.5*(q - .42))), .70 - q, q - .33), "g2": lambda q, v, c: min(.014 - abs(v - (.38 + 1.5*(q - .42))), .70 - q, q - .33)}); o.data.transform(Matrix.Rotation(-s*.16, 4, "Z") if False else Matrix.Identity(4))
    kulit([(.52, .40, .470, .075), (.62, .42, .505, .115), (.72, .40, .505, .130), (.82, .36, .465, .110), (.90, .32, .415, .080), (.945, .30, .375, .055)], cat_("dad" + warna, warna, [("g1", "#17181D", .4)]), tegak=True, P=[(0, -1), (1, -1), (1, -.1), (.42, .72), (0, 1)], nu=140, nv=110, lurus=True, tajam=.45, atribut={"g1": lambda q, v, c: min(.35 - abs(c), .73 - q, v - .5)})
    for s in (-1, 1): o = kulit([(-.05, -.008, .008, .004), (0, -.022, .022, .014), (.055, -.010, .010, .006)], B["sein"], n=2.2, nu=40, nv=32); o.location = (.468, s*.112, .74); o.rotation_euler = (0, -.6, s*-1.0)
    kemudi(B, warna, .012, .010)
    # mesin tidur: bak engkol, silinder bersirip, tutup kopling, rantai
    pelat([(-.24, .24), (-.26, .36), (-.16, .43), (.02, .42), (.09, .36), (.08, .25), (0, .205), (-.16, .20)], 0, .20, B["mesin"], .025)
    for y, m in ((.112, "mesin"), (-.112, "mesin")): poros(-.06, y - .018, .315, [(.001, 0), (.090, 0), (.094, .010), (.094, .036), (.001, .036)], B[m], 56); poros(-.06, y*1.17 - .006, .315, [(.001, 0), (.062, 0), (.068, .006), (.062, .012), (.001, .012)], B["besi"], 48)
    for i in range(9): x = .095 + i*.017; pelat([(x, .305), (x + .003, .405), (x + .010, .405), (x + .007, .305)], 0, .135 - .004*abs(i - 4), B["besi"], .001)
    pelat([(.09, .325), (.095, .39), (.27, .395), (.285, .36), (.27, .32)], 0, .10, B["mesin"], .012); pelat([(-.22, .27), (-.21, .345), (-.60, .325), (-.70, .31), (-.71, .265), (-.60, .245)], .100, .035, B["doff"], .012)
    pelat([(-.24, .40), (-.24, .47), (.02, .50), (.10, .43)], 0, .07, B["doff"], .01)
    pipa([(.24, -.02, .31), (.24, -.07, .22), (.10, -.12, .165), (-.18, -.135, .175), (-.34, -.15, .225)], .0145, B["krom"]); knalpot(B, -.34, .245, .50, .16, -.158, .047)
    for s in (-1, 1): sok(B, (-.62, s*.105, .325), (-.52, s*.108, .625), "krom", .023); pipa([(-.12, s*.10, .245), (-.09, s*.20, .235)], .009, B["besi"], False); pipa([(-.09, s*.15, .235), (-.09, s*.25, .235)], .017, B["karet"], False); pipa([(-.30, s*.11, .33), (-.32, s*.21, .335)], .013, B["karet"], False)
    pipa([(-.05, .15, .30), (.03, .165, .275), (.05, .19, .275)], .006, B["besi"]); pipa([(-.06, .155, .315), (-.13, .17, .33), (-.14, .20, .33)], .006, B["besi"]); pipa([(-.10, -.15, .30), (-.13, -.175, .42), (-.12, -.215, .435)], .008, B["besi"]); pipa([(-.12, -.205, .434), (-.12, -.26, .438)], .011, B["karet"], False)
    pipa([(-.58, .098, .775), (-.72, .110, .812), (-.88, .085, .838), (-.925, 0, .845), (-.88, -.085, .838), (-.72, -.110, .812), (-.58, -.098, .775)], .011, B["krom"])
    kulit([(-1.03, .44, .465, .05), (-.995, .47, .57, .058), (-.93, .57, .68, .06), (-.80, .62, .70, .06)], B["doff"], n=3.2); kulit([(-.985, .725, .745, .015), (-.955, .70, .760, .045), (-.90, .69, .770, .062)], B["merah"], P=[(0, -1), (.6, -1), (1, .15), (.8, 1), (0, 1)], nu=60, nv=80, lurus=True, tajam=.45); sein_(B, -.94, .115, .665); plat_nomor(B, -1.034, .525, nopol)
    a_ = set(bpy.data.objects); pipa([(-.16, .10, .20), (-.08, .16, .10), (-.05, .19, .010)], .009, B["doff"]); balok(-.045, .195, 0, .05, .03, .008, B["doff"], .003); bagian(a_, "standar"); return akhiri(awal, "bebek", XB, XD, Z, .50, .235)
def bongsor(warna="#2B3A55", aksen="#C9CDD6", nopol="B 5678 TR"):
    """matic bongsor 150-160 cc: tameng lebar dengan lampu ganda, kaca angin, tulang tengah tinggi, ban lebar, jok bertingkat"""
    awal = set(bpy.data.objects); B = bahan_motor(warna, aksen); XB, XD, Z = -.68, .68, .272
    roda(XB, Z, .272, .130, B, True, 5); roda(XD, Z, .268, .110, B, True, 5); garpu(B, XD, Z, .42, .19, .0165, .086); spakbor(XD, Z, .302, 34, 150, .072, B["cat"]); spakbor(XB, Z, .312, 80, 170, .074, B["doff"])
    PB = lambda u: [(0, -1), (.50, -1), (.74, -.72), (1, .34 - .5*u), (.88, .72), (.80, 1), (0, 1)]
    kulit([(-1.02, .765, .785, .010), (-.95, .705, .800, .070), (-.80, .625, .808, .125), (-.60, .53, .800, .165), (-.40, .45, .780, .185), (-.20, .40, .745, .185), (-.06, .385, .69, .165), (.02, .38, .60, .14)], cat_("bgs" + warna + aksen, warna, [("g1", aksen, .2), ("g2", "#101116", .3), ("g3", "#1C1E23", .55)]), P=PB, nu=260, nv=180, tumpul=1.7,
          atribut={"g1": lambda s, v, c: min(.022 - abs(v - (.60 + .30*(s + .5))), s + .90, -.12 - s), "g2": lambda s, v, c: min(v - (.36 + .40*(s + .5)), (.50 + .36*(s + .5)) - v, s + .92, -.02 - s - (v - .5)*.4), "g3": lambda s, v, c: (.20 + .32*(s + .5)) - v})
    kulit([(-.62, .40, .50, .15), (-.4, .33, .48, .165), (-.1, .28, .45, .165), (.05, .27, .40, .15)], B["doff"], n=3.4)
    kulit([(-.86, .80, .825, .03), (-.82, .797, .880, .095), (-.68, .795, .908, .145), (-.50, .785, .895, .165), (-.42, .775, .850, .170), (-.26, .755, .805, .172), (-.10, .73, .785, .150), (0, .70, .755, .105), (.035, .69, .72, .04)], B["jok"], n=3.2, nu=170, nv=100)
    # tulang tengah + pijakan
    kulit([(-.04, .30, .66, .110), (.08, .29, .585, .095), (.20, .29, .575, .090), (.32, .30, .63, .095), (.40, .32, .72, .11)], cat_("tlg" + warna, "#23252B", [("g1", warna, .25)], .55, 0), n=3, nu=100, nv=100, atribut={"g1": lambda s, v, c: min(v - .86, .0 + 1)})
    kulit([(-.06, .245, .325, .175), (.12, .235, .310, .205), (.34, .245, .345, .205), (.46, .30, .46, .185)], cat_("dkb" + warna, "#23252B", [("g1", warna, .25)], .6, 0), n=5, nv=140, atribut={"g1": lambda s, v, c: min(.72 - v, abs(c) - .82)})
    for s in (-1, 1): [balok(.02 + i*.036, s*.150, .312 + .0006*i*i, .013, .075, .004, B["karet"], .002) for i in range(9)]
    # tameng lebar + lampu ganda
    tengah_ = lambda c: .700 + .15 * (abs(c) - .08); tebal_ = lambda c: .036 * (1 - ((abs(c) - .42) / .36) ** 2)
    PT = lambda u: [(0, -1), (.82, -1), (.97, -.70), (1, -.35), (.70, .42), (.34, .84), (0, 1)]
    kulit([(.27, .36, .45, .105), (.36, .375, .515, .165), (.52, .375, .565, .225), (.68, .355, .605, .262), (.76, .335, .590, .255), (.88, .30, .520, .205), (.98, .27, .440, .140), (1.02, .265, .395, .085)], cat_("tbg" + warna + aksen, warna, [("g1", aksen, .2), ("g2", "#101116", .3), ("g3", "#23252B", .55), ("g4", "#07080C", .03), ("g5", "#EAF4FF", .2, 3.)]), tegak=True, P=PT, nu=420, nv=420, tumpul=2.2, lurus=True, tajam=.45,
          atribut={"g4": lambda s, v, c: tebal_(c) - abs(s - tengah_(c)) if v > .4 else -1, "g5": lambda s, v, c: max(.0035 - abs(s - tengah_(c) + .74*tebal_(c)) if .10 < abs(c) < .74 else -1, *(.0125 - math.hypot((abs(c) - q)*.26, s - tengah_(c) - .004) for q in (.33, .50))) if v > .4 else -1, "g1": lambda s, v, c: min(.007 - abs(abs(c)*.25 - (.10 + .42*(s - .40))), v - .34, .66 - s), "g2": lambda s, v, c: max(min(.40 - abs(c) - .9*max(0, .60 - s), .64 - s, v - .5), min(.026 - abs(s - (.905 + .10*abs(c))), .62 - abs(c), v - .4)), "g3": lambda s, v, c: .32 - v})
    for s in (-1, 1): o = kulit([(-.05, -.008, .008, .005), (0, -.015, .015, .010), (.05, -.006, .006, .004)], B["sein"], n=2.2, nu=30, nv=24); o.matrix_world = Matrix.Translation((.468, s*.205, .83)) @ Matrix.Rotation(s*-1.0, 4, "Z") @ Matrix.Rotation(-.5, 4, "Y")
    o = kulit([(.97, .372, .378, .115), (1.04, .335, .341, .130), (1.10, .305, .311, .115), (1.145, .288, .294, .075), (1.155, .286, .291, .045)], mat("kacaangin", "#B9C6D2", kaca=True), tegak=True, P=[(0, -1), (1, -8), (1, -7), (0, 1)], nu=60, nv=60)
    kemudi(B, warna, .02, .035, False); kulit([(.95, .20, .335, .10), (.99, .165, .37, .145), (1.05, .165, .355, .155), (1.09, .19, .30, .10)], B["hitam"], tegak=True, P=[(0, -1), (.70, -1), (1, -.30), (.74, .46), (0, 1)], nu=70, nv=90, lurus=True, tajam=.45)
    # mesin, knalpot, sok ganda, ekor
    pelat([(-.78, .245), (-.75, .345), (-.64, .385), (-.38, .36), (-.20, .345), (-.12, .29), (-.14, .215), (-.24, .175), (-.62, .175), (-.75, .195)], .135, .085, B["mesin"], .02); pelat([(-.75, .255), (-.72, .330), (-.63, .358), (-.38, .335), (-.21, .32), (-.155, .28), (-.17, .225), (-.25, .20), (-.62, .20), (-.73, .215)], .182, .022, B["doff"], .008)
    for x, z in ((-.73, .29), (-.63, .342), (-.45, .333), (-.28, .318), (-.18, .295), (-.18, .225), (-.33, .20), (-.52, .198), (-.70, .215)): poros(x, .191, z, [(.001, 0), (.0065, 0), (.0065, .006), (.001, .006)], B["krom"], 6)
    pelat([(-.38, .20), (-.38, .38), (-.20, .40), (-.06, .34), (-.05, .24), (-.18, .18)], -.03, .20, B["mesin"], .02); poros(-.26, -.150, .285, [(.001, 0), (.092, 0), (.10, .012), (.10, .05), (.001, .05)], B["doff"], 48); [pelat([(-.33, .228 + i*.02), (-.19, .228 + i*.02), (-.19, .236 + i*.02), (-.33, .236 + i*.02)], -.154, .008, B["mesin"], .001) for i in range(6)]
    pipa([(-.06, -.04, .26), (-.12, -.11, .185), (-.30, -.15, .19), (-.44, -.18, .245)], .017, B["besi"]); knalpot(B, -.44, .265, .56, .24, -.195, .064)
    for s in (-1, 1): sok(B, (-.70, s*.150, .345), (-.60, s*.142, .64), "aksen", .025); o = balok(-.34, s*.20, .345, .10, .07, .022, B["karet"], .008); o = kulit([(-.05, -.008, .008, .006), (0, -.017, .017, .014), (.04, -.012, .012, .01)], B["sein"], n=2.2, nu=30, nv=24); o.location = (-.985, s*.105, .695); o.rotation_euler = (0, 0, s*.5)
    for s in (-1, 1): pipa([(-.58, s*.155, .805), (-.72, s*.165, .85), (-.90, s*.135, .872), (-.965, s*.075, .865)], .0135, B["doff"])
    kulit([(-1.11, .47, .49, .06), (-1.075, .49, .58, .068), (-1.01, .58, .70, .07), (-.88, .64, .72, .07)], B["doff"], n=3.2); kulit([(-1.045, .752, .772, .02), (-1.01, .722, .790, .068), (-.94, .698, .805, .098), (-.90, .69, .80, .105)], B["merah"], P=[(0, -1), (.6, -1), (1, .15), (.8, 1), (0, 1)], nu=60, nv=80, lurus=True, tajam=.45)
    for s in (-1, 1): pipa([(-1.05, 0, .752), (-1.018, s*.046, .764), (-.95, s*.088, .778)], .0036, B["lampumerah2"], False)
    plat_nomor(B, -1.115, .545, nopol); a_ = set(bpy.data.objects); pipa([(-.22, .15, .20), (-.12, .195, .10), (-.08, .22, .012)], .010, B["doff"]); balok(-.075, .225, 0, .05, .03, .008, B["doff"], .003); bagian(a_, "standar"); return akhiri(awal, "bongsor", XB, XD, Z, .42, .19)
MOTOR = {"matic": matic, "bebek": bebek, "bongsor": bongsor}
