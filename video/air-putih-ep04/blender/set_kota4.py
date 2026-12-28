"""Diorama kota di atas meja: jalan melingkar (jari-jari R) menghubungkan distributor, warung, toko, rumah, kantor, supermarket, rest area; botol raksasa di tengah."""
MIST, EKS = (22, 70, .4, (.6, .8, .98)), .1
langit("#BFE4FF", "#2F8FE6", .9)
from mathutils import noise
R = 4.2; balok(0, 0, -30, 200, 200, 28.6, mat("lantaik", "#8FC3EA", .5)); putar(0, 1, -.8, [(.001, 0), (8.2, 0), (8.4, .1), (8.4, .5), (8.2, .62)], mat("kayumeja", "#A86E42", .5, noda=.4, skala=1.5, tonjol=.3), 96)
GN = [(-3.6, 7.2, 1.9, 2.9), (-.2, 7.8, 2.0, 3.7), (3.3, 7.3, 1.8, 2.6)]
def tz(x, y):
    z = .035 * noise.noise(Vector((x * .9, y * .9, 0)))
    for a, b, r, h in GN: q = math.hypot(x - a, y - b) / r; z += h * max(0, 1 - q) ** 1.25 * (1 + .45 * noise.noise(Vector((x * 1.3, y * 1.3, 5))))
    return z
nr, na = 120, 240; V = [(8.1 * i / nr * math.cos(6.2832 * j / na), 1 + 8.1 * i / nr * math.sin(6.2832 * j / na)) for i in range(nr + 1) for j in range(na)]
tn = mesh("tanahk", [(x, y, tz(x, y)) for x, y in V], [(i * na + j, (i + 1) * na + j, (i + 1) * na + (j + 1) % na, i * na + (j + 1) % na) for i in range(nr) for j in range(na)], None, True)
m = bpy.data.materials.new("tanahkm"); m.use_nodes = True; t_ = m.node_tree; N, L = t_.nodes, t_.links; b = N["Principled BSDF"]; c = N.new("ShaderNodeTexCoord"); s = N.new("ShaderNodeSeparateXYZ"); L.new(c.outputs["Object"], s.inputs[0]); q = N.new("ShaderNodeMath"); q.operation = "DIVIDE"; q.inputs[1].default_value = 4; L.new(s.outputs["Z"], q.inputs[0]); r = N.new("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].color = hexa("#7CBF4C"); e[1].position = .72; e[1].color = hexa("#FFFFFF")
for p, w in ((.1, "#5C9A3E"), (.24, "#7A7F52"), (.4, "#8A7F78"), (.6, "#B4B0BA")): e.new(p).color = hexa(w)
L.new(q.outputs[0], r.inputs[0]); usang(t_, b, None, .9, .22, 4, .25, r.outputs[0], 0); tn.data.materials.append(m)
def cincin(r1, r2, z, mt, n=160): mesh("cc", [(r * math.cos(6.2832 * i / n), r * math.sin(6.2832 * i / n), z) for r in (r1, r2) for i in range(n)], [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)], mt)
jl = mat("jalank", "#5B5E6E", .8, noda=.3, skala=8, tonjol=.3); cincin(R - .38, R + .38, .05, jl); cincin(R - .46, R - .38, .06, putih); cincin(R + .38, R + .46, .06, putih)
for i in range(44): a = 6.2832 * i / 44; balok(R * math.cos(a), R * math.sin(a), .052, .04, .28, .004, putih, 0, a)
# alun-alun + tugu botol raksasa
putar(0, 0, .02, [(2.5, 0), (2.5, .08), (1.5, .1), (1.5, .24), (1.1, .26), (1.1, .42), (.001, .42)], mat("alun", "#EADFC8", .7, noda=.3, skala=3, tonjol=.1), 72)
if globals().get("TUGU", True): salin("botol", 0, 0, .44, 1.28)
for i in range(12): a = 6.2832 * i / 12; bola(2.0 * math.cos(a), 2.0 * math.sin(a), .2, .17, mat("semak", "#4C9A40", .9, noda=.5, skala=20, tonjol=.7), 20)
# bangunan di luar cincin; sudut 0 = timur, menghadap kamera (selatan)
T = [("gudangair", 200, 1.9, .55, "#CFE0EE", None, 420 / 2200), ("warung4", 236, 1.7, .5, "#F3C27A", "#C4513A", 300 / 1400), ("toko4", 304, 1.7, .5, "#BFE3C4", "#1B8A5A", 300 / 1400), ("super4", 340, 1.8, .62, "#F6E3D6", None, 300 / 2000), ("kantor4", 28, 1.75, .5, "#B9C6D8", None, 300 / 1400), ("rest4", 152, 1.75, .52, "#D6E8F6", None, 300 / 1600)]
for n_, a, j, s_, w, at, rs in T: a = math.radians(a); rumah((R + j) * math.cos(a), (R + j) * math.sin(a), s_, w, .0, 2.6 if n_ == "kantor4" else 1, (n_, rs), atap=at)
i = 0
for a, j in ((60, 1.3), (78, 1.5), (100, 1.5), (122, 1.3), (255, 1.5), (285, 1.5), (268, 2.5), (10, 2.9), (355, 3.0), (180, 2.9), (170, 1.6), (222, 3.0), (318, 3.0), (45, 2.6), (135, 2.6)):
    i += 1; a = math.radians(a); x, y = (R + j) * math.cos(a), (R + j) * math.sin(a)
    if math.hypot(x, y - 1) < 7.6: rumah(x, y, random.uniform(.32, .38), ["#F4A97A", "#8CC8E8", "#F7D774", "#E88FA0", "#C3A6E0"][i % 5], random.uniform(-.15, .15), 1, None, ["#C4513A", "#9A3F3A", "#D9734A"][i % 3])
hk = mat("hijauk", "#3E8F4A", .8, noda=.4, skala=12, tonjol=.5)
def pohonk(x, y, s): z = tz(x, y); putar(x, y, z, [(.04 * s, 0), (.03 * s, .3 * s)], mat("btk", "#7A5236", .9), 8); putar(x, y, z + .22 * s, [(.26 * s, 0), (.12 * s, .3 * s), (.2 * s, .28 * s), (.08 * s, .56 * s), (.13 * s, .54 * s), (.001, .85 * s)], hk, 12)
BG = [((R + j) * math.cos(math.radians(a)), (R + j) * math.sin(math.radians(a))) for _, a, j, *_r in T]
for _ in range(420):
    x, y = random.uniform(-7.8, 7.8), random.uniform(-6.8, 8.6); d = math.hypot(x, y)
    if math.hypot(x, y - 1) > 7.8 or 2.5 < d < 5.0 and abs(d - R) < .62 or d < 2.6 or any(math.hypot(x - a, y - b) < 1.35 for a, b in BG) or (d > R and y < 5.6 and random.random() < .55) or tz(x, y) > 1.3: continue
    pohonk(x, y, random.uniform(.55, 1.05))
kabel(((-.2, 6.3, 1.9), (-.4, 5.6, .8), (-.3, 5.0, .1), (-.3, 4.6, .05)), .09, mat("airs", "#5FC0F2", .06))
for x, y, z, s in ((-5, 9, 6.5, .55), (4.8, 10, 7.6, .7), (.5, 12, 9, .8)): awan(x, y, z, s)
lampu("SUN", 0, 0, 10, 4.4, "#FFF0D2", .03, (.75, -.3, -.5)); lampu("AREA", -8, -10, 9, 300, "#D8ECFF", 9, (.9, 0, -.6))
