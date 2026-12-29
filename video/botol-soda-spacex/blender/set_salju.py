"""Alun-alun bersalju dengan kubah bawang rekaan."""
MIST, EKS = (20, 170, .28, (.7, .78, .9)), .0
langit("#F6DDE0", "#4B78C4", .9, 0, "#9DB9E6"); random.seed(18); sj = licin("salju", "#F4F8FF", .85, .35)
nx = 120; mesh("saljut", [((i / nx - .5) * 90, -14 + 90 * j / nx, .16 * noise.noise(Vector((i * .16, j * .16, 0)))) for j in range(nx + 1) for i in range(nx + 1)], [(j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i) for j in range(nx) for i in range(nx)], sj, True)
bw = [(1., 0), (1.0, .1), (1.28, .5), (1.32, .85), (1.1, 1.35), (.6, 1.8), (.2, 2.2), (.06, 2.7), (.001, 2.9)]
def menara_(x, y, r, h, c, k):
    putar(x, y, 0, [(r, 0), (r, h)], mat("bata" + k, k, .7, noda=.25, skala=2, tonjol=.1), 24); putar(x, y, h, [(r * 1.12, -.25), (r * 1.12, .05), (r, .1)], mat("lisp", "#F6F1E6", .5), 24); o = putar(x, y, h + .05, [(a * r * .98, b * r) for a, b in bw], mat("kubah" + c, c, .3, .2, noda=.15), 40)
    for i in range(10): a = i / 10 * 6.283; lengkung([(x + math.cos(a + q * .12) * bw[q][0] * r * .995, y + math.sin(a + q * .12) * bw[q][0] * r * .995, h + .05 + bw[q][1] * r) for q in range(1, 8)], .05 * r, mat("emask", "#F0C04A", .3, .6))
    putar(x, y, h + 2.85 * r, [(.12 * r, 0), (.14 * r, .12 * r), (.001, .25 * r)], mat("emask", "#F0C04A", .3, .6), 14)
    for z in (h * .45, h * .72): balok(x, y - r * .97, z, r * .4, .15, r * .75, mat("jendelag", "#33405E", .3), .04)
for a in ((0, 26, 2.1, 9.5, "#2E8F6B", "#C8503C"), (-5.2, 24, 1.4, 6, "#3C6FC0", "#D9705C"), (5.2, 24, 1.4, 6.6, "#D84A3A", "#E8C98A"), (-2.9, 21.5, 1.1, 4.4, "#E8A02C", "#E8D9B8"), (2.9, 21.5, 1.1, 4.0, "#7B5CC0", "#C8503C")): menara_(*a)
balok(0, 24, 0, 11, 4.5, 2.6, mat("tembokm", "#C8503C", .7, noda=.25, skala=2, tonjol=.1), .04); balok(0, 24, 2.6, 11.3, 4.8, .25, sj, .1)
def cemara(x, y, s):
    putar(x, y, 0, [(.12 * s, 0), (.1 * s, .6 * s)], mat("batangp", "#6E4A30", .85), 10)
    for k in range(4): putar(x, y, (.4 + k * .55) * s, [((1.05 - k * .2) * s, 0), (.5 * (1.05 - k * .2) * s, .5 * s), (.03, .95 * s)], licin("cemara", "#2F6B4A", .8), 11); putar(x, y, (.62 + k * .55) * s, [((.72 - k * .15) * s, .03 * s), (.36 * (1 - k * .15) * s, .4 * s), (.03, .8 * s)], sj, 11)
for x, y, s in ((-8, 11, 1.7), (8.6, 13, 2.), (-11, 19, 2.3), (11.5, 21, 2.4), (-6.3, 16, 1.4)): cemara(x, y, s)
# rudal di penyangga truk
hj_ = mat("tentara", "#5E6B45", .55, noda=.3, skala=2); 
for x in (-1.2, 0, 1.2, 2.4, 3.6): 
    for y in (2.2, 4.): o = putar(x, y + .12, .42, [(.42, 0), (.42, .3), (.2, .32), (.001, .32)], mat("ban", "#23252C", .8), 26); o.rotation_euler.x = math.pi / 2
balok(1.2, 3.1, .6, 6.2, 1.7, .4, hj_, .05); balok(-2.6, 3.1, .45, 1.4, 1.9, 1.7, hj_, .1); balok(-3.0, 2.12, 1.25, .7, .05, .6, kj_ if "kj_" in globals() else licin("kacat", "#6FA0C8", .06), 0)
o = putar(-1.4, 3.1, 1.75, [(.5, 0), (.62, .1), (.62, 4.4), (.45, 5.2), (.15, 5.9), (.001, 6.05)], mat("rudal", "#E4E2D6", .4, noda=.25, skala=2), 40); o.rotation_euler.y = math.pi / 2; o = putar(2.6, 3.1, 1.75, [(.63, 0), (.63, .35)], mat("jingga", "#F47A1C", .4), 40); o.rotation_euler.y = math.pi / 2
for x in (0, 2.4): balok(x, 3.1, 1, .3, 1.3, .35, hj_, .03)
lampu("SUN", 0, 0, 10, 3., "#FFEAD8", .05, (.9, .2, .7)); lampu("AREA", -3, -9, 4, 220, "#FFF0E4", 4, (1.15, 0, -.2))
