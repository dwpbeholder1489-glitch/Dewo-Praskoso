"""Halaman rumah siang hari: botol soda menyembur, pot melesat."""
MIST, EKS = (14, 120, .22, (.6, .76, .9)), .05
langit("#FFE3B8", "#0F6FD6", .85, 0, "#5FB2F0"); random.seed(3)
rp = bpy.data.materials.new("rumput"); rp.use_nodes = True; t = rp.node_tree; b = t.nodes["Principled BSDF"]; c = t.nodes.new("ShaderNodeTexCoord"); z = t.nodes.new("ShaderNodeTexNoise"); z.inputs["Scale"].default_value = 1.3; z.inputs["Detail"].default_value = 6; r = t.nodes.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[0].color = hexa("#3E8A2A"); r.color_ramp.elements[1].position = .7; r.color_ramp.elements[1].color = hexa("#8CC63F"); t.links.new(c.outputs["Object"], z.inputs[0]); t.links.new(z.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .7; b.inputs["Subsurface Weight"].default_value = .15; b.inputs["Subsurface Radius"].default_value = (.05, .08, .02)
mesh("tanah", [(-60, -12, 0), (60, -12, 0), (60, 90, 0), (-60, 90, 0)], [(0, 1, 2, 3)], rp)
v, f = [], []
for i in range(52000):
    y = -5.2 + 11 * random.random() ** 1.5; x = random.uniform(-1, 1) * (3.0 + (y + 5.2) * .55); h = random.uniform(.05, .13); a = random.uniform(0, 6.28); w_ = .009; k = len(v); dx, dy = random.gauss(0, .035), random.gauss(0, .035); cx, cy_ = math.cos(a) * w_, math.sin(a) * w_
    v += [(x - cx, y - cy_, 0), (x + cx, y + cy_, 0), (x + dx * .4 + cx * .7, y + dy * .4 + cy_ * .7, h * .6), (x + dx * .4 - cx * .7, y + dy * .4 - cy_ * .7, h * .6), (x + dx, y + dy, h)]; f += [(k, k + 1, k + 2, k + 3), (k + 3, k + 2, k + 4)]
mesh("bilah", v, f, rp)
# pagar kayu
kp = mat("pagar", "#F3EEE2", .6, noda=.28, skala=3, tonjol=.08)
for i in range(46):
    x = -9 + i * .4; h = 1.25 + random.uniform(-.03, .03); o = mesh("bilahpagar", [(-.13, 0, 0), (.13, 0, 0), (.13, 0, h - .16), (0, 0, h), (-.13, 0, h - .16)], [(0, 1, 2, 3, 4)], kp); o.location = (x, 5.2, .06); o.rotation_euler.y = random.gauss(0, .012); q = o.modifiers.new("t", "SOLIDIFY"); q.thickness = .05; o.modifiers.new("b", "BEVEL").width = .012
for z in (.35, .85): balok(0, 5.27, z, 19, .06, .1, kp)
# rumah
tb = mat("tembok", "#F6D9A8", .75, noda=.2, skala=1.5, tonjol=.08); gt = mat("genteng", "#B8452C", .65, noda=.35, skala=5, tonjol=.2); ks = mat("kusen", "#FFFFFF", .45); hx, hy = -4.3, 9.5
balok(hx, hy + 2, 0, 5.4, 4, 3.4, tb, .02)
for s in (-1, 1):
    for i in range(13): t_ = i / 13; o = balok(hx, hy + 2 + s * (2.55 - 2.55 * t_) , 3.3 + 2.0 * t_, 6.2, .3, .075, gt, .02); o.rotation_euler.x = s * -.66
mesh("ampig", [(-2.7, 0, 0), (-2.7, 4, 0), (-2.7, 2, 1.9), (2.7, 0, 0), (2.7, 4, 0), (2.7, 2, 1.9)], [(0, 1, 2), (5, 4, 3)], tb).location = (hx, hy, 3.4)
kj = licin("kacajendela", "#7FB9DE", .06)
for x in (-1.35, 1.35):
    balok(hx + x, hy - .02, 1.5, 1.3, .12, 1.3, ks); balok(hx + x, hy - .07, 1.6, 1.1, .08, 1.1, kj, 0); balok(hx + x, hy - .1, 1.6, .06, .08, 1.1, ks, 0); balok(hx + x, hy - .1, 2.12, 1.1, .08, .06, ks, 0); balok(hx + x, hy - .25, 1.3, 1.3, .4, .2, mat("kotakbunga", "#8A5A34", .7, noda=.3)); daun(hx + x, hy - .25, 1.62, .42, 160, licin("semak", "#3F9A3A", .5, .2), .4, .1); butiran([(hx + x + random.uniform(-.5, .5), hy - .35 + random.uniform(-.1, .1), random.uniform(1.6, 1.78), .05) for _ in range(14)], licin("bunga", "#F2506E", .5, .2), 2)
# pohon & semak
def pohon(x, y, s, w):
    putar(x, y, 0, [(.2 * s, 0), (.13 * s, 1.6 * s), (.09 * s, 2.6 * s)], mat("batangp", "#7A5234", .85, noda=.4, skala=6, tonjol=.4), 14); m = licin("daunp" + w, w, .55, .25)
    for i in range(7): kepul(x + random.uniform(-.9, .9) * s, y + random.uniform(-.7, .7) * s, (2.6 + random.uniform(-.1, 1.3)) * s, random.uniform(.75, 1.05) * s, m, i + x, .9, 5)
pohon(3.9, 8.6, 1.25, "#4FA83E"); pohon(6.6, 14, 1.7, "#3B8F3C"); pohon(-9.5, 17, 2., "#3B8F3C"); pohon(1.2, 20, 1.7, "#5CAF48")
for x, y, s in ((-7.4, 4.6, .7), (3.1, 4.75, .55), (4.4, 4.6, .8), (-2.2, 4.85, .45)): kepul(x, y, .3 * s, s, licin("semak", "#3F9A3A"), x, .8)
for i in range(6): kepul(-14 + i * 6.5 + random.uniform(-2, 2), 70, 24 + random.uniform(-6, 9), random.uniform(4, 7), licin("awan", "#FFFFFF", .9, .4), i + 40, .5)
# botol + pot terbang
X, Y, Z, T = .3, -.9, 1.62, .15
R = pasang(ROKET, X, Y, Z, 1.12, (0, T, -.25)); random.seed(21)
bs = licin("busa", "#FFE2B8", .25, .5); bs2 = licin("busa2", "#FF9A3C", .15, .35)
def sembur(n, lebar0, lebar1, r0, r1):
    q = []
    for _ in range(n):
        t_ = random.random() ** .8; a = random.uniform(0, 6.283); g = (lebar0 + (lebar1 - lebar0) * t_ ** 1.4) * random.random() ** .55; q.append((X - math.sin(T) * t_ * Z * .9 + math.cos(a) * g, Y + math.sin(a) * g, Z * (1 - t_) + .03, random.uniform(r0, r1) * (.55 + .9 * t_)))
    return q
butiran(sembur(1500, .04, .24, .022, .062), bs); butiran(sembur(700, .05, .30, .016, .05), bs2); butiran(sembur(260, .1, .75, .008, .024), bs)
cx = X - math.sin(T) * Z * .9
for m, n in ((bs, 1300), (bs2, 480)): butiran([(cx + math.cos(a) * g, Y + math.sin(a) * g, .03 + max(0, .42 - g * .36) * random.random(), random.uniform(.03, .095) * (1.25 - g * .5)) for a, g in ((random.uniform(0, 6.283), 1.15 * random.random() ** .7) for _ in range(n))], m)
butiran([(cx + math.cos(a) * (.5 + 1.5 * h), Y + math.sin(a) * (.5 + 1.5 * h), .1 + 2.6 * h * (1 - h) * k, random.uniform(.012, .04)) for a, h, k in ((random.uniform(0, 6.283), random.random(), random.uniform(.2, .9)) for _ in range(170))], bs2)
butiran([(X + random.gauss(0, .3), Y + random.gauss(0, .2), Z + random.uniform(.9, 1.7), random.uniform(.008, .022)) for _ in range(40)], tn, 1)
lampu("SUN", 0, 0, 10, 4.2, "#FFE6BE", .02, (.75, .25, .7)); lampu("AREA", -3.5, -5.5, 3.2, 130, "#FFF0DA", 3, (1.15, 0, -.6))
