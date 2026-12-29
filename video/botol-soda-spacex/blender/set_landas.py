"""Landasan beton bundar di tepi laut, siang."""
MIST, EKS = (40, 420, .2, (.7, .82, .92)), .0
langit("#FFEBCB", "#2A7FD6", .85, 0, "#92CDF2"); random.seed(12)
mesh("laut", [(-400, 26, -.6), (400, 26, -.6), (400, 900, -.6), (-400, 900, -.6)], [(0, 1, 2, 3)], licin("lautp", "#1C82B8", .15))
mesh("pasir", [(-120, -30, -.02), (120, -30, -.02), (120, 27, -.02), (-120, 27, -.02)], [(0, 1, 2, 3)], mat("pasirm", "#DCC595", .95, noda=.35, skala=2, tonjol=.4))
bt = mat("betonl", "#B9B6AE", .8, noda=.35, skala=.8, tonjol=.2); putar(0, 4, -.3, [(9, 0), (9, .32), (8.9, .36), (.001, .36)], bt, 90); kn = mat("kuninggaris", "#F2B51E", .7, noda=.35, skala=3)
for r in (3.6, 6.6): n = 90; mesh("cincing", [((r + w) * math.cos(i / n * 6.28318), 4 + (r + w) * math.sin(i / n * 6.28318), .066) for w in (0, .28) for i in range(n)], [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)], kn if r > 5 else mat("putihgaris", "#F2EFE6", .7, noda=.3))
for a in (0, 1.5708): balok(0, 4, .062, 3.6, .3, .008, mat("putihgaris", "#F2EFE6", .7), 0, a + .785)
for i in range(26):
    x = random.choice((-1, 1)) * random.uniform(9.6, 17); y = random.uniform(-6, 20); kepul(x, y, .05, random.uniform(.25, .8), licin("semak", "#4FA04A", .6, .2), i, .7, 3)
for x, y, s in ((-12, 16, 1.2), (12.5, 13, 1.35), (15, 20, 1.5)):
    lengkung([(x, y, 0), (x + .3 * s, y, 1.8 * s), (x + .9 * s, y, 3.6 * s)], .13 * s, mat("batangp", "#8A6240", .85, noda=.4, skala=6, tonjol=.4))
    for k in range(9): helai((x + .9 * s, y, 3.6 * s), k * .7, .55, 1.9 * s, .24 * s, licin("palem", "#3F9A3A", .5, .2), 1.0)
balok(-7.6, 13, 0, 3.6, 2.6, 2.4, mat("gudang", "#E9E3D6", .6, noda=.25), .05); balok(-7.6, 13, 2.4, 3.9, 2.9, .2, mat("jingga", "#F47A1C", .5), .03); balok(-7.6, 11.67, .02, 1.4, .06, 1.7, mat("pintug", "#53627A", .5), 0)
for i in range(6): kepul(-34 + i * 14 + random.uniform(-3, 3), 150, 30 + random.uniform(-9, 18), random.uniform(7, 11), licin("awan", "#FFFFFF", .95, .4), i + 5, .45, 4)
lampu("SUN", 0, 0, 10, 4.2, "#FFEBC8", .02, (.8, .25, .75)); lampu("AREA", -4, -11, 4, 240, "#FFF0DC", 4, (1.15, 0, -.35))
