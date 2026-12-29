"""Persimpangan jalan kota Indonesia: aspal, zebra, trotoar, ruko berpapan, tiang listrik penuh kabel, lampu merah, tenda, gerobak. Tengah (0,0), setengah lebar jalan 5 m."""
MIST, EKS = (26, 120, .38, (.72, .86, 1.0)), .12
random.seed(5); langit("#CFEAFF", "#0F62DC", 1.0, 0, "#5FB2FF"); J = 5.; PI2 = 2 * math.pi
balok(0, 0, -.3, 260, 260, .3, mat("aspalr", "#5B5964", .86, noda=.42, skala=2.6, tonjol=.5), 0)
mk = mat("marka", "#EFECE2", .6, noda=.38, skala=9)
for q in range(4):
    a = q * math.pi / 2; C_, S_ = math.cos(a), math.sin(a); g = lambda x, y: (x * C_ - y * S_, x * S_ + y * C_)
    for i in range(9): x, y = g(J + 1.5, -4.0 + i * 1.0); balok(x, y, 0, 2.2, .52, .005, mk, 0, a)  # zebra
    x, y = g(J + 3.1, 2.45); balok(x, y, 0, .3, 4.6, .005, mk, 0, a)
    for i in range(16): x, y = g(J + 4.6 + i * 3.0, 0); balok(x, y, 0, 1.6, .13, .005, mat("markak", "#F2B92E", .6, noda=.35, skala=9), 0, a)
    # trotoar + kerb belang di sudut
    x, y = g(J + 40, J + 40); balok(x, y, 0, 80, 80, .14, lantai("pavr", "#C9B49A", "#B0977A", "#6E5B45", .42, .2, .0), .04, a)
    for i in range(30):
        m_ = mat("kerbP", "#EDE9DF", .5, noda=.4, skala=7, tonjol=.15) if i % 2 else mat("kerbH", "#2A2B36", .5, noda=.3, skala=7, tonjol=.15)
        for u, v, w, d in ((J + .65 + i * 1.2, J, 1.18, .26), (J, J + .65 + i * 1.2, .26, 1.18)): x, y = g(u, v); balok(x, y, 0, w, d, .19, m_, .03, a)
# kotak kuning persimpangan (YBJ), tutup got, tambalan, bekas rem
yb = mat("ybj", "#F5BE1E", .6, noda=.42, skala=8); B_ = 4.7
for s_ in (-1, 1): balok(0, s_ * B_, 0, 2 * B_ + .16, .16, .006, yb, 0); balok(s_ * B_, 0, 0, .16, 2 * B_ + .16, .006, yb, 0)
for i in range(-5, 6):
    for w_ in (1, -1):
        d = i * 1.7; a_, b_ = max(-B_, -B_ - d), min(B_, B_ - d)  # garis y = ±(x + d) di dalam kotak
        if b_ - a_ > .3: balok((a_ + b_) / 2, w_ * ((a_ + b_) / 2 + d), 0, (b_ - a_) * 1.414, .13, .006 if w_ > 0 else .0085, yb, 0, w_ * math.pi / 4)
