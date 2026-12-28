"""Ruang tamu pagi hari: sofa, meja kopi, jendela besar. Gelasnya digambar Remotion di atas meja (0, -1.5, .56)."""
MIST, EKS = (6, 40, .12, (.9, .75, .55)), .1
langit("#BFE3FF", "#5FA9E6", .9)
o = mesh("lantai", [(-6, -9, 0), (6, -9, 0), (6, 3, 0), (-6, 3, 0)], [(0, 1, 2, 3)], lantai("parket", "#B9793F", "#94592C", "#4A2A18", 1.1, .16, .1, .45))
td = mat("tembok", "#3C8F8A", .85, noda=.2, skala=1.2, tonjol=.1); bt = mat("lis", "#F3EDE0", .6, noda=.15)
# dinding belakang berlubang jendela (x .6..3.4, z 1.1..3.3)
balok(-2.95, 3, 0, 7.1, .2, 4.6, td, 0); balok(4.8, 3, 0, 2.8, .2, 4.6, td, 0); balok(2, 3, 0, 2.8, .2, 1.1, td, 0); balok(2, 3, 3.3, 2.8, .2, 1.3, td, 0)
balok(0, 2.88, 0, 12, .06, .22, bt, .01); balok(-6, -2, 0, .2, 12, 4.6, td, 0); balok(6, -2, 0, .2, 12, 4.6, td, 0)
for x in (.6, 2, 3.4): balok(x, 2.9, 1.1, .09, .14, 2.2, bt, .01)
for z in (1.05, 2.2, 3.28): balok(2, 2.9, z, 2.95, .16 if z > 1.1 else .4, .08, bt, .01)
for s in (-1, 1):  # gorden berlipat
    n = 60; v = []
    for i in range(n + 1): q = i / n; x = 2 + s * (1.15 + q * .8); y = 2.72 + .07 * math.sin(q * 38); v += [(x, y, .3), (x + s * .05, y, 3.62)]
    mesh("gorden", v, [(2*i, 2*i+2, 2*i+3, 2*i+1) for i in range(n)], mat("kain", "#E8A23A", .9, noda=.2, skala=6, tonjol=.3), True)
kabel(((0, 2.7, 3.66), (4, 2.7, 3.66)), .025, kayutua)
for x, y, s in ((0, 9, 1.4), (3.4, 11, 1.7), (5.6, 10, 1.3)): pohon(x, y, s, -1)
rumah(-2, 15, 1.4, "#F3C27A", .2); mesh("hal", [(-30, 3.2, -.4), (30, 3.2, -.4), (30, 60, -.4), (-30, 60, -.4)], [(0, 1, 2, 3)], mat("rmp", "#7DB84E", .9, noda=.4))
# sofa
sf = mat("sofa", "#D9572F", .9, noda=.25, skala=9, tonjol=.4); sx = -1.5
balok(sx, 1.7, .18, 3.6, 1.2, .42, sf, .1); balok(sx, 2.2, .5, 3.6, .42, .85, sf, .14)
for s in (-1, 1): balok(sx + s * 1.78, 1.65, .18, .38, 1.3, .78, sf, .14); balok(sx + s * .82, 1.5, .58, 1.6, 1.0, .22, sf, .09)
for s in (-1, 1): o = balok(sx + s * 1.25, 1.75, .8, .62, .2, .56, mat("bantal%d" % s, "#F2C94C" if s > 0 else "#2F6F9F", .9, noda=.2, skala=12, tonjol=.4), .09, s * .2); o.rotation_euler.x = -.25
# karpet, meja kopi
n = 48; mesh("karpet", [(0, -1.3, .012)] + [(2.5 * math.cos(6.2832*i/n), -1.3 + 1.7 * math.sin(6.2832*i/n), .012) for i in range(n)], [(0, 1+i, 1+(i+1) % n) for i in range(n)], mat("karpet", "#F0E2C4", .95, noda=.3, skala=40, tonjol=.5)); mesh("karpet2", [(2.2 * r * math.cos(6.2832*i/n), -1.3 + 1.5 * r * math.sin(6.2832*i/n), .016) for r in (1, .86) for i in range(n)], [(i, (i+1) % n, n+(i+1) % n, n+i) for i in range(n)], mat("karpet3", "#C4472E", .95, noda=.3, skala=40))
balok(0, -1.5, .47, 1.9, .95, .07, kayu, .025); balok(0, -1.5, .2, 1.6, .75, .04, kayu, .015)
for a in (-.82, .82):
    for b in (-.36, .36): balok(a, -1.5 + b, 0, .08, .08, .47, kayutua, .01)
