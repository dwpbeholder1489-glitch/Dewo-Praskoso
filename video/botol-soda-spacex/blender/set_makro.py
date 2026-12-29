"""Sangat dekat: sambungan pipa bahan bakar dengan satu mur."""
MIST, EKS = (10, 40, 0, (0, 0, 0)), .1
langit("#3A3040", "#1A1C30", .5); random.seed(22)
pl = mat("pelat", "#8F98A8", .4, .6, noda=.35, skala=1.2, tonjol=.1); balok(0, 2.4, -6, 14, .3, 14, pl, 0); pp = mat("pipab", "#C98A4A", .28, .85, noda=.3, skala=2); bj2 = mat("bajap", "#B9C2CE", .28, .85, noda=.3, skala=2)
for x in (-3.5, 3.5): balok(x, 2.2, -6, .1, .12, 14, bj2, .02)
for i in range(-5, 7):
    for x in (-3.2, 3.2, -3.8, 3.8): o = putar(x, 2.24, i * .9, [(.11, 0), (.1, .07), (.001, .09)], bj2, 14); o.rotation_euler.x = math.pi / 2
putar(0, 0, -6, [(.62, 0), (.62, 5.2), (.82, 5.25), (.82, 5.6), (.62, 5.65)], pp, 48); putar(0, 0, .75, [(.62, 0), (.82, .05), (.82, .4), (.62, .45), (.62, 6)], pp, 48)
lengkung([(-5, 1.6, 3.4), (-2.6, 1.5, 3.2), (-2.1, 1.4, 1.5), (-2.2, 1.4, -5)], .2, bj2); lengkung([(5, 1.6, -2.4), (2.6, 1.5, -2.2), (2.2, 1.4, .5), (2.3, 1.4, 6)], .16, mat("kabelm", "#D8432B", .4))
lampu("AREA", -3.2, -4.5, 3.2, 420, "#FFE6C8", 2, (1.0, 0, -.6)); lampu("AREA", 3.6, -2.5, -1.5, 160, "#7FB0FF", 2, (1.6, 0, .9)); lampu("AREA", 0, -5, .5, 60, "#FFFFFF", 2, (1.57, 0, 0))
