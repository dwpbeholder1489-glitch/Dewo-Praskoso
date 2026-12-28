"""Peta Indonesia timbul di laut malam. Garis pantai: Natural Earth 1:10m (domain publik) lewat paket world-atlas. 1 derajat = 1 m."""
exec(open(H + "/set_angkasa.py").read().split('langit("#080B26"')[0])
MIST, EKS = (26, 70, .75, (.03, .07, .2)), .15
langit("#132A5C", "#060A22", .8, 6)
from mathutils import noise
from mathutils.geometry import tessellate_polygon
laut = mat("laut", "#0B2F66", .12, noda=.35, skala=.5, tonjol=.35); mesh("lautk", [(-90, -60, 0), (90, -60, 0), (90, 80, 0), (-90, 80, 0)], [(0, 1, 2, 3)], laut)
P = json.load(open(H + "/indonesia.json")); hj = mat("daratan", "#3F9A4C", .8, noda=.45, skala=1.6, tonjol=.6); tb = mat("tebing", "#C9A36A", .8, noda=.4, skala=3, tonjol=.4); buih = mat("buih", "#7FD3F0", .4, pancar=.5)
for r in P:
    v = [Vector((x, y, 0)) for x, y in r]; n = len(v); t = tessellate_polygon([v]); h = .3
    o = mesh("pulau", [(p.x, p.y, h) for p in v] + [(p.x, p.y, -.1) for p in v], [tuple(q) for q in t], hj); o2 = mesh("tepi", [(p.x, p.y, z) for z in (h, -.1) for p in v], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], tb)
    c = sum(v, Vector()) / n
    w = [(p + (p - c).normalized() * .16) for p in v]; mesh("buih", [(p.x, p.y, .012) for p in w], [tuple(q) for q in tessellate_polygon([w])], buih)
def dalam(x, y):
    for r in P:
        c = False
        for (a, b), (d, e) in zip(r, r[-1:] + r[:-1]):
            if (b > y) != (e > y) and x < (d - a) * (y - b) / (e - b) + a: c = not c
        if c: return True
    return False
gm = mat("gunungm", "#5E7F4E", .85, noda=.5, skala=5, tonjol=.6); ph = mat("pohonm", "#2C7A40", .85, noda=.4, skala=9, tonjol=.5)
k = 0
while k < 620:
    x, y = random.uniform(-23.5, 23.5), random.uniform(-6.6, 8.5)
    if not dalam(x, y): continue
    k += 1
    if k < 55: r = random.uniform(.22, .42); putar(x, y, .28, [(r, 0), (r * .62, r * .55), (r * .2, r * 1.15), (.001, r * 1.2)], gm, 9)
    else: s = random.uniform(.7, 1.3); putar(x, y, .29, [(.09 * s, 0), (.05 * s, .12 * s), (.001, .26 * s)], ph, 7)
lampu("SUN", 0, 0, 10, 2.1, "#B9CCFF", .04, (.8, -.3, .4)); lampu("AREA", -10, -14, 12, 1500, "#FFC98A", 14, (.7, 0, -.4))
