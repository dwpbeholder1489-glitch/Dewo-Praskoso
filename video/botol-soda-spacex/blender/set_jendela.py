"""Ambang jendela malam hari, titik merah Mars di langit."""
MIST, EKS = (60, 400, 0, (0, 0, 0)), .15
langit("#3A3F78", "#0A0E2C", .9, 4, "#1C2358"); random.seed(24)
dg = mat("dindingj", "#E8C9A0", .8, noda=.2, skala=1.5, tonjol=.08); ks = mat("kusen", "#FBF7EE", .45, noda=.1)
balok(-3.1, 0, -4, 3.2, .35, 12, dg, 0); balok(3.1, 0, -4, 3.2, .35, 12, dg, 0); balok(0, 0, -4, 3.2, .35, 4, dg, 0); balok(0, 0, 3.6, 3.2, .35, 5, dg, 0)
for s in (-1, 1): balok(s * 1.52, -.08, 0, .2, .35, 3.7, ks, .02); balok(s * .0, .02, 0, .09, .12, 3.6, ks, .01) if s > 0 else None
balok(0, -.08, 3.55, 3.3, .4, .22, ks, .02); balok(0, .02, 2.1, 3, .12, .09, ks, .01); balok(0, -.35, -.14, 3.7, 1.1, .16, ks, .03)
kn_ = licin("gorden", "#D8583E", .85, .1)
for s in (-1, 1): mesh("gorden", [(s * (1.35 + j * .035) , -.42 + .07 * math.sin(j * 1.1), 3.9 - k * .19) for k in range(24) for j in range(30)], [(k * 30 + j, k * 30 + j + 1, (k + 1) * 30 + j + 1, (k + 1) * 30 + j) for k in range(23) for j in range(29)], kn_, True)
putar(-2.6, -.42, 3.95, [(.05, 0), (.05, 5.2)], mat("emask", "#E8B84A", .3, .7), 14, tidur=True)
bola(4.2, 60, 21, .55, mat("marsj", "#FF6A3A", .5, pancar=5), 24); bola(-13, 70, 27, 2.6, mat("bulan", "#FFF3D2", .5, pancar=1.6), 48)
for i in range(16): kepul(-22 + i * 3, 40, -9 + random.uniform(-1, 1.5), 4, licin("bukit", "#1E3A4A", .9), i, .7, 3)
lampu("AREA", -2.6, -3.6, 3.2, 300, "#FFD9A8", 1.6, (.9, 0, -.6)); lampu("AREA", 1.6, 2.2, 3.6, 60, "#8FB0FF", 1.6, (-.9, 0, 0)); lampu("AREA", 0, -5, 1.2, 95, "#FFE6C8", 3, (1.5, 0, 0))
