"""Halaman rumah: tembok rumah yang berlubang di belakang, rumput, pagar putih. halaman2 = jalan jadi; halaman3 = jalan + hotel."""
MIST, EKS = (20, 95, .25, (.95, .9, .8)), .0
langit("#FFE0B0", "#3C8EDC", .85, 0, "#A9D6F2"); random.seed(4); lp = mat("lisp", "#FBF6EA", .5)
mesh("tanah", [(-60, -30, 0), (60, -30, 0), (60, 90, 0), (-60, 90, 0)], [(0, 1, 2, 3)], mat("rumputk", "#5CA545", .9, noda=.45, skala=.9, tonjol=.25))
tm_ = mat("tembluar", "#F6E3BC", .75, noda=.2, skala=1.5); gt_ = mat("genteng", "#C24A2C", .65, noda=.35, skala=5, tonjol=.2)
[balok(s * 4.7, 10, 0, 6.6, .4, 5.2, tm_, .02) for s in (-1, 1)]; balok(0, 10, 2.9, 2.9, .4, 2.3, tm_, .02); balok(0, 11.6, 0, 3, .1, 3, mat("dalamr", "#F3A94E", .8, pancar=.5), 0)
for i in range(16): a = math.pi * i / 15; balok(1.42 * math.cos(a), 9.76, 1.5 + 1.42 * math.sin(a) - .12, random.uniform(.25, .4), .12, random.uniform(.2, .32), mat("bata", "#B5533A", .85, noda=.3), .03, rz=0)
o = balok(0, 10.9, 5.0, 17.5, 3.6, .22, gt_, .05); o.rotation_euler.x = .5; [balok(-8.4 + i * .56, 9.35, 4.72, .5, .3, .16, gt_, .05) for i in range(31)]
for s in (-1, 1): balok(s * 4.6, 9.76, 1.7, 1.8, .1, 1.7, lp, .03); balok(s * 4.6, 9.7, 1.82, 1.5, .08, 1.46, mat("kacarmh", "#8CC4E0", .1), 0); balok(s * 4.6, 9.66, 1.82, .08, .06, 1.46, lp, 0); balok(s * 4.6, 9.5, 1.5, 1.9, .4, .25, mat("potk", "#B5633A", .8), .04); [kepul(s * 4.6 + q * .4 - .8, 9.45, 1.9, .24, licin("bungam%d" % (q % 2), ("#E8432E", "#F5BE35")[q % 2], .6, .3), q, .9, 3) for q in range(5)]
for s in (-1, 1):
    for i in range(22): balok(s * 6.6, -10 + i * .9, 0, .08, .62, 1.0, lp, .03)
    balok(s * 6.6, 0, .6, .06, 20, .1, lp, 0)
    for i in range(6): kepul(s * (8.6 + i % 2), -7 + i * 3.4, 1.5, 1.7, licin("daunp", "#4FA83E", .55, .25), i + 9 * (s > 0), .95, 4)
for i in range(70):
    x, y = random.uniform(-6, 6), random.uniform(-9, 9)
    if abs(x) > 1.7: [helai((x, y, 0), random.uniform(0, 6.28), random.uniform(.12, .28), .05, .06, licin("rumputl", "#6FB045", .9), 1.) for _ in range(3)]
if SET != "halaman":
    balok(0, 0, 0, 2.2, 20, .03, mat("aspalm", "#4B4F5E", .8, noda=.3, skala=2, tonjol=.15), 0); [balok(s * 1.22, 0, 0, .24, 20, .07, mat("tepij", "#E6DCC8", .8, noda=.2), .02) for s in (-1, 1)]; [balok(0, -9 + i * 1.6, .03, .08, .8, .005, mat("garisj", "#F4EFE2", .7), 0) for i in range(12)]
HOTEL_ = [(-2.75, .6, 2.3, 2.0, 3, 0), (2.75, .9, 2.3, 2.0, 4, 1), (-2.85, 4.4, 2.4, 2.0, 5, 3), (2.85, 4.6, 2.4, 2.0, 4, 4)]
if SET == "halaman3":
    for x, y, w, d, n, c in HOTEL_: deco(x, y, w, d, n, *WARNA_[c], NAMA_[c])
    for i, (x, y) in enumerate(((-1.6, -1.2), (1.62, -.9), (-1.6, 2.6), (1.62, 2.8))): palem(x, y, 2.6 + .2 * (i % 2), i)
for i in range(6): kepul(-20 + i * 8, 80, 26 + i % 3 * 4, 5, licin("awan", "#FFFFFF", .9, .4), i + 40, .5)
lampu("SUN", 0, 0, 10, 4.0, "#FFE7C4", .02, (.85, .25, .6)); lampu("AREA", -3, -14, 7, 420, "#FFF0DA", 5, (1.0, 0, -.2))
