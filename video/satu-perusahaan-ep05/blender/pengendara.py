"""Pengendara (dan penumpang) untuk motor.py: jaket berlipat, helm berkaca, sepatu, tas antar. Siku ikut menekuk saat setang belok.
naik(motor, jenis, jaket, garis, helm, bawaan, penumpang) lalu jalankan(motor, jarak, belok, miring, frame). Tanpa merek."""
UKUR = {"matic": dict(pinggul=(-.27, .845), setang=(.215, .30, 1.030), kaki=(.13, .14, .345), dx=0), "bebek": dict(pinggul=(-.27, .845), setang=(.227, .30, 1.040), kaki=(-.09, .20, .262), dx=0), "bongsor": dict(pinggul=(-.27, .855), setang=(.235, .30, 1.065), kaki=(.16, .165, .335), dx=0)}
def kain(n, w, garis=None):
    m = mat("kain" + n + w, w, .82, noda=.22, skala=9, tonjol=.0); N, L = m.node_tree.nodes, m.node_tree.links; b = N["Principled BSDF"]
    a = N.new("ShaderNodeTexNoise"); a.inputs["Scale"].default_value = 16; a.inputs["Detail"].default_value = 3; a.inputs["Distortion"].default_value = 1.4; c = N.new("ShaderNodeTexNoise"); c.inputs["Scale"].default_value = 260
    b1 = N.new("ShaderNodeBump"); b1.inputs["Strength"].default_value = .55; b1.inputs["Distance"].default_value = .03; b2 = N.new("ShaderNodeBump"); b2.inputs["Strength"].default_value = .18; b2.inputs["Distance"].default_value = .002
    L.new(a.outputs[0], b1.inputs["Height"]); L.new(c.outputs[0], b2.inputs["Height"]); L.new(b1.outputs[0], b2.inputs["Normal"]); L.new(b2.outputs[0], b.inputs["Normal"]); return m
def batang(r0, r1, pj, m, n=28, lipat=.0):  # lengan/kaki: dari titik asal ke arah +z sepanjang pj
    V, F, K = [], [], 26
    for i in range(K + 1):
        u = i / K; z = pj * u; r = r0 + (r1 - r0) * u; r *= 1 + lipat * (math.sin(u * 23) * .5 + math.sin(u * 41 + 1) * .3)
        for j in range(n): t = 2 * math.pi * j / n; V.append((r * math.cos(t), r * math.sin(t) * .94, z))
    F = [(i*n+j, i*n+(j+1)%n, (i+1)*n+(j+1)%n, (i+1)*n+j) for i in range(K) for j in range(n)] + [tuple(range(n-1, -1, -1)), tuple(range(K*n, K*n+n))]
    o = mesh("btg", V, F, m, True); o.data.set_sharp_from_angle(angle=1.2); return o
def arah(o, A, C_):  # menaruh batang dari A ke C (dalam ruang induk)
    d = (C_ - A); o.matrix_basis = Matrix.Translation(A) @ d.to_track_quat("Z", "Y").to_matrix().to_4x4()
def siku(A, C_, a, b, ke):  # titik siku/lutut dua ruas menuju arah `ke`
    d = C_ - A; L = min(d.length, (a + b) * .999); u = d.normalized(); x = (a*a - b*b + L*L) / (2*L); h = math.sqrt(max(0, a*a - x*x)); k = (ke - u * ke.dot(u)).normalized(); return A + u * x + k * h
