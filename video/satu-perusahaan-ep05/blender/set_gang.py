"""Gang kampung sore: kiri rumah orang yang butuh kendaraan, kanan pangkalan ojek. Jalan sepanjang sumbu x (y -2,6..2,6). Orang di (-3,4; -0,6), motor pangkalan di (3,4; .4)."""
MIST, EKS = (18, 80, .42, (1.0, .82, .62)), .16
random.seed(9); langit("#FFE3B0", "#3E86D8", .95, 0, "#FFC98A")
exec(open(H + "/motor.py").read()); exec(open(H + "/pengendara.py").read())
balok(0, 0, -.3, 200, 200, .3, mat("tanahg", "#8FAE5A", .95, noda=.45, skala=.8, tonjol=.6), 0); balok(0, 0, 0, 90, 5.2, .03, mat("aspalg", "#62606B", .88, noda=.45, skala=2.2, tonjol=.5), .01)
for s in (-1, 1): balok(0, s * 2.78, 0, 90, .36, .07, mat("selokan", "#A8A296", .85, noda=.5, skala=4, tonjol=.3), .02); [balok(-40 + i * 1.6, s * 3.1, .0, 1.5, .5, .05, mat("tutupg", "#8E887C", .9, noda=.5, skala=5, tonjol=.4), .03) for i in range(50)]
for x, y, w_, d_, r_ in ((-6, .8, 2.4, 1.1, .1), (1.2, -1.2, 1.8, .9, -.1), (7, 1.0, 2.2, 1.0, .05)): balok(x, y, .03, w_, d_, .004, mat("tambal", "#43424C", .9, noda=.4, skala=5, tonjol=.4), 0, r_)
serak(260, -9, 9, -3.4, 3.4, .035, ["#B8732E", "#8FA84A", "#E0B04A"], .04)
def pagar(x0, x1, y, w):
    n = int((x1 - x0) / .16); balok((x0 + x1) / 2, y, 0, x1 - x0, .16, .34, mat("tembokp", "#E7DCC4", .85, noda=.45, skala=3, tonjol=.2), .02); [balok(x0 + i * .16 + .08, y, .34, .05, .04, .72, mat("pg" + w, w, .5, noda=.3), .01) for i in range(n)]; [balok((x0 + x1) / 2, y, z, x1 - x0, .05, .05, mat("pg" + w, w, .5), .01) for z in (.46, .92)]
# rumah-rumah belakang
W_ = ["#F3C27A", "#8CC8E8", "#E99B86", "#A8D5A0", "#F4E3B8", "#D9A5C4"]
for i in range(9): x = -22 + i * 5.4; rumah(x, 7.6 + (i % 2) * .8, 1.62, W_[i % 6], 0, random.choice((1, 1.25, 2)), atap=["#C4513A", "#A8432E", "#8A5A44"][i % 3])
for i in range(12): rumah(-30 + i * 5.6, 15 + (i % 3), 2.0, W_[(i + 2) % 6], .1, 1.6, atap="#B5472F")
for a, b, w in ((-8.6, -5.0, "#2E7FD0"), (-2.2, 1.0, "#D8322C"), (5.9, 9.5, "#3BA55D"), (10.4, 16, "#F2B21C"), (-16, -9.4, "#D8322C")): pagar(a, b, 3.7, w)
def pisang(x, y, s):
    putar(x, y, 0, [(.13 * s, 0), (.10 * s, 1.5 * s), (.06 * s, 1.9 * s)], mat("btgp", "#A9B26B", .8, noda=.4, skala=6), 14)
    for i in range(9):
        a = i * 2.4; l = random.uniform(1.1, 1.6) * s; v = []; n = 9
        for j in range(n + 1): q = j / n; r = l * q; h = 1.8 * s + l * (.95 * q - 1.25 * q * q); w = .21 * s * math.sin(math.pi * min(1, q * .9 + .07)); v += [(r * math.cos(a) - w * math.sin(a), r * math.sin(a) + w * math.cos(a), h - .04), (r * math.cos(a), r * math.sin(a), h + .02), (r * math.cos(a) + w * math.sin(a), r * math.sin(a) - w * math.cos(a), h - .04)]
        mesh("dps", v, [(3*j+k, 3*j+1+k, 3*j+4+k, 3*j+3+k) for j in range(n) for k in (0, 1)], mat("daunps", "#5DB03F", .45, noda=.3, skala=5), True).location = (x, y, 0)
for x, y, s in ((-5.0, 5.0, 1.2), (1.9, 5.2, 1.3), (9.9, 5.0, 1.15), (-12, 5.4, 1.3), (14, 5.6, 1.2)): pisang(x, y, s); pisang(x + .8, y + .5, s * .8)
for x, y, s in ((-10.4, 4.9, 1.2), (5.4, 6.4, 1.25), (17, 5, 1.3)): pohon(x, y, s)
for x in (-14.5, -1.0, 12.5):
    putar(x, 3.35, 0, [(.15, 0), (.12, 4), (.09, 7.4), (.001, 7.5)], mat("tiang", "#8E8A84", .8, noda=.4, skala=3), 20); balok(x, 3.35, 6.9, 1.6, .1, .1, kayutua, .01)
