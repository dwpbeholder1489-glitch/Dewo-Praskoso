"""Game kota jadul dilihat dari atas: perempatan, atap datar, zebra cross."""
MIST, EKS = (40, 200, .1, (.5, .5, .5)), .15
langit("#CFE0F0", "#CFE0F0", .55); random.seed(9)
as_ = mat("aspala", "#565A66", .85, noda=.3, skala=1.4, tonjol=.1); tr = mat("trotoar", "#B9B2A2", .85, noda=.3, skala=2); gr = mat("garisj", "#F4EFE2", .7); kn = mat("garisk", "#F5BE35", .7)
mesh("tanah", [(-60, -60, 0), (60, -60, 0), (60, 60, 0), (-60, 60, 0)], [(0, 1, 2, 3)], as_)
AT = ["#8C5A48", "#6E7B8C", "#9A8F6A", "#5E7F6B", "#A0705A", "#7C6F92"]; n = 0
for bx in (-1, 0):
    for by in (-2, -1, 0, 1):
        cx = (bx + .5) * 13; cy_ = (by + .5) * 13; balok(cx, cy_, 0, 9.4, 9.4, .1, tr, .05)
        for ix in (-1, 1):
            for iy in (-1, 1):
                x, y = cx + ix * 2.25, cy_ + iy * 2.25; h = random.uniform(.9, 2.4); n += 1
                if n % 5 == 0: balok(x, y, .1, 4, 4, .05, mat("taman", "#5CA545", .9, noda=.4), .02); [kepul(x + random.uniform(-1.4, 1.4), y + random.uniform(-1.4, 1.4), .6, .6, licin("daunp", "#4FA83E", .55, .25), n * 5 + q, .9, 3) for q in range(4)]; continue
                m = mat("atap%d" % (n % 6), AT[n % 6], .8, noda=.3, skala=2, tonjol=.1); balok(x, y, .1, 4, 4, h, m, .04); [balok(x + (s if q else 0) * 1.95, y + (0 if q else s) * 1.95, h + .1, .14 if q else 4, 4 if q else .14, .22, tr, .02) for s in (-1, 1) for q in (0, 1)]
                balok(x + random.uniform(-1, 1), y + random.uniform(-1, 1), h + .1, 1.0, .8, .5, mat("ac", "#D8DCE2", .4, noda=.2), .05); putar(x + random.uniform(-1.2, 1.2), y - 1.2, h + .1, [(.001, .5), (.3, .5), (.3, 0)], mat("ac", "#D8DCE2"), 20)
for q in range(-26, 27):
    if abs(q) > 2: balok(0, q, 0, .1, .55, .006, kn, 0); balok(q, 0, 0, .55, .1, .006, kn, 0)
for s in (-1, 1): [(balok(-1.5 + i * .5, s * 2.15, 0, .28, .7, .007, gr, 0), balok(s * 2.15, -1.5 + i * .5, 0, .7, .28, .007, gr, 0)) for i in range(7)]
lampu("SUN", 0, 0, 10, 3.4, "#FFE9C8", .03, (.5, .5, 0))
