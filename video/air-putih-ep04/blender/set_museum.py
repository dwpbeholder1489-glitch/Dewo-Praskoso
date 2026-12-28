"""Museum: botol kaca pertama di tugu, tirai merah, tali pembatas."""
MIST, EKS = (12, 50, .2, (.12, .1, .25)), .1
langit("#1A1838", "#0C0B20", .5)
mesh("lantai", [(-14, -18, 0), (14, -18, 0), (14, 8, 0), (-14, 8, 0)], [(0, 1, 2, 3)], lantai("marmer", "#E9E1D3", "#CFC2AE", "#8C7A62", 1.2, 1.2, .1, .3))
tm = mat("temm", "#2A3F78", .8, noda=.2, skala=1.2); balok(0, 6, 0, 28, .3, 12, tm, 0); lis = mat("emas", "#E2B04A", .25, .9)
for x in (-8.2, -5.2, 5.2, 8.2):
    putar(x, 4.8, 0, [(.75, 0), (.75, .3), (.55, .4), (.5, .6), (.45, 6.6), (.6, 6.8), (.8, 7.1), (.8, 7.4)], putih, 48)
    for i in range(14): a = 6.2832 * i / 14; balok(x + .49 * math.cos(a), 4.8 + .49 * math.sin(a), .7, .06, .06, 5.8, mat("alur", "#D8D2C4", .7), 0, a)
balok(0, 4.8, 7.4, 21, 1.8, .7, putih, .03); balok(0, 3.88, 7.5, 21, .06, .1, lis, 0)
kr = mat("tiraim", "#B01C28", .85, noda=.15, skala=5, tonjol=.2)
for s in (-1, 1):
    n = 90; v = []
    for i in range(n + 1):
        q = i / n; y = 3.2 + .16 * math.sin(q * 60)
        for z, k in ((0, .75), (2.2, .62), (4.4, .9), (7.6, 1.25)): v.append((s * (4.9 - q * 2.6 * k), y, z))
    mesh("tirai", v, [(4*i+k, 4*i+4+k, 4*i+5+k, 4*i+1+k) for i in range(n) for k in range(3)], kr, True); balok(s * 4.05, 3.0, 2.1, 1.6, .5, .16, lis, .05)
n = 100; v = []
for i in range(n + 1): q = i / n; x = -5 + 10 * q; v += [(x, 2.9 + .12 * math.sin(q * 90), 7.6), (x, 2.9 + .12 * math.sin(q * 90), 6.5 - .5 * abs(math.sin(q * math.pi * 4)))]
mesh("pelmet", v, [(2*i, 2*i+2, 2*i+3, 2*i+1) for i in range(n)], kr, True)
# tugu + botol 2,9 m
putar(0, 0, 0, [(1.7, 0), (1.7, .18), (1.45, .2), (1.45, .4), (1.05, .45), (.95, .6), (.95, 1.25), (1.12, 1.35), (1.12, 1.5), (.001, 1.5)], putih, 72); putar(0, 0, 1.37, [(1.13, 0), (1.13, .06)], lis, 72); putar(0, 0, .21, [(1.46, 0), (1.46, .06)], lis, 72)
if globals().get("BOTOL", True): salin("klasik", 0, 0, 1.5, 1.02)
for i in range(9):
    if i == 4: continue
    a = math.pi * (1 + (i + .0) / 8); x, y = 3.1 * math.cos(a), 3.1 * math.sin(a); putar(x, y, 0, [(.18, 0), (.18, .04), (.03, .07), (.03, .95), (.07, 1.0), (.001, 1.07)], lis, 24)
    if i < 8 and i != 3: b = math.pi * (1 + (i + 1) / 8); x2, y2 = 3.1 * math.cos(b), 3.1 * math.sin(b); kabel(((x, y, .92), ((x + x2) / 2, (y + y2) / 2, .62), (x2, y2, .92)), .035, kr)
mesh("karpetm", [(-.9, -18, .012), (.9, -18, .012), (.9, -1.6, .012), (-.9, -1.6, .012)], [(0, 1, 2, 3)], mat("karpetmm", "#A81E2A", .95, noda=.2, skala=40, tonjol=.4))
o = lampu("SPOT", 0, -5, 9.5, 2600, "#FFF1D0", .4, (.62, 0, 0)); o.data.spot_size = .62; o.data.spot_blend = .5
for s in (-1, 1): o = lampu("SPOT", s * 6, -4, 8.5, 1500, "#FFDCA0", .4); o.rotation_euler = (Vector((s * 2.5, 3.5, 3)) - Vector(o.location)).to_track_quat("-Z", "Y").to_euler(); o.data.spot_size = .9; o.data.spot_blend = .8
lampu("AREA", 0, -9, 5, 230, "#CFE0FF", 6, (1.0, 0, 0)); lampu("AREA", 0, 2.2, 4, 60, "#FFFFFF", 3, (-math.pi/2, 0, 0))