for a, b in ((-28, -14.5), (-14.5, -1.0), (-1.0, 12.5), (12.5, 26)): [kabel(((a, 3.35 + v, z), (b, 3.35 + v, z)), .014, hitam, t_) for z, v, t_ in ((7.0, -.3, .5), (7.0, .3, .55), (6.2, 0, .8), (6.0, .05, .95))]
# pangkalan ojek: gubuk bambu, bangku, papan
bb = mat("bambu", "#D8B765", .55, noda=.4, skala=9, tonjol=.2); X = 4.9
for sx in (-1.25, 1.25):
    for y in (3.0, 4.5): putar(X + sx, y, 0, [(.055, 0), (.055, 2.25 if y < 4 else 2.6)], bb, 14)
o = balok(X, 3.75, 2.38, 3.1, 2.2, .07, mat("rumbia", "#B98A4A", .95, noda=.5, skala=12, tonjol=.8), .02); o.rotation_euler.x = .20
for i in range(16): p_ = balok(X - 1.5 + i * .2, 2.72, 2.02, .17, .05, .26, mat("rumbia", "#B98A4A", .95), .01); p_.rotation_euler.y = random.uniform(-.1, .1)
balok(X, 4.0, .46, 2.3, .55, .07, kayu, .01); [balok(X + s * 1.0, 4.0, 0, .09, .45, .46, kayu, .01) for s in (-1, 1)]; balok(X, 4.42, .8, 2.3, .06, .45, kayu, .01)
papan(X, 2.66, 2.32, 2.3, .62, gambar("pangkalan", .45)); balok(X, 2.70, 2.30, 2.36, .05, .66, hitam, .01)
putar(X + .75, 3.95, .53, [(.05, 0), (.06, .12), (.001, .12)], putih, 16); putar(X + .55, 4.0, .53, [(.09, 0), (.1, .05), (.11, .2), (.03, .24)], mat("termos", "#D8322C", .4), 20)
# rumah kiri: teras, kursi, sandal, pot, jemuran
for x, y in ((-6.6, 3.3), (-7.4, 3.3), (-1.7, 3.3)): pot(x, y, 1.7)
for i in range(8): balok(-8.4 + i * .42, 4.4, 1.05, .34, .03, .55, mat("jmg%d" % (i % 5), ["#E86A6A", "#F6E08A", "#6AB3E8", "#F4F1E8", "#7CC48D"][i % 5], .85, noda=.1), .01)
kabel(((-8.8, 4.4, 1.62), (-4.9, 4.4, 1.62)), .012, hitam, .06)
if globals().get("MOTORNYA", True):
    M = matic("#2E8FD8", "#FFFFFF", "B 6120 PQ"); naikkan(M, "matic", jaket="#D8442F", garis="#FFFFFF", helm="#F4F4F2", garish="#D8442F"); jalankan(M, 0, .30, .0); M.location = (3.4, .5, .03); M.rotation_euler.z = math.pi + .25
# halaman depan (paling dekat kamera): rumpun rumput, bunga, batu, jalan setapak batu, bola plastik
def rumpun(n, w, tg):
    v, f = [], []
    for _ in range(n):
        x, y = random.uniform(-8, 8), random.uniform(-11, -3.5)
        if abs(x - .2) < .75 and y < -3.6: continue
        for i in range(11):
            a, l, r = random.uniform(0, 6.28), tg * random.uniform(.6, 1.25), random.uniform(.0, .07); c, s_ = math.cos(a), math.sin(a); k = len(v); b = .009
            for q in (0, .5, 1): g_ = r + l * .55 * q * q; e_ = b * (1 - q * .9); v += [(x + g_ * c - e_ * s_, y + g_ * s_ + e_ * c, l * q), (x + g_ * c + e_ * s_, y + g_ * s_ - e_ * c, l * q)]
            f += [(k, k + 1, k + 3, k + 2), (k + 2, k + 3, k + 5, k + 4)]
    mesh("rumpun", v, f, mat("rmp" + w, w, .6, noda=.25, skala=4))
rumpun(420, "#6FA83E", .17); rumpun(300, "#8CBF4B", .12); rumpun(160, "#548C36", .22)
for i in range(70):
    x, y = random.uniform(-5, 5), random.uniform(-9, -3.5)
    if abs(x - .2) < .8: continue
    w = random.choice(("#FFFFFF", "#FFD23F", "#F08CB4")); kabel(((x, y, 0), (x + .01, y, .19)), .005, mat("tangkai", "#5C8F38", .7), 0); [bola(x + .035 * math.cos(a), y + .035 * math.sin(a), .2, .019, mat("bng" + w, w, .6), 12) for a in (0, 1.26, 2.51, 3.77, 5.03)]; bola(x, y, .206, .018, mat("putik", "#F2A91C", .6), 12)
for i in range(9): putar(.2 + .10 * math.sin(i * 2.1), -3.75 - i * .82, 0, [(.36 + .05 * math.sin(i * 1.7), 0), (.35 + .05 * math.sin(i * 1.7), .045), (.30, .06), (.001, .062)], mat("batup%d" % (i % 3), ("#B4ADA0", "#A29C92", "#C2BAAA")[i % 3], .9, noda=.5, skala=5, tonjol=.5), 9)
for i in range(26): x, y = random.uniform(-5, 5), random.uniform(-9, -3.5); bola(x, y, .02, random.uniform(.03, .09), mat("krkl", "#A59F94", .9, noda=.5, skala=8, tonjol=.4), 10)
bola(-1.75, -4.1, .17, .17, mat("bolapl", "#E23B34", .35), 40); awan(-14, 60, 20, 3); awan(12, 64, 26, 3.4)
lampu("SUN", 0, 0, 10, 6.2, "#FFD08A", .03, (.92, .30, -.7)); lampu("AREA", 0, -14, 7, 520, "#FFF0DC", 14, (1.1, 0, 0))
