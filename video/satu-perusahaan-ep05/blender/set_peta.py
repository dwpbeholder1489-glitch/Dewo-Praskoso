"""Peta Indonesia sebagai diorama di atas laut. 1 derajat = 0,25 m, tengah 118 BT, 2,5 LS. Garis pantai: Natural Earth (domain publik) lewat paket npm world-atlas."""
import json as _j
MIST, EKS = (16, 60, .35, (.55, .80, .98)), .15
random.seed(4); langit("#BDE6FF", "#1F78E0", .9, 0, "#76C2FF"); PT = _j.load(open(H + "/data/peta.json"))
def laut():
    m = bpy.data.materials.new("laut"); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; b = N["Principled BSDF"]; c = N.new("ShaderNodeTexCoord"); z = N.new("ShaderNodeTexNoise"); z.inputs["Scale"].default_value = .9; z.inputs["Detail"].default_value = 6; w = N.new("ShaderNodeTexNoise"); w.inputs["Scale"].default_value = 9; w.inputs["Detail"].default_value = 5; w.inputs["Distortion"].default_value = 1.2
    [L.new(c.outputs["Object"], q.inputs["Vector"]) for q in (z, w)]; r = N.new("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].position = .32; e[0].color = hexa("#0A4FA8"); e[1].position = .68; e[1].color = hexa("#1FA3D8"); L.new(z.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .16
    u = N.new("ShaderNodeBump"); u.inputs["Strength"].default_value = .55; u.inputs["Distance"].default_value = .05; L.new(w.outputs[0], u.inputs["Height"]); L.new(u.outputs[0], b.inputs["Normal"]); return m
balok(0, 0, -.3, 160, 160, .3, laut(), 0)
def pulau(r, z0, z1, m, lebih=0., tumpul=0.):
    c = bpy.data.curves.new("pl", "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"; c.extrude = (z1 - z0) / 2; c.offset = lebih; c.bevel_depth = tumpul; c.bevel_resolution = 2; s = c.splines.new("POLY"); s.points.add(len(r) - 1); s.use_cyclic_u = True
    for i, (x, y) in enumerate(r): s.points[i].co = (x, y, 0, 1)
    o = taruh(bpy.data.objects.new("pl", c), m); o.location.z = (z0 + z1) / 2; return o
dangkal, pasir, hijau_, abu2 = mat("dangkal", "#4FD3E6", .25, noda=.12, skala=2), mat("pasir", "#F2DDA0", .8, noda=.2, skala=6, tonjol=.2), mat("rumputp", "#5DB548", .85, noda=.35, skala=2.4, tonjol=.5), mat("lainp", "#9DB7A2", .9, noda=.2, skala=2.4, tonjol=.3)
def dalam(p, r):
    x, y = p; k = False
    for i in range(len(r)):
        (a, b), (c, d) = r[i], r[i - 1]
        if (b > y) != (d > y) and x < (c - a) * (y - b) / (d - b) + a: k = not k
    return k
def pantai(r, tebal):  # laut dangkal mengikuti garis pantai: pipa gepeng, tanpa sudut runcing
    c = bpy.data.curves.new("pt", "CURVE"); c.dimensions = "3D"; c.bevel_depth = tebal; c.bevel_resolution = 3; s = c.splines.new("POLY"); s.points.add(len(r) - 1); s.use_cyclic_u = True
    for i, (x, y) in enumerate(r): s.points[i].co = (x, y, 0, 1)
    o = taruh(bpy.data.objects.new("pt", c), dangkal); o.scale.z = .07; return o
for r in PT["indo"]: pantai(r, .085); pulau(r, 0, .07, pasir, .012, .008); pulau(r, .05, .125, hijau_, -.012, .012)
for r in PT["lain"]: pulau(r, -.02, .05, abu2)
# hutan kecil, gunung berapi, dan rumah
def titik(r, n):
    xs, ys = [p[0] for p in r], [p[1] for p in r]; L_ = []
    for _ in range(n * 6):
        p = (random.uniform(min(xs), max(xs)), random.uniform(min(ys), max(ys)))
        if dalam(p, r) and all(math.dist(p, q) > .05 for q in r[::2]): L_.append(p)
        if len(L_) >= n: break
    return L_
def luas(r): return abs(sum(r[i][0] * r[i - 1][1] - r[i - 1][0] * r[i][1] for i in range(len(r)))) / 2
D1, D2 = mat("hutan1", "#2F8F3E", .8, noda=.3, skala=20, tonjol=.4), mat("hutan2", "#7CC455", .8, noda=.3, skala=20, tonjol=.4)
_ps = {}
def tiru(k, buat, x, y, z, s, rz=0.):
    if k not in _ps: o = buat(); _ps[k] = o.data; bpy.data.objects.remove(o)
    o = bpy.data.objects.new(k, _ps[k]); sc.collection.objects.link(o); o.location = (x, y, z); o.scale = (s, s, s); o.rotation_euler.z = rz; return o
def pohonk(m): return lambda: putar(0, 0, 0, [(.10, 0), (.62, .28), (.80, .75), (.66, 1.25), (.32, 1.55), (.001, 1.62)], m, 10)
KOTA = [(98.67, 3.59), (100.35, -.95), (104.75, -2.98), (106.85, -6.3), (107.6, -6.95), (110.42, -7.05), (112.75, -7.35), (115.2, -8.5), (109.4, -.03), (114.6, -3.2), (117.1, -.5), (119.5, -5.1), (124.8, 1.3), (119.9, -1.0), (138.5, -3.6), (133.0, -2.0), (101.45, .5), (110.4, -7.8)]
KT = [((a - 118) * .25, (b + 2.5) * .25) for a, b in KOTA]; jauh = lambda p, d: all(math.dist(p, q) > d for q in KT)
for r in PT["indo"]:
    A = luas(r)
    for x, y in titik(r, min(420, int(A * 105))):
        if jauh((x, y), .22): tiru("ph%d" % random.randrange(2), pohonk(D1 if random.random() < .55 else D2), x, y, .12, random.uniform(.035, .062))
    if A > .08:
        for x, y in titik(r, max(1, int(A * 1.6))):
            if jauh((x, y), .34): tiru("gn", lambda: putar(0, 0, 0, [(1, 0), (.62, .42), (.30, .95), (.20, 1.1), (.15, 1.0), (.001, .95)], mat("gunung", "#8A7B63", .9, noda=.5, skala=3, tonjol=.7), 18), x, y, .11, random.uniform(.13, .24))
W = ["#F3C27A", "#E98A6B", "#FFFFFF", "#8CC8E8", "#F2B21C"]
for i, (x, y) in enumerate(KT):
    n = 14 if i in (3, 4, 5, 6) else 8
    for j in range(n):
        a = j * 2.4; d = .035 + .034 * math.sqrt(j) * 1.25; b = balok(x + d * math.cos(a), y + d * math.sin(a), .12, .05, .05, random.uniform(.05, .2 if j < 5 else .09), mat("kt%d" % (j % 5), W[j % 5], .6), .006, a)
for x, y, s in ((-3.4, -2.4, .5), (.2, -.9, .35), (3.2, -2.6, .5), (3.0, .9, .45), (-4.6, 1.6, .5), (1.2, 1.6, .4)):  # kapal mainan
    putar(x, y, 0, [(.001, 0), (.16 * s, .02), (.24 * s, .12 * s), (.22 * s, .13 * s), (.001, .06)], mat("kpl", "#D8322C", .5), 20).scale = (1.7, .8, 1); balok(x, y, .06, .2 * s, .14 * s, .16 * s, putih, .01)
for x, y, z, s in ((-5.4, 3.4, 1.5, .28), (5.8, 3.0, 1.3, .30), (-2.0, 4.8, 1.8, .34), (2.5, 5.4, 1.6, .3)): awan(x, y, z, s)
lampu("SUN", 0, 0, 10, 5.4, "#FFE6B8", .03, (.70, .30, -.6)); lampu("AREA", 0, -9, 7, 260, "#EAF4FF", 10, (.95, 0, 0))
