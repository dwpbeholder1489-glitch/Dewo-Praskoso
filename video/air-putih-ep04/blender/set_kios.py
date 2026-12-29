"""Kios AIR PUTIH di pinggir jalan. HUJAN = True → mendung dan becek (set_hujan)."""
HUJAN = globals().get("HUJAN", False)
MIST, EKS = ((14, 70, .55, (.35, .42, .52)), -.05) if HUJAN else ((18, 90, .32, (.55, .78, 1.0)), .1)
langit("#8E9BAC", "#46536A", .75) if HUJAN else langit("#9FD8FF", "#0A5FD8", 1.15)
mesh("trotoar", [(-30, -4.4, .14), (30, -4.4, .14), (30, 2.2, .14), (-30, 2.2, .14)], [(0, 1, 2, 3)], lantai("bata", "#C98B62", "#B0714C", "#6A4632", .42, .2, .5 if HUJAN else .0))
mesh("tanah", [(-60, 2, .1), (60, 2, .1), (60, 90, .1), (-60, 90, .1)], [(0, 1, 2, 3)], mat("rumput", "#6FA84A", .9, noda=.5, skala=1.5))
mesh("jalan", [(-40, -30, 0), (40, -30, 0), (40, -4.6, 0), (-40, -4.6, 0)], [(0, 1, 2, 3)], aspal() if HUJAN else mat("aspalk", "#5A5D68", .85, noda=.4, skala=3, tonjol=.5))
for i in range(-9, 10): balok(i * 1.3, -4.5, 0, 1.28, .26, .2, mat("kerbP", "#E8E4DA", .5, noda=.45, skala=7, tonjol=.15) if i % 2 else mat("kerbH", "#33343F", .5, noda=.3, skala=7, tonjol=.15), .03)
for i in range(-4, 5): balok(i * 3.2, -8, 0, 1.7, .14, .004, mat("marka", "#E9E5D8", .6, noda=.4, skala=9), 0)
# kios kayu
hw = mat("cathijau", "#2B9FC4", .7, noda=.5, skala=3, tonjol=.25)
balok(0, .9, .14, 3.7, 2.3, .12, kayutua, .02); balok(0, 1.95, .26, 3.5, .1, 2.6, hw, 0)
for s in (-1, 1): balok(s * 1.7, .95, .26, .1, 2.0, 2.6, hw, 0); balok(s * 1.7, -.15, .26, .12, .12, 2.75, kayutua, .01)
for i in range(9): balok(-1.55 + i * .388, -.05, .26, .375, .06, .8, kayu if i % 2 else hw, .008)
balok(0, -.1, 1.06, 3.6, .66, .08, kayu, .015)
n = 12
for i in range(n): x = -2.05 + i * 4.1 / n + .17; o = mesh("tenda", [(x - .171, 1.9, 3.28), (x + .171, 1.9, 3.28), (x + .171, -.95, 2.66), (x - .171, -.95, 2.66), (x + .171, -.98, 2.44), (x, -.98, 2.36), (x - .171, -.98, 2.44)], [(0, 1, 2, 3), (3, 2, 4, 5, 6)], mat("tendaA", "#E8432E", .8, noda=.3, skala=6, tonjol=.2) if i % 2 else mat("tendaB", "#FBF3E2", .8, noda=.35, skala=6, tonjol=.2))
balok(0, -.5, 3.0, 3.5, .08, .06, kayutua, .01); papan(0, -.62, 2.98, 3.5, .895, gambar("kios", .35)); balok(0, -.57, 2.95, 3.6, .07, .96, kayutua, .015)
for x in (-1.5, 1.5): balok(x, -.4, 2.7, .07, .07, .4, kayutua, .01)
o = papan(1.18, -.44, .66, .8, .175, gambar("ilustrasi", .25)); 
# barang: gelas & teko air, rak, ember
gl = mat("gelasb", "#DDF3FF", kaca=True); ai = mat("airb", "#9CD6F5", .05)
for i in range(7): x = -1.45 + i * .16; putar(x, -.12 + (i % 2) * .12, 1.14, [(.045, 0), (.06, .17)], gl, 18); putar(x, -.12 + (i % 2) * .12, 1.15, [(.001, 0), (.043, 0), (.054, .12), (.001, .12)], ai, 18)
putar(1.35, -.05, 1.14, [(.14, 0), (.17, .08), (.16, .3), (.1, .42), (.12, .46)], gl, 28); putar(1.35, -.05, 1.15, [(.001, 0), (.135, 0), (.165, .08), (.155, .28), (.001, .28)], ai, 28)
for z in (.95, 1.5, 2.05):
    balok(0, 1.75, z, 3.2, .34, .04, kayu, .005)
    for i in range(14): x = -1.45 + i * .222; putar(x, 1.72, z + .045, [(.05, 0), (.06, .03), (.06, .22), (.025, .3), (.025, .36)], gl, 16); putar(x, 1.72, z + .05, [(.001, 0), (.048, 0), (.055, .03), (.055, .2), (.001, .2)], ai, 16)
