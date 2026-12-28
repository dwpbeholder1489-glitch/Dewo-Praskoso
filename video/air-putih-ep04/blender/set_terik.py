"""Jalan terik: halte (x -9), proyek (x 0), terminal bus (x 11)."""
MIST, EKS = (18, 90, .22, (1.0, .84, .55)), .2
langit("#FFD88A", "#0A5FD8", 1.15, 0, "#8FD0FF")
mesh("jalan", [(-60, -30, 0), (60, -30, 0), (60, -4.4, 0), (-60, -4.4, 0)], [(0, 1, 2, 3)], mat("aspalk", "#6A6A70", .85, noda=.4, skala=3, tonjol=.5))
mesh("trotoar", [(-60, -4.4, .14), (60, -4.4, .14), (60, 4, .14), (-60, 4, .14)], [(0, 1, 2, 3)], lantai("paving", "#D2B48C", "#BE9C72", "#7A6248", .42, .2, .0))
mesh("tanah", [(-90, 4, .1), (90, 4, .1), (90, 90, .1), (-90, 90, .1)], [(0, 1, 2, 3)], mat("kering", "#C2A15A", .95, noda=.5, skala=1.2, tonjol=.3))
for i in range(-24, 25): balok(i * 1.3, -4.4, 0, 1.28, .26, .2, mat("kerbP", "#E8E4DA", .5, noda=.45, skala=7, tonjol=.15) if i % 2 else mat("kerbH", "#33343F", .5, noda=.3, skala=7, tonjol=.15), .03)
for i in range(-10, 11): balok(i * 3.2, -8, 0, 1.7, .14, .004, mat("marka", "#E9E5D8", .6, noda=.4, skala=9), 0)
# halte
hx = -9
for x in (-1.7, 1.7):
    for y in (.6, -.9): balok(hx + x, y, .14, .09, .09, 2.7, besi, .01)
balok(hx, -.2, 2.84, 4.0, 2.2, .12, biru, .03); papan(hx, -1.31, 2.72, 2.2, .44, gambar("halte", .3)); balok(hx, -1.26, 2.7, 2.26, .06, .48, hitam, .01)
balok(hx, .3, .6, 2.9, .45, .07, kayu, .02); [balok(hx + x, .3, .14, .08, .36, .46, besi, .01) for x in (-1.1, 0, 1.1)]; o = balok(hx, .66, .5, 3.4, .03, 2.0, kaca, 0)
putar(hx + 2.5, -.6, .14, [(.2, 0), (.25, .6), (.27, .62), (.22, .62), (.001, .55)], hijau, 28)
# proyek: rangka bangunan, tumpukan bata, papan, kerucut, molen
bt_ = mat("beton", "#A9A6A2", .85, noda=.35, skala=4, tonjol=.25); bm = mat("batamerah", "#B4553F", .85, noda=.35, skala=8, tonjol=.3); py = 5.5
for z in (0, 3.2, 6.4):
    for x in (-3.4, -1.1, 1.2, 3.5):
        for y in (0, 3): balok(x, py + y, z + .1, .38, .38, 3.1, bt_, .02)
    balok(.05, py + 1.5, z + 3.1, 7.8, 4, .25, bt_, .02)