for x, y in ((3.1, -6.0), (-6.2, 2.2), (-2.4, -9.5), (9.5, -2.6)): putar(x, y, 0, [(.42, 0), (.42, .012), (.001, .012)], mat("got", "#3A3B42", .5, .6, noda=.4, skala=20, tonjol=.4), 40); putar(x, y, 0, [(.50, 0), (.50, .008), (.001, .008)], mat("gotr", "#7C7A76", .8, noda=.3), 40)
for x, y, w_, d_, r_ in ((-3.2, -7.6, 2.6, 1.3, .08), (6.8, 1.2, 1.5, 3.2, -.05), (2.2, 8.2, 3.0, 1.1, .04), (-8.5, -1.8, 3.2, 1.2, 0), (1.2, -12, 1.4, 4.2, .1)): balok(x, y, 0, w_, d_, .003, mat("tambal", "#383A43", .9, noda=.4, skala=5, tonjol=.4), 0, r_)
serak(240, -7, 7, -13, 7, .004, ["#B8732E", "#8FA84A", "#E8DFC8"], .035)
def ruko(x, y, rz, warna, tgk, papan_, tenda_="tenda", lebar=5.):
    """ruko menghadap -y lokal: pintu gulung setengah, tenda belang, jendela, balkon, AC, tandon"""
    e = bpy.data.objects.new("rk", None); sc.collection.objects.link(e); w = lebar; h = 3.3 * tgk; L_ = []; k = L_.append; ww = mat("rk" + warna, warna, .82, noda=.35, skala=1.6, tonjol=.15); kr = mat("lisr", "#EDE6D6", .7, noda=.35, skala=3)
    k(balok(0, 3, 0, w, 6, h, ww, .05)); k(balok(0, 2.9, h, w + .2, 6.2, .5, kr, .04)); [k(balok(0, -.05, 3.3 * i - .12, w + .06, .24, .24, kr, .03)) for i in range(1, tgk + 1)]; [k(balok(s * (w / 2 - .12), -.06, 0, .26, .22, h, kr, .03)) for s in (-1, 1)]
    k(balok(0, .02, 0, w - .7, .2, 2.5, mat("dalamr", "#2A2130", .9), 0)); k(balok(0, -.12, 1.75, w - .8, .06, .75, mat("rol", "#9AA3AE", .45, .6, noda=.4), .01)); [k(balok(0, -.16, 1.78 + i * .09, w - .8, .03, .02, besi, 0)) for i in range(8)]
    for i in range(3): z = .16 + i * .5; k(balok(-w * .22, -.18, z, w * .4, .3, .05, kayu, .01)); [k(balok(-w * .22 + (j - 3.5) * .22, -.2, z + .05, .16, .2, random.uniform(.18, .34), mat("brg%d" % ((i + j) % 6), ["#E4572E", "#2E8FD8", "#FFCB1F", "#3BA55D", "#C45BD0", "#F4F1E8"][(i + j) % 6], .5), .01)) for j in range(8)]
    k(balok(w * .22, -.35, 0, w * .36, .55, .95, mat("etalase", "#B5793F", .5, noda=.3), .02)); k(balok(w * .22, -.35, .95, w * .36, .5, .5, kaca, 0))
    o = papan(0, -1.75, 2.42, w + .1, .9, gambar(tenda_, .25), rx=-1.12); k(o); o = papan(0, -1.75, 2.12, w + .1, .3, gambar(tenda_, .25)); k(o); [k(pipa_(((s * w / 2, -.1, 2.35), (s * w / 2, -1.74, 2.42)), .025, besi)) for s in (-1, 1)]
    k(papan(0, -.34, 3.0, min(w - .3, 4.4), min(w - .3, 4.4) * 380 / 1400, gambar(papan_, .4))); k(balok(0, -.26, 2.98, min(w - .3, 4.4) + .08, .12, min(w - .3, 4.4) * 380 / 1400 + .06, hitam, .01))
    for t in range(1, tgk):
        for s in (-1, 0, 1):
            zz = 3.3 * t + 1.1 + (.35 if t == 1 else 0); k(papan(s * w * .3, -.03, zz, 1.05, 1.35, gambar("jendela", .3))); k(balok(s * w * .3, -.12, zz - .1, 1.2, .26, .08, kr, .01)); k(balok(s * w * .3, -.16, zz + 1.38, 1.25, .36, .07, mat("kanopi", "#8E3B2A", .7, noda=.3), .01))
        if t == 2: k(balok(0, -.5, 3.3 * t, w - .4, .9, .1, kr, .02)); [k(balok(-w / 2 + .35 + i * .24, -.92, 3.3 * t + .1, .035, .035, .8, besi, 0)) for i in range(int((w - .7) / .24) + 1)]; k(balok(0, -.92, 3.3 * t + .9, w - .5, .06, .05, besi, .01)); [k(balok(-w * .3 + i * .42, -.93, 3.3 * t + .28, .34, .03, .62, mat("jmr%d" % i, ["#E86A6A", "#F6E08A", "#6AB3E8", "#F4F1E8", "#7CC48D"][i % 5], .85, noda=.1), .01)) for i in range(5)]
        k(balok(w * .38, -.28, 3.3 * t + .5, .8, .4, .55, mat("acr", "#E9ECEE", .5, noda=.35), .03)); k(o := putar(w * .38, -.49, 3.3 * t + .78, [(.001, -.01), (.2, -.01), (.2, .01), (.001, .01)], hitam, 24)); o.rotation_euler.x = math.pi / 2
    k(putar(w * .25, 3, h + .5, [(.55, 0), (.6, .1), (.6, 1.2), (.45, 1.45), (.001, 1.5)], mat("tandon", "#F28A1E", .45, noda=.25), 32)); [k(balok(-w * .3, 2, h + .5, .05, .05, 2.4, besi, 0)), k(balok(-w * .3, 2, h + 2.5, 1.2, .04, .04, besi, 0)), k(balok(-w * .3, 2, h + 2.2, .8, .04, .04, besi, 0))]
    for o in L_: o.parent = e
    e.location = (x, y, .14); e.rotation_euler.z = rz; return e
