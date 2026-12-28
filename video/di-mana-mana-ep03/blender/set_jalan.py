"""Jalan malam sehabis hujan: toko utama + tiga toko lain."""
# ---------- jalan, trotoar ----------
bata = lantai("bata", "#B4553F", "#8A3F35", "#2E2026", .42, .2, .38)
o = mesh("trotoar", [(-30, -5, .14), (30, -5, .14), (30, 1, .14), (-30, 1, .14)], [(0, 1, 2, 3)], bata)
mesh("tanah", [(-60, .9, .1), (60, .9, .1), (60, 90, .1), (-60, 90, .1)], [(0, 1, 2, 3)], mat("rumput", "#27483A", .9, noda=.5, skala=1.5))
mesh("jalan", [(-40, -30, 0), (40, -30, 0), (40, -5.2, 0), (-40, -5.2, 0)], [(0, 1, 2, 3)], aspal())
for i in range(-9, 10): balok(i * 1.3, -5.1, 0, 1.28, .26, .2, mat("kerbP", "#E8E4DA", .5, noda=.45, skala=7, tonjol=.15) if i % 2 else mat("kerbH", "#22232E", .5, noda=.3, skala=7, tonjol=.15), .03)
for i in range(-4, 5): balok(i * 3.2 + .6, -8.6, 0, 1.7, .14, .004, mat("marka", "#E9E5D8", .45, noda=.4, skala=9), 0)

# ---------- pernak-pernik depan ----------
galonb = mat("galon", "#3E9BE8", .08); galonb.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = .65
G = [(.02, 0), (.13, 0), (.14, .03), (.14, .12), (.128, .14), (.14, .16), (.14, .27), (.128, .29), (.14, .31), (.135, .36), (.06, .44), (.05, .45), (.05, .5), (.001, .5)]
besi = mat("besi", "#C9CED6", .3, .9)
for k in range(3):
    for i in range(3): putar(2.0 + i * .33, -.55, .2 + k * .56, G, galonb, 24); putar(2.0 + i * .33, -.55, .68 + k * .56, [(.055, 0), (.055, .05), (.001, .05)], mat("tutup", "#F7F7F7", .4), 16)
    balok(2.33, -.55, .165 + k * .56, 1.08, .36, .025, besi, 0)
for x in (1.8, 2.86):
    for y in (-.72, -.38): balok(x, y, .14, .03, .03, 1.75, besi, 0)
lg = gambar("galon", .12)
for k in range(3):
    for i in range(3):
        n = 24; r = .1425; o = mesh("lbl", [(r * math.cos(6.2832 * j / n), r * math.sin(6.2832 * j / n), h) for h in (0, .1) for j in range(n)], [(j, (j + 1) % n, n + (j + 1) % n, n + j) for j in range(n)], lg, True); uv = o.data.uv_layers.new(); o.location = (2.0 + i * .33, -.55, .365 + k * .56); o.rotation_euler.z = random.uniform(-.5, .5) + .8
        for p in o.data.polygons:
            for li, (du, dv) in zip(p.loop_indices, ((0, 0), (1, 0), (1, 1), (0, 1))): uv.data[li].uv = ((p.index + du) / n, dv)
gas = mat("gas", "#7BC943", .35, noda=.12, skala=8)
for i, (x, y) in enumerate(((-2.55, -.6), (-2.2, -.72), (-2.38, -.32))): putar(x, y, .15, [(.1, 0), (.12, .03), (.16, .1), (.165, .2), (.13, .29), (.05, .33), (.05, .37), (.001, .37)], gas, 24); putar(x, y, .46, [(.1, 0), (.1, .1), (.085, .1), (.085, 0)], gas, 20)
def pot(x, y, s):
    putar(x, y, .14, [(.13 * s, 0), (.19 * s, .32 * s), (.21 * s, .34 * s), (.21 * s, .38 * s), (.17 * s, .38 * s), (.001, .33 * s)], mat("pot", "#B5603A", .7, noda=.3, skala=9, tonjol=.1), 24)
    for i in range(16):
        a = i * 2.4; l = random.uniform(.5, .95) * s; v = []; n = 7
        for j in range(n + 1): q = j / n; r = l * q * .8; h = .36 * s + l * (1.25 * q - .85 * q * q); w = .075 * s * math.sin(math.pi * min(1, q * .92 + .06)); v += [(r * math.cos(a) - w * math.sin(a), r * math.sin(a) + w * math.cos(a), h), (r * math.cos(a) + w * math.sin(a), r * math.sin(a) - w * math.cos(a), h)]
        o = mesh("daunp", v, [(2*j, 2*j+1, 2*j+3, 2*j+2) for j in range(n)], mat("hijau", "#3F9B4A", .4, noda=.25, skala=5), True); o.location = (x, y, .14)