def helm_(w, garis, kaca="#0C0E14"):
    L_ = []; m = cat_("helm" + w + garis, w, [("g1", garis, .2), ("g2", "#0E0F14", .5)], .16)
    # cangkang: bola lonjong terpotong di muka
    V, F, n, k, g1, g2 = [], [], 72, 48, [], []
    for i in range(k + 1):
        ph = math.pi * (.02 + .74 * i / k)
        for j in range(n):
            t = 2 * math.pi * j / n; c = math.cos(t); r = 1 + .06 * max(0, -c) * math.sin(ph); x, y, z = .152 * r * math.sin(ph) * c, .128 * math.sin(ph) * math.sin(t), .142 * math.cos(ph); buka = max(0, c - .42) * max(0, .30 - math.cos(ph)); V.append((x - .20 * buka, y, z)); g1.append(.011 - abs(abs(y) - .030) if z > .02 else -1); g2.append(-.088 - z)
    F = [(i*n+j, i*n+(j+1)%n, (i+1)*n+(j+1)%n, (i+1)*n+j) for i in range(k) for j in range(n)] + [tuple(range(n))]
    o = mesh("helm", V, F, m, True); [o.data.attributes.new(a, "FLOAT", "POINT").data.foreach_set("value", q) for a, q in (("g1", g1), ("g2", g2))]; o.modifiers.new("t", "SOLIDIFY").thickness = .008; L_.append(o)
    V, F = [], []  # kaca
    for i in range(17):
        ph = math.pi * (.35 + .33 * i / 16)
        for j in range(41): t = -1.18 + 2.36 * j / 40; V.append((.166 * math.sin(ph) ** .8 * math.cos(t) - .004, .138 * math.sin(ph) ** .8 * math.sin(t), .146 * math.cos(ph)))
    o = mesh("kacah", V, [(i*41+j, i*41+j+1, (i+1)*41+j+1, (i+1)*41+j) for i in range(16) for j in range(40)], polos2("kacahelm", kaca, .05), True); o.modifiers.new("t", "SOLIDIFY").thickness = .003; L_.append(o)
    for s in (-1, 1): L_.append(poros(.035, s*.132 - .006, .018, [(.001, 0), (.022, 0), (.022, .012), (.001, .012)], polos2("engselh", "#2A2C33", .4), 24))
    for q in (-.035, .035): L_.append(balok(.085, q, .118, .04, .018, .008, polos2("engselh", "#2A2C33", .4), .003))
    o = bola(.03, 0, -.03, .098, mat("kulitorg", "#B97A52", .6, noda=.1), 32); L_.append(o); return L_
def polos2(n, w, k, l=0.):
    m = bpy.data.materials.get(n)
    if not m: m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = hexa(w); b.inputs["Roughness"].default_value = k; b.inputs["Metallic"].default_value = l
    return m
def orang_(M, H_, jaket, garis, helm, garish, tunduk, celana="#2C3550"):
    """badan duduk; H_ = pinggul (x, z). Mengembalikan data untuk lengan/kaki."""
    J, C_, L_ = kain("jkt", jaket), kain("cln", celana), []; x0, z0 = H_
    tb = cat_("jaketg" + jaket + garis, jaket, [("g1", garis, .35), ("g2", "#E9ECEF", .3), ("g3", "#1B1D24", .8)], .8, 0); src = J.node_tree.nodes["Principled BSDF"]
    N, L = tb.node_tree.nodes, tb.node_tree.links; a = N.new("ShaderNodeTexNoise"); a.inputs["Scale"].default_value = 13; a.inputs["Detail"].default_value = 3; a.inputs["Distortion"].default_value = 1.6; bm_ = N.new("ShaderNodeBump"); bm_.inputs["Strength"].default_value = .6; bm_.inputs["Distance"].default_value = .035; L.new(a.outputs[0], bm_.inputs["Height"]); L.new(bm_.outputs[0], N["Principled BSDF"].inputs["Normal"])
    o = kulit([(-.075, -.125, .120, .150), (-.02, -.150, .145, .178), (.05, -.142, .140, .172), (.20, -.130, .128, .170), (.33, -.128, .128, .192), (.43, -.120, .118, .205), (.485, -.100, .095, .170), (.52, -.072, .066, .095), (.56, -.066, .064, .072), (.585, -.06, .058, .066)], tb, tegak=True, n=2.5, nu=150, nv=110,
              atribut={"g1": lambda s, v, c: .040 - abs(s - .36), "g2": lambda s, v, c: max(.007 - abs(s - .312), .007 - abs(s - .408)), "g3": lambda s, v, c: max(-.035 - s, .004 - abs(c)*.17 if v > .5 and s < .54 else -1)})
    o.matrix_basis = Matrix.Translation((x0, 0, z0 + .05)) @ Matrix.Rotation(tunduk, 4, "Y"); L_.append(o)
    T = o.matrix_basis; kep = T @ Vector((.018, 0, .70))
    for o in helm_(helm, garish): o.matrix_basis = Matrix.Translation(kep) @ Matrix.Rotation(.04, 4, "Y") @ o.matrix_basis; L_.append(o)
    e = bpy.data.objects.new("orang", None); sc.collection.objects.link(e); e.parent = M
    for o in L_: o.parent = e
    return dict(e=e, T=T, J=J, C=C_, bahu=[T @ Vector((0, s*.185, .435)) for s in (1, -1)], pgl=[Vector((x0 + .03, s*.095, z0 + .02)) for s in (1, -1)])
def anggota(D, r, pj, m, m2, sarung=None):  # dua ruas + sendi bulat
    a = batang(r[0], r[1], pj[0], m, lipat=.035); b = batang(r[1]*1.02, r[2], pj[1], m2, lipat=.045); s = bola(0, 0, 0, r[1]*1.03, m, 24); q = [a, b, s, bola(0, 0, 0, r[0]*1.02, m, 24)]
    for o in q: o.parent = D["e"]
    return q
