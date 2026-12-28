"""Ruang kerja awal 1970-an: wallpaper, kalender 1973, radio, telepon putar, televisi tabung."""
MIST, EKS = (5, 30, .22, (.75, .5, .28)), .0
langit("#E8B878", "#A8683A", .25)
mesh("lantai", [(-7, -12, 0), (7, -12, 0), (7, 3, 0), (-7, 3, 0)], [(0, 1, 2, 3)], lantai("parket7", "#8A5228", "#6E3E1E", "#321A0E", 1.1, .16, .1, .4))
for i in range(-2, 3): papan(i * 3.2, 2.95, 1.05, 3.2, 2.4, gambar("dinding70", .02)); papan(i * 3.2, 2.95, 3.45, 3.2, 2.4, gambar("dinding70", .02))
balok(0, 3.05, 0, 16, .15, 6, kayutua, 0); balok(0, 2.92, 0, 16, .1, 1.05, kayutua, 0); balok(0, 2.86, 1.02, 16, .14, .07, kayu, .01)
for i in range(26): balok(-8 + i * .64, 2.85, 0, .03, .04, 1.02, kayu, 0)
for s in (-1, 1): balok(s * 6, -2, 0, .2, 12, 6, mat("sisi7", "#A8552E", .85, noda=.3), 0)
papan(0, 2.8, 2.05, 1.75, 1.75, gambar("tahun", .1)); balok(0, 2.86, 2.0, 1.85, .06, 1.85, kayutua, .02); papan(-2.35, 2.8, 1.75, 1.05, 1.4, gambar("koran", .06)); balok(-2.35, 2.84, 1.68, 1.19, .05, 1.54, kayu, .02)
# meja kerja (tengah depan, atas z .98)
balok(0, -1.2, .9, 3.4, 1.25, .08, kayu, .03); balok(0, -.7, .1, 3.0, .08, .8, kayutua, .01); [balok(s * 1.35, -1.2, 0, .5, 1.1, .9, kayutua, .02) for s in (-1, 1)]
for s in (-1, 1):
    for k in range(3): balok(s * 1.35, -1.77, .08 + k * .28, .42, .04, .24, kayu, .015); bola(s * 1.35, -1.81, .2 + k * .28, .025, mat("kuningan", "#D9A441", .25, .9), 16)
kn = mat("kuningan", "#D9A441", .25, .9)
# telepon putar
balok(-1.2, -1.35, .98, .34, .3, .1, merah, .04); balok(-1.2, -1.25, 1.06, .26, .18, .1, merah, .04); o = putar(-1.2, -1.47, 1.11, [(.001, .03), (.09, .03), (.1, 0)], putih, 32); o.rotation_euler.x = .9
for i in range(9): a = 6.2832 * i / 10 + .6; o = bola(-1.2 + .065 * math.cos(a), -1.49 + .04 * math.sin(a) - .01, 1.125 + .05 * math.sin(a), .013, hitam, 12)
kabel(((-1.42, -1.25, 1.2), (-1.3, -1.25, 1.24), (-1.1, -1.25, 1.24), (-.98, -1.25, 1.2)), .035, merah); [bola(-1.2 + s * .22, -1.25, 1.19, .055, merah, 20) for s in (-1, 1)]
# radio, lampu meja, kertas, gelas air
balok(1.2, -1.1, .98, .75, .28, .46, kayu, .05); balok(1.05, -1.25, 1.03, .38, .02, .34, mat("kainr", "#E8D2A0", .95, noda=.3, skala=60, tonjol=.6), .01); balok(1.42, -1.25, 1.24, .2, .02, .12, mat("dial", "#FFE2A0", .4, pancar=1.5), .01); [putar(1.36 + i * .12, -1.25, 1.1, [(.001, .04), (.04, .04), (.045, 0)], kn, 20) for i in range(2)]
for i in range(5): balok(-.35 + random.uniform(-.1, .1), -1.4 + random.uniform(-.08, .08), .981 + i * .004, .42, .3, .003, mat("kertas", "#F6EEDA", .9), 0, random.uniform(-.3, .3))
putar(.62, -.85, .98, [(.12, 0), (.12, .03), (.02, .04), (.018, .5), (.001, .5)], kn, 28); putar(.62, -.85, 1.4, [(.24, 0), (.13, .22), (.001, .22)], mat("kap7", "#2F7D5B", .4, noda=.1), 32); bola(.62, -.85, 1.43, .06, mat("bohlam", "#FFE6A8", .4, pancar=16), 20); lampu("POINT", .62, -.95, 1.38, 26, "#FFC77A", .08)
# televisi, vinil, sofa bulat, lampu gantung
balok(3.3, 2.1, 0, 1.7, .7, .55, kayutua, .03); balok(3.3, 2.1, .55, 1.25, .65, 1.0, kayu, .06); balok(3.12, 1.76, .68, .82, .04, .72, mat("tvl", "#26343A", .1, pancar=.15), .08); [putar(3.75, 1.74, .95 + i * .22, [(.001, -.05), (.05, -.05), (.06, 0)], kn, 20) for i in range(2)]; [kabel(((3.3, 2.1, 1.55), (3.3 + s * .5, 2.2, 2.3)), .012, besi) for s in (-1, 1)]
sfa = mat("beludru", "#C98A1E", .95, noda=.25, skala=8, tonjol=.4); balok(-3.5, 1.4, .12, 1.5, 1.2, .4, sfa, .15); balok(-3.5, 1.95, .4, 1.5, .4, .9, sfa, .18); [balok(-3.5 + s * .75, 1.4, .3, .3, 1.2, .5, sfa, .13) for s in (-1, 1)]
for x, z in ((-1.6, 4.0), (1.7, 3.7)): kabel(((x, .6, z), (x, .6, 7)), .012, hitam); o = bola(x, .6, z - .25, .34, mat("kapbola", "#FF9A3A", .35, pancar=2.4), 40); lampu("POINT", x, .6, z - .8, 40, "#FFB05C", .3)
pot(4.6, .2, 1.8); pot(-1.75, 2.1, 1.1)
lampu("AREA", -4, -6, 5, 330, "#FFD9A0", 3, (.9, 0, -.6)); lampu("AREA", 4, -5, 3, 60, "#8FD0FF", 3, (1.1, 0, .7))
