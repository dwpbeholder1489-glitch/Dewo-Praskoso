"""Garasi tempat merakit."""
MIST, EKS = (12, 60, .12, (.4, .3, .25)), .15
langit("#6A5A50", "#3A3A50", .35); random.seed(20)
o = mesh("lantai", [(-7, -9, 0), (7, -9, 0), (7, 7, 0), (-7, 7, 0)], [(0, 1, 2, 3)], mat("lantaib", "#9A938A", .6, noda=.4, skala=1.2, tonjol=.15))
dd = mat("dinding", "#D8A05E", .8, noda=.25, skala=1.2, tonjol=.1); balok(0, 7, 0, 14, .3, 7.5, dd, 0); balok(-6.4, -1, 0, .3, 16, 7.5, dd, 0); balok(6.4, -1, 0, .3, 16, 7.5, dd, 0); ky = mat("kayub", "#8E5F38", .7, noda=.35, skala=4, tonjol=.2)
for y in (0, 3.5, 6.6): balok(0, y, 7, 13, .35, .45, ky, .02)
balok(0, 6.8, 0, 12.8, .1, .35, ky, 0)
# jendela + matahari sore
for x in (-3.9, 3.9): balok(x, 6.82, 3.4, 2.2, .1, 2.2, mat("kusen", "#F4EFE4", .5), .02); balok(x, 6.78, 3.55, 1.9, .06, 1.9, mat("cahayaj", "#FFE2A8", .5, pancar=2.2), 0); balok(x, 6.72, 3.55, .08, .06, 1.9, mat("kusen", "#F4EFE4", .5), 0); balok(x, 6.72, 4.45, 1.9, .06, .08, mat("kusen", "#F4EFE4", .5), 0)
# papan alat
balok(0, 6.8, 2.5, 4.2, .08, 2.7, mat("papanalat", "#3E6E7A", .7, noda=.2), .02); bs1, bs2 = mat("bajaa", "#C9CED6", .3, .8), mat("gagang", "#E2452E", .45)
for i in range(7):
    x = -1.75 + i * .58; h = .7 + .25 * (i % 3); balok(x, 6.7, 3.9 - h * .5, .09, .07, h * .8, bs1, .01); balok(x, 6.68, 3.4 - h * .5, .13, .1, .5, bs2 if i % 2 else mat("gagang2", "#F2B51E", .45), .03); o = putar(x, 6.66, 3.9 + h * .33, [(.17, 0), (.17, .07), (.09, .07), (.09, 0)], bs1, 6 if i % 2 else 20); o.rotation_euler.x = math.pi / 2
# meja kerja, rak dus, ban, tong
balok(-4.4, 4.9, 1.25, 3.2, 1.5, .14, ky, .02); [balok(-4.4 + a * 1.4, 4.9 + b * .6, 0, .14, .14, 1.25, ky, .01) for a in (-1, 1) for b in (-1, 1)]; balok(-5.1, 4.8, 1.39, .8, .5, .5, bs2, .05); balok(-3.8, 4.8, 1.39, .5, .5, .35, mat("dusk", "#C99A5E", .8, noda=.3), .02)
for k in range(3): balok(4.6, 5.6, .5 + k * 1.1, 2.8, 1.2, .08, ky, .01); [balok(3.7 + j * .75, 5.5, .58 + k * 1.1, .6, .7, .45 + .25 * ((j + k) % 2), mat("dus%d" % ((j * k) % 3), ("#C99A5E", "#B8824A", "#5E88A8")[(j * k) % 3], .8, noda=.3), .02) for j in range(3)]
for a in (-1, 1): balok(4.6 + a * 1.35, 5.6, 0, .1, 1.2, 3.4, bs1, 0)
for z in (0, .3): putar(5.2, 1.9, z, [(.3, 0), (.62, .02), (.66, .15), (.62, .28), (.3, .3)], mat("ban", "#23252C", .85), 32)
putar(-5.4, 1.4, 0, [(.45, 0), (.45, 1.25), (.42, 1.28), (.001, 1.26)], mat("tong", "#3C78B0", .45, .2, noda=.35, skala=2), 32)
for x in (-1.6, 1.6): kabel(((x, 1.5, 7), (x, 1.5, 5.75)), .015, hj[2]); putar(x, 1.5, 5.35, [(.45, 0), (.12, .32), (.08, .42), (.001, .42)], bs2, 32); bola(x, 1.5, 5.4, .13, mat("bohlam", "#FFE9B8", .4, pancar=22), 16)
lampu("POINT", -1.6, 1.5, 5.2, 520, "#FFD9A0", .3); lampu("POINT", 1.6, 1.5, 5.2, 520, "#FFD9A0", .3); lampu("AREA", -2, -8, 5, 420, "#FFEBD2", 4, (1.05, 0, -.2)); lampu("AREA", 3.9, 6.4, 4.5, 160, "#FFC978", 2, (-1.2, 0, 0))
