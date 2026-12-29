"""Pabrik: ban berjalan penuh botol polos (tanpa merek), tangki, pipa, cek mutu, dus."""
MIST, EKS = (14, 60, .28, (.55, .78, .95)), .1
langit("#BFE3FF", "#7FBDEB", .5)
mesh("lantai", [(-14, -16, 0), (14, -16, 0), (14, 44, 0), (-14, 44, 0)], [(0, 1, 2, 3)], mat("epoksi", "#4FA3C4", .18, noda=.25, skala=1.2)); tb = mat("tembokp", "#E6F0F5", .7, noda=.15)
balok(-14, 14, 0, .3, 60, 9, tb, 0); balok(14, 14, 0, .3, 60, 9, tb, 0); balok(0, 40, 0, 28, .3, 9, tb, 0); papan(0, 39.8, 5.4, 15, 2.86, gambar("pabrik", .5))
for y in range(-10, 40, 5):
    balok(0, y, 8.6, 28, .22, .5, biru, .01)
    for x in (-5, 5): balok(x, y + 2.5, 8.2, .5, 3.6, .12, mat("neon", "#F4FBFF", .4, pancar=9), .02)
    for s in (-1, 1): balok(s * 13.7, y, 0, .4, .4, 8.6, biru, .02)
for s in (-1, 1): balok(s * 3.1, 14, .003, .14, 60, .004, kuning, 0)
pt = mat("botolp", "#D6F1FF", .06); pt.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = .55; ttp = mat("tutupp", "#1E7FD0", .35)
def polos():
    putar(0, 0, 0, [(.001, .01), (.1, 0), (.13, .02), (.13, .2), (.122, .22), (.13, .24), (.13, .34), (.122, .36), (.13, .38), (.13, .48), (.05, .64), (.05, .68)], pt, 20); putar(0, 0, .66, [(.058, 0), (.058, .07), (.001, .075)], ttp, 16)
kb = kumpulan("polos", polos); kd = kumpulan("dus", lambda: (balok(0, 0, 0, .62, .46, .42, mat("kardus", "#C08A52", .85, noda=.3, skala=5, tonjol=.15), .012), balok(0, 0, .421, .63, .08, .004, mat("lakban", "#E9D9B0", .4), 0), balok(0, -.232, .12, .3, .004, .18, mat("stiker", "#2E8FD8", .5), 0)))
def isi(k, x, y, z, s=1., rz=0.): e = bpy.data.objects.new("i", None); e.instance_type = "COLLECTION"; e.instance_collection = k; sc.collection.objects.link(e); e.location = (x, y, z); e.scale = (s,) * 3; e.rotation_euler.z = rz
def ban(x, y0, y1, w=.9, h=.85):
    balok(x, (y0 + y1) / 2, h - .06, w, y1 - y0, .06, mat("karet", "#2B3038", .7, noda=.3), 0)
    for s in (-1, 1): balok(x + s * (w / 2 + .04), (y0 + y1) / 2, h - .14, .07, y1 - y0, .24, alu, .01); balok(x + s * (w / 2 + .04), (y0 + y1) / 2, h + .2, .025, y1 - y0, .025, besi, 0)
    y = y0 + .4
    while y < y1: [balok(x + s * (w / 2 + .02), y, 0, .07, .07, h - .1, alu, 0) for s in (-1, 1)]; balok(x, y, .3, w, .05, .05, alu, 0); y += 1.9
ban(0, -9, 36, 1.0); ban(-5.2, -4, 36, 1.0); ban(5.2, -4, 36, 1.0)
for x in (-5.2, 0, 5.2):
    y = -8.8 if x == 0 else -3.8
    while y < 34: [isi(kb, x + (i - 1) * .31 + random.uniform(-.015, .015), y, .85) for i in range(3)]; y += .33
# mesin pengisi: rumah kaca, corong
for x, y in ((0, 8), (-5.2, 5), (5.2, 11)):
    for a in (-.95, .95):
        for b in (-1.3, 1.3): balok(x + a, y + b, 0, .12, .12, 3.3, putih, .02)
    balok(x, y, 2.6, 2.1, 2.8, 1.0, biru, .08); balok(x, y - 1.42, 2.85, 1.5, .05, .5, mat("layar", "#0E2438", .2, pancar=.0), .02); balok(x - .35, y - 1.45, 3.0, .5, .02, .2, mat("layar2", "#4FE0A0", .3, pancar=3), 0)
    for i in range(3):
        for j in range(6): putar(x + (i - 1) * .31, y - .85 + j * .33, 1.62, [(.02, 0), (.05, .12), (.05, 1.0)], alu, 14)
    putar(x + .9, y + 1.3, 3.55, [(.08, 0), (.08, .3)], hitam, 16); bola(x + .9, y + 1.3, 3.95, .13, mat("sirine", "#FF8A1F", .3, pancar=5), 20)
# tangki & pipa
for i, (x, y) in enumerate(((-10.5, 4), (-10.5, 10), (-10.5, 16), (10.5, 6), (10.5, 13), (10.5, 20))):
    putar(x, y, .7, [(.001, 0), (1.2, .15), (1.6, .5), (1.6, 4.2), (1.2, 4.7), (.3, 4.95), (.3, 5.2), (.001, 5.2)], mat("tangki", "#D8DEE4", .22, .8, noda=.12), 56); putar(x, y, 2.4, [(1.62, 0), (1.62, .5)], biru, 56); [balok(x + a, y + b, 0, .16, .16, 1.0, besi, .01) for a in (-1, 1) for b in (-1, 1)]
    kabel(((x, y, 5.9), (x, y, 6.8), (x * .55, y, 7.2), (x * .5, y + 1, 7.2)), .13, alu)
for x in (-6, -5.5, 6): kabel(((x, -10, 7.2), (x, 38, 7.2)), .13, alu if x != -5.5 else biru)
# layar mutu, palet dus
balok(-2.6, 1.4, 0, .1, .1, 1.9, besi, .01); papan(-2.6, 1.3, 1.75, 1.7, 1.19, gambar("mutu", .8)); balok(-2.6, 1.36, 1.7, 1.8, .08, 1.29, hitam, .03)
for px, py in ((3.4, -3.2), (-3.0, -6.2), (8.6, -2)):
    for i in range(5): balok(px, py - .6 + i * .3, .1, 2.1, .2, .04, kayu, .005)
    for i in range(3): balok(px - .9 + i * .9, py, 0, .12, 1.5, .1, kayutua, 0)
    for k in range(random.choice((3, 4))):
        for i in range(3):
            for j in range(3): isi(kd, px - .66 + i * .66, py - .5 + j * .5, .145 + k * .425, 1, random.uniform(-.03, .03))
lampu("AREA", 0, -8, 6.5, 420, "#FFFFFF", 7, (.8, 0, 0)); lampu("AREA", 0, 12, 8, 520, "#EAF6FF", 12, (0, 0, 0)); lampu("AREA", 0, 28, 8, 420, "#EAF6FF", 12, (0, 0, 0)); lampu("SUN", 0, 0, 9, .8, "#FFF0D8", .2, (.6, .2, .3))
