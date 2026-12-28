"""Kota mini di atas meja: rumah di depan, gunung, sungai, dan toko yang jauh. DEKAT = toko-toko dekat rumah."""
exec(open(H + "/set_angkasa.py").read().split('langit("#080B26"')[0])
DEKAT = globals().get("DEKAT", False)
MIST, EKS = (22, 60, .5, (.42, .55, .8)), .0
langit("#CFE6F7", "#5B9BD8", .7)
from mathutils import noise
for o in toko.objects:
    if o.type == "LIGHT": o.data.energy *= .018
balok(0, 0, -30, 200, 200, 29, mat("lantaik", "#7FA8C9", .5))
balok(0, 2, -.95, 13.4, 19.4, .5, mat("kayumeja", "#A86E42", .5, noda=.4, skala=1.5, tonjol=.3), .12)
rusuk = [(-6.6, 3.0), (-3.5, 2.6), (-1, 3.4), (1.8, 2.9), (4, 3.6), (6.6, 3.2)]
def sungai(x):
    for (a, b), (c, d) in zip(rusuk, rusuk[1:]):
        if a <= x <= c: t = (x - a) / (c - a); t = t * t * (3 - 2 * t); return b + (d - b) * t
    return 3
GN = [(-3.4, 6.9, 2.3, 3.6), (.2, 7.4, 2.0, 2.8), (-5.4, 8.6, 1.9, 2.6)]
def tz(x, y):
    z = .04 * noise.noise(Vector((x * .8, y * .8, 0)))
    for a, b, r, h in GN: q = math.hypot(x - a, y - b) / r; z += h * max(0, 1 - q) ** 1.25 * (1 + .45 * noise.noise(Vector((x * 1.3, y * 1.3, 5))))
    d = abs(y - sungai(x)); z -= .34 * max(0, 1 - (d / .75) ** 2); return z
nx, ny = 200, 280; V = [(-6.5 + 13 * i / nx, -7.5 + 19 * j / ny) for j in range(ny + 1) for i in range(nx + 1)]
tn = mesh("tanahk", [(x, y, tz(x, y)) for x, y in V], [(j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i) for j in range(ny) for i in range(nx)], None, True)
def m_tanah():
    m = bpy.data.materials.new("tanahkm"); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; b = N["Principled BSDF"]; c = N.new("ShaderNodeTexCoord"); s = N.new("ShaderNodeSeparateXYZ"); L.new(c.outputs["Object"], s.inputs[0]); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 3; n.inputs["Detail"].default_value = 8; L.new(c.outputs["Object"], n.inputs["Vector"])
    a = N.new("ShaderNodeMath"); a.operation = "MULTIPLY_ADD"; a.inputs[1].default_value = .7; L.new(n.outputs[0], a.inputs[0]); L.new(s.outputs["Z"], a.inputs[2]); q = N.new("ShaderNodeMath"); q.operation = "DIVIDE"; q.inputs[1].default_value = 4; L.new(a.outputs[0], q.inputs[0])
    r = N.new("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].position = .0; e[0].color = hexa("#C9AE74"); e[1].position = .72; e[1].color = hexa("#FFFFFF")
    for p, w in ((.06, "#6FB04A"), (.2, "#5C9A3E"), (.3, "#7A7F52"), (.42, "#8A7F78"), (.62, "#9A94A0")): e.new(p).color = hexa(w)
    L.new(q.outputs[0], r.inputs[0]); usang(t, b, None, .9, .22, 4, .25, r.outputs[0], 0); return m
tn.data.materials.append(m_tanah())
air = mat("air", "#2F8FD0", .05); mesh("airk", [(-6.5, 1.6, -.14), (6.5, 1.6, -.14), (6.5, 4.6, -.14), (-6.5, 4.6, -.14)], [(0, 1, 2, 3)], air)
def jalan(p, w=.36):
    v = []
    for i, (x, y) in enumerate(p):
        a = Vector(p[max(0, i - 1)]); b = Vector(p[min(len(p) - 1, i + 1)]); d = (b - a).normalized(); n = Vector((-d.y, d.x)) * w / 2; z = max(tz(x, y), -.02) + .025; v += [(x - n.x, y - n.y, z), (x + n.x, y + n.y, z)]
    mesh("jl", v, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(p) - 1)], mat("jalank", "#5B5E6E", .8, noda=.3, skala=8, tonjol=.3))
def lengkung(k, n=60):
    o = []
    for i in range(n + 1):
        t = i / n * (len(k) - 1); j = min(int(t), len(k) - 2); f = t - j; g = lambda q: Vector(k[max(0, min(len(k) - 1, q))]); a, b, c, d = g(j - 1), g(j), g(j + 1), g(j + 2)
        o.append(tuple(.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3)))
    return o
