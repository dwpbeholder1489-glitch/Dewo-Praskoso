"""Mata air di gunung: tebing, air terjun, kolam jernih, pakis."""
MIST, EKS = (10, 60, .4, (.72, .9, .95)), .1
langit("#D8F2FF", "#4FA9E8", 1.0)
from mathutils import noise
bt2 = mat("batu", "#7C8078", .85, noda=.55, skala=2.2, tonjol=.6); lm = mat("lumut", "#5E9A3C", .95, noda=.5, skala=6, tonjol=.7)
def tz(x, y):
    d = math.hypot(x / 1.5, y + .5); z = min(.9, max(-.9, (d - 2.3) * .7)) + noise.noise(Vector((x * .5, y * .5, 0))) * .35 + max(0, y - 4.5) * .5
    k = min(1, max(0, (abs(x) - 1.3) / 1.5)) if y < 0 else min(1, max(0, (abs(x) - 2.6) / 1.3))  # alur sungai & kolam
    return min(z, -.7 + 1.7 * k) if y < 5 else z
nx, ny = 160, 150; V = [(-16 + 32 * i / nx, -12 + 34 * j / ny) for j in range(ny + 1) for i in range(nx + 1)]; mesh("tnh", [(x, y, tz(x, y)) for x, y in V], [(j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i) for j in range(ny) for i in range(nx)], lm, True)
air = mat("airk", "#2FB4D6", .03, noda=.12, skala=.6, tonjol=.12); mesh("kolam", [(-9, -12, -.05), (9, -12, -.05), (9, 6, -.05), (-9, 6, -.05)], [(0, 1, 2, 3)], air)
def batu(x, y, z, r, m=bt2, g=(1, 1, .8)):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=1, location=(x, y, z)); o = bpy.context.object; k = random.uniform(0, 90)
    for v in o.data.vertices: v.co *= 1 + noise.noise(v.co * 1.3 + Vector((k, 0, 0))) * .55 + noise.noise(v.co * 4 + Vector((k, 5, 0))) * .13
    o.scale = (r * g[0], r * g[1], r * g[2]); o.data.materials.append(m); return o
for s in (-1, 1):
    for k in range(5): batu(s * (2.6 + k * 1.5 + random.uniform(-.2, .2)), 5.2 + k * .3, 1.5 + random.uniform(-.2, .3), 2.1, g=(1, .8, 1.35)); batu(s * (2.9 + k * 1.7), 6.6, 4.4 + random.uniform(-.3, .3), 2.0, g=(1, .8, 1.3))
for x, z in ((-1.1, 1.2), (.9, 1.0), (0, 2.6), (-1.0, 4.2), (1.2, 4.4)): batu(x, 6.2, z, 1.7, g=(1, .7, 1.2))
at = mat("terjun", "#E8F8FF", .25, noda=.35, skala=7, tonjol=.5, pancar=.25)
for k, (w, y) in enumerate(((1.5, 4.55), (.9, 4.35), (.5, 4.2))):
    n, h = 26, 30; v = []
    for j in range(h + 1):
        t = j / h; z = 6.3 * (1 - t) - .1; yy = y + .9 * max(0, 1 - t * 5) ** 2 - t * .5
        for i in range(n + 1): q = i / n * 2 - 1; v.append((q * w * (.62 + .38 * t) + .05 * math.sin(z * 3 + i), yy - .22 * (1 - q * q) + .06 * math.sin(i * 1.9 + k), z))
    mesh("tj", v, [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(h) for i in range(n)], at, True)
for i in range(70): a = random.uniform(0, 6.28); r = random.uniform(0, 1.8); bola(r * math.cos(a), 3.6 + r * .55 * math.sin(a), -.02, random.uniform(.08, .26), mat("busa", "#FFFFFF", .7, noda=.05), 16).scale.z = .5
for i in range(5): n = 60; rr = 2.3 + i * .55; mesh("riak", [(q * math.cos(6.2832 * j / n) * 1.25, 3.4 + q * math.sin(6.2832 * j / n) * .8, -.035) for q in (rr, rr + .05) for j in range(n)], [(j, n + j, n + (j + 1) % n, (j + 1) % n) for j in range(n)], mat("riakm", "#BFEFFF", .1))
for i in range(46): a = random.uniform(-.2, 3.34 + 3.14); r = random.uniform(3.1, 4.6); x, y = r * 1.4 * math.cos(a), r * math.sin(a) - .3; (abs(x) > .9 or y > 0) and batu(x, y, tz(x, y) + .05, random.choice((.18, .25, .35, .55, .8)))
hp = mat("pakis", "#4FAE3E", .5, noda=.3, skala=5)
def pakis(x, y, s):
    z = tz(x, y)
    for i in range(11):
        a = i * .571 + random.uniform(-.1, .1); v = []; n = 9
        for j in range(n + 1): q = j / n; r = s * q * .95; h = s * (1.2 * q - 1.05 * q * q) + .05; w = .13 * s * math.sin(math.pi * min(1, q * .93 + .05)) * (1 if j % 2 else .55); v += [(x + r * math.cos(a) - w * math.sin(a), y + r * math.sin(a) + w * math.cos(a), z + h), (x + r * math.cos(a) + w * math.sin(a), y + r * math.sin(a) - w * math.cos(a), z + h)]
        mesh("pk", v, [(2*j, 2*j+1, 2*j+3, 2*j+2) for j in range(n)], hp, True)
for x, y, s in ((-4.6, -2.8, 1.3), (4.8, -3.2, 1.4), (-5.2, .6, 1.1), (5.3, .4, 1.2), (-3.6, -5.4, 1.5), (3.9, -6.0, 1.5), (-3.9, 3.0, .9), (4.0, 3.1, .9)): pakis(x, y, s)
for i in range(130): x, y = random.uniform(-9, 9), random.uniform(-9, 4); math.hypot(x / 1.5, y + .5) > 3.1 and abs(x) > 1 and daun(x, y, tz(x, y) + .05, random.uniform(.08, .2), 16, mat("rpt", "#74B84A", .6), 1., .06)
for x, y, s in ((-8.5, 5, 2.2), (8.8, 5.4, 2.4), (-12, 9, 2.8), (12.5, 10, 3.0), (-5.5, 10.5, 2.4), (5.8, 11, 2.5)): pohon(x, y, s, min(4, tz(x, y)))
for x, y, z, s in ((-9, 60, 30, 3), (10, 70, 36, 4)): awan(x, y, z, s)
lampu("SUN", 0, 0, 10, 4.2, "#FFF3D6", .03, (.6, .35, -.6)); lampu("AREA", 0, -8, 5, 300, "#E6F6FF", 8, (.95, 0, 0))
