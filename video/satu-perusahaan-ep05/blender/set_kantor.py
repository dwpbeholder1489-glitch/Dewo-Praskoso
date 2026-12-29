"""Kantor kecil tahun 2010: meja, telepon meja merah, papan tulis, kalender, rak helm, kipas. Lebar 6,4 m, dinding belakang y=2,6. Meja (.2; .9), tinggi .78. Telepon di (-.15; .62)."""
MIST, EKS = (12, 50, .10, (1.0, .86, .66)), .22
random.seed(3); langit("#FFE9C8", "#8CC4F0", .7)
mesh("lt", [(-4, -9, 0), (4, -9, 0), (4, 3, 0), (-4, 3, 0)], [(0, 1, 2, 3)], lantai("ubink", "#D9C7A6", "#C9B48E", "#8E7A58", .45, .45, .0, .35))
dk = mat("dindingk", "#F0D9A8", .9, noda=.3, skala=1.4, tonjol=.12); dh = mat("dindingh", "#5E9C94", .8, noda=.35, skala=1.6, tonjol=.12)
balok(0, 2.7, 0, 8, .2, 3.4, dk, 0); balok(0, 2.585, 0, 8, .05, 1.05, dh, 0); balok(0, 2.56, 1.05, 8, .07, .06, kayu, .01)
for s in (-1, 1): balok(s * 3.9, -2, 0, .2, 9.4, 3.4, dk, 0); balok(s * 3.785, -2, 0, .05, 9.4, 1.05, dh, 0); balok(s * 3.76, -2, 1.05, .07, 9.4, .06, kayu, .01)
balok(0, -2, 3.4, 8, 9.6, .1, mat("plafon", "#EFE8D8", .95, noda=.3), 0)
# jendela kiri + cahaya
balok(-3.76, .4, 1.25, .06, 1.7, 1.35, putih, .01); balok(-3.73, .4, 1.32, .06, 1.54, 1.2, mat("langitj", "#FFE7B0", .5, pancar=3.2), 0); [balok(-3.69, .4 + v, 1.32, .05, .05, 1.2, putih, 0) for v in (-.38, 0, .38)]
for i in range(9): balok(-3.62, .4, 2.62 - i * .07, .10, 1.75, .012, mat("krei", "#E9DDBB", .6), 0)
# meja kayu + laci
mk = mat("mejak", "#A8683A", .45, noda=.4, skala=5, tonjol=.15); balok(.2, .9, .72, 2.3, .95, .06, mk, .012); [balok(.2 + s * .92, .9, 0, .42, .85, .72, mat("lacik", "#8A5230", .5, noda=.4, skala=5, tonjol=.15), .012) for s in (-1, 1)]; [balok(.2 + s * .92, .465, z, .36, .02, .19, mk, .006) for s in (-1, 1) for z in (.06, .28, .50)]; [putar(.2 + s * .92, .45, z + .09, [(.02, -.01), (.022, .02), (.001, .025)], besi, 14) for s in (-1, 1) for z in (.06, .28, .50)]; balok(.2, 1.28, .1, 1.5, .03, .62, mk, 0)
# telepon meja merah
def telepon(x, y, z, k, rz, w="#D8202C"):
    m = polos_("tlp" + w, w, .22); h_ = polos_("tlph", "#17181E", .4); e = bpy.data.objects.new("tl", None); sc.collection.objects.link(e); L_ = []
    v = [(-.115, -.12, 0), (.115, -.12, 0), (.115, .11, 0), (-.115, .11, 0), (-.105, -.112, .028), (.105, -.112, .028), (.085, .10, .098), (-.085, .10, .098)]; o = mesh("bdn", v, [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m); q = o.modifiers.new("t", "BEVEL"); q.width = .014; q.segments = 5; L_.append(o)
    al = math.atan2(.07, .212)
    pd = balok(0, -.035, .058, .125, .125, .008, putih, .006); pd.rotation_euler.x = al; L_.append(pd)
    for i in range(4):
        for j in range(3): t = balok((j - 1) * .037, -.078 + i * .032, .0525 + i * .0106, .026, .021, .014, h_, .004); t.rotation_euler.x = al; L_.append(t)
    for s in (-1, 1): L_.append(balok(s * .075, .062, .088, .03, .045, .03, m, .008))
    g = pipa_([(-.115, .062, .128), (-.075, .062, .150), (0, .062, .158), (.075, .062, .150), (.115, .062, .128)], .019, m); L_.append(g)
    for s in (-1, 1): o = putar(s * .112, .062, .098, [(.001, 0), (.031, 0), (.035, .012), (.032, .036), (.012, .048), (.001, .048)], m, 28); L_.append(o)
    L_.append(pipa_([(-.13 - .012 * math.sin(i * 1.9) - i * .0022, .055 - i * .0035, .085 - min(i, 24) * .0032 + .010 * math.cos(i * 1.9)) for i in range(60)], .0035, h_))
    for o in L_: o.parent = e
    e.location = (x, y, z); e.scale = (k,) * 3; e.rotation_euler.z = rz; return e
def polos_(n, w, k):
    if n in _m: return _m[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = hexa(w); b.inputs["Roughness"].default_value = k; _m[n] = m; return m
def pipa_(p, r, m):
    c = bpy.data.curves.new("k", "CURVE"); c.dimensions = "3D"; c.bevel_depth = r; c.bevel_resolution = 4; s = c.splines.new("NURBS"); s.points.add(len(p) - 1); s.use_endpoint_u = True; s.order_u = 3; c.use_fill_caps = True
    for i, q in enumerate(p): s.points[i].co = (*q, 1)
    return taruh(bpy.data.objects.new("k", c), m)
telepon(-.15, .66, .78, 1.45, .12)
for i in range(3): balok(-.72 + i * .01, .80, .78 + i * .028, .30, .40, .026, mat("bk%d" % i, ["#2E7FD0", "#F2B21C", "#3BA55D"][i], .6), .004, .1 * i)
balok(.34, .58, .78, .24, .32, .012, putih, .002, -.15); [balok(.34 + .03, .50 + i * .035, .7925, .17, .004, .001, hitam, 0, -.15) for i in range(6)]; p_ = pipa_([(.50, .46, .80), (.56, .66, .80)], .007, polos_("pen", "#1E50B8", .3))
putar(.74, .62, .78, [(.036, 0), (.042, .09), (.038, .09), (.034, .012), (.001, .012)], putih, 28); putar(.74, .62, .85, [(.037, 0), (.001, .001)], polos_("kopi", "#3A1F12", .15), 28)
# monitor tabung
cr = mat("crt", "#D9D2BE", .55, noda=.25); balok(1.0, 1.02, .78, .30, .28, .05, cr, .02, -.3); o = balok(1.0, .98, .84, .42, .38, .38, cr, .04, -.3); balok(1.0 + .0, 1.12, .88, .30, .34, .28, cr, .05, -.3); o = balok(.945, .795, .885, .34, .01, .28, polos_("lyr", "#10283A", .12), .01, -.3); balok(.92, .52, .78, .40, .15, .022, cr, .008, -.12)
# kursi
balok(.2, 1.75, .45, .5, .48, .07, mat("jokk", "#2C6E8E", .7, noda=.2), .03); balok(.2, 2.0, .55, .48, .06, .55, mat("jokk", "#2C6E8E", .7), .03); putar(.2, 1.75, 0, [(.26, 0), (.26, .03), (.03, .06), (.03, .45)], besi, 24)
# dinding: papan tulis, kalender, jam, rak helm 20
papan(1.75, 2.545, 1.35, 1.9, 1.9 * 700 / 1000, gambar("papantulis", .35)); balok(1.75, 2.57, 1.31, 2.0, .03, 1.42, besi, .01); balok(1.75, 2.50, 1.27, 1.6, .10, .03, besi, .005)
papan(-.05, 2.55, 1.55, .78, .78 * 1.3, gambar("kalender", .4)); balok(-.05, 2.57, 1.53, .80, .02, 1.03, putih, .005)
o = putar(-1.05, 2.57, 2.75, [(.001, 0), (.21, 0), (.21, .05), (.19, .055), (.19, .03), (.001, .03)], putih, 48); o.rotation_euler.x = math.pi / 2; [balok(-1.05 + a, 2.525, 2.75 + b, w, .01, h, hitam, 0) for a, b, w, h in ((-.006, 0, .014, .14), (.0, -.006, .10, .014))]
HW = ["#E2502F", "#F4F4F2", "#2E8FD8", "#F2B21C", "#1D1F26"]
for r_ in range(4):
    z = 1.18 + r_ * .42; balok(-2.35, 2.46, z, 2.0, .30, .035, mk, .008)
    for i in range(5): x = -3.15 + i * .40; o = bola(x, 2.42, z + .165, .135, polos_("hl%d" % ((i + r_ * 2) % 5), HW[(i + r_ * 2) % 5], .18), 40); o.scale = (1, 1.12, .98); o = bola(x, 2.35, z + .155, .108, polos_("kch", "#0C0E14", .06), 32); balok(x, 2.40, z + .025, .24, .27, .05, polos_("kch", "#0C0E14", .06), .02)
# kipas angin + dus + sofa tunggu
putar(2.95, 1.75, 0, [(.24, 0), (.24, .03), (.025, .07), (.022, 1.35)], besi, 28); o = putar(2.95, 1.62, 1.45, [(.27, -.05), (.285, 0), (.27, .05), (.26, .05), (.274, 0), (.26, -.05)], putih, 40); o.rotation_euler = (math.pi / 2, 0, -.35)
for i in range(3): a = i * 2.094; q = balok(2.95 + .12 * math.cos(a), 1.62, 1.45 + .12 * math.sin(a), .2, .012, .11, polos_("bl", "#3FA7E0", .2), .004); q.rotation_euler.y = -a
for i in range(12): a = i * math.pi / 6; kabel(((2.95, 1.56, 1.45), (2.95 + .27 * math.cos(a), 1.60, 1.45 + .27 * math.sin(a))), .003, putih)
pot(-3.3, 1.5, 1.35); pot(3.35, .7, 1.25)
for x, y, s, r_ in ((2.5, -.1, .5, .2), (2.55, -.1, .36, -.2)): balok(x, y, 0 if s == .5 else .42, s, s * .8, .42 if s == .5 else .3, mat("dusk", "#C08A55", .85, noda=.3, skala=9), .01, r_)
o = lampu("SUN", 0, 0, 5, 3.4, "#FFD9A0", .03); o.rotation_euler = (Vector((1, .15, -.75))).to_track_quat("-Z", "Y").to_euler()
lampu("AREA", 0, -.4, 3.3, 95, "#FFE8C2", 2.2, (0, 0, 0)); lampu("AREA", 0, -5.5, 2.6, 130, "#FFF3E0", 4, (1.25, 0, 0)); lampu("AREA", -3.5, .4, 1.9, 60, "#FFDDA0", 1.4, (0, -math.pi / 2, 0))