RUTE = [(-3.2, -4.2), (-1.4, -2.2), (-3.4, .3), (-1.2, 2.2), (-.9, 3.6), (-2.2, 5.0), (.6, 5.6), (3.0, 6.6), (4.3, 8.3)]
jalan([(-6.4, -4.6), (6.4, -4.6)]); jalan([(-6.4, -1.2), (6.4, -1.2)]); jalan([(-2, -7.4), (-2, -.4)]); jalan([(2.6, -7.4), (2.6, -.4)]); jalan(lengkung(RUTE[1:]), .24)
for i in range(9): balok(-1.05, 2.72 + i * .15, .16, .5, .11, .05, mat("papanj", "#9A6A3E", .8, noda=.4), .01, .12)
RM = ["#F4A97A", "#8CC8E8", "#F7D774", "#E88FA0", "#B9D98A", "#C3A6E0", "#F1EDE0"]
def rumah(x, y, s, i, rz=0.):
    e = bpy.data.objects.new("rm", None); sc.collection.objects.link(e); L_ = [balok(0, 0, 0, .8, .7, .55, mat(f"rk{i % 7}", RM[i % 7], .8, noda=.2, skala=4), .02), balok(-.15, -.355, 0, .17, .02, .33, mat("pintuk", "#7A4A2E", .7), 0), balok(.2, -.355, .2, .2, .02, .18, mat("jk", "#BFE6F5", .2, noda=.05), 0)]
    q = .5; o = mesh("at", [(-q, -.47, 0), (q, -.47, 0), (q, .47, 0), (-q, .47, 0), (-q, 0, .42), (q, 0, .42)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], mat(f"gt{i % 3}", ["#C4513A", "#9A3F3A", "#D9734A"][i % 3], .8, noda=.4, skala=9, tonjol=.4)); o.location.z = .55; L_.append(o)
    for o in L_: o.parent = e
    e.location = (x, y, tz(x, y)); e.scale = (s,) * 3; e.rotation_euler.z = rz
TKO = [(-3.9, -2.75, .17), (.35, -2.75, .17), (4.6, -2.75, .17), (.35, -6.2, .17)]
i = 0
for y in (-6.5, -5.5, -3.6, -2.0, -.4, .6):
    for x in (-5.8, -4.8, -3.8, -2.8, -1.1, -.1, .9, 1.8, 3.5, 4.5, 5.5):
        i += 1
        if any(abs(x - a) < .85 and abs(y - b) < .95 for a, b, _ in TKO) or (DEKAT and x < -3.3 and y < -5) or (y > -.6 and (random.random() < .45 or -4.2 < x < -.4)) or random.random() < .1: continue
        rumah(x + random.uniform(-.08, .08), y + random.uniform(-.06, .06), random.uniform(.82, 1.0), i, random.choice((0, 0, .1, -.1)))
hk = mat("hijauk", "#3E8F4A", .8, noda=.4, skala=12, tonjol=.5)
def pohonk(x, y, s): z = tz(x, y); putar(x, y, z, [(.04 * s, 0), (.03 * s, .3 * s)], mat("btk", "#7A5236", .9), 8); putar(x, y, z + .22 * s, [(.26 * s, 0), (.12 * s, .3 * s), (.2 * s, .28 * s), (.08 * s, .56 * s), (.13 * s, .54 * s), (.001, .85 * s)], hk, 12)
for _ in range(190):
    x, y = random.uniform(-6.3, 6.3), random.uniform(1, 11.2)
    if abs(y - sungai(x)) < .9 or any(math.hypot(x - a, y - b) < .42 for a, b in lengkung(RUTE)) or math.hypot(x - 4.6, y - 8.8) < 1.3 or tz(x, y) > 1.6: continue
    pohonk(x, y, random.uniform(.7, 1.3))
for x in (-6.2, -.6, 1.45, 3.05, 6.2): pohonk(x, -7.1, .8); pohonk(x, -1.6, .8)
salin(4.6, 8.9, tz(4.6, 8.9) - .0, .24, -.2)
if DEKAT:
    for a, b, s in TKO: salin(a, b, .02, s)
    # pusat distribusi: gudang panjang + pintu bongkar menghadap jalan (y -5.3)
    gd = mat("gdg", "#DDE3EA", .5, noda=.25, skala=5); balok(-4.6, -6.35, .02, 2.5, 1.5, .8, gd, .02); balok(-4.6, -6.35, .82, 2.6, 1.6, .07, biru, .01); balok(-4.6, -6.35, .5, 2.52, 1.52, .1, kuning, 0); balok(-4.6, -6.35, .6, 2.52, 1.52, .1, merah, 0)
    for i in range(3): balok(-5.4 + i * .8, -5.59, .04, .5, .03, .42, mat("pintug", "#39465C", .5, noda=.3), 0); balok(-5.4 + i * .8, -7.11, .04, .5, .03, .42, mat("pintug"), 0)
    papan(-4.6, -7.12, .9, 1.5, .34, gambar("pusat", .35)); mesh("lapang", [(-6.1, -5.6, .035), (-3.1, -5.6, .035), (-3.1, -4.7, .035), (-6.1, -4.7, .035)], [(0, 1, 2, 3)], mat("jalank", "#5B5E6E", .8, noda=.3, skala=8, tonjol=.3))
lampu("SUN", 0, 0, 10, 4.2, "#FFF0D2", .03, (.75, -.35, -.5)); lampu("AREA", -8, -10, 9, 260, "#BFD8FF", 9, (.9, 0, -.6))
