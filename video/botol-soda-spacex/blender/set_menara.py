"""Senja di tepi laut: menara menjepit tabung raksasa di udara."""
MIST, EKS = (30, 420, .3, (.75, .3, .2)), .05
langit("#FFA648", "#1B1A52", .95, 0, "#D8506E"); random.seed(4)
mesh("laut", [(-400, 60, -.3), (400, 60, -.3), (400, 900, -.3), (-400, 900, -.3)], [(0, 1, 2, 3)], mat("lautm", "#3A4A78", .12, noda=.15, skala=.3, tonjol=.3))
bt = mat("betonm", "#8D7E78", .8, noda=.35, skala=.5, tonjol=.2); mesh("landas", [(-90, -40, 0), (90, -40, 0), (90, 62, 0), (-90, 62, 0)], [(0, 1, 2, 3)], bt)
for i in range(13): balok(0, -30 + i * 4, .002, 60, .05, .004, mat("nat2", "#4B403E", .9), 0)
for i in range(13): balok(-24 + i * 4, -6, .002, .05, 70, .004, mat("nat2", "#4B403E", .9), 0)
kn = mat("kuninggaris", "#F2B51E", .7, noda=.4, skala=3)
for i in range(40): a = i / 40 * 6.283; balok(6.2 * math.cos(a), 12 + 6.2 * math.sin(a), .006, .8, .28, .006, kn, 0, a + math.pi / 2)
TX, TY, SK = 0, 13, 1.75; DASAR = 8.4  # tabung
pasang(TABUNG, TX, TY, DASAR, SK, (0, .035, .4))
bs_ = mat("bajamenara", "#4A5068", .45, .5, noda=.35, skala=2); mr = mat("merahm", "#D8432B", .45, noda=.25, skala=2)
def rangka(p, q, lb0, lb1, n, m, r=.09):
    """balok rangka baja dari p ke q (lebar lb0 → lb1), n ruas"""
    p, q = Vector(p), Vector(q); d = (q - p).normalized(); u = d.cross(Vector((0, 0, 1)) if abs(d.z) < .9 else Vector((0, 1, 0))).normalized(); w = d.cross(u); T_ = lambda i, k: p.lerp(q, i / n) + (u * (1 if k in (0, 3) else -1) + w * (1 if k < 2 else -1)) * (lb0 + (lb1 - lb0) * i / n) / 2; s = []
    for i in range(n + 1):
        s += [(T_(i, k), T_(i, (k + 1) % 4)) for k in range(4)]
        if i < n: s += [(T_(i, k), T_(i + 1, k)) for k in range(4)] + [(T_(i, (k + i) % 4), T_(i + 1, (k + 1 + i) % 4)) for k in range(4)]
    return batang(s, r, m)
MX, MY, TG = 8.6, 15.5, 38
rangka((MX, MY, 0), (MX, MY, TG), 4.2, 3.6, 13, bs_, .15); balok(MX, MY, TG, 4.2, 4.2, .4, bs_); rangka((MX, MY, TG), (MX, MY, TG + 5), 1, .2, 5, mr, .06)
for z in range(5, 38, 6): balok(MX, MY, z, 4.6, 4.6, .15, bs_, 0); butiran([(MX + a * 2.35, MY + b * 2.35, z + .4, .13) for a in (-1, 1) for b in (-1, 1)], mat("lampumerah", "#FF4A3A", .4, pancar=16))
# dua lengan = sumpit: pangkal baja, ujung merah meruncing
JZ = DASAR + 10.9 * SK * 1.0
for s in (-1, 1):
    y1 = TY + s * (SK * 1.05 + .62); p, q = Vector((MX - 1.5, MY + s * 2.1, JZ)), Vector((TX - 5.6, y1 - s * .15, JZ)); t1 = p.lerp(q, .56)
    rangka(p, t1, 2.2, 1.5, 6, bs_, .13); rangka(t1, q, 1.5, .5, 8, mr, .12); balok(*t1, .3, 1.3, 1.3, bj).location.z -= .65
    o = balok(TX, TY + s * (SK * 1.03 + .16), JZ - .3, 1.5, .34, .6, gl); kabel(((MX - 1.6, MY + s * 1.8, JZ + 8), tuple(p.lerp(q, .62) + Vector((0, 0, .5)))), .055, gl)
balok(MX - .6, MY, JZ - 1.2, 3, 5.6, 2.4, gl, .1)
# api + asap
for i in range(7): a = i / 6 * 6.283; x, y = (0, 0) if i == 6 else (.62 * SK * math.cos(a), .62 * SK * math.sin(a)); api(TX + x - .0, TY + y, DASAR + .1, .62, 5.2 if i < 6 else 7.2)
lampu("POINT", TX, TY - 1.2, 5.2, 5200, "#FF8A3A", 1.2); lampu("POINT", TX, TY, 1.6, 3800, "#FF7A2A", 1.5)
as_ = licin("asap", "#F1E4DA", .95, .3)
for i in range(46):
    a = random.uniform(0, 6.283); g = 2.6 + 9.5 * random.random() ** .8; r = random.uniform(.9, 1.9) * (.7 + g * .085); kepul(TX + math.cos(a) * g * 1.35, TY + 2.5 + math.sin(a) * g * .8, r * .35, r, as_, i, .8, 5)
for i in range(9): kepul(-26 + i * 9 + random.uniform(-3, 3), 150, 26 + random.uniform(-9, 14), random.uniform(6, 11), licin("awansenja", "#FFB9A0", .95, .4), i + 60, .3)
# pagar & kotak di latar depan, pot tanaman menonton
pasang(POT, .35, -15.4, .02, .82, (0, 0, .4))
for x in (-4.4, 3.2): balok(x, -11.4, 0, 1.5, .5, .8, mat("pembatas", "#E9E3D6", .7, noda=.4, skala=3, tonjol=.1), .08); balok(x, -11.66, .28, 1.5, .02, .22, jg, 0)
lampu("SUN", 0, 0, 10, 3.2, "#FFB27A", .03, (1.05, 0, -1.0)); lampu("AREA", -4.4, -20.5, 4, 260, "#FFD9B8", 4, (.95, 0, -.35)); lampu("AREA", -14, 2, 18, 5200, "#8FA0FF", 10, (.75, 0, -.85))
lampu("AREA", -3, 2, 26, 3800, "#FFE0C4", 5, (1.35, 0, -.25))  # menerangi lengan penjepit
