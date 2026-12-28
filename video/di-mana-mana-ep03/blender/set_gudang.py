"""Di dalam pusat distribusi: rak tinggi, ban berjalan, truk di pintu bongkar, layar pantau."""
exec(open(H + "/set_angkasa.py").read().split('langit("#080B26"')[0])
MIST, EKS = (16, 60, .55, (.32, .42, .62)), .05
langit("#8FA9CF", "#5E7BAA", .5)
mesh("lt", [(-14, -14, 0), (14, -14, 0), (14, 34, 0), (-14, 34, 0)], [(0, 1, 2, 3)], mat("epoksi", "#7C8794", .22, noda=.35, skala=1.2, tonjol=.08))
for x in (-3.1, 3.1): balok(x, 10, .002, .12, 46, .004, kuning, 0)
dd = mat("dindingg", "#C7CFDA", .7, noda=.25, skala=1.4)
balok(0, 34, 0, 28, .3, 11, dd); balok(-13.5, 10, 0, .3, 48, 11, dd); balok(13.5, 10, 0, .3, 48, 11, dd)
for y in range(-10, 34, 6):
    balok(0, y, 9.6, 27, .22, .5, mat("rangka", "#3E5C8C", .4, .4)); 
    for x in (-6, 0, 6): balok(x, y + 2, 9.3, 2.6, .5, .08, mat("lampug", "#F4F8FF", .4, pancar=9), 0)
orj, brg = mat("rakg", "#E8641F", .4), mat("rakb", "#1F4E9C", .4)
KD = [mat(f"kdus{i}", c, .85, noda=.25, skala=5, tonjol=.12) for i, c in enumerate(("#C89A5E", "#B78548", "#D9AE74", "#A8743C"))]
def dus(x, y, z, w, d, h, rz=0.):
    e = balok(0, 0, 0, w, d, h, random.choice(KD), .012); l1 = balok(0, 0, h * .999, w * 1.002, .07, .004, mat("lakban", "#E9D9B0", .3), 0); l2 = balok(0, -d / 2 - .002, h * .62, .07, .004, h * .38, mat("lakban", "#E9D9B0"), 0); l3 = papan(w * .24, -d / 2 - .004, h * .12, w * .34, h * .34, gambar("jam", .05)); L_ = [e, l1, l2, l3]
    if random.random() < .35: L_.append(papan(-w * .2, -d / 2 - .004, h * .15, w * .42, h * .3, gambar("totem", .1)))
    p = bpy.data.objects.new("dus", None); sc.collection.objects.link(p); [setattr(o, "parent", p) for o in L_]; p.location = (x, y, z); p.rotation_euler.z = rz
for s in (-1, 1):
    for r in (0, 1):
        x = s * (4.7 + r * 4.2)
        for y in range(-8, 30, 3):
            for q in (-.6, .6): balok(x + q, y, 0, .1, .1, 7.6, brg, 0)
            for z in (0.12, 2.0, 3.9, 5.8):
                for q in (-.6, .6): balok(x + q, y + 1.5, z, .07, 3, .13, orj, 0)
                if r and s * x < 0: continue
                for j in range(3):
                    if random.random() < .1: continue
                    h = random.uniform(.8, 1.35); dus(x, y + .55 + j * .95, z + .14, 1.05, .85, h, random.uniform(-.05, .05)); 
                    if random.random() < .45: dus(x, y + .55 + j * .95, z + .14 + h, .8, .7, .35, random.uniform(-.2, .2))
# ban berjalan tengah
balok(-1.1, 9, .55, 1.0, 34, .16, abu); balok(-1.1, 9, .7, .84, 34, .02, mat("sabuk", "#23252E", .7, noda=.3, skala=20, tonjol=.3), 0)
for y in range(-7, 27, 2):
    for q in (-.42, .42): balok(-1.1 + q, y, 0, .07, .07, .6, alu, 0)
for i in range(60): q = putar(-1.52, -7.6 + i * .56, .66, [(.035, 0), (.035, .84)], alu, 10); q.rotation_euler.y = math.pi / 2
# pintu bongkar + pantat truk + layar
for i, x in enumerate((-4.5, 0, 4.5)):
    balok(x, 33.8, 0, 3.4, .2, 3.9, hitam_); balok(x, 33.6, .5, 2.8, .3, 3.1, putih); papan(x, 33.43, 1.4, 2.4, 1.65, gambar("totem", .4)); balok(x, 33.65, 4.0, 3.6, .3, .35, kuning)
balok(0, 20.2, 4.25, 5.2, .2, 3.5, hitam_, .06); papan(0, 20.09, 4.4, 4.9, 3.2, mat("layarbiru", "#0B2348", .3, pancar=.9))
for x in (-2.3, 2.3): balok(x, 20.25, 7.7, .08, .08, 2.0, alu, 0)
# forklift
fx, fy = 1.9, 2.6; fk = mat("forklift", "#F2B21B", .3, noda=.25, skala=4)
balok(fx, fy, .28, 1.0, 1.5, .55, fk, .06); balok(fx, fy + .45, .8, .95, .55, .42, fk, .08); balok(fx, fy + .05, .83, .5, .5, .14, hitam_, .04); balok(fx, fy + .28, .95, .5, .1, .5, hitam_, .04)
for a in (-.44, .44):
    for b in (-.55, .6): balok(fx + a, fy + b, .82 if b < 0 else 1.2, .05, .05, 1.35 if b < 0 else .97, hitam_, 0)
    for b in (-.5, .5): o = putar(fx + a * 1.12 - .08, fy + b, .24, [(.001, 0), (.24, 0), (.24, .16), (.001, .16)], mat("banf", "#1A1A20", .8), 24); o.rotation_euler.y = math.pi / 2
    balok(fx + a * .7, fy - .84, .1, .07, .07, 2.4, abu, 0); balok(fx + a * .7, fy - 1.4, .3, .1, 1.05, .04, abu, 0)
balok(fx, fy + .02, 2.16, 1.0, 1.3, .05, fk, .02); balok(fx, fy - 1.4, .34, 1.1, 1.0, .1, mat("palet", "#A8743C", .85, noda=.4)); dus(fx - .24, fy - 1.4, .45, .5, .8, .5); dus(fx + .27, fy - 1.4, .45, .5, .8, .62); dus(fx, fy - 1.4, 1.07, .55, .6, .35, .1)
for i in range(14): dus(random.choice((-3.4, 3.3)) + random.uniform(-.15, .15), -6 + i * 2.1, 0, .6, .6, random.uniform(.4, .7), random.uniform(-.4, .4))
for i in range(11): dus(-1.1, -6.4 + i * 2.5, .72, .62, .62, random.uniform(.4, .62), random.uniform(-.12, .12))
lampu("AREA", 0, 4, 9, 900, "#F2F6FF", 14, uky=26); lampu("AREA", 0, -11, 4, 160, "#FFD9A8", 6, (1.2, 0, 0))
