"""Kamar main gelap: televisi tabung besar menampilkan game jadul dari atas."""
MIST, EKS = (12, 60, .2, (.2, .12, .4)), .75
langit("#2A1C54", "#1A1038", .5); random.seed(3)
for i in range(30): c = ("#6B4530", "#5E3B29")[i % 2]; balok(-8 + i * .55, -4, -.1, .54, 24, .1, mat("lt" + c, c, .35, noda=.3, skala=2.5), .008)
balok(0, 4.6, 0, 24, .3, 10, mat("tembs", "#4A3A8C", .8, noda=.15, skala=1), 0); balok(0, 4.42, 0, 24, .1, .4, mat("lisps", "#7A68C8", .5), .02)
hp = mat("badantv", "#2B2D38", .4, noda=.15); balok(0, 2.7, 0, 5.4, 1.7, 1.3, mat("mejatv", "#8A5A34", .5, noda=.3), .06)
balok(0, 2.8, 1.3, 4.9, 1.5, 3.5, hp, .22); balok(0, 2.02, 1.55, 4.2, .1, 2.95, mat("dalamtv", "#0D0E12", .5), .1); [bola(x, 2.0, 1.44, .06, mat("tombol", "#E8432E", .3, pancar=1.), 16) for x in (1.7,)]
for s in (-1, 1): batang([((s * .1, 2.8, 4.8), (s * 1.1, 2.8, 6.1))], .035, mat("krom", "#D8DCE2", .18, .9))
# layar: jalan & blok atap
y = 1.96; balok(0, y, 1.72, 3.86, .02, 2.6, mat("lyjalan", "#4E5566", .5, pancar=.55), .0)
for bx, bz, w, h, c in ((-1.35, 2.3 - .5, 1.05, .95, "#8C5A48"), (1.35, 1.8, 1.05, .95, "#5E7F6B"), (-1.35, 3.3, 1.05, .95, "#7C6F92"), (1.35, 3.3, 1.05, .95, "#A08A5A"), (0, 1.8, .62, .95, "#6E7B8C"), (0, 3.3, .62, .95, "#5CA545")): balok(bx, y - .015, bz, w, .02, h, mat("ly" + c, c, .5, pancar=.7), .02)
for x, c in ((-4.3, "#FF3E9A"), (4.3, "#22E6D8")): balok(x, 4.35, 3.0, .08, .08, 3.2, mat("neon" + c, c, .3, pancar=1.7), .03)
for i, (x, z) in enumerate(((-3.9, 2.6), (3.9, 2.4))): balok(x, 4.1, z, 1.6, .5, .08, mat("mejatv", "#8A5A34"), .02); [balok(x - .6 + q * .24, 4.05, z + .08, .18, .34, .5 + .12 * (q % 3), mat("bk%d" % (q % 4), ("#E8432E", "#F5BE35", "#2F7FD0", "#3FA66B")[q % 4], .6), .01) for q in range(6)]
lampu("AREA", 0, 1.4, 3, 130, "#BFD0FF", 3, (-1.25, 0, 0)); lampu("AREA", -4, -5, 5, 260, "#FF9AC8", 3, (1.0, 0, -.7)); lampu("AREA", 4, -6, 5, 300, "#FFD9A0", 4, (1.0, 0, .6))