pot(-3.05, -1.0, 1.15); pot(3.35, -1.0, 1.25)
def serak(n, x0, x1, y0, y1, z, warna_, uk):
    """daun kering/kerikil berserakan"""
    for w_ in warna_:
        v, f = [], []
        for _ in range(n):
            a, s_ = random.uniform(0, 6.28), uk * random.uniform(.6, 1.3); x, y = random.uniform(x0, x1), random.uniform(y0, y1); k = len(v); q = [(-1, 0, .0), (-.3, .42, .012), (.5, .34, .02), (1.1, 0, .004), (.5, -.34, .014), (-.3, -.42, .01)]
            v += [(x + s_ * (p * math.cos(a) - r * math.sin(a)), y + s_ * (p * math.sin(a) + r * math.cos(a)), z + .004 + h * random.uniform(.6, 2.2)) for p, r, h in q]; f.append(tuple(range(k, k + 6)))
        mesh("serak", v, f, mat("s" + w_, w_, .6, noda=.3, skala=30))
serak(34, -6, 6, -4.8, -.5, .145, ["#B8732E", "#8C4A22", "#C99A3A", "#5F7A35"], .05); serak(26, -6, 6, -7.6, -5.3, .003, ["#B8732E", "#8C4A22"], .05); serak(420, -7, 7, -5, 0, .142, ["#4A3A36"], .009)
for i in range(60): daun(random.uniform(-5, 5.2), random.choice((-4.93, -.12)) + random.uniform(-.03, .03), .15, random.uniform(.03, .08), 14, mat("rumputk", "#4E7A36", .6), 1., .035)
def motor(x, y, rz):
    e = bpy.data.objects.new("motor", None); sc.collection.objects.link(e); L_ = []; bd, hj_, kr_ = mat("bodi", "#C8202C", .16), mat("plast", "#1B1C24", .5), besi
    def r(o): L_.append(o); return o
    def bentuk(pts, w, m, tumpul=.03):
        n = len(pts); o = mesh("m", [(px, s * w / 2, pz) for s in (-1, 1) for px, pz in pts], [tuple(range(n)), tuple(range(n, 2 * n))[::-1]] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)], m, True); q = o.modifiers.new("t", "BEVEL"); q.width = tumpul; q.segments = 4; q.limit_method = "ANGLE"; o.data.set_sharp_from_angle(angle=.6); return r(o)
    for wx in (-.62, .62):
        o = putar(wx, .05, .28, [(.2, -.05), (.265, -.045), (.285, 0), (.265, .045), (.2, .05), (.2, -.05)], mat("ban", "#15151A", .85, tonjol=.4), 40); o.rotation_euler.x = math.pi / 2; o.location.y = 0; r(o)
        for i in range(6): q = r(balok(0, 0, 0, .39, .03, .035, kr_, .006)); q.location = (wx, 0, .28); q.rotation_euler.y = i * math.pi / 3
        o = putar(wx, 0, .28, [(.12, 0), (.12, .006), (.05, .006)], kr_, 28); o.rotation_euler.x = math.pi / 2; o.location.y = -.06; r(o)
    bentuk([(-.95, .62), (-.88, .74), (-.3, .72), (-.2, .56), (-.12, .4), (-.3, .33), (-.55, .47), (-.85, .55)], .27, bd, .05)
    bentuk([(-.92, .745), (-.86, .8), (-.5, .83), (-.12, .79), (-.08, .73), (-.3, .71), (-.88, .73)], .27, mat("jok", "#23222B", .75, tonjol=.25), .035)
    bentuk([(-.3, .33), (.3, .3), (.33, .36), (-.12, .42)], .3, hj_, .02); bentuk([(.28, .3), (.36, .34), (.56, .88), (.5, 1.0), (.42, .96), (.24, .42)], .34, bd, .05); bentuk([(.36, .47), (.55, .6), (.8, .57), (.9, .42), (.82, .5), (.62, .53), (.45, .42)], .13, bd, .02)
    bentuk([(.42, .96), (.5, 1.02), (.62, .98), (.6, .88), (.5, .86)], .24, hj_, .03); r(balok(.6, 0, .9, .05, .17, .09, mat("lampum", "#FFF3D0", .1, pancar=.8), .02)); r(balok(-.95, 0, .63, .04, .16, .07, mat("lampub", "#E8202C", .2, pancar=1.2), .01))
    for s_ in (-1, 1):
        r(kabel(((.48, 0, 1.0), (.4, s_ * .32, 1.05)), .014, kr_)); r(kabel(((.41, s_ * .24, 1.045), (.39, s_ * .36, 1.055)), .022, hj_)); r(kabel(((.46, s_ * .2, 1.03), (.5, s_ * .27, 1.24)), .007, hj_)); o = r(balok(.5, s_ * .3, 1.2, .02, .15, .09, hj_, .02)); r(kabel(((.62, s_ * .06, .28), (.5, s_ * .06, .75)), .02, kr_))
    r(kabel(((-.2, -.17, .28), (-.85, -.18, .42)), .045, kr_)); r(balok(-.3, 0, .2, .4, .22, .2, mat("mesin", "#6E727C", .45, .6), .03)); r(kabel(((-.1, -.14, .3), (-.22, -.3, .02)), .013, hj_))
    o = r(papan(-.99, 0, .42, .24, .1, gambar("plat", .1), rz=-math.pi / 2)); 
    for o in L_: o.parent = e
    e.location = (x, y, .14); e.rotation_euler = (.07, 0, rz)
