"""Benda yang muncul berulang di cerita: pot tanaman, botol soda, tabung besar, api, asap, langit."""
from mathutils import noise, Matrix
def kumpul(n):
    global KOL
    KOL = bpy.data.collections.new(n); sc.collection.children.link(KOL); return KOL
def selesai(k):
    global KOL
    KOL = None; sc.view_layers[0].layer_collection.children[k.name].exclude = True
def pasang(k, x, y, z, s=1., rot=(0, 0, 0)):
    e = bpy.data.objects.new("i", None); e.instance_type = "COLLECTION"; e.instance_collection = k; sc.collection.objects.link(e); e.location = (x, y, z); e.scale = (s,) * 3; e.rotation_euler = rot; return e
def licin(n, warna, kasar=.35, sss=0., tembus=0., logam=0.):
    if n in _m: return _m[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = hexa(warna); b.inputs["Roughness"].default_value = kasar; b.inputs["Metallic"].default_value = logam
    if sss: b.inputs["Subsurface Weight"].default_value = sss; b.inputs["Subsurface Radius"].default_value = (.12, .08, .05)
    if tembus: b.inputs["Transmission Weight"].default_value = tembus; b.inputs["IOR"].default_value = 1.33
    _m[n] = m; return m
def batang(seg, r, m):
    """rangka: daftar (titik, titik) jadi satu mesh batang segi empat"""
    v, f = [], []
    for a, b in seg:
        a, b = Vector(a), Vector(b); d = (b - a).normalized(); u = d.orthogonal().normalized() * r; w = d.cross(u); k = len(v)
        v += [p + q for p in (a, b) for q in (u, w, -u, -w)]; f += [(k + i, k + (i + 1) % 4, k + 4 + (i + 1) % 4, k + 4 + i) for i in range(4)] + [(k + 3, k + 2, k + 1, k), (k + 4, k + 5, k + 6, k + 7)]
    return mesh("rangka", v, f, m)
def lengkung(ttk, tebal, m):
    c = bpy.data.curves.new("l", "CURVE"); c.dimensions = "3D"; c.bevel_depth = tebal; c.bevel_resolution = 4; s = c.splines.new("NURBS"); s.points.add(len(ttk) - 1); s.use_endpoint_u = True; s.order_u = 3
    for p, q in zip(s.points, ttk): p.co = (*q, 1)
    return taruh(bpy.data.objects.new("l", c), m)
def bola(x, y, z, r, m, seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=r, location=(x, y, z)); o = bpy.context.object; o.data.materials.append(m); bpy.ops.object.shade_smooth()
    if KOL: [c.objects.unlink(o) for c in list(o.users_collection)]; KOL.objects.link(o)
    return o
def butiran(daftar, m, seg=2):
    """banyak bola kecil (busa, tanah, tetes) dalam satu mesh: [(x, y, z, r)]"""
    import bmesh
    b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=seg, radius=1); bv = [p.co.copy() for p in b.verts]; bf = [[p.index for p in q.verts] for q in b.faces]; v, f = [], []
    for x, y, z, r in daftar: k = len(v); v += [p * r + Vector((x, y, z)) for p in bv]; f += [[k + i for i in q] for q in bf]
    return mesh("butir", v, f, m, True)
def kepul(x, y, z, r, m, benih=0, gepeng=.85, rinci=5):
    """gumpalan asap tanah liat"""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=rinci, radius=1, location=(x, y, z)); o = bpy.context.object
    for v in o.data.vertices:
        n = v.co.normalized(); g = Vector((benih * 7.1, benih * 3.3, 0)); q = sum(abs(noise.noise(n * k + g)) * a for k, a in ((1.6, .55), (3.4, .3), (7., .13)))
        v.co = n * r * (.72 + q * 1.25)
    o.scale.z = gepeng; o.data.materials.append(m); o.data.polygons.foreach_set("use_smooth", [True] * len(o.data.polygons)); return o