def pasang(q, A, C_, pj, ke): S_ = siku(A, C_, *pj, ke); arah(q[0], A, S_); arah(q[1], S_, C_); q[2].matrix_basis = Matrix.Translation(S_) @ Matrix.Scale(q[2]["r"], 4); q[3].matrix_basis = Matrix.Translation(A) @ Matrix.Scale(q[3]["r"], 4)
def sepatu(D, p, w="#22242B"):
    o = kulit([(-.115, 0, .075, .034), (-.07, 0, .095, .042), (.0, 0, .080, .044), (.08, 0, .055, .050), (.135, 0, .045, .045), (.16, .008, .032, .026)], polos2("spt" + w, w, .55), n=2.8, nu=50, nv=40); a = kulit([(-.12, -.018, .008, .038), (-.05, -.018, .008, .046), (.08, -.018, .008, .055), (.165, -.012, .010, .028)], polos2("solsp", "#E8E6DF", .7), n=4, nu=40, nv=32)
    for k in (o, a): k.parent = D["e"]; k.matrix_basis = Matrix.Translation(p) @ Matrix.Rotation(math.copysign(.10, p[1]), 4, "Z")
def naikkan(M, jenis, jaket="#E2502F", garis="#FFD23F", helm="#E2502F", garish="#FFFFFF", bawaan=None, penumpang=None, celana="#2C3550"):
    U = UKUR[jenis]; D = orang_(M, U["pinggul"], jaket, garis, helm, garish, .10, celana); gl = polos2("sarung", "#1B1C22", .7); D["lengan"] = [anggota(D, (.062, .050, .036), (.315, .29), D["J"], D["J"]) for _ in (0, 1)]; D["tgn"] = []; D["U"] = U
    for q in D["lengan"]: q[2]["r"] = q[2].scale[0]; q[3]["r"] = q[3].scale[0]
    k = bpy.data.objects[M["bagian_"][0]]
    for i, s in enumerate((1, -1)):
        t = Vector((U["setang"][0], s*U["setang"][1], U["setang"][2])); o = kulit([(-.055, -.028, .030, .016), (-.03, -.034, .038, .030), (.02, -.034, .038, .034), (.05, -.028, .032, .028), (.064, -.014, .016, .012)], gl, n=2.6, nu=40, nv=36); o.parent = k; o.matrix_basis = k.matrix_basis.inverted() @ Matrix.Translation(t) @ Matrix.Rotation(math.pi/2 + s*.10, 4, "Z"); g = bpy.data.objects.new("grip", None); sc.collection.objects.link(g); g.parent = k; g.matrix_basis = k.matrix_basis.inverted() @ Matrix.Translation(t + Vector((-.045, 0, .025))); D["tgn"].append(g)
    for i, s in enumerate((1, -1)):
        q = anggota(D, (.088, .066, .052), (.43, .43), D["C"], D["C"]); q[2]["r"] = q[2].scale[0]; q[3]["r"] = q[3].scale[0]; f = Vector((U["kaki"][0] - .02, s*U["kaki"][1], U["kaki"][2] + .055)); pasang(q, D["pgl"][i], f + Vector((-.05, 0, .03)), (.43, .43), Vector((1, s*.35, .55))); sepatu(D, f + Vector((.02, 0, -.04)))
    x0, z0 = U["pinggul"]
    if penumpang:
        jk, hl, cl = penumpang; P = orang_(M, (x0 - .33, z0 + .045), jk, jk, hl, "#FFFFFF", .06, cl)
        for i, s in enumerate((1, -1)):
            q = anggota(P, (.058, .046, .034), (.28, .26), P["J"], P["J"]); q[2]["r"] = q[2].scale[0]; q[3]["r"] = q[3].scale[0]; pasang(q, P["bahu"][i], D["T"] @ Vector((-.02, s*.185, .10)), (.28, .26), Vector((0, s, -.5))); o = bola(0, 0, 0, .042, mat("kulitorg", "#B97A52", .6, noda=.1), 24); o.parent = P["e"]; o.location = D["T"] @ Vector((0, s*.185, .10))
            q = anggota(P, (.085, .064, .050), (.42, .42), P["C"], P["C"]); q[2]["r"] = q[2].scale[0]; q[3]["r"] = q[3].scale[0]; f = Vector((-.32, s*.235, .37)); pasang(q, P["pgl"][i], f + Vector((-.05, 0, .06)), (.42, .42), Vector((1, s*.9, .3))); sepatu(P, f + Vector((.0, 0, -.01)), "#B9402E")
    if bawaan: BAWA[bawaan[0]](M, D, *bawaan[1:])
    M["org"] = 1; DATA[M.name] = D; return D