motor(2.35, -2.55, 2.72)
# standing banner promo
papan(-1.62, -1.55, .3, .62, 1.55, gambar("promo", .22), rz=.12, rx=-.06); balok(-1.62, -1.5, .14, .5, .35, .05, abu, rz=.12); balok(-1.63, -1.43, .16, .03, .03, 1.65, besi, 0)
# kerucut & kursi plastik
putar(1.45, -4.35, .15, [(.2, 0), (.2, .04), (.13, .05), (.03, .58), (.001, .58)], mat("kerucut", "#FF6A1F", .45), 24); putar(1.45, -4.35, .38, [(.098, 0), (.072, .14)], mat("strip", "#F7F4EA", .4), 24)
# totem tinggi
tx, ty = -3.05, -2.6
balok(tx, ty, .14, .7, .7, .3, mat("beton", "#A9A6A2", .8, noda=.3, skala=6, tonjol=.2)); balok(tx, ty, .4, .2, .2, 5.6, besi)
balok(tx, ty, 5.3, 1.75, .34, 1.27, putih, .03); papan(tx, ty - .176, 5.35, 1.68, 1.17, gambar("totem", 1.25))
# tiang listrik, kabel, lampu jalan
hitam = mat("hitam", "#171826", .6)
putar(4.6, -3.9, .1, [(.13, 0), (.09, 9), (.001, 9)], mat("tiang", "#4A4650", .8, noda=.3, skala=5, tonjol=.2), 16)
for z in (8.0, 8.5): balok(4.6, -3.9, z, 1.7, .1, .1, hitam)
for i, x in enumerate((3.85, 4.3, 4.9, 5.35)):
    kabel(((x, -3.9, 8.65 - (i % 2) * .5), (x - 16, 3 + i, 9.4 - i * .3)), .014, hitam, 1.1); kabel(((x, -3.9, 8.65), (x + 9, -2, 8.6)), .014, hitam, .5)