def nyala_api(x, y, z, r, pjg, luar="#FF6A12", inti="#FFE9A8", kuat=9):
    """semburan ke bawah: selubung jingga yang memudar di tepi + inti terang"""
    for n, c, k, R, P in (("api_l" + luar, luar, kuat, r, pjg), ("api_i" + inti, inti, kuat * 3, r * .55, pjg * .62)):
        if n not in _m:
            m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; [N.remove(q) for q in list(N) if q.type != "OUTPUT_MATERIAL"]
            g = N.new("ShaderNodeTexCoord"); s = N.new("ShaderNodeSeparateXYZ"); L.new(g.outputs["Generated"], s.inputs[0]); lw = N.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = .4; iv = N.new("ShaderNodeMapRange"); [setattr(iv.inputs[a], "default_value", b) for a, b in {"From Min": .2, "From Max": .95, "To Min": 1, "To Max": 0}.items()]; L.new(lw.outputs["Facing"], iv.inputs["Value"])
            zr = N.new("ShaderNodeMapRange"); zr.interpolation_type = "SMOOTHSTEP"; zr.inputs["From Max"].default_value = .75; L.new(s.outputs["Z"], zr.inputs["Value"]); q = N.new("ShaderNodeMath"); q.operation = "MULTIPLY"; L.new(iv.outputs[0], q.inputs[0]); L.new(zr.outputs[0], q.inputs[1])
            e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = hexa(c); e.inputs[1].default_value = k; tr = N.new("ShaderNodeBsdfTransparent"); mx = N.new("ShaderNodeMixShader"); L.new(q.outputs[0], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(e.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs[0]); _m[n] = m
        putar(x, y, z - P, [(.004, 0)] + [(R * (math.sin(i / 14 * math.pi * .78) ** .7) , P * i / 14) for i in range(1, 15)], _m[n], 40)

# ---------- langit & bumi (dari Ep 03 set_angkasa) ----------
def langit(bawah, atas, terang, bintang=0, tengah=None, kabut="#5B3FA8"):
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links; bg = N["Background"]; c = N.new("ShaderNodeTexCoord"); s = N.new("ShaderNodeSeparateXYZ"); r = N.new("ShaderNodeValToRGB")
    L.new(c.outputs["Generated"], s.inputs[0]); L.new(s.outputs["Z"], r.inputs[0]); e = r.color_ramp.elements; e[0].color = hexa(bawah); e[1].color = hexa(atas); e[1].position = .6
    if tengah: e.new(.18).color = hexa(tengah)
    out = r.outputs[0]
    if bintang:
        v = N.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = 90; L.new(c.outputs["Generated"], v.inputs["Vector"]); m = N.new("ShaderNodeMapRange"); [setattr(m.inputs[k], "default_value", q) for k, q in {"From Min": .0, "From Max": .085, "To Min": bintang, "To Max": 0}.items()]; L.new(v.outputs["Distance"], m.inputs["Value"])
        nz = N.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 2.4; nz.inputs["Detail"].default_value = 7; L.new(c.outputs["Generated"], nz.inputs["Vector"]); nr = N.new("ShaderNodeValToRGB"); nr.color_ramp.elements[0].position = .48; nr.color_ramp.elements[0].color = (0, 0, 0, 1); nr.color_ramp.elements[1].position = .78; nr.color_ramp.elements[1].color = hexa(kabut); L.new(nz.outputs[0], nr.inputs[0])
        a = N.new("ShaderNodeVectorMath"); L.new(out, a.inputs[0]); L.new(m.outputs[0], a.inputs[1]); b = N.new("ShaderNodeVectorMath"); L.new(a.outputs[0], b.inputs[0]); L.new(nr.outputs[0], b.inputs[1]); out = b.outputs[0]
    L.new(out, bg.inputs[0]); bg.inputs[1].default_value = terang

# ---------- pot tanaman (tinggi ±1.0, alas di 0) ----------
def helai(dasar, arah, naik_, pjg, lebar, m, layu=.9, n=12):
    """satu daun: pelepah melengkung, tulang tengah cekung"""
    v, f = [], []; a = Vector((math.cos(arah), math.sin(arah), 0)); sp = Vector((-a.y, a.x, 0)); p = Vector(dasar); e = naik_
    for i in range(n + 1):
        t = i / n; w = lebar * math.sin(math.pi * min(1, t * .93 + .07)) ** .8 * (1 - .25 * t) + .004; tg = a * math.cos(e) + Vector((0, 0, math.sin(e))); nr = tg.cross(sp)
        for j, k in ((-1, .22), (-.5, .06), (0, 0), (.5, .06), (1, .22)): v.append(p + sp * j * w - nr * k * w * (1 + .3 * math.sin(t * 17 + j)))
        p = p + tg * pjg / n; e -= layu * 2 * t / n * 1.6
    for i in range(n):
        for j in range(4): k = i * 5 + j; f.append((k, k + 1, k + 6, k + 5))
    o = mesh("helai", v, f, m, True); q = o.modifiers.new("t", "SOLIDIFY"); q.thickness = .008; o.modifiers.new("h", "SUBSURF").render_levels = 1; return o
POT = kumpul("pot"); random.seed(5)
tl = mat("terakota", "#C65A2E", .7, noda=.22, skala=7, tonjol=.12); putar(0, 0, 0, [(.2, 0), (.215, .012), (.285, .36), (.29, .365), (.33, .365), (.342, .38), (.345, .47), (.335, .485), (.3, .485), (.29, .47), (.285, .42)], tl, 56)
tn = mat("tanahpot", "#3A2418", .95, noda=.4, skala=30, tonjol=.6); putar(0, 0, .4, [(.29, 0), (.288, .035), (.15, .055), (.001, .06)], tn, 40); butiran([(math.cos(a) * r, math.sin(a) * r, .445 + (.25 - r) * .06, random.uniform(.008, .022)) for a, r in ((random.uniform(0, 6.28), .27 * random.random() ** .5) for _ in range(150))], tn, 1)
hj = [licin("hijau%d" % i, c, .42, .25) for i, c in enumerate(("#3FA63A", "#5CC04A", "#2F8A3A"))]; lengkung([(0, 0, .42), (.02, .01, .6), (-.015, 0, .78), (.0, 0, .92)], .017, hj[2])
for i, (z, a, e, p, l) in enumerate(((.56, .3, .75, .42, .105), (.58, 3.5, .8, .4, .1), (.66, 2.1, .85, .36, .09), (.7, 5.2, .8, .37, .095), (.78, .9, 1.05, .3, .075), (.8, 4.1, 1.05, .3, .075), (.9, 2.6, 1.3, .2, .05), (.91, 5.8, 1.35, .19, .045))): helai((0, 0, z), a, e, p, l, hj[i % 3])
selesai(POT)

# ---------- botol soda terbalik (corong di 0, alas di ±1.3) ----------
BOTOL = kumpul("botol"); B = 1.3
_soda = licin("soda", "#FF7A12", .2, .4); _b = _soda.node_tree.nodes["Principled BSDF"]; _b.inputs["Emission Color"].default_value = hexa("#FF6A00"); _b.inputs["Emission Strength"].default_value = .55
prof = [(.062, 0), (.07, .012), (.07, .03), (.058, .036), (.058, .07), (.085, .075), (.085, .095), (.06, .1), (.066, .16), (.11, .26), (.19, .38), (.232, .48), (.24, .56), (.232, .6), (.226, .62), (.226, .94), (.232, .96), (.24, 1.0), (.24, 1.16), (.225, 1.25), (.17, B)]
putar(0, 0, 0, prof, licin("plastik", "#FFE9D2", .04, 0, 1.), 64); putar(0, 0, .1, [(r * .93, z - .1) for r, z in prof if .1 < z < 1.2], _soda, 48)
lb = mat("labelsoda", "#F4F1E8", .4, noda=.12); putar(0, 0, .63, [(.233, 0), (.233, .3)], lb, 64)
for z, h, c in ((.655, .05, "#E8442E"), (.855, .05, "#E8442E")): putar(0, 0, z, [(.236, 0), (.236, h)], mat("pita" + c, c, .4), 64)
bt = [(math.cos(a) * .24, math.sin(a) * .24) for a in (i / 6 * 6.283 for i in range(6))]
for x, y in bt: o = putar(x, y, .78, [(.034, -.004), (.034, .006), (.001, .008)], mat("bulat", "#FF8A1E", .4), 24); o.rotation_euler = (math.pi / 2, 0, math.atan2(y, x) + math.pi / 2)
tm = mat("tali", "#D9B77E", .9, noda=.35, skala=40, tonjol=.5)
for z, r in ((.56, .252), (.585, .25), (1.04, .252), (1.065, .254), (1.09, .252)): lengkung([(math.cos(i / 32 * 6.4) * r, math.sin(i / 32 * 6.4) * r, z + .008 * math.sin(i)) for i in range(34)], .013, tm)
selesai(BOTOL)
# botol + pot terikat di atasnya
ROKET = kumpul("terbang"); e = pasang(BOTOL, 0, 0, 0); f = pasang(POT, 0, 0, B - .01)
for o in (e, f): sc.collection.objects.unlink(o); KOL.objects.link(o)
for i in range(5):
    a = i / 5 * 6.283 - 1.2; c, s = math.cos(a), math.sin(a); lengkung([(c * .256, s * .256, .57), (c * .262, s * .262, 1.06), (c * .28, s * .28, 1.3), (c * .335, s * .335, 1.62), (c * .36, s * .36, 1.70), (c * .355, s * .355, 1.78), (c * .3, s * .3, 1.795)], .012, tm)
lengkung([(math.cos(i / 32 * 6.4) * .357, math.sin(i / 32 * 6.4) * .357, 1.7 + .008 * math.sin(i)) for i in range(34)], .014, tm)
for s in (-1, 1): lengkung([(0, -.36, 1.7), (s * .07, -.4, 1.77), (s * .12, -.4, 1.72), (s * .06, -.385, 1.68), (0, -.36, 1.7), (s * .06, -.4, 1.56), (s * .09, -.4, 1.46)], .012, tm)
selesai(ROKET)

# ---------- tabung besar (jari-jari 1, tinggi 15, alas mesin di 0) ----------
TABUNG = kumpul("tabung"); random.seed(11)
pt = mat("cattabung", "#EFECE4", .38, noda=.3, skala=.9, tonjol=.05); jg = mat("jingga", "#F47A1C", .4, noda=.22, skala=2); gl = mat("gelap", "#2A2D3A", .5, .3, noda=.3)
bj = mat("bajat", "#AEB6C4", .3, .85, noda=.35, skala=3); putar(0, 0, 1, [(1, 0), (1, 13)], pt, 80); putar(0, 0, 14, [(1, 0), (.98, .1), (.9, .9), (.86, 1), (.8, 1.02), (.78, .8), (.001, .78)], gl, 80)
putar(0, 0, .8, [(1.05, 0), (1.05, .8), (1.0, .95)], gl, 80)
for z, h in ((3.1, .75), (10.9, .4), (11.5, .4)): putar(0, 0, z, [(1.006, 0), (1.006, h)], jg, 80)
for z in range(2, 14): putar(0, 0, z + .4, [(1.0, -.02), (1.012, -.012), (1.012, .012), (1.0, .02)], bj, 80)
for i in range(46):  # tambalan pelat + paku
    a, z, w_, h = random.uniform(0, 6.283), random.uniform(1.8, 12.8), random.uniform(.25, .6), random.uniform(.2, .55); n = 7; v = [(1.018 * math.cos(a + w_ * (j / n - .5)), 1.018 * math.sin(a + w_ * (j / n - .5)), z + k * h) for k in (0, 1) for j in range(n + 1)]
    o = mesh("tambal", v, [(j, j + 1, j + n + 2, j + n + 1) for j in range(n)], random.choice((pt, bj, mat("tambal2", "#D8D2C2", .45, noda=.35, skala=2), mat("tambal3", "#C9D2DC", .4, .4, noda=.3))), True); o.modifiers.new("t", "SOLIDIFY").thickness = .02
    butiran([(1.03 * math.cos(a + w_ * q * .44), 1.03 * math.sin(a + w_ * q * .44), z + h * r, .016) for q in (-1, 0, 1) for r in (.1, .9)], bj, 1)
putar(.0, -1.03, 1.6, [(.05, 0), (.05, 11.6)], bj, 12)
for i in range(7): a = i / 6 * 6.283; x, y = (0, 0) if i == 6 else (.62 * math.cos(a), .62 * math.sin(a)); putar(x, y, 0, [(.3, 0), (.27, .2), (.2, .5), (.12, .82), (.11, .85), (.13, .5), (.24, .18), (.285, 0)], mat("corong", "#5A5248", .35, .85, noda=.4, skala=5), 32)
for i in range(4):  # sirip kisi di atas
    a = i / 4 * 6.283 + .5; c, s = math.cos(a), math.sin(a); P_ = lambda u, h: (c * (1 + u) - s * 0, s * (1 + u), 12.95 + h); batang([(P_(.04, 0), P_(.95, 0)), (P_(.04, .5), P_(.95, .5)), (P_(.95, 0), P_(.95, .5))] + [(P_(.04 + k * .152, 0), P_(.04 + (k + 1) * .152, .5)) for k in range(6)] + [(P_(.04 + k * .152, .5), P_(.04 + (k + 1) * .152, 0)) for k in range(6)], .025, bj)
selesai(TABUNG)
# bagian terpisah: mesin (bawah) dan badan, untuk adegan merakit
MESIN, BADAN = bpy.data.collections.new("mesin"), bpy.data.collections.new("badan")
for k in (MESIN, BADAN): sc.collection.children.link(k); sc.view_layers[0].layer_collection.children[k.name].exclude = True
for o in TABUNG.objects: (MESIN if o.location.z + max(v[2] for v in o.bound_box) < 1.8 else BADAN).objects.link(o)
KAKI = kumpul("kaki")  # engsel di 0, menjulur ke +z; diputar ke luar saat terbuka
batang([((0, -.32, 0), (0, -.09, 3.7)), ((0, .32, 0), (0, .09, 3.7)), ((0, -.32, 0), (0, .32, 0)), ((0, -.25, 1.2), (0, .25, 1.2)), ((0, -.18, 2.3), (0, .18, 2.3))], .085, gl); mesh("sayap", [(.03, -.3, 0), (.03, .3, 0), (.03, .09, 3.6), (.03, -.09, 3.6)], [(0, 1, 2, 3)], pt).modifiers.new("t", "SOLIDIFY").thickness = .06
balok(0, 0, 3.6, .22, .6, .3, jg, .05); selesai(KAKI)
APIK = kumpul("apik")
for i in range(7): a = i / 6 * 6.283; x, y = (0, 0) if i == 6 else (.62 * math.cos(a), .62 * math.sin(a)); nyala_api(x, y, .08, .36, 3.1 if i < 6 else 4.2)
selesai(APIK)
def kumpul_kepul(n, m, kali):
    out = []
    for i in range(kali):
        k = kumpul(f"{n}{i}"); o = kepul(0, 0, 0, 1, m, i * 3 + 1, .85, 4); [c.objects.unlink(o) for c in list(o.users_collection)]; k.objects.link(o); selesai(k); out.append(k)
    return out
