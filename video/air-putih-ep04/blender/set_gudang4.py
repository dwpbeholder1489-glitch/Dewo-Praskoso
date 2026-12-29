"""Gudang distributor: rak galon & dus, truk siap dimuat."""
MIST, EKS = (14, 50, .4, (.98, .82, .58)), .05
langit("#FFE0B0", "#9CC8EE", .7)
mesh("lantai", [(-16, -18, 0), (16, -18, 0), (16, 30, 0), (-16, 30, 0)], [(0, 1, 2, 3)], mat("semen", "#A9A298", .45, noda=.45, skala=1.5, tonjol=.12)); sg = mat("seng", "#5F87A8", .5, .3, noda=.3, skala=2)
for s in (-1, 1):
    n = 200; mesh("ding", [(s * (12 + .07 * (i % 4 in (1, 2))), -18 + i * .24, z) for i in range(n + 1) for z in (0, 9)], [(2*i, 2*i+2, 2*i+3, 2*i+1) for i in range(n)], sg)
for x in (-9, 9): balok(x, 20, 0, 6.2, .3, 9, sg, 0)
balok(0, 20, 5.6, 12.4, .3, 3.4, sg, 0); papan(0, 19.8, 5.8, 9.6, 1.83, gambar("gudangair", .4))
for y in range(-14, 20, 5):
    balok(0, y, 8.4, 24, .25, .45, hitam_, 0); balok(0, y + 2.5, 7.9, .5, 3, .12, mat("neonk", "#FFF3D6", .4, pancar=9), .02)
    for s in (-1, 1): balok(s * 11.7, y, 0, .35, .35, 8.4, kuning, .02)
for s in (-1, 1): balok(s * 2.6, 2, .003, .13, 34, .004, kuning, 0)
# galon polos biru & dus
gb = mat("galonb", "#57B4EE", .08); gb.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = .5
def gal(): putar(0, 0, 0, [(.001, .01), (.13, 0), (.145, .02), (.145, .11), (.132, .13), (.145, .15), (.145, .25), (.132, .27), (.145, .29), (.14, .35), (.06, .43), (.05, .44)], gb, 26); putar(0, 0, .435, [(.058, 0), (.058, .055), (.001, .06)], putih, 16); n = 26; mesh("lbg", [(.1465 * math.cos(6.2832 * j / n), .1465 * math.sin(6.2832 * j / n), h) for h in (.155, .245) for j in range(n)], [(j, (j+1) % n, n+(j+1) % n, n+j) for j in range(n)], mat("lblg", "#F4F8FC", .5), True)
kg = kumpulan("gal", gal); kd = kumpulan("dus", lambda: (balok(0, 0, 0, .62, .46, .42, mat("kardus", "#C08A52", .85, noda=.3, skala=5, tonjol=.15), .012), balok(0, 0, .421, .63, .08, .004, mat("lakban", "#E9D9B0", .4), 0), balok(0, -.232, .12, .3, .004, .18, mat("stiker", "#2E8FD8", .5), 0)))
def isi(k, x, y, z, s=1., rz=0.): e = bpy.data.objects.new("i", None); e.instance_type = "COLLECTION"; e.instance_collection = k; sc.collection.objects.link(e); e.location = (x, y, z); e.scale = (s,) * 3; e.rotation_euler.z = rz
for sx in (-1, 1):
    for ry in range(-6, 17, 3):
        for a in (3.6, 5.6): balok(sx * a, ry - 1.45, 0, .1, .1, 5.6, mat("rakj", "#F0701E", .5, noda=.2), 0)
        for k in range(4):
            z = .15 + k * 1.35; [balok(sx * a, ry, z - .06, .08, 2.9, .12, biru, 0) for a in (3.6, 5.6)]; balok(sx * 4.6, ry, z + .02, 2.0, 2.8, .05, kayu, 0)
            if (k + ry) % 2:
                for i in range(5):
                    for j in range(8): random.random() < .96 and isi(kg, sx * (3.85 + i * .34), ry - 1.2 + j * .34, z + .07, 1, random.uniform(0, 6))
            else:
                for i in range(3):
                    for j in range(5):
                        for h in range(2): random.random() < .93 and isi(kd, sx * (3.95 + i * .65), ry - 1.05 + j * .5, z + .07 + h * .425, 1, random.uniform(-.04, .04))
# palet depan
for px, py, k in ((-1.7, -5.2, kg), (1.9, -2.2, kd)):
    for i in range(5): balok(px, py - .6 + i * .3, .1, 1.7, .2, .04, kayu, .005)
    for i in range(3): balok(px - .7 + i * .7, py, 0, .12, 1.4, .1, kayutua, 0)
    if k is kg: [isi(kg, px - .66 + i * .33, py - .55 + j * .33, .145 + h * .5, 1, random.uniform(0, 6)) for i in range(5) for j in range(4) for h in range(2)]
    else: [isi(kd, px - .66 + i * .66, py - .5 + j * .5, .145 + h * .425) for i in range(3) for j in range(3) for h in range(3)]
# truk (membelakangi kamera, bak terbuka berisi galon)
def truk(x, y):
    bk = mat("baktruk", "#1E7FD0", .4, noda=.2); balok(x, y + 2.4, .9, 2.3, 4.8, .14, bk, .02)
    for s in (-1, 1): balok(x + s * 1.12, y + 2.4, 1.0, .07, 4.8, .62, bk, .02); [balok(x + s * 1.12, y + .3 + i * 1.4, 1.0, .1, .1, 1.5, kuning, .01) for i in range(4)]
    balok(x, y + 4.8, 1.0, 2.3, .08, 1.7, bk, .02); balok(x, y + 5.9, .7, 2.2, 1.7, 2.1, putih, .15); balok(x, y + 5.05, 1.9, 1.7, .04, .7, mat("kacabus", "#16263A", .05), .02)
    for wx in (-.95, .95):
        for wy in (1.1, 5.9): o = putar(x + wx, y + wy, .5, [(.001, -.16), (.34, -.16), (.48, -.14), (.5, 0), (.48, .14), (.001, .16)], mat("ban", "#1A1A20", .85), 32); o.rotation_euler.y = math.pi / 2
    [balok(x + s * .9, y - .03, .72, .3, .05, .14, mat("lampub", "#E8202C", .2, pancar=1.4), .01) for s in (-1, 1)]; balok(x, y, .55, 2.2, .1, .14, hitam, .01)
    for i in range(6):
        for j in range(12):
            for h in range(2): isi(kg, x - .86 + i * .345, y + .35 + j * .36, 1.05 + h * .5, 1, random.uniform(0, 6))
truk(0, 3.4)
lampu("AREA", 0, -10, 6.5, 420, "#FFF1DA", 7, (.8, 0, 0)); lampu("AREA", 0, 2, 7.8, 520, "#FFF1DA", 11, (0, 0, 0)); lampu("SUN", 0, 0, 9, 1.6, "#FFDDA8", .1, (-.9, 0, .25))
