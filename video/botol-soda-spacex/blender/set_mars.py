"""Mars (tanah & kawah dari Ep 03) dengan rumah kaca kecil."""
MIST, EKS = (22, 120, .55, (.62, .25, .12)), .1
langit("#E8935A", "#2A1838", .8, 0, "#B4583C"); random.seed(7)
from mathutils import noise
kawah = [(-7, 9, 3.2), (9, 16, 4.5), (-14, 24, 6), (5.8, -5.2, 1.5), (-5.2, -4.4, 1.3), (17, 34, 8), (-3, 34, 7)]
def tinggi(x, y):
    z = noise.noise(Vector((x * .16, y * .16, 0))) * .8 + noise.noise(Vector((x * .7, y * .7, 3))) * .12 + max(0, y - 26) * .11 + (max(0, y - 30) * .05) ** 1.6 * (1 + noise.noise(Vector((x * .06, y * .05, 8))) * 1.8)
    for a, b, r in kawah:
        q = math.hypot(x - a, y - b) / r
        if q < 1.5: z += r * (.16 * math.exp(-((q - 1) / .16) ** 2) - (.2 * (1 - q * q) if q < 1 else 0))
    d = max(abs(x) / 4.6, abs(y - 2) / 6.2); return z * min(1, max(0, (d - 1) * 1.4)) + .06
def petak_tanah(x0, x1, y0, y1, n, k):
    v = [(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * j / k) for j in range(k + 1) for i in range(n + 1)]
    return mesh("mars", [(x, y, tinggi(x, y)) for x, y in v], [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(k) for i in range(n)], mat("tanahmars", "#C8552C", .85, noda=.5, skala=1.6, tonjol=.5), True)
petak_tanah(-70, 70, -20, 100, 330, 280)
for i in range(240):
    x, y = random.uniform(-16, 16), random.uniform(-14, 30)
    if abs(x) < 4.4 and y > -4.5: continue
    s = random.choice((.05, .08, .12, .2, .4)) * random.uniform(.7, 1.5); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=s, location=(x, y, tinggi(x, y) + s * .3)); o = bpy.context.object
    for v in o.data.vertices: v.co *= 1 + noise.noise(v.co / s * 1.1 + Vector((i, 0, 0))) * .7
    o.scale.z = .7; o.data.materials.append(mat("batumars", "#9A3F26", .9, noda=.4, skala=9, tonjol=.5))
gd = licin("fobos", "#C9B7A6", .9); bola(-13, 80, 40, 2.4, gd); bola(12, 90, 50, 1.3, gd)
# rumah kaca: kubah rangka + lantai
putar(0, 0, .02, [(1.75, 0), (1.75, .16), (1.6, .2), (.001, .2)], mat("alasrk", "#E9E6DE", .5, noda=.25), 64); rg = mat("rangkark", "#F4F2EC", .35, .3); N_ = 12
for i in range(N_):
    a = i / N_ * 6.283; lengkung([(1.6 * math.cos(a) * math.cos(b), 1.6 * math.sin(a) * math.cos(b), .2 + 1.75 * math.sin(b)) for b in [k / 8 * 1.5708 for k in range(9)]], .022, rg)
for b in (.45, .9): lengkung([(1.6 * math.cos(b) * math.cos(i / 40 * 6.4), 1.6 * math.cos(b) * math.sin(i / 40 * 6.4), .2 + 1.75 * math.sin(b)) for i in range(42)], .02, rg)
putar(0, 0, .2, [(1.58 * math.cos(k / 16 * 1.5708) + .001, 1.72 * math.sin(k / 16 * 1.5708)) for k in range(17)], mat("kacark", "#E8FBFF", kaca=True), 64)
lampu("POINT", .3, -.6, 1.5, 60, "#E8FFD8", .3); lampu("SUN", 0, 0, 10, 3.2, "#FFD0A0", .02, (.95, .1, -.75)); lampu("AREA", 0, -7, 5, 200, "#FFB27A", 5, (.7, 0, 0))
