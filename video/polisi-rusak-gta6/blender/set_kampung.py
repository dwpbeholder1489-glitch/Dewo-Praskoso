"""Kota gaya Miami yang menelan satu kampung: hotel deco berneon, apartemen kaca, palem, pantai; rumah genteng warga terjepit."""
MIST, EKS = (20, 95, .3, (1., .62, .55)), .05
langit("#FF9A4A", "#4A3FB8", .8, 0, "#FF5F94"); random.seed(8)
mesh("tanah", [(-60, -30, 0), (60, -30, 0), (60, 90, 0), (-60, 90, 0)], [(0, 1, 2, 3)], mat("rumputk", "#5CA545", .9, noda=.45, skala=.9, tonjol=.25))
asp = mat("aspalm", "#4B4F5E", .8, noda=.3, skala=2, tonjol=.15); kd = [mat("kardus%d" % i, c, .85, noda=.28, skala=3, tonjol=.12) for i, c in enumerate(("#C99A62", "#B98850", "#D8AD76"))]; kt = mat("tepikardus", "#E6C794", .85, noda=.2, skala=9); lk = mat("lakban", "#E9D9A8", .3, noda=.1); pgr = mat("garisj", "#F4EFE2", .7)
Y0_ = -9 if SET == "buka" else -14; balok(0, (Y0_ + 30) / 2, .0, 2.0, 30 - Y0_, .02, asp, 0); balok(0, 2.6, .0, 26, 1.8, .021, asp, 0); balok(0, 12, .0, 26, 1.8, .021, asp, 0)
for s in (-1, 1): balok(s * 1.5, (Y0_ + 30) / 2, 0, .95, 30 - Y0_, .08, kt, .01)
for i in range(2 if SET == "buka" else 0, 26): balok(0, -12 + i * 1.6, .02, .08, .8, .005, pgr, 0)
# rumah genteng asli di antara kardus
# deretan hotel deco & apartemen di kiri-kanan jalan, rumah genteng warga terjepit di antaranya
i = 0; TUMBUH = []
for s in (-1, 1):
    y = -6.4 if s < 0 else -5.6
    while y < 21:
        if i % 4 == 2: genteng_(s * 3.5, y + 1.0, random.uniform(-.1, .1), i, .66); y += 2.35
        else:
            a, b = WARNA_[i % 6]; w = random.uniform(2.0, 2.4); d = random.uniform(1.9, 2.3); q = (s * (2.15 + w / 2), y + d / 2, w, d, 3 + i % 3 + (y > 8), a, b, NAMA_[i % 6])
            if SET == "kampung" and y < 3: TUMBUH.append(q)  # yang depan tumbuh di layar (blender/aksi.py)
            else: deco(*q)
            y += d + .3
        i += 1
    for k in range(9): (menara_kaca(s * (6.9 + .5 * (k % 2)), -2 + k * 3.2, 1.9, 11 + (k * 5) % 9 + k) if k % 3 != 1 else genteng_(s * 6.3, -2 + k * 3.2, .1 * s, k, .8))
    for k in range(9): palem(s * 1.82, -6.6 + k * 3.0 + .7 * (s > 0), 2.5 + .3 * (k % 3), k + 20 * (s > 0))
for k, (x, y, r) in enumerate(((-8.6, 1.5, .15), (8.8, 3, -.2), (-9, 9, .1), (9.2, 11.5, -.1), (-8.2, 17, .2), (8.4, 19, -.2), (-12.5, 5, .3), (13, 7.5, -.3), (-3.5, 25, .1), (3.8, 26, -.1), (-13, 14, .1), (13.5, 16, 0))):
    genteng_(x, y, r, k)
    kepul(x + 2.6 * (1 if k % 2 else -1), y - 1.2, 1.1, 1.0, licin("daunp", "#4FA83E", .55, .25), k, .95, 4)
for i in range(7): kepul(-27 + i * 9 + random.uniform(-2, 2), 95, 42 + random.uniform(-4, 8), random.uniform(4, 7), licin("awan", "#FFFFFF", .9, .4), i + 40, .5)
mesh("laut", [(-90, 32, .03), (90, 32, .03), (90, 200, .03), (-90, 200, .03)], [(0, 1, 2, 3)], mat("lautk", "#2A9DB8", .12, noda=.1)); mesh("pasir", [(-90, 27, .02), (90, 27, .02), (90, 33, .04), (-90, 33, .04)], [(0, 1, 2, 3)], mat("pasirk", "#F0D6A0", .9, noda=.2)); bola(0, 150, 13, 15, mat("matahari", "#FF9E2E", .5, pancar=1.35), 48)
lampu("SUN", 0, 0, 10, 3.6, "#FFC796", .02, (.85, .3, .75)); lampu("AREA", -3, -14, 7, 520, "#FFE6E0", 5, (1.0, 0, -.2)); lampu("AREA", 0, 24, 9, 900, "#FF9A6A", 7, (-1.0, 0, 0))