for i, c in enumerate(("#2F6F9F", "#E9E2D0", "#C4472E")): balok(-.62, -1.42, .54 + i * .045, .4 - i * .03, .28, .04, mat("buku" + c, c, .6, noda=.2), .006, .15 * i)
putar(.72, -1.35, .54, [(.09, 0), (.13, .05), (.14, .1), (.12, .1), (.001, .05)], mat("mangkuk", "#F5F1E6", .25), 28)
for i in range(5): bola(.72 + .05 * math.cos(i * 1.3), -1.35 + .05 * math.sin(i * 1.3), .65, .045, mat("jeruk", "#F08A24", .5, noda=.15, skala=40, tonjol=.3), 24)
# rak buku kiri, lampu, tanaman, jam, bingkai
balok(-4.9, 2.6, 0, 1.6, .5, 3.4, kayutua, .02)
for k in range(5):
    balok(-4.9, 2.32, .15 + k * .65, 1.46, .06, .56, mat("dalamrak", "#3A2418", .9), 0); balok(-4.9, 2.3, .1 + k * .65, 1.5, .5, .05, kayu, .01); u = -5.55
    while u < -4.35:
        w = random.uniform(.05, .11)
        if random.random() < .15: u += .12; continue
        c = random.choice(PRODUK); balok(u + w / 2, 2.18, .15 + k * .65, w, .26, random.uniform(.32, .5), mat("bk" + c, c, .7, noda=.3, skala=9), .006); u += w + .006
putar(1.0, 2.25, 0, [(.2, 0), (.2, .03), (.025, .05), (.02, 1.75), (.001, 1.76)], besi, 24); putar(1.0, 2.25, 1.65, [(.3, 0), (.18, .42)], mat("kap", "#FFE2A8", .8, pancar=2.2), 32); lampu("POINT", 1.0, 2.25, 1.8, 35, "#FFC77A", .1)
pot(4.4, 2.0, 1.9); pot(-3.6, 2.3, 1.2)
o = putar(-2.9, 2.88, 3.35, [(.001, 0), (.38, 0), (.4, .03), (.36, .07), (.34, .05), (.001, .05)], putih, 40); o.rotation_euler.x = math.pi / 2; balok(-2.9, 2.8, 3.34, .025, .02, .26, hitam, 0); balok(-2.82, 2.8, 3.34, .18, .02, .025, hitam, 0)
for x, z, w, h, c in ((-1.9, 2.35, .7, .9, "#F2C94C"), (-1.0, 2.5, .55, .7, "#7FB8D8"), (-.25, 2.3, .6, .8, "#E08A6A")): balok(x, 2.87, z, w, .05, h, kayutua, .01); balok(x, 2.84, z + .06, w - .12, .03, h - .12, mat("kanvas" + c, c, .8, noda=.5, skala=3), 0); balok(x, 2.82, z + .06, w - .12, .02, h * .35, mat("kanvasb" + c, "#355E5B", .8, noda=.5, skala=4), 0)
lampu("SUN", 0, 0, 9, 3.4, "#FFE2B0", .03, (-.85, .12, .3)); lampu("AREA", -2, -6, 4.2, 230, "#FFE9CC", 5, (1.0, 0, -.25)); lampu("AREA", 2, 3.4, 2.4, 90, "#CFE9FF", 2.6, (-math.pi/2, 0, 0))
balok(0, -1, 4.6, 12, 9, .1, bt, 0); [balok(x, -1, 4.48, .16, 9, .14, kayutua, .01) for x in (-4, -2, 0, 2, 4)]
