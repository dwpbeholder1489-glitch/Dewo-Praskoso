"""Kota mini di atas layar ponsel raksasa yang rebah. Ponsel 15 × 29 m, permukaan z=0. Jalan (lebar 2): tegak x=±3,4; datar y=±3,4 dan ±10,2. Alun-alun tengah (0,0) = panggung Tanda Tanya, tinggi .30.
Aturan: gedung rapat ke sisi depan (-y) blok supaya tidak menutupi jalan di belakangnya (motor ditempel Remotion, kamera tinggi ±45°)."""
ML = globals().get("MALAM", False); PAPAN_ = globals().get("KOTA", True)
MIST, EKS = ((40, 120, .3, (.10, .10, .28)), .25) if ML else ((40, 120, .25, (.80, .92, 1.0)), .15)
random.seed(12); langit("#2A2560", "#0B0C2A", .55, 2.5, "#4A3A8C") if ML else langit("#FFF1DC", "#8CCBF5", .95, 0, "#CFEAFF")
balok(0, 0, -1.35, 160, 160, .2, mat("mejab", "#3A2F7A" if ML else "#F2A65A", .6, noda=.2, skala=.6, tonjol=.1), 0)
def bulat(x, y, z, w, d, h, r, m, tb=.12):
    P = [(sx * (w / 2 - r) + r * math.cos(a0 + i * math.pi / 24), sy * (d / 2 - r) + r * math.sin(a0 + i * math.pi / 24)) for sx, sy, a0 in ((1, 1, 0), (-1, 1, math.pi / 2), (-1, -1, math.pi), (1, -1, 1.5 * math.pi)) for i in range(13)]; n = len(P)
    o = mesh("bl", [(a, b, 0) for a, b in P] + [(a, b, h) for a, b in P], [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], m); q = o.modifiers.new("t", "BEVEL"); q.width = tb; q.segments = 4; q.limit_method = "ANGLE"; o.location = (x, y, z); return o
