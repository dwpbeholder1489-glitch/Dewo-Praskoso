"""Cabang di Mars."""
exec(open(H + "/set_angkasa.py").read().split('langit("#080B26"')[0])
MIST, EKS = (22, 120, .55, (.62, .25, .12)), .1
langit("#E8935A", "#2A1838", .75, 0, "#B4583C")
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
salin(0, 0, .06, 1.)
bola(-13, 80, 44, 3.4, bumi_mat()); bola(12, 90, 52, 1.5, mat("fobos", "#C9B7A6", .9, noda=.4, skala=1.2))
# roket pengantar barang
rk = mat("roket", "#F1EEE6", .3, noda=.25, skala=3); rx, ry = -5.9, 4.2; rz = tinggi(rx, ry) + .9
putar(rx, ry, rz, [(.55, 0), (.95, .7), (1.1, 2.1), (1.0, 3.6), (.62, 5), (.18, 5.9), (.001, 6.1)], rk, 48); putar(rx, ry, rz + 4.5, [(.80, 0), (.62, .5), (.18, 1.42), (.001, 1.63)], merah, 48); putar(rx, ry, rz + .3, [(.78, 0), (.99, .5), (1.0, .62), (.8, .1)], biru, 48); putar(rx, ry, rz - .4, [(.62, 0), (.36, .42)], abu, 32)
for i in range(4):
    a = i * math.pi / 2 + .5; o = mesh("sirip", [(.8, -.05, .2), (1.75, -.05, -.9), (1.75, -.05, -.2), (1.0, -.05, 1.6), (.8, .05, .2), (1.75, .05, -.9), (1.75, .05, -.2), (1.0, .05, 1.6)], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], kuning); o.location = (rx, ry, rz); o.rotation_euler.z = a
o = putar(rx, ry - 1.02, rz + 2.9, [(.3, 0), (.34, .06), (.26, .1), (.001, .08)], alu, 32); o.rotation_euler.x = math.pi / 2
# bendera, kubah, jejak kaki
balok(-4.6, -2.6, .05, .05, .05, 3.2, besi_); papan(-3.85, -2.6, 2.15, 1.45, 1.0, gambar("totem", .35), rz=.1)
for i in range(16): balok(.25 * (-1) ** i + .8, -13 + i * .72, tinggi(.8, -13 + i * .72) + .002, .17, .34, .012, mat("jejak", "#7A2F1C", .95), .03)
lampu("SUN", 0, 0, 10, 3.2, "#FFD0A0", .02, (.95, .1, -.75)); lampu("AREA", 0, -7, 5, 160, "#FFB27A", 5, (.7, 0, 0))