for j in range(11):
    for i in range(9 - j // 2): balok(-3.0 + i * .27 + (j % 2) * .13, py - .05, .12 + j * .115, .25, .13, .1, bm, .006)
for x in (-3.9, -1.3, 1.3, 3.9): balok(x, py - .9, .1, .06, .06, 9, besi, 0)
for z in (1.9, 3.9, 5.9, 7.9): balok(0, py - .9, z, 8.2, .05, .05, besi, 0); balok(0, py - .7, z - .06, 8, .5, .05, kayu, .01)
papan(-2.55, 1.0, .9, 1.8, 1.24, gambar("proyek", .25), rz=.1); balok(-2.55, 1.05, .14, .07, .07, 1.9, kayutua, .01)
for x, y in ((-3.6, -1.2), (2.3, -2.2), (3.4, .4)): putar(x, y, .15, [(.2, 0), (.2, .04), (.13, .05), (.03, .58), (.001, .58)], mat("kerucut", "#FF6A1F", .45), 24); putar(x, y, .38, [(.098, 0), (.072, .14)], putih, 24)
o = putar(2.9, 2.2, 1.0, [(.3, -.5), (.62, -.1), (.62, .3), (.3, .75), (.26, .75)], mat("molen", "#E0A020", .5, .3, noda=.4), 32); o.rotation_euler.y = .7; balok(2.9, 2.2, .14, .9, .7, .5, hitam, .03)
for i in range(6): o = bola(-.6 + i * .33, 2.4 + (i % 2) * .3, .1, .55 - abs(i - 3) * .08, mat("pasir", "#D9B878", .95, noda=.4, skala=20, tonjol=.5), 32); o.scale.z = .7
# terminal + bus
tx = 11
balok(tx, 6, .1, 13, 5, 4.4, mat("dtem", "#F3E7CE", .8, noda=.3, skala=1.2), .03); balok(tx, 2.6, 4.2, 14, 3.4, .3, mat("atapt", "#17614A", .5, noda=.3), .03); papan(tx, .86, 4.05, 6.2, 1.0, gambar("terminal", .3)); balok(tx, .92, 4.03, 6.3, .08, 1.06, hitam, .01)
for x in (-6, -2, 2, 6): balok(tx + x, 1.2, .14, .28, .28, 4.1, putih, .02)
for x in (-4, 0, 4): balok(tx + x, 3.46, 1.0, 2.6, .06, 1.8, mat("kacat", "#7FC0DC", .1), 0)
def bus(x, y, rz):
    e = bpy.data.objects.new("bus", None); sc.collection.objects.link(e); L_ = [balok(0, 0, .42, 9.2, 2.4, 2.75, mat("bodibus", "#F2F4F6", .25), .16), papan(0, -1.21, .52, 8.7, 2.5, gambar("bus", .12)), balok(4.55, 0, 1.6, .16, 2.1, 1.35, mat("kacabus", "#16263A", .05), .05), balok(4.6, 0, .45, .14, 2.2, .3, hitam, .03), balok(0, 0, 3.17, 5, 1.6, .22, putih, .06)]
    for s in (-1, 1): L_.append(balok(4.62, s * .85, .85, .08, .4, .22, mat("lampum", "#FFF3D0", .1, pancar=.8), .03))
    for wx in (-3, 3):
        for wy in (-1.12, 1.12): o = putar(wx, wy, .48, [(.001, -.14), (.3, -.14), (.32, -.1), (.46, -.14), (.48, 0), (.46, .14), (.001, .14)], mat("ban", "#1A1A20", .85), 36); o.rotation_euler.x = math.pi / 2; L_.append(o); o = putar(wx, wy, .48, [(.001, -.17), (.24, -.155), (.28, -.13)], besi, 28); o.rotation_euler.x = math.pi / 2 if wy < 0 else -math.pi / 2; L_.append(o)
    for o in L_: o.parent = e
    e.location = (x, y, 0); e.rotation_euler.z = rz
bus(tx + 6.4, -1.9, .0); bus(-24, -10, 0)
for x, w in ((-3.4, .5), (-2.7, .45), (-3.05, .4)): balok(tx + x, -1.9 + w * .3, .14 if w > .42 else .72, w, .32, .6, mat("koper%d" % (w * 100), ["#C4472E", "#2F6F9F", "#E8A23A"][int(w * 100) % 3], .6, noda=.25), .06, .15)
# sekeliling
serak(40, -16, 18, -4.2, 3, .145, ["#B8732E", "#C99A3A"], .05); serak(700, -16, 18, -4.3, 3.8, .142, ["#7A6248"], .009)
for x, y, s in ((-13.2, 4.8, 1.5), (-5.4, 5.2, 1.2), (5.2, 9, 1.4), (20, 6, 1.6), (-19, 7, 1.7)): pohon(x, y, s, .1)
for i in range(18): x = -30 + i * 3.6 + random.uniform(-.5, .5); rumah(x, random.uniform(16, 24), 1.4, ["#F3C27A", "#8CC8E8", "#E99B86", "#D9C08E"][i % 4], random.uniform(-.1, .1), random.choice((1, 1.8, 2.9)), atap=random.choice(("#C4513A", None)))
bola(-10, 80, 40, 4.5, mat("matahari", "#FFE9A8", .9, pancar=9, noda=0), 48); awan(16, 80, 34, 3)
lampu("SUN", 0, 0, 10, 5.2, "#FFE3AE", .015, (.55, .15, -.4)); lampu("AREA", 0, -9, 5, 420, "#FFF0D8", 14, (.9, 0, 0))
