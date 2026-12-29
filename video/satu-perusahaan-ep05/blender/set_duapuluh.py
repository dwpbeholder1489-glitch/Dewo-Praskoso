"""Halaman ruko kecil tahun 2010: 20 pengendara DIAM (5 × 4) menghadap kamera (-y). Tanda Tanya di (0; -3,2)."""
MIST, EKS = (18, 70, .30, (1.0, .84, .62)), .14
random.seed(8); langit("#FFE3B0", "#4C94DC", .95, 0, "#FFD3A0")
exec(open(H + "/motor.py").read()); exec(open(H + "/pengendara.py").read())
mesh("lh", [(-40, -30, 0), (40, -30, 0), (40, 40, 0), (-40, 40, 0)], [(0, 1, 2, 3)], lantai("pavh", "#C9B49A", "#A9907A", "#6E5B45", .42, .2, .0))
_r = open(H + "/set_raya.py").read(); _a = _r.index("def ruko("); _b = _r.index("D_ = 9.2"); exec(_r[_a:_b])
for i, c in enumerate([("#8CC9A1", 2, "fotokopi", "tenda"), ("#F2C14E", 2, "ojek10", "tendab"), ("#E98A6B", 2, "soto", "tenda"), ("#7FB8D8", 3, "kopi", "tendab"), ("#EFE3C6", 3, "laundry", "tenda")]): ruko([-5.15, 0, 5.15, -10.3, 10.3][i], 9.4, 0, *c)
for x, y, s in ((-7.6, 5.6, 1.1), (7.8, 5.4, 1.2), (-13, 5, 1.3)): pohon(x, y, s)
W1 = [("#E2502F", "#FFFFFF"), ("#2F6FD8", "#FFFFFF"), ("#F2A91C", "#1D1F26"), ("#7A4FC9", "#FFD23F"), ("#22A0B8", "#FFFFFF")]
def salin_pohon(o, induk):
    c = o.copy(); sc.collection.objects.link(c); c.parent = induk; c.matrix_parent_inverse = o.matrix_parent_inverse; [salin_pohon(q, c) for q in o.children]; return c
CT = []
for i, (buat, j) in enumerate(((lambda: matic("#E8E9EC", "#D5202B", "B 1234 KG"), "matic"), (lambda: bebek("#1C1E24", "#D5202B", "B 3456 LK"), "bebek"), (lambda: matic("#2E8FD8", "#FFFFFF", "B 6120 PQ"), "matic"), (lambda: bongsor("#2B3A55", "#C9CDD6", "B 5678 TR"), "bongsor"), (lambda: bebek("#1B4E9B", "#FFFFFF", "F 8812 BD"), "bebek"))): M = buat(); naikkan(M, j, jaket=W1[i][0], garis=W1[i][1], helm=W1[i][0], garish=W1[i][1]); jalankan(M, 0, random.uniform(-.25, .25), 0); CT.append(M)
for n in range(20):
    r_, k_ = n // 5, n % 5; j = (k_ + r_ * 2) % 5; M = CT[j] if n < 5 else salin_pohon(CT[j], None); M.location = ((k_ - 2) * 1.28 + (.32 if r_ % 2 else -.32) * .9, r_ * 1.75 + random.uniform(-.1, .1), 0); M.rotation_euler.z = -math.pi / 2 + random.uniform(-.12, .12)
serak(200, -9, 9, -7, 3, .004, ["#B8732E", "#8FA84A"], .04); awan(-14, 70, 22, 3.4); awan(16, 74, 28, 3)
lampu("SUN", 0, 0, 10, 6.0, "#FFD59A", .03, (.75, .42, -.4)); lampu("AREA", 0, -12, 7, 420, "#FFF3E0", 12, (1.05, 0, 0))
