"""Panggung studio biru: alas bundar untuk gelas yang berubah jadi botol (0, 0, .62)."""
UNGU = globals().get("UNGU", False)
MIST, EKS = (10, 40, .2, (.55, .3, .8) if UNGU else (.2, .45, .8)), .05
langit("#9A5FD8" if UNGU else "#3F8FD8", "#4A2390" if UNGU else "#1B4F9C", .5)
bg_ = mat("siklo", "#7A3FC4" if UNGU else "#2E86D1", .75, noda=.12, skala=.8, tonjol=.05); n = 24; v = [(-16, -14, 0), (16, -14, 0)]
for i in range(n + 1): a = math.pi / 2 * i / n; v += [(-16, 6 + 4 * math.sin(a), 4 - 4 * math.cos(a)), (16, 6 + 4 * math.sin(a), 4 - 4 * math.cos(a))]
v += [(-16, 10, 16), (16, 10, 16)]; mesh("siklo", v, [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(len(v) // 2 - 1)], bg_, True)
putar(0, 0, 0, [(1.7, 0), (1.74, .03), (1.74, .22), (1.7, .26), (1.3, .26), (1.32, .3), (1.32, .56), (1.26, .62), (.001, .62)], putih, 80); putar(0, 0, .03, [(1.75, .06), (1.75, .13)], kuning, 80); putar(0, 0, .36, [(1.33, 0), (1.33, .1)], biru, 80)
for i in range(40): a = 6.2832 * i / 40; bola(1.52 * math.cos(a), 1.52 * math.sin(a), .285, .035, mat("bohlamk", "#FFE6A8", .4, pancar=7), 12)
for i in range(0 if UNGU else 70):  # butir air di lantai & udara
    x, y, z = random.uniform(-6, 6), random.uniform(-3, 7), random.choice((0, 0, random.uniform(.5, 7)))
    if math.hypot(x, y) < 2.1: continue
    r = random.uniform(.05, .24); o = bola(x, y, z + (r * .3 if z == 0 else 0), r, mat("tetes", "#BFE8FF", .04, noda=0) if z == 0 else mat("tetesu", "#8FD0F8", .06), 24); o.scale.z = .5 if z == 0 else 1.15
for s in (-1, 1):  # lampu sorot panggung
    for k in range(2): x, y, z = s * (3.4 + k * 1.5), 3.5 - k * 2, 0; putar(x, y, z, [(.3, 0), (.3, .05), (.04, .07), (.035, 3.4 + k * .5), (.001, 3.45 + k * .5)], hitam, 20); o = putar(x, y, 3.5 + k * .5, [(.001, -.3), (.2, -.28), (.26, .2), (.3, .24)], hitam, 28); o.rotation_euler = (-1.1, 0, -s * 2.0); o = putar(x, y, 3.5 + k * .5, [(.001, .2), (.25, .2)], mat("sorot", "#FFF3D0", .4, pancar=14), 28); o.rotation_euler = (-1.1, 0, -s * 2.0)
lampu("AREA", -4, -5, 6, 420, "#FFF1DC", 3, (.85, 0, -.7)); lampu("AREA", 5, -3, 5, 220, "#BFE0FF", 3, (.95, 0, 1.05)); o = lampu("SPOT", 0, -1, 8, 1400, "#FFFFFF", .3); o.data.spot_size = .75; o.data.spot_blend = .5
if UNGU:  # balok & bola melayang, bukan butir air
    for i in range(26):
        x, y, z = random.uniform(-6, 6), random.uniform(1, 7), random.uniform(1, 8); w_ = random.choice(("#FFB02E", "#E4577E", "#5FD0C0", "#F4F1E6"))
        if i % 2: bola(x, y, z, random.uniform(.12, .32), mat("bl" + w_, w_, .35), 28)
        else: o = balok(x, y, z, .4, .4, .4, mat("bl" + w_, w_, .35), .06); o.rotation_euler = (random.uniform(0, 3), random.uniform(0, 3), 0)
