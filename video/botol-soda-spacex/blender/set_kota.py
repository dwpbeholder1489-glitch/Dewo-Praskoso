"""Jalan kota; tabung raksasa tumbuh di antara gedung."""
MIST, EKS = (26, 220, .22, (.72, .8, .92)), .0
langit("#FFE7C4", "#3486D8", .85, 0, "#9CCFF2"); random.seed(15)
mesh("jalan", [(-60, -30, 0), (60, -30, 0), (60, 120, 0), (-60, 120, 0)], [(0, 1, 2, 3)], mat("aspalk", "#4A4E5C", .8, noda=.35, skala=1, tonjol=.2))
for s in (-1, 1): balok(s * 7.4, 30, 0, 5.2, 110, .16, mat("trotoar", "#C9C3B8", .8, noda=.3, skala=2), .02)
for i in range(18): balok(0, -20 + i * 3.4, .003, .16, 1.6, .006, mat("putihgaris", "#F2EFE6", .7), 0)
W_ = ["#E8A05C", "#D9705C", "#EBD9B0", "#7FA8C9", "#B9C9A0", "#C98FA0"]; kc = licin("kacagd", "#5E88B0", .08); km = mat("kacanyala", "#FFE3A0", .4, pancar=1.4)
def gedung(x, y, w, d, n, c):
    h = n * 1.05 + .7; balok(x, y, .1, w, d, h, mat("gd" + c, c, .7, noda=.22, skala=1.4, tonjol=.06), .03); balok(x, y, h + .1, w + .25, d + .25, .22, mat("lis", "#F1ECE0", .6), .02); balok(x + w * .2, y, h + .3, .8, .8, .6, mat("lis", "#F1ECE0", .6), .02)
    for k in range(n):
        for j in range(int(w / .85)):
            q = kc if random.random() > .14 else km; balok(x - w / 2 + .5 + j * (w - 1) / max(1, int(w / .85) - 1), y - d / 2 - .01, .75 + k * 1.05, .5, .05, .62, q, 0)
        for j in range(int(d / .95)): balok(x - math.copysign(w / 2 + .01, x), y - d / 2 + .6 + j * .95, .75 + k * 1.05, .05, .5, .62, kc if random.random() > .14 else km, 0)
for s in (-1, 1):
    y = -4
    for k in range(9): d = random.uniform(3.4, 4.6); w = random.uniform(3.4, 4.4); gedung(s * (5.6 + w / 2), y + d / 2, w, d, random.randint(3, 7), W_[(k * 2 + (s > 0)) % 6]); y += d + .35
for i in range(8): s = (-1) ** i; pyy = -3 + i * 3; putar(s * 5.15, pyy, .16, [(.05, 0), (.04, 2.4)], mat("tiang", "#3A4050", .5), 10); kepul(s * 5.1, pyy + 1.6, 1.15, .5, licin("semak", "#4FA04A", .6, .2), i, 1, 4); putar(s * 5.1, pyy + 1.6, .1, [(.07, 0), (.05, .9)], mat("batangp", "#7A5234", .85), 8)
lampu("SUN", 0, 0, 10, 4., "#FFE8C4", .02, (.75, .25, .6)); lampu("AREA", 0, -13, 4, 220, "#FFF0DC", 4, (1.15, 0, 0))
