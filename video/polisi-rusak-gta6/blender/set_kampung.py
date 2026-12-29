"""Kota kardus yang menelan satu kampung: jalan aspal mainan, rumah kardus, di belakangnya rumah genteng asli yang mulai terkepung."""
MIST, EKS = (20, 95, .3, (.99, .82, .62)), .05
langit("#FFD9A0", "#3C8EDC", .8, 0, "#A9D6F2"); random.seed(8)
mesh("tanah", [(-60, -30, 0), (60, -30, 0), (60, 90, 0), (-60, 90, 0)], [(0, 1, 2, 3)], mat("rumputk", "#5CA545", .9, noda=.45, skala=.9, tonjol=.25))
asp = mat("aspalm", "#4B4F5E", .8, noda=.3, skala=2, tonjol=.15); kd = [mat("kardus%d" % i, c, .85, noda=.28, skala=3, tonjol=.12) for i, c in enumerate(("#C99A62", "#B98850", "#D8AD76"))]; kt = mat("tepikardus", "#E6C794", .85, noda=.2, skala=9); lk = mat("lakban", "#E9D9A8", .3, noda=.1); pgr = mat("garisj", "#F4EFE2", .7)
balok(0, 8, .0, 2.0, 44, .02, asp, 0); balok(0, 2.6, .0, 26, 1.8, .021, asp, 0); balok(0, 12, .0, 26, 1.8, .021, asp, 0)
for s in (-1, 1): balok(s * 1.5, 8, 0, .95, 44, .08, kt, .01)
for i in range(26): balok(0, -12 + i * 1.6, .02, .08, .8, .005, pgr, 0)
# rumah genteng asli di antara kardus
tb = [mat("tbk%d" % k, c, .75, noda=.2, skala=1.5) for k, c in enumerate(("#F6E3BC", "#BFDDE6", "#F2C6B4"))]; gt = mat("genteng", "#C24A2C", .65, noda=.35, skala=5, tonjol=.2)
def genteng_(x, y, r, k, u=1.):
    balok(x, y, 0, 3.4 * u, 3 * u, 1.9 * u, tb[k % 3], .03).rotation_euler.z = r
    for s in (-1, 1): o = balok(x - s * math.sin(r) * 1.0 * u, y + s * math.cos(r) * .95 * u, 2.2 * u, 4.0 * u, 2.3 * u, .14, gt, .04); o.rotation_euler = (-s * .6, 0, r)
    for a in (-.9, .9): balok(x + a * u, y - 1.52 * u, .6 * u, .7 * u, .06, .8 * u, mat("jdk", "#5B7FA0", .2), .01)
def rumahk(x, y, w, d, h, i, atap):
    """rumah kardus: badan, tutup kotak melengkung, jendela potongan, lakban"""
    m = kd[i % 3]; balok(x, y, .02, w, d, h, m, .012)
    if atap == 0:
        for s in (-1, 1): o = balok(x + s * w * .27, y, h + .2, w * .66, d * 1.12, .035, kd[(i + 1) % 3], .005); o.rotation_euler.y = s * .62
        mesh("ampigk", [(x - w / 2, y - d / 2 + .01, h), (x + w / 2, y - d / 2 + .01, h), (x, y - d / 2 + .01, h + w * .36)], [(0, 1, 2)], m)
    elif atap == 1:
        for s in (-1, 1): o = balok(x + s * w * .68, y, h + .1, w * .42, d * .96, .03, kt, .005); o.rotation_euler.y = -s * .45; o = balok(x, y + s * d * .66, h + .1, w * .96, d * .4, .03, kt, .005); o.rotation_euler.x = s * .5
    else: balok(x, y, h, w * .7, d * .7, h * .35, kd[(i + 2) % 3], .012); balok(x, y, h * 1.35, w * .42, d * .42, h * .28, m, .012)
    balok(x, y - d / 2 - .004, .02, .1 * w, .012, h, lk, 0); jd = mat("lubang", "#4A3018", .95); ny = mat("kacanyala2", "#FFD98A", .5, pancar=1.2); n = max(1, int(h / .75))
    for k in range(n):
        for a in (-.29, .29): balok(x + a * w, y - d / 2 - .006, .38 + k * .7, w * .2, .02, .3, ny if random.random() < .4 else jd, 0); o = balok(x + a * w - w * .13, y - d / 2 - .06, .38 + k * .7, w * .1, .012, .3, kt, 0); o.rotation_euler.z = -.7
        for q in range(max(1, int(d / .7))):
            for s in (-1, 1): balok(x + s * (w / 2 + .006), y - d / 2 + .4 + q * .7, .38 + k * .7, .02, .24, .3, jd, 0)
i = 0
for s in (-1, 1):
    for y0, y1 in ((-6.6, 1.4), (3.9, 10.8), (13.3, 20)):
        y = y0
        while y < y1 - .9:
            d = random.uniform(1.25, 1.8); w = random.uniform(1.3, 1.8); rumahk(s * (2.05 + w / 2), y + d / 2, w, d, random.uniform(1.0, 1.7) + max(0, y) * .13, i, i % 3); i += 1; y += d + .22
        y = y0 + .3
        while y < y1 - .9:
            if i % 2: genteng_(s * 5.3, y + 1.1, random.uniform(-.12, .12), i, .72); i += 1; y += 2.5; continue
            d = random.uniform(1.4, 1.9); rumahk(s * (4.9 + random.uniform(0, .3)), y + d / 2, 1.8, d, random.uniform(1.4, 2.6) + max(0, y) * .14, i, i % 3); i += 1; y += d + .25
for k, (x, y, r) in enumerate(((-8.6, 1.5, .15), (8.8, 3, -.2), (-9, 9, .1), (9.2, 11.5, -.1), (-8.2, 17, .2), (8.4, 19, -.2), (-12.5, 5, .3), (13, 7.5, -.3), (-3.5, 25, .1), (3.8, 26, -.1), (-13, 14, .1), (13.5, 16, 0))):
    genteng_(x, y, r, k)
    kepul(x + 2.6 * (1 if k % 2 else -1), y - 1.2, 1.1, 1.0, licin("daunp", "#4FA83E", .55, .25), k, .95, 4)
for i in range(7): kepul(-24 + i * 8 + random.uniform(-2, 2), 75, 17 + random.uniform(-4, 8), random.uniform(4, 7), licin("awan", "#FFFFFF", .9, .4), i + 40, .5)
lampu("SUN", 0, 0, 10, 4.2, "#FFDFAE", .02, (.8, .3, .75)); lampu("AREA", -3, -14, 7, 420, "#FFF0DA", 5, (1.0, 0, -.2))
