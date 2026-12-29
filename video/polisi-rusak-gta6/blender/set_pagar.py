"""Gerbang kardus yang lama ditutup: lumut, sulur, sarang laba-laba; langit senja; siluet kota di baliknya."""
MIST, EKS = ((20, 90, .2, (.85, .85, .8)), .0) if SET == "pagarb" else ((16, 80, .3, (.98, .55, .5)), .1)
langit("#FFD9A8", "#3C8EDC", .8, 0, "#A9D6F2") if SET == "pagarb" else langit("#FFB25E", "#4A3C9A", .85, 40, "#F2688C"); random.seed(12)
mesh("tanah", [(-60, -20, 0), (60, -20, 0), (60, 90, 0), (-60, 90, 0)], [(0, 1, 2, 3)], mat("tanahp", "#B08A6A", .9, noda=.4, skala=1.2, tonjol=.3))
kd = [mat("kardus%d" % i, c, .85, noda=.4, skala=2, tonjol=.15) for i, c in enumerate(("#C99A62", "#B98850", "#D8AD76"))]; bs = mat("besi", "#4A4E5C", .5, .6, noda=.4); lm = licin("lumut", "#5E9E3E", .9, .2)
# dua daun gerbang + tiang
for s in (-1, 1):
    for i in range(5): balok(s * (.36 + i * .68), 2.6, .1, .655, .16, 4.3 + .1 * math.sin(i * 3), kd[(i + (s > 0)) % 3], .015)
    for z in (.9, 3.5): balok(s * 1.72, 2.48, z, 3.4, .1, .3, kd[1], .01)
    o = balok(s * 1.72, 2.46, 2.1, 3.9, .08, .28, kd[1], .01); o.rotation_euler.y = s * .65
    balok(s * 4.0, 2.6, 0, .9, .9, 5.3, kd[0], .03); balok(s * 4.0, 2.6, 5.3, 1.2, 1.2, .25, kd[2], .03); balok(s * 8.4, 2.7, 0, 8, .3, 3.5, kd[2], .02)
o = putar(0, 2.4, 2.15, [(.001, 0), (.34, 0), (.34, .16), (.001, .16)], bs, 28); o.rotation_euler.x = math.pi / 2; lengkung([(-.2, 2.3, 2.42), (-.2, 2.3, 2.85), (.2, 2.3, 2.85), (.2, 2.3, 2.42)], .05, bs)
# rantai
for s in (-1, 1): [lengkung([(s * (.3 + i * .24) + .1 * math.cos(q * .785), 2.36 + .04 * (i % 2), 2.2 + .06 * i * .3 + .07 * math.sin(q * .785)) for q in range(9)], .024, bs) for i in range(8)]
if SET == "pagar":  # lumut & sulur
    for i in range(70): x = random.uniform(-4.4, 4.4); kepul(x, 2.42 + random.uniform(-.1, .1), random.uniform(0, .35) if i % 2 else 4.35 + random.uniform(-.1, .1), random.uniform(.08, .24), lm, i, .6, 3)
    for i in range(12):
        x = random.uniform(-4.2, 4.2); h = random.uniform(1.4, 3.6); L_ = [(x + .25 * math.sin(k * .9 + i), 2.38, 4.5 - h * k / 8) for k in range(9)]; lengkung(L_, .022, licin("sulur", "#4A7A2E", .8))
        for q in L_[1:]:
            for s in (-1, 1): helai(q, s * 1.2 + random.uniform(-.4, .4), random.uniform(.16, .26), .12, .04, lm, .4)
for i in range(60): x, y = random.uniform(-6, 6), random.uniform(-1.5, 2.2); [helai((x, y, 0), random.uniform(0, 6.28), random.uniform(.15, .35), .05, .06, licin("rumputl", "#6FA045", .9), 1.) for _ in range(3)] if abs(x) > 2.9 or y > 1.6 else None
# kota berneon di balik gerbang
for i, (x, w, n) in enumerate(((-7.6, 3, 9), (-3.6, 2.6, 13), (-.2, 2.4, 9), (3.3, 2.7, 14), (7.4, 3, 10))): menara_kaca(x, 15 + (i % 2) * 3, w, n * 2 + 12)
for i, (x, a, b, t) in enumerate(((-3.1, "#F7A8B8", "#FF3E9A", "OCEAN"), (1.6, "#9FE0D6", "#22E6D8", "HOTEL"), (5.0, "#FFD58A", "#FF8A1E", "SUNSET"))): deco(x, 9.5, 3, 2.4, 14 + i % 2, a, b, t)
for i, (x, h) in enumerate(((-4.3, 8.4), (-1.9, 9.6), (4.2, 9.0))): palem(x, 6.2 + i % 2, h, i + 3, .19)
lampu("SUN", 0, 0, 10, 3.6 if SET == "pagarb" else 2.8, "#FFE7C4" if SET == "pagarb" else "#FFC08A", .04, (1.05, .1, -.7)); lampu("AREA", 2.5, -8, 5, 420, "#FFE0C8", 4, (1.05, 0, .25)); lampu("AREA", -6, -2, 3, 120, "#FF7FA8", 3, (1.3, 0, -1.2)); lampu("AREA", 0, 7, 5, 500, "#FFB070", 5, (-1.3, 0, 0))
