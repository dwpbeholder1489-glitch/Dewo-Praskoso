"""Jalan malam yang sama + warung kecil di sebelah kiri toko."""
exec(open(H + "/set_jalan.py").read())
wx, wy = -7.3, .2; ky, kt = mat("kayuw", "#8A5A36", .8, noda=.45, skala=3, tonjol=.4), mat("kayut", "#6B4228", .85, noda=.45, skala=4, tonjol=.4); hjw = mat("catw", "#2E9C8A", .7, noda=.5, skala=3, tonjol=.25); sg = mat("seng", "#A9B0B8", .45, .6, noda=.5, skala=3, tonjol=.2)
balok(wx, wy + 1.2, .14, 3.9, 2.9, .14, mat("beton", "#A9A6A2", .8, noda=.3, skala=6, tonjol=.2)); balok(wx, wy + 2.5, .28, 3.7, .12, 2.6, hjw)
for s in (-1, 1): balok(wx + s * 1.8, wy + 1.3, .28, .12, 2.4, 2.6, hjw); balok(wx + s * 1.78, wy - .1, .28, .11, .11, 2.75, kt)
for i in range(9): balok(wx - 1.6 + i * .4, wy + .02, .28, .385, .06, .88, ky if i % 2 else hjw, .008)
balok(wx, wy - .02, 1.16, 3.7, .62, .07, ky, .015)
n = 60; v = []
for i in range(n + 1): x = -2.25 + 4.5 * i / n; z = .035 * math.sin(i * 1.6); v += [(x, -1.05, z), (x, 2.75, z + .75)]
o = mesh("atapw", v, [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(n)], sg, True); o.location = (wx, wy, 2.72)
balok(wx, wy - .16, 2.62, 3.7, .08, .1, kt)
papan(wx, wy - .5, 2.3, 2.7, .55, gambar("warung", .25)); 
# renteng sachet
for k in range(13):
    x = wx - 1.5 + k * .25; nn = random.randrange(64)
    if 4 < k < 8: continue
    for j in range(6): o = papan(x, wy - .2 + random.uniform(-.01, .01), 2.42 - j * .15, .19, .145, kemasan(0), rz=random.uniform(-.12, .12)); uv = o.data.uv_layers[0]; a, b = nn % 8, 7 - nn // 8; [setattr(uv.data[i], "uv", ((a + c[0]) / 8, (b + c[1]) / 8)) for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]
# toples, telur, rak belakang
tk = mat("toples", "#DDF3F0", kaca=True)
for i, c in enumerate(("#E8B04A", "#C8452F", "#F2E3B8", "#7FB24A")):
    x = wx - 1.55 + i * .3; putar(x, wy - .05, 1.23, [(.11, 0), (.12, .02), (.12, .26)], tk, 20); putar(x, wy - .05, 1.24, [(.1, 0), (.105, .17), (.001, .19)], mat("isit" + str(i), c, .7, noda=.4, skala=60, tonjol=.8), 16); putar(x, wy - .05, 1.49, [(.125, 0), (.125, .06), (.001, .06)], (merah, biru, kuning, merah)[i], 20)
for i in range(16): putar(wx + 1.0 + (i % 4) * .1, wy - .15 + (i // 4) * .1, 1.23, [(.001, 0), (.04, .02), (.048, .05), (.036, .09), (.001, .115)], mat("telur", "#D9A06B", .6, noda=.2), 12)
KOL = None
for z in (1.0, 1.55, 2.1): balok(wx, wy + 2.25, z, 3.4, .35, .04, ky, .005); isi(wx, wy + 2.2, z + .045, 3.3, .42)
putar(wx, wy + .5, 2.36, [(.001, 0), (.05, .03), (.06, .09), (.03, .15), (.02, .19)], mat("bohlam2", "#FFC878", .4, pancar=30), 14); lampu("POINT", wx, wy + .5, 2.3, 130, "#FFB45E", .06); lampu("POINT", wx, wy - .9, 2.2, 45, "#FFB45E", .1)
# galon satu-satunya + bangku + jeriken
putar(wx + 1.35, wy - .95, .14, G, galonb, 28); putar(wx + 1.35, wy - .95, .62, [(.055, 0), (.055, .05), (.001, .05)], mat("tutup", "#F7F7F7"), 16)
balok(wx - .9, wy - 1.1, .5, 1.5, .34, .05, ky, .01); [balok(wx - .9 + a, wy - 1.1 + b, .14, .06, .06, .36, kt, .005) for a in (-.65, .65) for b in (-.12, .12)]
pot(wx + 2.1, wy - .8, .8); pot(wx - 2.2, wy - .7, 1.0)