def pipa_(P, r, m): return kabel(P, r, m, 0)
D_ = 9.2; W_ = [("#F2C14E", 3, "geprek", "tenda"), ("#7FB8D8", 2, "kopi", "tendab"), ("#E98A6B", 3, "laundry", "tendab"), ("#EFE3C6", 2, "bengkel", "tenda"), ("#8CC9A1", 3, "sembako", "tenda"), ("#D9A5C4", 2, "salon", "tendab"), ("#F0D7A0", 4, "pulsa", "tenda"), ("#C8674B", 2, "soto", "tenda"), ("#A9C6E8", 3, "fotokopi", "tendab")]
n = 0
for q in range(4):
    a = q * math.pi / 2; C_, S_ = math.cos(a), math.sin(a); g = lambda x, y: (x * C_ - y * S_, x * S_ + y * C_)
    for i in range(6): c = W_[(n * 4 + i) % 9]; x, y = g(D_ + 2.7 + i * 5.15, D_); ruko(x, y, a, c[0], c[1], c[2], c[3]);
    for i in range(1, 6): c = W_[(n * 4 + i + 4) % 9]; x, y = g(D_, D_ + 2.7 + i * 5.15 - 2.4); ruko(x, y, a - math.pi / 2, c[0], c[1], c[2], c[3]);
    n += 1
    for i in range(9): x, y = g(D_ + 6 + i * 7, D_ + 14 + random.uniform(0, 8)); rumah(x, y, 2.6, ["#F3C27A", "#8CC8E8", "#E99B86", "#D9C08E"][(i + q) % 4], a, random.choice((2.4, 3.2, 4.2)), atap=random.choice(("#C4513A", None)))
    # tiang listrik + kabel semrawut + trafo
    T_ = [g(J + 1.5 + i * 14, J + 1.0) for i in range(4)]
    for i, (x, y) in enumerate(T_):
        putar(x, y, .14, [(.17, 0), (.15, 3), (.11, 9.2), (.001, 9.3)], mat("tiang", "#8E8A84", .8, noda=.4, skala=3), 20)
        for z in (8.7, 8.0): balok(x, y, z, .1, 1.9, .1, kayutua, .01, a); [putar(*(lambda p: (p[0], p[1]))((x - S_ * v, y + C_ * v)), z + .1, [(.05, 0), (.07, .08), (.03, .16)], mat("isol", "#E9ECEE", .3), 12) for v in (-.85, 0, .85)]
        if i == 1: putar(x + .4 * C_, y + .4 * S_, 6.3, [(.3, 0), (.34, .1), (.34, .9), (.001, 1)], mat("trafo", "#6E7A84", .5, .4, noda=.4), 24)
        if i < 3:
            X, Y = T_[i + 1]
            for z, v, s_ in ((8.85, -.85, .5), (8.85, 0, .55), (8.85, .85, .5), (8.15, -.85, .7), (8.15, .85, .65), (6.4, .1, .9), (6.2, .12, 1.0), (6.05, .1, 1.15), (5.9, .14, 1.05)): kabel(((x - S_ * v, y + C_ * v, z), (X - S_ * v, Y + C_ * v, z)), .016, hitam, s_)
    X, Y = (lambda b: (b[0], b[1]))((-(J + 1.) * S_ + (J + 1.5) * C_ * 0 - 0, 0)); 
    # kabel menyeberang ke tiang sudut berikutnya
    b = a + math.pi / 2; x1, y1 = (J + 1.5) * math.cos(b) - (J + 1) * math.sin(b), (J + 1.5) * math.sin(b) + (J + 1) * math.cos(b); [kabel(((*T_[0], z), (x1, y1, z)), .016, hitam, s_) for z, s_ in ((8.6, .8), (8.4, .7), (6.3, 1.1))]
    # lampu merah
    x, y = g(J + .75, -(J + .75)); putar(x, y, .14, [(.09, 0), (.07, 3.6)], mat("tlm", "#F2C02E", .4, noda=.2), 16); balok(x, y, 3.2, .34, .3, 1.05, hitam, .04, a); [bola(x + .16 * C_, y + .16 * S_, 3.38 + i * .33, .105, mat("lm%d" % i, ["#22C55E", "#FFB81C", "#FF2D2D"][i], .3, pancar=4 if i == 2 else .25), 24) for i in range(3)]