balok(3.95, -3.9, 6.5, 1.3, .07, .07, hitam); balok(3.35, -3.9, 6.42, .5, .2, .09, hitam); balok(3.35, -3.9, 6.4, .4, .14, .02, mat("ljalan", "#FFD9A0", .5, pancar=30), 0)
o = lampu("SPOT", 3.35, -3.9, 6.35, 2600, "#FFB05C", .12); o.data.spot_size = 2.1; o.data.spot_blend = .8
# untaian bohlam
a, b = Vector((-3.05, -2.6, 5.0)), Vector((4.55, -3.9, 5.6)); kabel((a, b), .01, hitam, .75)
for i in range(1, 15):
    q = i / 15; p = a.lerp(b, q); p.z -= .75 * 4 * q * (1 - q); putar(p.x, p.y, p.z - .17, [(.001, 0), (.045, .03), (.055, .08), (.025, .14), (.02, .17)], mat("bohlam", "#FFD08A", .4, pancar=22), 12)
# pohon
hj = mat("daun", "#2F6B45", .5, noda=.45, skala=3); putar(5.6, .8, .1, [(.24, 0), (.17, 2.2), (.13, 4.4), (.001, 4.4)], mat("kayu", "#5B4032", .85, noda=.4, skala=7, tonjol=.3), 14)
for x, y, z, r in ((5.5, .6, 5.0, 1.6), (4.6, .2, 5.9, 1.15), (6.5, .9, 5.9, 1.5), (5.4, .9, 6.7, 1.3)): daun(x, y, z, r, 1500, hj, uk=.24)
for i in range(16): daun(-9 + i * 1.25 + random.uniform(-.3, .3), 7.5 + random.uniform(-1, 1), .5, random.uniform(.8, 1.4), 420, hj, uk=.26)

# ---------- latar: rumah + toko lagi, lagi, dan lagi ----------
for i in range(26):
    y = random.uniform(13, 34); x = random.uniform(-1, 1) * (8 + y * .62); w, h = random.uniform(2.6, 4.6), random.uniform(3, 6.4) + y * .06
    c = mat(f"r{i % 5}", ["#5A6C9A", "#6A6590", "#4C6489", "#77688C", "#51759A"][i % 5], .8, noda=.2, skala=1.4); balok(x, y, 0, w, 3, h, c)
    q = w / 2 + .3; o = mesh("atap", [(-q, -1.8, 0), (q, -1.8, 0), (q, 1.8, 0), (-q, 1.8, 0), (-q, 0, 1.3), (q, 0, 1.3)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4)], mat("genting", "#7A3E45", .7, noda=.3, skala=4)); o.location = (x, y, h)
    for k in range(3):
        if random.random() < .55: balok(x - w/2 + .6 + k * (w - 1.2) / 2, y - 1.51, h * random.choice((.3, .62)), .55, .04, .75, mat("jendela", "#FFC46B", .5, pancar=3.2), 0)
bukit = mesh("bukit", [(-60, 40, 0)] + [(-60 + i * 4, 44, 5 + 8.5 * math.exp(-((i - 17.5) / 5) ** 2) + 1.2 * math.sin(i * .8)) for i in range(31)] + [(60, 40, 0)], [tuple(range(33))], mat("bukitm", "#34507A", .95))
salin(8.2, 15, .1, 1.05, -.25); salin(-9.5, 21, .1, 1.15, .2); salin(10.5, 42, 12.6, 1.0, -.15)

# ---------- cahaya, langit, kamera ----------
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links; bg = N["Background"]
c = N.new("ShaderNodeTexCoord"); s = N.new("ShaderNodeSeparateXYZ"); r = N.new("ShaderNodeValToRGB"); L.new(c.outputs["Generated"], s.inputs[0]); L.new(s.outputs["Z"], r.inputs[0]); L.new(r.outputs[0], bg.inputs[0])
e = r.color_ramp.elements; e[0].position = .0; e[0].color = hexa("#5A5F9E"); e[1].position = .55; e[1].color = hexa("#141B45"); q = e.new(.2); q.color = hexa("#2F3B86"); bg.inputs[1].default_value = .55
o = lampu("SUN", 0, 0, 10, 1.3, "#8FA8FF", .03, (.75, .2, -.5))
bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=3.2, location=(-14, 75, 41)); bpy.context.object.data.materials.append(mat("bulan", "#FFF3D0", .9, pancar=3.2, noda=.12, skala=.6)); bpy.ops.object.shade_smooth()
MUKA = True