putar(-1.95, -.75, .14, [(.17, 0), (.22, .34), (.235, .35), (.22, .33), (.16, .03), (.001, .03)], mat("ember", "#2F6FD0", .45, noda=.3), 32); pot(2.35, -.5, 1.1); pot(-2.6, -.2, 1.25)
balok(2.15, -1.5, .5, .5, .5, .06, mat("kursi", "#E8432E", .5, noda=.25), .02); balok(2.15, -1.27, .56, .5, .05, .5, mat("kursi", "#E8432E"), .02); [balok(2.15 + a, -1.5 + b, .14, .05, .05, .37, mat("kursi", "#E8432E"), .005) for a in (-.2, .2) for b in (-.2, .2)]
# lingkungan
serak(30, -6, 6, -4.2, -.8, .145, ["#B8732E", "#8C9A32", "#C99A3A"], .05); serak(420, -7, 7, -4.3, 1.5, .142, ["#6A5140"], .009)
for i in range(70): daun(random.uniform(-7, 7), random.choice((-4.3, 2.1)) + random.uniform(-.05, .05), .15, random.uniform(.04, .1), 14, mat("rumputk", "#5E9A3C", .6), 1., .04)
for x, y, s in ((-5.4, 3.4, 1.35), (5.2, 3.0, 1.5), (-11, 6, 1.6), (11, 7, 1.7), (1.5, 9, 1.4)): pohon(x, y, s, .1)
for i, (x, y) in enumerate(((-8, 11), (-3.5, 13), (6.5, 12), (11.5, 14), (-14, 15), (1.8, 16), (17, 17))): rumah(x, y, random.uniform(1.2, 1.5), ["#F3C27A", "#8CC8E8", "#E99B86", "#C9DB8E", "#D9B8E8"][i % 5], random.uniform(-.2, .2), random.choice((1, 1, 1.8)))
putar(4.3, -3.7, .1, [(.12, 0), (.08, 8), (.001, 8)], mat("tiang", "#6A6670", .8, noda=.3, skala=5, tonjol=.2), 16); balok(4.3, -3.7, 7.4, 1.5, .1, .1, hitam)
for i, x in enumerate((3.7, 4.1, 4.6, 4.95)): kabel(((x, -3.7, 7.5), (x - 18, 2 + i, 8.4)), .012, hitam, .9)
if HUJAN: lampu("SUN", 0, 0, 10, 1.0, "#C9D8F0", .5, (.5, .2, 0)); lampu("AREA", 0, -7, 5, 260, "#DCE8FF", 7, (.8, 0, 0)); lampu("POINT", 0, .6, 2.5, 90, "#FFC070", .1)
else:
    for x, y, z, s in ((-16, 60, 24, 3), (14, 70, 30, 4), (2, 80, 40, 3)): awan(x, y, z, s)
    lampu("SUN", 0, 0, 10, 4.0, "#FFF0D2", .03, (.8, .1, -.55)); lampu("AREA", 0, -7, 4, 200, "#E6F2FF", 6, (.9, 0, 0)); lampu("POINT", 0, .7, 2.4, 40, "#FFE0B0", .2)