bulat(0, 0, -1.15, 15.4, 29.6, 1.05, 2.0, mat("bodihp", "#2B2F3C", .28, .7, noda=.12), .25); bulat(0, 0, -.12, 15.0, 29.2, .08, 1.8, mat("kacahp", "#0A0B12", .06), .03)
for y, d in ((5, 2.6), (1.2, 2.6)): balok(7.78, y, -.85, .16, d, .4, mat("bodihp", "#2B2F3C", .28, .7), .06)
hj_ = mat("rmk", "#6CC24A" if not ML else "#4E9A4A", .9, noda=.3, skala=1.6, tonjol=.4); bulat(0, 0, -.05, 14.2, 28.4, .06, 1.5, hj_ if PAPAN_ else mat("lyrk", "#EAF7FF", .3, pancar=.5), .02)
if PAPAN_:
    jl = mat("jlk", "#4B4B58", .85, noda=.3, skala=2.5, tonjol=.3); mr = mat("mrk", "#F4F1E4", .6, noda=.2); tt = mat("ttk", "#E2D6BD", .85, noda=.3, skala=5, tonjol=.2)
    X_, Y_ = (-3.4, 3.4), (-10.2, -3.4, 3.4, 10.2); KX = [(-6.9, -4.55), (-2.25, 2.25), (4.55, 6.9)]; KY = [(-13.9, -11.35), (-9.05, -4.55), (-2.25, 2.25), (4.55, 9.05), (11.35, 13.9)]
    for x in X_: balok(x, 0, .01, 2.0, 27.8, .02, jl, 0); [balok(x, -13.4 + i * 1.0, .03, .09, .5, .006, mr, 0) for i in range(28)]
    for y in Y_: balok(0, y, .01, 13.8, 2.0, .021, jl, 0); [balok(-6.6 + i * 1.0, y, .031, .5, .09, .006, mr, 0) for i in range(14)]
    for x in X_:
        for y in Y_: balok(x, y, .032, 1.9, 1.9, .006, jl, 0); [balok(x + s * 1.35, y + (j - 2) * .36, .034, .5, .2, .006, mr, 0) for s in (-1, 1) for j in range(5)]; [balok(x + (j - 2) * .36, y + s * 1.35, .034, .2, .5, .006, mr, 0) for s in (-1, 1) for j in range(5)]
    for a, b in KX:
        for c, d in KY: balok((a + b) / 2, (c + d) / 2, 0, b - a + .1, d - c + .1, .10, tt, .04); balok((a + b) / 2, (c + d) / 2, .06, b - a - .5, d - c - .5, .07, hj_, .03)
    jd = mat("jdk", "#FFD98A", .3, pancar=3.0) if ML else mat("jdk0", "#5FA8D8", .12); ptk = mat("ptk", "#F7F3E8", .7, noda=.15)
    def gedung(x, y, w, d, h, c, papan_=None, atap=None, tenda=None):
        m = mat("gk" + c, c, .75, noda=.22, skala=2, tonjol=.1); balok(x, y, .1, w, d, h, m, .04); balok(x, y, .1 + h, w + .12, d + .12, .10, ptk, .03); yd = y - d / 2
        if atap: o = mesh("atk", [(-w/2-.12, -d/2-.12, 0), (w/2+.12, -d/2-.12, 0), (w/2+.12, d/2+.12, 0), (-w/2-.12, d/2+.12, 0), (-w/2-.12, 0, .62), (w/2+.12, 0, .62)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], mat("atk" + atap, atap, .8, noda=.3, skala=5, tonjol=.4)); o.location = (x, y, .2 + h)
        n = max(1, int(w / .62)); lt_ = max(1, int((h - .35) / .72)); z0 = .95 if tenda else .42
        for i in range(n):
            for j in range(lt_):
                z = z0 + j * .72
                if z + .42 < h + .05: xx = x + (i - (n - 1) / 2) * w / n; balok(xx, yd, z, .36, .05, .42, ptk, .01); balok(xx, yd - .02, z + .04, .28, .05, .34, jd, 0)
        if tenda:
            balok(x, yd, .1, w - .3, .05, .62, mat("dlk", "#3A2A2E", .6) if not ML else jd, 0)
            for i in range(int(w / .2)): o = balok(x - w / 2 + .1 + i * .2, yd - .24, .74, .2, .52, .035, mat("tdk" + tenda, tenda, .6) if i % 2 else ptk, 0); o.rotation_euler.x = .42
        if papan_: ww = min(w * .95, 2.6); balok(x, yd - .03, h - .30, ww + .06, .08, ww * 380 / 1400 + .05, hitam, .01); papan(x, yd - .08, h - .28, ww, ww * 380 / 1400, gambar(papan_, 1.0 if ML else .5))
    #  depan → belakang; tiap blok: gedung di sisi -y, taman/pohon kecil di sisi +y
    gedung(-1.05, -8.1, 2.0, 1.5, 1.7, "#E4573D", "geprek", None, "#D8322C"); gedung(1.15, -8.1, 1.9, 1.5, 1.7, "#F2C14E", "soto", None, "#D8322C"); gedung(-5.7, -8.0, 2.0, 1.6, 1.5, "#8CC8E8", None, "#C4513A"); gedung(5.7, -8.0, 2.0, 1.6, 1.8, "#8CC9A1", "sembako", None, "#1E6FB8")
    gedung(-5.7, -1.2, 2.0, 1.6, 1.9, "#C9A2DC", "laundry", None, "#1E6FB8"); gedung(5.7, -1.2, 2.0, 1.6, 1.7, "#F3A46B", "kopi", None, "#D8322C")
    gedung(-1.1, 5.5, 1.9, 1.5, 2.4, "#7FB8D8"); gedung(1.1, 5.5, 1.9, 1.5, 1.9, "#F4E3B8", "bengkel", None, "#1E6FB8"); gedung(-5.7, 5.6, 2.0, 1.6, 1.5, "#F2B0A0", None, "#A8432E"); gedung(5.7, 5.6, 2.0, 1.6, 2.6, "#E9D08E")
    gedung(-5.7, 12.0, 2.0, 1.1, 2.6, "#5E9BD0"); gedung(-.95, 12.0, 2.0, 1.1, 3.0, "#E8B0C8"); gedung(1.25, 12.0, 1.9, 1.1, 2.3, "#8CC9A1", "salon", None, "#D8322C"); gedung(5.7, 12.0, 2.0, 1.1, 3.2, "#F2C14E")
    gedung(-5.7, -12.9, 2.0, 1.2, 1.2, "#F3C27A", None, "#C4513A"); gedung(-1.2, -12.9, 1.7, 1.2, 1.2, "#A8D5A0", None, "#8A5A44"); gedung(1.2, -12.9, 1.7, 1.2, 1.2, "#8CC8E8", None, "#C4513A"); gedung(5.7, -12.9, 2.0, 1.2, 1.2, "#F4E3B8", None, "#A8432E")
    # benda besar di atap: penanda restoran, toko, gudang
    for x in (-1.05,): putar(x, -8.1, 1.95, [(.25, 0), (.52, .34), (.56, .38), (.50, .38), (.001, .30)], mat("mgk", "#FFFFFF", .3), 40); putar(x, -8.1, 2.25, [(.48, 0), (.30, .12), (.001, .18)], mat("nsk", "#FFF3D0", .8, noda=.1, tonjol=.4), 30); bola(x + .1, -8.2, 2.45, .2, mat("aym", "#C8762E", .5, noda=.4, skala=9, tonjol=.6), 32)
    for i, (dx, dz, s_) in enumerate(((-.26, 0, .5), (.28, 0, .46), (0, .47, .42))): balok(5.7 + dx, -8.0, 2.0 + dz, s_, s_, s_, mat("dusk", "#C08A55", .85, noda=.3, skala=9), .02, .15 * i); balok(5.7 + dx, -8.0, 2.0 + dz, s_ + .01, .09, s_ + .01, mat("lkk", "#E8C98F", .4), 0, .15 * i)
    putar(5.7, -1.2, 1.9, [(.28, 0), (.34, .55), (.30, .55), (.28, .1), (.001, .1)], ptk, 36); putar(5.7, -1.2, 2.38, [(.30, 0), (.001, .001)], mat("kpk", "#4A2A18", .3), 30)
    def phk(x, y, s): putar(x, y, .1, [(.06 * s, 0), (.04 * s, .5 * s)], kayutua, 8); daun(x, y, .1 + .85 * s, .42 * s, 260, mat("dnk", "#4FA83E", .6, noda=.4, skala=5), .9, .10 * s); bola(x, y, .1 + .85 * s, .30 * s, mat("dnk2", "#3F8F35", .8, noda=.3), 16)
    for a, b in KX:
        for c, d in KY:
            if (a, c) == (-2.25, -2.25): continue
            for _ in range(5): phk(random.uniform(a + .35, b - .35), random.uniform(c + (d - c) * .62, d - .3), random.uniform(.6, .95))
    # alun-alun
    putar(0, 0, .1, [(1.9, 0), (1.9, .06), (.001, .06)], lantai("alk", "#EAD9B8", "#D8C09A", "#A98F68", .3, .3, .0), 64); putar(0, 0, .1, [(1.05, 0), (1.05, .16), (1.0, .2), (.001, .2)], ptk, 64); putar(0, 0, .12, [(1.07, 0), (1.07, .05)], mat("lsk", "#F2B21C", .4), 64)
    for i in range(12): a = i * math.pi / 6; phk(2.0 * math.cos(a) * 1.0, 2.0 * math.sin(a), .5) if i % 3 else None
    for i in range(40): a = i * math.pi / 20; daun(1.35 * math.cos(a), 1.35 * math.sin(a), .22, .10, 30, mat("bgk%d" % (i % 3), ["#F0436A", "#FFD23F", "#FF8A3D"][i % 3], .6), .8, .05)
    # lampu jalan
    for x in X_:
        for y in (-6.8, 0, 6.8, 12.6, -12.6): s = 1 if x > 0 else -1; putar(x + s * 1.12, y, .1, [(.035, 0), (.03, 1.25)], besi, 10); balok(x + s * .92, y, 1.34, .45, .05, .04, besi, 0); balok(x + s * .75, y, 1.30, .22, .10, .05, mat("ljk", "#FFE6A8", .3, pancar=14 if ML else .6), .01)
        if ML:
            for y in (-6.8, 0, 6.8): lampu("POINT", x, y, 1.25, 26, "#FFC870", .1)
if ML: lampu("SUN", 0, 0, 10, .9, "#9FB0FF", .05, (.6, .3, -.5)); lampu("AREA", 0, -16, 14, 900, "#8E7BFF", 14, (.85, 0, 0)); lampu("AREA", 0, 0, 13, 500, "#FFE0A8", 8, (0, 0, 0))
else: lampu("SUN", 0, 0, 10, 5.6, "#FFE3B5", .04, (.62, .36, -.5)); lampu("AREA", 0, -20, 14, 1400, "#EAF4FF", 18, (.9, 0, 0))
