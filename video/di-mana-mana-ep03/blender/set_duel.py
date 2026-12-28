"""Dua toko berhadapan, senja ala koboi."""
exec(open(H + "/set_angkasa.py").read().split('langit("#080B26"')[0])
MIST, EKS = (16, 90, .6, (.85, .32, .12)), .1
langit("#FF9A4A", "#3B2A6B", .75, 0, "#E8607A")
mesh("pasir", [(-70, -40, 0), (70, -40, 0), (70, 110, 0), (-70, 110, 0)], [(0, 1, 2, 3)], mat("pasirm", "#C98A4E", .9, noda=.35, skala=1.2, tonjol=.4))
mesh("aspalk", [(-2.7, -40, .02), (2.7, -40, .02), (2.7, 110, .02), (-2.7, 110, .02)], [(0, 1, 2, 3)], mat("aspalk", "#4A4148", .8, noda=.4, skala=.9, tonjol=.5))
for i in range(-10, 40): balok(0, i * 2.6, .021, .13, 1.3, .004, mat("marka", "#E9E5D8", .6, noda=.5, skala=9), 0)
bt = lantai("bata", "#B4553F", "#8A3F35", "#2E2026", .42, .2, .1)
for s in (-1, 1):
    mesh("trot", [(s * 2.7, -24, .14), (s * 9, -24, .14), (s * 9, 40, .14), (s * 2.7, 40, .14)], [(0, 1, 2, 3) if s > 0 else (3, 2, 1, 0)], bt)
    for i in range(-18, 30): balok(s * 2.75, i * 1.3, 0, .24, 1.28, .2, mat("kerbP", "#E8E4DA", .5, noda=.45, skala=7, tonjol=.15) if i % 2 else mat("kerbH", "#22232E", .5, noda=.3, skala=7, tonjol=.15), .03)
salin(-4.35, 0, .1, 1., math.pi / 2); salin(4.35, 0, .1, 1., -math.pi / 2)
for i in range(22):  # ruko & rumah di kiri-kanan ujung jalan
    s = -1 if i % 2 else 1; y = 9 + (i // 2) * 5.2; h = random.uniform(3.4, 7); c = mat(f"d{i % 5}", ["#C9785A", "#8C5A78", "#D99A5B", "#A8566A", "#7A5C8C"][i % 5], .85, noda=.35, skala=1.6)
    balok(s * 7.4, y, 0, 6, 4.8, h, c); balok(s * 7.4, y, h, 6.4, 5.1, .3, mat("lis", "#6B3E48", .8, noda=.3))
    for k in range(2):
        for v in range(int(h // 2.4)): balok(s * 4.38, y - 1.1 + k * 2.2, 1.6 + v * 2.2, .05, .9, 1.1, mat("jendela", "#FFC46B", .5, pancar=2.) if random.random() < .5 else mat("gelapj", "#3A2C48", .3), 0)
for s in (-1, 1):
    for y in (-5.5, 6.6, 18): putar(s * 3.3, y, .1, [(.09, 0), (.07, 6.4), (.001, 6.4)], mat("tiang", "#4A4650", .8, noda=.3, skala=5, tonjol=.2), 14)
for y in (-5.5, 6.6): kabel(((-3.3, y, 6.2), (3.3, y, 6.2)), .012, hitam_, .5); kabel(((-3.3, y, 6.2), (-3.3, y + 12.1, 6.2)), .012, hitam_, .6); kabel(((3.3, y, 6.2), (3.3, y + 12.1, 6.2)), .012, hitam_, .6)
n_ = 24
for i in range(n_): q = i / n_; x = -3.3 + 6.6 * q; z = 6.15 - 2.0 * q * (1 - q); mesh("umbul", [(x, -5.5, z), (x + .24, -5.5, z), (x + .12, -5.5, z - .38)], [(0, 1, 2)], (merah, biru, kuning)[i % 3])
for i in range(5):  # kaktus & semak kering di tepi
    putar((-1) ** i * random.uniform(3.1, 3.4), -8.5 - i * 1.3, .1, [(.13, 0), (.16, .3), (.16, .9), (.1, 1.05), (.001, 1.1)], mat("kaktus", "#4F8A4A", .7, noda=.3, skala=20, tonjol=.4), 14)
mt = bola(4.5, 98, 9, 8, mat("surya", "#FFD27A", .9, pancar=3.4)); 
lampu("SUN", 0, 0, 10, 3.6, "#FFB061", .02, (-1.28, 0, .12)); lampu("AREA", 0, -14, 6, 380, "#FF9C6B", 8, (1.1, 0, 0))