# bundaran kecil di tengah: panggung Tanda Tanya (tinggi .62, dipakai Remotion sebagai tinggi kaki)
putar(0, 0, 0, [(1.12, 0), (1.12, .30), (1.06, .34), (.001, .34)], mat("kerbP", "#EDE9DF", .5, noda=.4, skala=7, tonjol=.15), 64); [balok(1.10 * math.cos(i * PI2 / 16), 1.10 * math.sin(i * PI2 / 16), .02, .08, .22, .27, mat("kerbH", "#2A2B36", .5), .01, i * PI2 / 16) for i in range(16)]
putar(0, 0, .34, [(1.0, 0), (.98, .05), (.001, .07)], mat("rmp", "#5FA23C", .9, noda=.4, skala=9, tonjol=.4), 64); daun(0, 0, .36, .98, 1500, mat("rmpd", "#6DB544", .7, noda=.4), .10, .10); putar(0, 0, .34, [(.62, 0), (.62, .22), (.56, .28), (.001, .28)], mat("ppn", "#F4EAD2", .6, noda=.3, skala=4, tonjol=.1), 48)
for i in range(26): a = i * PI2 / 26; daun(.82 * math.cos(a), .82 * math.sin(a), .50, .10, 40, mat("bng%d" % (i % 3), ["#F0436A", "#FFD23F", "#FF8A3D"][i % 3], .6), .8, .05)
# pernik pinggir jalan
for x, y, s in ((-6.6, 7.0, 1.15), (7.0, 13.5, 1.3), (-7.0, -13, 1.2), (14, -6.8, 1.2), (-19, 7.2, 1.3), (6.9, -20, 1.2), (24, 7.0, 1.2)): pohon(x, y, s, .14)
def gerobak(x, y, rz, w):
    L_ = [balok(0, 0, .5, 1.7, .8, .75, mat("grb" + w, w, .5, noda=.3), .03), balok(0, 0, 1.25, 1.72, .82, .55, kaca, 0), balok(0, 0, 1.85, 1.95, 1.05, .08, mat("grba", "#C6281E", .5, noda=.2), .02), balok(.5, 0, 1.25, .5, .5, .3, besi, .1)] + [balok(sx * .82, sy * .37, 1.2, .05, .05, .7, kayu, 0) for sx in (-1, 1) for sy in (-1, 1)]
    for sy in (-1, 1): o = putar(-.4, sy * .43, .34, [(.001, -.03), (.34, -.03), (.34, .03), (.001, .03)], hitam, 28); o.rotation_euler.x = math.pi / 2; L_.append(o)
    e = bpy.data.objects.new("gb", None); sc.collection.objects.link(e); [setattr(o, "parent", e) for o in L_]; e.location = (x, y, .14); e.rotation_euler.z = rz
gerobak(-8.3, 5.9, .1, "#2E8FD8"); gerobak(5.95, 9.4, 1.5, "#F2B21C"); gerobak(10.5, -6.1, 3.2, "#3BA55D")
papan(-13.5, 6.1, 3.3, 5.5, 1.0, gambar("spanduk", .35)); [balok(-13.5 + s * 2.75, 6.12, .14, .08, .08, 4.2, kayu, .01) for s in (-1, 1)]
for i in range(9): x = -30 + i * 7.5; h_ = random.uniform(12, 30); balok(x, 62, 0, 6.4, 7, h_, mat("gdj%d" % (i % 4), ["#5E9BD0", "#E8D3A8", "#4B7FB5", "#D98F6C"][i % 4], .5, noda=.2), .1); balok(x, 62, h_, 4, 4, 1.2, putih, .1); [balok(x, 58.45, 1.6 + j * 1.55, 5.6, .1, .8, mat("jdl%d" % (i % 2), ["#234E78", "#7FC4E8"][i % 2], .15), 0) for j in range(int(h_ / 1.55) - 1)]; [balok(x + k_ * 1.4, 58.38, 1, .22, .1, h_ - 1.4, putih, 0) for k_ in (-1.5, -.5, .5, 1.5)]
serak(260, -12, 12, 5.2, 9, .145, ["#8FA84A", "#C99A3A"], .04); awan(-22, 90, 30, 4); awan(24, 95, 38, 3.4)
lampu("SUN", 0, 0, 10, 6.6, "#FFDFA6", .02, (.62, .38, -.5)); lampu("AREA", 0, -14, 9, 500, "#EAF4FF", 14, (.95, 0, 0))