DATA = {}
def tas_antar(M, D, w="#E2502F", garis="#FFFFFF", gambar_=None):  # tas makanan kotak di punggung
    m, t, L_ = kain("tas", w), polos2("ritsl", "#16171C", .6), []; b = D["T"] @ Matrix.Translation((-.34, 0, .06)); q = .40
    L_ += [balok(0, 0, 0, .36, .44, .46, m, .035)]; [L_.append(balok(0, 0, z, .368, .448, .012, t, .004)) for z in (.02, .435)]; L_.append(balok(0, 0, .34, .366, .446, .028, polos2("psk" + garis, garis, .3), .002)); L_.append(balok(-.186, 0, .06, .012, .34, .22, m, .02)); L_.append(balok(-.194, 0, .272, .006, .30, .008, t, .001))
    for s in (-1, 1): L_.append(balok(.0, s*.226, .07, .24, .012, .20, m, .02)); L_.append(pipa([(.17, s*.12, .44), (.30, s*.135, .43), (.455, s*.14, .30), (.42, s*.16, .10), (.18, s*.17, .05)], .013, t))
    L_.append(pipa([(-.03, -.07, .46), (-.02, 0, .505), (-.03, .07, .46)], .010, t))
    for o in L_: o.parent = D["e"]; o.matrix_basis = b @ o.matrix_basis
def paket_(M, D, n=3, *_):  # tumpukan dus diikat di jok belakang
    dus, lak, L_ = mat("dusp", "#C08A55", .85, noda=.25, skala=9, tonjol=.05), polos2("lakban", "#E3C48C", .35), []; z = .835; X = D["U"]["pinggul"][0] - .40
    for i in range(n):
        w, d, h = (.42, .50, .27) if i == 0 else ((.36, .42, .22) if i == 1 else (.28, .30, .17)); r = (.03, -.10, .16)[i % 3]
        for o in (balok(0, 0, 0, w, d, h, dus, .008), balok(0, 0, .001, w + .004, .055, h + .002, lak, .001), balok(w*.5 + .002, d*.2, h*.35, .003, .13, .09, putih, 0), balok(-w*.5 - .002, -d*.12, h*.35, .003, .16, .10, putih, 0)): o.parent = D["e"]; o.matrix_basis = Matrix.Translation((X, 0, z)) @ Matrix.Rotation(r, 4, "Z") @ o.matrix_basis; L_.append(o)
        z += h
    for y in (-.1, .1): o = pipa([(X + .24, y, .84), (X + .20, y*1.0, z - .02), (X, y*.8, z + .004), (X - .20, y, z - .02), (X - .24, y, .84)], .006, polos2("tali", "#D81828", .6)); o.parent = D["e"]
def keranjang(M, D, *_):  # belanjaan: kantong + sayur
    X = D["U"]["pinggul"][0] - .42; z = .84
    for i, (y, w) in enumerate(((-.13, "#F3F3EE"), (.13, "#F2B21C"))):
        o = kulit([(0, -.12, .12, .10), (.12, -.13, .13, .115), (.26, -.10, .10, .095), (.30, -.04, .04, .05)], kain("ktg", w), tegak=True, n=2.4, nu=50, nv=50); o.parent = D["e"]; o.matrix_basis = Matrix.Translation((X, y, z)) @ Matrix.Rotation(i*.5, 4, "Z")
    for i in range(6): o = pipa([(X + .02*i - .05, -.12 + .01*i, z + .26), (X + .03*i - .08, -.13 + .015*i, z + .46)], .012, mat("daunb", "#4E9A3F", .6)); o.parent = D["e"]
BAWA = {"tas": tas_antar, "paket": paket_, "belanja": keranjang}
def jalankan(M, jarak=0., belok=0., miring=0., standar=False, frame=None):
    gerak(M, jarak, belok, miring, standar, frame)
    if M.name not in DATA: return
    D = DATA[M.name]; k = bpy.data.objects[M["bagian_"][0]]; K_ = Matrix.Translation(k.location) @ k.rotation_euler.to_matrix().to_4x4()
    for i, s in enumerate((1, -1)): pasang(D["lengan"][i], D["bahu"][i], (K_ @ D["tgn"][i].matrix_basis).translation, (.315, .29), Vector((-.25, s*.8, -.75)))
    if frame is not None:
        for q in D["lengan"]: [o.keyframe_insert(a, frame=frame) for o in q for a in ("location", "rotation_euler")]
