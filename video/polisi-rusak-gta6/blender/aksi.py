"""Gerak benda tiap shot. AKSI[nama](s) menyiapkan benda lalu mengembalikan fungsi gerak(f) (f = frame film).
Semua gerak dihitung dari nomor frame, jadi frame mana pun bisa dirender sendiri dan hasilnya selalu sama."""
import numpy as np
KT = json.load(open(JALUR.replace(".json", "-kata.json")))
kata = lambda b, i: KT[b]["kata"][i]
pot_ = lambda b, i: KT[b]["pot"][i]
def jp(x, a, b): return min(1., max(0., (x - a) / (b - a)))
def hl(x, a=0., b=1.): q = jp(x, a, b); return q * q * (3 - 2 * q)
def lps(x, a=0., b=1.): return 1 - (1 - jp(x, a, b)) ** 3
def msk(x, a=0., b=1.): return jp(x, a, b) ** 2.2
def pantul(x, a, b):
    """masuk dari atas lalu memantul kecil: 1 → 0"""
    q = jp(x, a, b)
    if q < .55: return 1 - (q / .55) ** 2
    u = (q - .55) / .45; return .1 * math.sin(u * math.pi) * (1 - u * .4)
def gtr(f, a, amp, laju=.9, redam=.12): return 0 if f < a else amp * math.sin((f - a) * laju) * math.exp(-(f - a) * redam)
def lerp(a, b, q): return a + (b - a) * q
def simpul(induk=None, x=0, y=0, z=0):
    e = bpy.data.objects.new("s", None); sc.collection.objects.link(e); e.location = (x, y, z); e.parent = induk; return e
def isi(k, induk, x=0, y=0, z=0, s=1., rot=(0, 0, 0)): o = pasang(k, x, y, z, 1, rot); o.scale = s if isinstance(s, tuple) else (s,) * 3; o.parent = induk; return o
def taruh_di(o, x, y, z, rot=None, s=None):
    o.location = (x, y, z)
    if rot: o.rotation_euler = rot
    if s is not None: o.scale = (s,) * 3 if not isinstance(s, tuple) else s
def hilang(o, ya): o.hide_render = ya
class Butir:
    """n bola kecil dalam satu mesh, posisi & jari-jari bisa berubah tiap frame"""
    def __init__(s, n, m, seg=2):
        o = butiran([(0, 0, 0, 1)], m, seg); b = np.array([v.co[:] for v in o.data.vertices]); fc = [tuple(p.vertices) for p in o.data.polygons]; bpy.data.objects.remove(o)
        s.b, s.n = b, n; s.o = mesh("butirg", [(0, 0, 0)] * (len(b) * n), [tuple(i + k * len(b) for i in q) for k in range(n) for q in fc], m, True)
    def atur(s, P, R):
        v = (s.b[None] * np.asarray(R)[:, None, None] + np.asarray(P)[:, None]).reshape(-1); s.o.data.vertices.foreach_set("co", v.astype(np.float32)); s.o.data.update()
class Asap:
    """gumpalan tanah liat: tiap gumpal punya waktu lahir sendiri"""
    def __init__(s, n, warna="#F1EAE2", nama="asp", benih=1):
        s.k = kumpul_kepul(nama, licin("m" + nama, warna, .95, .3), 4); s.o = [pasang(s.k[i % 4], 0, 0, -999, 1, (0, 0, i * 1.3)) for i in range(n)]; s.r = np.random.default_rng(benih); s.u = s.r.random((n, 6)); s.n = n
    def atur(s, fn):
        for i, o in enumerate(s.o):
            q = fn(i, s.u[i])
            if q is None or q[3] <= .01: o.hide_render = True; continue
            o.hide_render = False; o.location = q[:3]; o.scale = (q[3],) * 3
def jatuhan(n, benih): r = np.random.default_rng(benih); return r.random((n, 8))

AKSI = {}
def aksi(fn): AKSI[fn.__name__] = fn; return fn
# ---------- benda cerita ----------
POLISI = mobil("polisi", "#101218", polisi=True); MERAH = mobil("merah", "#D8202A", "sport"); KUNING = mobil("kuning", "#F2B81E", "sport"); PUTIH = mobil("putihm", "#E9EDF0"); TEAL = mobil("teal", "#1FA7A0")
def orangan(nama, baju, rambut, janggut=0., kulit="#E9B48A"):
    """orang-orangan kayu; janggut = panjang janggut putih"""
    k = kumpul(nama); m = licin("kl" + kulit, kulit, .45, .15); b = mat("bj" + baju, baju, .55, noda=.2, skala=5); r = licin("rb" + rambut, rambut, .6); ht = licin("hitammata", "#15131F", .15)
    putar(0, 0, 0, [(.2, 0), (.24, .05), (.23, .3), (.15, .58), (.1, .62)], b, 32); bola(0, 0, .8, .22, m, 32); o = bola(0, .025, .845, .222, r, 32); o.scale = (1.02, 1, .86); [bola(x, -.2, .81, .026, ht, 12) for x in (-.075, .075)]; bola(0, -.222, .765, .03, m, 12)
    for x in (-1, 1): o = bola(x * .24, -.03, .42, .075, m, 16); batang([((x * .15, 0, .54), (x * .23, -.02, .43))], .05, b)
    if janggut:
        jw = licin("janggut", "#F1EEE6", .8, .3)
        for i in range(9): x = (i - 4) * .04; h = janggut * (1 - abs(i - 4) * .13); o = putar(x, -.17 - .03 * math.cos(x * 9), .74 - h, [(.002, 0), (.035, h * .45), (.05, h * .8), (.03, h)], jw, 10)
        o = bola(0, .02, .86, .226, jw, 32); o.scale = (1.02, 1, .8)
    selesai(k); return k
OR = [orangan(f"or{i}", b, r, 0, k) for i, (b, r, k) in enumerate((("#E8432E", "#2B1B14", "#E9B48A"), ("#2F7FD0", "#5A3420", "#C98B5E"), ("#F5BE35", "#1D1512", "#A86C44"), ("#3FA66B", "#8A4B22", "#F0C39C"), ("#8A5CC8", "#2B1B14", "#C98B5E")))]
TUA = [orangan(f"tua{i}", b, "#F1EEE6", j, k) for i, (b, j, k) in enumerate((("#E8432E", .62, "#E9B48A"), ("#2F7FD0", .5, "#C98B5E"), ("#F5BE35", .7, "#A86C44"), ("#3FA66B", .45, "#F0C39C")))]
BAIK = mobil("baik", "#101218", polisi="baik"); JINGGA = mobil("jingga", "#FF7A1E", "sport")
def benda_(nama, fn): k = kumpul(nama); fn(); selesai(k); return k
HELMK = benda_("helmk", lambda: (putar(0, 0, 0, [(.001, .2), (.12, .18), (.2, .1), (.235, 0)], mat("helmk", "#FFC21E", .35, noda=.1), 32), balok(0, -.17, 0, .34, .24, .03, mat("helmk", "#FFC21E"), .012)))
KERTAS = benda_("kertas", lambda: (balok(0, 0, 0, .5, .03, .8, mat("kertas", "#FFFDF5", .7), .008), tulis("UTANG", 0, -.02, .62, .15, mat("merahk", "#D81828", .5), (math.pi / 2, 0, 0), .004), [balok(-.03 * (q % 2), -.018, .12 + q * .1, .36 - .06 * (q % 2), .004, .03, mat("abuk", "#9AA0AE", .6), 0) for q in range(4)]))
KOIN = benda_("koin", lambda: putar(0, 0, -.03, [(.001, 0), (.2, 0), (.22, .012), (.22, .048), (.2, .06), (.001, .06)], mat("emas", "#FFB81E", .22, .85, noda=.05), 28))
KARDUS = benda_("kardusb", lambda: (balok(0, 0, 0, 1.7, 1.6, 1.35, mat("kardus0", "#C99A62", .85, noda=.3, skala=3, tonjol=.12), .02), balok(0, -.806, 0, .2, .01, 1.35, mat("lakban", "#E9D9A8", .3), 0), [setattr(balok(q * 1.13, 0, 1.45, .75, 1.55, .03, mat("tepikardus", "#E6C794", .85), .005), "rotation_euler", (0, -q * .5, 0)) for q in (-1, 1)], [balok(q * .5, -.81, .55, .32, .02, .36, mat("lubang", "#4A3018", .95), 0) for q in (-1, 1)]))
TONG = benda_("tong", lambda: (putar(0, 0, 0, [(.001, .02), (.5, .02), (.52, 0), (.66, 1.15), (.72, 1.17), (.72, 1.24), (.62, 1.24), (.6, 1.15), (.48, .06), (.001, .06)], mat("tong", "#5A8F6B", .45, .3, noda=.25), 40), [putar(0, 0, z, [(.55 + z * .13, 0), (.585 + z * .13, .03), (.55 + z * .13, .06)], mat("tong2", "#4A7A5A", .45, .3), 40) for z in (.35, .75)]))
def sirene(f, nyala=True):
    b = int(f / 4) % 2
    for n, q in (("sirb", b), ("sirm", 1 - b)): bpy.data.materials[n].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = (4. if q else .5) if nyala else .25
def asap_kap(A, f, x, y, z, u=1., n=8):
    """asap dari kap mesin yang rusak"""
    A.atur(lambda i, w: (lambda q: (x + (w[0] - .5) * .3 * u + q * .25 * u, y + (w[1] - .5) * .2 * u, z + q * 1.0 * u, (.05 + .15 * q) * u * min(1, (1 - q) * 2.5)))(((f / 34 + i / n) % 1)))
# ---------- adegan ----------
@aksi
def lantai(s):
    p = pasang(POLISI, 0, 0, 0, 1.38); o = pasang(BAIK, 0, 0, 0, 1.38); A = Asap(12, "#D8D2CA", "debu", 3); B, T = kata("lantai", 9), kata("lantai", 12) - 10
    def g(f):
        hilang(p, f < B); hilang(o, f >= B); x = 1.15 + .55 * math.sin(f * .115); k = gtr(f, B, .16, .9, .1); sirene(f, f >= B)
        if f < T: taruh_di(o, x, -1.68, .02, (0, 0, math.pi + .5)); taruh_di(p, 1.15 + .55 * math.sin(B * .115), -1.68, .02 + abs(k), (k * .5, k * .4, math.pi + .5))
        else: q = ((f - T) % 26) / 26; m_ = lps(q, 0, .5) if q < .5 else 1 - hl(q, .5, 1); taruh_di(p, 1.2 - .4 * m_, -1.75 + .16 * m_, .02 + .05 * abs(math.sin(f * .9)) * (q < .55), (0, -.05 * (q > .42) * (q < .6), math.pi + .62))
        asap_kap(A, f, p.location.x - .45, p.location.y - .3, .5) if f >= B else A.atur(lambda i, u: None)
    return g
def putaran(f, t0, cx=-.45, cy=-.5, rx=1.35, ry=.95, laju=.085): a = (f - t0) * laju; return cx + rx * math.cos(a), cy + ry * math.sin(a), math.atan2(ry * math.cos(a), -rx * math.sin(a))
@aksi
def seru(s):
    p = pasang(POLISI, 0, 0, 0, 1.15); t = pasang(TONG, 1.55, -1.5, 0, .95); T = kata("seru", 3); A = Asap(8, "#D8D2CA", "debu", 3)
    def g(f):
        sirene(f); x, y, a = putaran(f, T + 20)
        if f < T: z = hl(f, s["f0"], s["f0"] + 12); w = .16 * math.sin(f * .8); taruh_di(p, 1.45, -1.5, 1.5 + .45 * z + .06 * math.sin(f * .3), (w, .75 + w * .5, w))
        elif f < T + 20: q = (f - T) / 20; taruh_di(p, lerp(1.45, x, q), lerp(-1.5, y, q), 1.95 * (1 - q * q) + math.sin(q * math.pi) * .7, (q * 6.283, .75 * (1 - q), lerp(0, a, q)))
        else: taruh_di(p, x, y, .02 + .04 * abs(math.sin(f * .8)), (0, 0, a))
        taruh_di(t, 1.55, -1.5, 0, (0, gtr(f, T, .12, .7), 0)); asap_kap(A, f, p.location.x, p.location.y, p.location.z + .5, .8)
    return g
@aksi
def tembok(s):
    p = pasang(POLISI, 0, 0, 0, 1.3); T = kata("tembok", 7) + 3; a = s["f0"]; U = kata("tembok", 8) + 8
    def g(f): sirene(f); q = jp(f, a, T - 4); h = hl(f, U - 6, U); b = gtr(f, U, .25, .5, .14); taruh_di(p, lerp(3.4, 1.35, q ** .8) - .5 * h + b, lerp(-4.6, -1.15, q) + .9 * h, .02 + .04 * abs(math.sin(f * .9)), (0, 0, lerp(2.2, 2.3, q)))
    return g
@aksi
def bobol(s):
    T = kata("bobol", 2) + 4; r = random.Random(3); BT = []; t1, t2 = mat("temb", "#F3C77E", .8, noda=.12, skala=1), mat("bata", "#B5533A", .85, noda=.3)
    for i in range(8):
        for j in range(8): x = -1.4 + .35 * (i + .5); z = .3375 * j; o = balok(0, 0, 0, .35, .3, .3375, t1 if (i + j) % 3 else t1, 0); BT.append((o, x, z, r.uniform(-1, 1), r.uniform(.4, 1.6), r.uniform(-.25, .25), r.random() * 3))
    A = Asap(22, "#F1E3CC", "debu", 5); p = pasang(POLISI, 0, 0, 0, 1.3); ps = [balok(0, 3.0 + i * 1.05, .0, 2.0, 1.0, .06, mat("aspalm", "#4B4F5E", .8, noda=.3, skala=2), .02) for i in range(8)]; J = kata("bobol", 5); LS = [balok(x, 1.985, .5, .34, .02, 2.2, mat("garist", "#F8D79A", .8), 0) for x in (-1, 0, 1)] + [balok(0, 1.96, 0, 2.8, .1, .5, mat("lisp", "#FBF6EA", .5), 0)]
    def g(f):
        sirene(f); q = (f - T) / 30; [hilang(o, f >= T) for o in LS]
        for o, x, z, a, v, w, c in BT:
            if q <= 0: taruh_di(o, x + gtr(f, T - 14, .01, 2), 2.15, z, (0, 0, 0))
            else: t = q; y = 2.15 + (1.6 + 2.6 * v) * t; h = z + (.4 + z * .7 + v) * t * 1.6 - 5.2 * t * t; taruh_di(o, x + a * 1.6 * t, y, max(.02 + .1 * w, h), (c * t * 3, a * t * 5, w * t * 4)); hilang(o, t > 1.6)
        A.atur(lambda i, u: None if q <= 0 or q > 1.4 else ((u[0] - .5) * 3.2 * (.7 + q), 2.0 - u[3] * 1.4 * q, u[1] * 2.6 + q * .6, (.25 + .4 * u[2]) * lps(q, 0, .2) * (1 - hl(q, .3, 1.4))))
        taruh_di(p, 2.0, -.7, .02, (0, 0, 2.2)); [taruh_di(o, 0, 3.0 + i * 1.05, .0 + 1.6 * pantul(f, J + i * 3, J + i * 3 + 12)) or hilang(o, f < J + i * 3) for i, o in enumerate(ps)]
    return g
@aksi
def bikin(s):
    J = s["f0"] - 6; R = [benda_("rj", lambda: (balok(0, 0, 0, 2.2, 1.5, .05, mat("aspalm", "#4B4F5E", .8, noda=.3, skala=2, tonjol=.15), .02), [balok(q * 1.22, 0, 0, .24, 1.5, .09, mat("tepij", "#E6DCC8", .8, noda=.2), .02) for q in (-1, 1)], balok(0, 0, .05, .08, .8, .005, mat("garisj", "#F4EFE2", .7), 0)))]; O_ = [pasang(R[0], 0, 8.8 - i * 1.5, 0) for i in range(12)]; p = pasang(POLISI, 0, 0, 0, 1.3)
    def g(f):
        sirene(f); [(taruh_di(o, 0, 8.8 - i * 1.5, -.02 + 2.6 * pantul(f, J + i * 5, J + i * 5 + 14), (.5 * pantul(f, J + i * 5, J + i * 5 + 14), 0, 0)), hilang(o, f < J + i * 5)) for i, o in enumerate(O_)]
        q = jp(f, s["f0"] + 12, s["f1"] + 6); taruh_di(p, .35 + .1 * math.sin(f * .3), lerp(11, .6, q), .06 + .03 * abs(math.sin(f * .9)), (0, 0, -math.pi / 2 + .12 * math.sin(f * .3)))
    return g
@aksi
def kardus(s):
    H_ = [benda_("ht%d" % i, lambda h=h: deco(0, 0, h[2], h[3], h[4], *WARNA_[h[5]], NAMA_[h[5]])) for i, h in enumerate(HOTEL_)]; D = [pasang(KARDUS, 0, 0, 0, 1.25) for _ in H_]; O_ = [pasang(k, h[0], h[1], 0) for k, h in zip(H_, HOTEL_)]; a, T = kata("kardus", 3), kata("kardus", 7) + 2; P_ = [benda_("pl", lambda i=i: palem(0, 0, 2.6 + .2 * (i % 2), i)) for i in range(4)]; Q = [pasang(k, x, y, 0) for k, (x, y) in zip(P_, ((-1.6, -1.2), (1.62, -.9), (-1.6, 2.6), (1.62, 2.8)))]
    ru = benda_("rumputg", lambda: [lengkung([(.3 * math.sin(t * .8 + c) * math.cos(t * 1.7 + c * 2), .3 * math.cos(t * .8 + c), .3 * math.sin(t * .8 + c) * math.sin(t * 1.7 + c * 2)) for t in range(16)], .012, mat("jerami", "#C9A05A", .9)) for c in range(9)]); G_ = pasang(ru, 0, 0, 0, 1.3); A = Asap(20, "#F4E6D0", "debu", 7)
    def g(f):
        t = f - s["f0"]; taruh_di(G_, -3.4 + t * .085, -3.2 + .3 * math.sin(t * .1), .42 + .35 * abs(math.sin(t * .16)), (0, t * .16, t * .02)); hilang(G_, t > 84)
        for i, (o, d, h) in enumerate(zip(O_, D, HOTEL_)):
            t0, t1 = a + i * 6, T + i * 5; gm = gtr(f, t1 - 10, .06, 1.4, .02) * (f < t1); hilang(d, f < t0 or f >= t1); taruh_di(d, h[0] + gm, h[1], 5 * pantul(f, t0, t0 + 15), (0, gm, 0)); hilang(o, f < t1); e = lps(f, t1, t1 + 9) + gtr(f, t1 + 5, .16, .6, .16); o.scale = (1.06 - .06 * e, 1, max(.05, e))
        for i, o in enumerate(Q): t1 = T + 10 + i * 4; hilang(o, f < t1); taruh_di(o, *o.location, None, max(.05, lps(f, t1, t1 + 10) + gtr(f, t1 + 5, .12, .6, .16)))
        def as_(i, u): h = HOTEL_[i % 4]; q = (f - T - (i % 4) * 5) / 16; return None if q <= 0 or q >= 1 else (h[0] + (u[0] - .5) * 3 * (.6 + q), h[1] - 1.2 - u[1] * .5, .2 + u[2] * 1.2 + q * .5, (.2 + .3 * u[3]) * math.sin(q * math.pi))
        A.atur(as_)
    return g
@aksi
def orang(s):
    r = random.Random(6); T = kata("orang", 4) - 4; P = [(-.95, -2.6), (.95, -2.9), (-.6, .4), (.75, .9), (-1.0, -4.4), (1.1, -4.6), (-.9, 2.6), (.9, 3.4), (-2.4, -2.2), (2.5, -2.4), (.3, 2.2), (-.2, 4.6), (-2.2, -4.0), (2.3, -4.2)]
    O_ = [(pasang(OR[i % 5], 0, 0, 0, 1.05), x, y, T + i * 3, r.uniform(-1, 1)) for i, (x, y) in enumerate(P)]; p = pasang(POLISI, 0, 0, 0, 1.2)
    def g(f):
        sirene(f); q = jp(f, s["f0"], T + 10); taruh_di(p, .45, lerp(8.5, 5.4, q), .04, (0, 0, -math.pi / 2))
        for o, x, y, t, w in O_: z = pantul(f, t, t + 14); hilang(o, f < t); taruh_di(o, x, y, .03 + 6 * z, (w * z * 2, gtr(f, t + 8, .25, .7), w * .4))
    return g
@aksi
def utang(s):
    P = [(-1.5, 0), (-.75, 1), (0.0, 2), (.75, 3)]; O_ = [pasang(OR[i], x, -4.6, .03, 1.15) for x, i in P]; H_ = [pasang(HELMK, 0, 0, 0, 1.15) for _ in P]; K = [pasang(KERTAS, 0, 0, 0, .95) for _ in P]; a, b, c = (kata("utang", i) for i in (7, 8, 10))
    def g(f):
        for n, (x, i) in enumerate(P):
            d = -1 if n % 2 else 1; ra = .2 * d * hl(f, b, b + 8) * (1 - hl(f, c, c + 6)); pn = jp(f, c + 8, c + 12); lx = x + .13 * d * hl(f, b, b + 8) * (1 - pn) + pn * .16 * math.sin(f * .7 + n * 2); lz = .03 + pn * .22 * abs(math.sin(f * .55 + n)); o = O_[n]
            kerja = jp(f, a + 14, a + 18) * (1 - jp(f, b - 3, b)); lz += .08 * abs(math.sin(f * .5 + n)) * kerja; taruh_di(o, lx, -4.6, lz, (0, ra + pn * .15 * math.sin(f * .8 + n), pn * .5 * math.sin(f * .6 + n)))
            t = a + n * 3; taruh_di(H_[n], lx + ra * .95, -4.6, lz + 1.01 + 2.4 * pantul(f, t, t + 12), (0, ra, 0)); hilang(H_[n], f < t)
            t = c - 2 + n * 3; z = pantul(f, t, t + 12); taruh_di(K[n], lx, -4.98, lz + .02 + 3 * z, (0, .12 * math.sin(f * .5 + n) + z, 0)); hilang(K[n], f < t)
    return g
@aksi
def kampung(s):
    p = pasang(POLISI, 0, 0, 0, .82); C = [pasang(k, 0, 0, 0, .78) for k in (MERAH, PUTIH, KUNING, TEAL)]; r = random.Random(4); O_ = [(pasang(OR[i % 5], 0, 0, 0, .62), r.random(), r.choice((-1, 1)), r.uniform(-7, 9)) for i in range(26)]; T = kata("kampung", 4)
    G_ = [pasang(benda_("tb", lambda q=q: deco(0, 0, *q[2:])), q[0], q[1], 0) for q in TUMBUH]; A = Asap(24, "#F4E6D0", "debu", 7)
    def g(f):
        t = f / 30; sirene(f)
        for i, o in enumerate(C): taruh_di(o, -.45 if i % 2 else .45, (-5 + i * 3.4 + t * (1.2 if i % 2 == 0 else -1.2)) % 14 - 1.5, .02, (0, 0, math.pi / 2 * (1 if i % 2 == 0 else -1)))
        taruh_di(p, .3, -5.6 + .1 * math.sin(t * 9), .02, (0, .04 * math.sin(t * 20), math.pi / 2 + .1 * math.sin(t * 5)))
        for o, u, sd, y in O_: taruh_di(o, sd * (1.35 + .35 * u), y + .5 * math.sin(t * (.5 + u) + u * 9), .08 + .03 * abs(math.sin(t * 6 + u * 9)), (0, 0, u * 6.28))
        U = [T + (5 - TUMBUH[i][1]) * 0 + i * 5 for i in range(len(G_))]
        for o, u in zip(G_, U): e = lps(f, u, u + 10) + gtr(f, u + 6, .14, .6, .16); hilang(o, f < u); o.scale = (1, 1, max(.04, e))
        def as_(i, w): h = TUMBUH[i % len(G_)]; q = (f - U[i % len(G_)]) / 16; return None if q <= 0 or q >= 1 else (h[0] + (w[0] - .5) * 2.6, h[1] - 1.1, .2 + w[2] * .9 + q * .4, (.16 + .22 * w[3]) * math.sin(q * math.pi))
        A.atur(as_)
    return g
@aksi
def antre(s):
    p = pasang(POLISI, 0, 0, 0, .95); D = [(-1.55, .3, .9, 0), (-.55, .1, .95, 1), (.45, .35, .88, 2), (1.35, .05, .92, 3), (-2.4, .9, .9, 2), (2.15, .8, .9, 0)]; O_ = [pasang(OR[(i + n) % 5], 0, 0, 0, z * 1.25) for n, (x, y, z, i) in enumerate(D)]; a = s["f0"] - 4
    def g(f):
        sirene(f); q = lps(f, a + 40, a + 74); taruh_di(p, lerp(6, 1.75, q), -1.75, .02, (0, 0, 3.85 - .6 * (1 - q)))
        for n, (o, (x, y, z, i)) in enumerate(zip(O_, D)): t = a + n * 6; q = jp(f, t, t + 30); sd = -1 if x < 0 else 1; j = abs(math.sin(q * math.pi * 4)) * .3 * (q < 1) + .1 * abs(math.sin(f * .28 + n * 1.3)) * (q >= 1); taruh_di(o, lerp(sd * 6.0, x, q), y - .4 * (1 - q), j, (0, .1 * math.sin(f * .28 + n) * (q >= 1), .5 * sd * (1 - q)))
    return g
@aksi
def tunggu(s):
    pasang(POLISI, 1.75, -1.75, 0, .95, (0, 0, 3.85)); D = [(-1.55, .3, .9, 0), (-.55, .1, .95, 1), (.45, .35, .88, 2), (1.35, .05, .92, 3), (-2.4, .9, .9, 2), (2.15, .8, .9, 0)]; O_ = [pasang(TUA[i], x, y, 0, z * 1.25, (0, 0, .25 * math.sin(x * 5))) for x, y, z, i in D]
    return lambda f: (sirene(f), [setattr(o, "rotation_euler", (0, .06 * math.sin(f * .07 + i), .25 * math.sin(i * 5) + .1 * math.sin(f * .06 + i * 2))) for i, o in enumerate(O_)])
@aksi
def buka(s):
    G_ = [(pasang(daun_gerbang("dg%d" % (q > 0), q), q * 3.42, -9, 0), q) for q in (-1, 1)]; T = kata("gta", 2); r = random.Random(2); O_ = [(pasang(TUA[i % 4] if i < 8 else OR[i % 5], 0, 0, 0, .95), (-2.6 + (i % 6) * 1.04) + r.uniform(-.2, .2), -12.6 - (i // 6) * 1.0 - r.random() * .5, r.random()) for i in range(15)]; C = [pasang(k, 0, 0, 0, .8) for k in (MERAH, PUTIH, KUNING, TEAL)]; p = pasang(POLISI, 0, 0, 0, .95); r2 = random.Random(4); W2 = [(pasang(OR[i % 5], 0, 0, 0, .62), r2.random(), r2.choice((-1, 1)), r2.uniform(-5, 9)) for i in range(16)]
    def g(f):
        sirene(f); q = lps(f, T, T + 26); [taruh_di(o, d * 3.42, -9, 0, (0, 0, -d * 1.75 * q)) for o, d in G_]; t = f / 30
        for i, o in enumerate(C): taruh_di(o, -.45 if i % 2 else .45, (-5 + i * 3.4 + t * (1.2 if i % 2 == 0 else -1.2)) % 14 - 2.5, .02, (0, 0, math.pi / 2 * (1 if i % 2 == 0 else -1)))
        for o, u, sd, y in W2: taruh_di(o, sd * (1.35 + .35 * u), y + .5 * math.sin(t * (.5 + u) + u * 9), .08, (0, 0, u * 6.28))
        for o, x, y, u in O_: h = max(0, f - T - 16 - u * 12); d = h * .115; ny = min(y + d, -3.2 + u * 6); taruh_di(o, lerp(x, (.55 + u * .5) * (1 if x > 0 else -1) * 1.45, jp(d, 0, 5)), ny, .02 + (.28 * abs(math.sin(f * .33 + u * 9)) if h > 0 else .1 * abs(math.sin(f * .3 + u * 9))), (0, 0, math.pi + .2 * math.sin(f * .3 + u * 9)))
        h = max(0, f - T - 34); taruh_di(p, 1.1 - min(.7, h * .02), min(-15.5 + h * .13, -5.4), .02, (0, 0, math.pi / 2 + .06 * math.sin(f * .4)))
    return g
@aksi
def masih(s):
    p = pasang(POLISI, 0, 0, 0, 1.0); pasang(JINGGA, .62, -3.1, .02, 1.0, (0, 0, -1.15)); T = kata("masih", 4) + 3; a = pot_("masih", 1) - 12; r = random.Random(4); W2 = [(pasang(OR[i % 5], 0, 0, 0, .62), r.random(), r.choice((-1, 1)), r.uniform(-1, 9)) for i in range(12)]
    def g(f):
        sirene(f); q = jp(f, a, T); y = lerp(15, -4.4, q); taruh_di(p, -.42, y + min(0, -.05 * max(0, f - T)) + gtr(f, T, .3, .5, .12), .02 + .03 * abs(math.sin(f * .9)), (gtr(f, T, .1), -gtr(f, T, .12), -math.pi / 2 + .05 * math.sin(f * .5)))
        for o, u, sd, y in W2: taruh_di(o, sd * (1.35 + .3 * u), y + .4 * math.sin(f / 30 * (.5 + u) + u * 9), .08 + .1 * abs(math.sin(f * .3 + u * 9)) * (f > T), (0, 0, u * 6.28))
    return g
@aksi
def nyata(s):
    p = pasang(POLISI, 0, 0, 0, 1.4); M = [pasang(k, 0, 0, 0, .85) for k in (MERAH, KUNING, TEAL)]; a, b, c = m0 = (kata("nyata", 1), pot_("nyata", 1), kata("nyata", 5)); A = Asap(10, "#D8D2CA", "debu", 3)
    def g(f):
        sirene(f, f >= c - 4); kl = msk(f, b - 6, b + 10); [taruh_di(o, -1.55 + i * 1.0 - kl * 5, -1.2 - .75 * (i % 2) , .02, (0, gtr(f, a + 4, .1), .5 + .1 * i)) for i, o in enumerate(M)]
        q = lps(f, b - 2, b + 18); taruh_di(p, lerp(4.5, .75, q), -1.5, .02 + abs(gtr(f, c + 4, .12, .8)), (0, gtr(f, b + 12, .08), math.pi + .62)); asap_kap(A, f, p.location.x - .45, -1.75, .5) if f > b else A.atur(lambda i, u: None)
    return g
@aksi
def bosan(s):
    K = [pasang(k, 0, 0, 0, 1.25) for k in (JINGGA, PUTIH, TEAL, KUNING)]; L_ = [pasang(k, 0, 0, 0, 1.25) for k in (MERAH, PUTIH, TEAL, KUNING, MERAH)]; pl = pasang(BAIK, 0, 0, 0, 1.25)
    def g(f):
        sirene(f, False); t = f - s["f0"]
        for i, o in enumerate(K): e = -3.6 - i * 2.35; taruh_di(o, .85, e - 5 * (1 - lps(t, i * 5, 26 + i * 5)), .01, (0, 0, math.pi / 2))
        for i, o in enumerate(L_): taruh_di(o, (-9 + i * 4.2 + t * .05 + 9) % 21 - 9, -.85, .01, (0, 0, 0))
        taruh_di(pl, -.85, 5.5 - t * .03, .01, (0, 0, -math.pi / 2))
    return g
@aksi
def batal(s):
    bx = benda_("ktk", lambda: (balok(0, 0, 0, 1.9, 1.3, .06, mat("kardus0", "#C99A62", .85, noda=.3), .01), [balok(q * .95, 0, 0, .05, 1.3, .8, mat("kardus0", "#C99A62"), .01) for q in (-1, 1)], [balok(0, q * .65, 0, 1.9, .05, .8, mat("kardus0", "#C99A62"), .01) for q in (-1, 1)], tulis("GAME", 0, -.69, .42, .5, mat("hitamt", "#2B1F3A", .6), (math.pi / 2, 0, 0), .006)))
    I_ = simpul(); isi(bx, I_); [isi(k, I_, x, y, z, u, r_) for k, x, y, z, u, r_ in ((BAIK, -.35, .1, .5, .85, (.2, -.5, .4)), (JINGGA, .4, -.1, .55, .8, (-.2, .6, 2.4)), (MERAH, .1, .3, .75, .7, (.3, .2, 1.2)))]; t_ = pasang(TONG, .8, -1.2, 0, 1.1); a = s["f0"]
    def g(f): sirene(f, False); q = lps(f, a, a + 16); taruh_di(I_, lerp(-3.4, -.1, q), -1.2, 1.44 + .02 * math.sin(f), (0, .12 + .26 * hl(f, a + 14, a + 24) + .13 * math.sin((f - a) * .42) * (f > a + 14), 0))
    return g
@aksi
def salah(s):
    J = pasang(JINGGA, 0, 0, 0, 1.25); P = [pasang(POLISI, 0, 0, 0, 1.25) for _ in range(3)]; mal = pasang(KUNING, 0, 0, 0, 1.25); E, L_, T = kata("salah", 2), kata("salah", 4), kata("salah", 8) + 3; r = random.Random(1); A = Asap(14, "#E8E2DA", "debu", 4)
    def g(f):
        n = f - E; er = 0 <= n < 34; sirene(f, f >= E); q = random.Random(f // 2); jx, jy = ((q.uniform(-.35, .35), q.uniform(-.35, .35)) if er else (0, 0))
        k = msk(f, L_ + 6, T); d = max(0, f - T)
        taruh_di(P[0], lerp(-3.6, -1.2, k) + jx + gtr(f, T, .2, .5), lerp(-.85, -2.6, k) + jy, .01, (0, 0, -.65 * hl(k) + (q.uniform(-.8, .8) if er else 0))); hilang(P[0], er and q.random() < .18)
        taruh_di(mal, 2.0 + max(0, f - L_) * .16 - 3.4 * (1 - jp(f, s["f0"], L_)), .85 - 1.7, .01, (0, 0, .06 * math.sin(f * .5))); taruh_di(J, .85 + min(1.5, d * .16) * (1 - math.exp(-d * .1)), -3.7 - .3 * math.sin(min(d, 20) * .08), .01 + abs(gtr(f, T, .4, .4, .15)), (gtr(f, T, .3, .4), 0, math.pi / 2 - .9 * lps(d, 0, 16)))
        for i, (x0, y0, x1, y1, a) in enumerate(((.85, 9, 1.15, -1.6, -math.pi / 2), (.7, -13, 1.35, -5.9, math.pi / 2))): t = T + 7 + i * 7; w = msk(f, t - 26, t); taruh_di(P[i + 1], lerp(x0, x1, w), lerp(y0, y1, w) + gtr(f, t, .2, .5) * (-1 if i else 1), .01, (0, 0, a + .12 * math.sin(f * .4)))
        A.atur(lambda i, u: None if d <= 0 or d > 24 else (.4 + (u[0] - .5) * 3.4 * (.4 + d / 24), -3.4 + (u[1] - .5) * 3.4 * (.4 + d / 24), .5 + u[2] * .7, (.25 + .3 * u[3]) * math.sin(jp(d, 0, 24) * math.pi)))
    return g
@aksi
def biar(s):
    O_ = [(pasang(OR[i % 5], 0, 0, 0, 1.15 + .1 * (i % 2)), -2.2 + (i % 5) * 1.0 + .5 * (i // 5), -.2 - (i // 5) * 1.0, i * .9) for i in range(8)]; y = 1.915; W1 = [mat("tvj", "#FF7A1E", .5, pancar=1.3), mat("tvp", "#F4F5F7", .5, pancar=1.3), mat("tvh", "#15131F", .5)]
    J = balok(0, 0, 0, .3, .02, .17, W1[0], .02); P = [balok(0, 0, 0, .3, .022, .17, W1[2], .02) for _ in range(3)]; Q = [balok(0, 0, 0, .1, .026, .1, W1[1], .0) for _ in range(3)]; Z = [balok(0, 0, 0, .06, .03, .06, mat(n), .0) for n in ("sirb", "sirm", "sirb")]
    def lt(t):  # keliling blok tengah di layar
        a, b = .62, .72; K = 4 * (a + b); u = (t % 1) * K; cz = 2.93
        if u < 2 * a: return -a + u, cz - b
        if u < 2 * a + 2 * b: return a, cz - b + (u - 2 * a)
        if u < 4 * a + 2 * b: return a - (u - 2 * a - 2 * b), cz + b
        return -a, cz + b - (u - 4 * a - 2 * b)
    def g(f):
        sirene(f); t = f * .012; x, z = lt(t); taruh_di(J, x, y, z - .08)
        for i in range(3): x, z = lt(t - .075 - i * .07 + .02 * math.sin(f * .3)); taruh_di(P[i], x, y, z - .08); taruh_di(Q[i], x, y - .002, z - .045); taruh_di(Z[i], x, y - .005, z - .03)
        for o, x, yy, u in O_: taruh_di(o, x, yy, .32 * abs(math.sin(f * .27 + u)), (0, .12 * math.sin(f * .27 + u), math.pi + .5 * math.sin(u * 5) + (math.pi if False else 0)))
    return g
@aksi
def mau(s):
    pasang(BAIK, -1.75, -.4, .02, 1.35, (0, 0, -math.pi / 2 + .7)); pasang(JINGGA, 1.95, -2.1, .02, 1.35, (0, 0, -math.pi / 2 - .75)); k = [benda_("pn1", lambda: papan_nama("JADI POLISI", 0, 0, 2.05, 2.5, .62, "#1F4FC4", "#FFFFFF", .36)), benda_("pn2", lambda: papan_nama("JADI BURONAN", 0, 0, 2.05, 2.7, .62, "#FF7A1E", "#10143A", .34))]; N = [pasang(k[0], -1.75, 1.3, 0), pasang(k[1], 1.75, 1.3, 0)]; T = pot_("mau", 1); O_ = [pasang(OR[i % 5], 0, 0, 0, 1.0) for i in range(9)]
    def g(f):
        sirene(f, False); hilang(N[1], f < T - 14); taruh_di(N[1], 1.75, 1.3, 4 * pantul(f, T - 14, T - 2))
        for i, o in enumerate(O_): t = T - 8 + i * 2.5; q = lps(f, t, t + 22); taruh_di(o, lerp(-4.5 if i % 2 else 5.5, .45 + (i % 5) * .62, q), -1.2 - .75 * (i // 5) - (0 if i % 2 else .2), .3 * abs(math.sin(q * 12)) * (q < .97) + .12 * abs(math.sin(f * .3 + i)) * (q >= .97), (0, 0, 2.6 * q)); hilang(o, f < t)
    return g
def jarak_x(f): return 26 * (.88 * hl(f, kata("jarak", 3) - 4, kata("jarak", 9) + 4) + .12 * jp(f, kata("jarak", 3) - 4, kata("jarak", 9) + 4))
@aksi
def jarak(s):
    o = pasang(JINGGA, 0, 0, 0, 1.45); p = pasang(POLISI, 0, 0, 0, 1.35)
    def g(f): sirene(f); x = jarak_x(f); d = jarak_x(f + 1) - jarak_x(f - 1); taruh_di(o, x - .1, -1.0, .035 + .03 * abs(math.sin(f * .9)) * min(1, d * 3), (0, -.03 * min(1, d), 0)); taruh_di(p, x - 2.6 + .25 * math.sin(f * .11) - .4 * min(1, d * 2), -.4, .035 + .03 * abs(math.sin(f * .8)), (0, 0, .03 * math.sin(f * .3)))
    return g
@aksi
def jual(s):
    p = pasang(POLISI, 0, 0, 0, 1.15); r = random.Random(8); T = kata("jual", 4) - 6; N = 330; K = []
    for i in range(N):
        a = r.uniform(0, 6.283); lv = i / N; R_ = 1.75 * math.sqrt(r.random()) * (1 - .72 * lv); K.append((pasang(KOIN, 0, 0, 0, .85), R_ * math.cos(a), -3.2 + R_ * .8 * math.sin(a), .05 + max(0, 2.0 * lv * (1 - R_ / 2.1)), T + int(lv * 92) + r.randint(0, 4), r.uniform(-.6, .6), r.uniform(-.6, .6)))
    def g(f):
        sirene(f); taruh_di(p, 0, -3.3, .02 + 1.5 * hl(f, T + 10, T + 92), (gtr(f, T, .04), 0, -math.pi / 2 - .5))
        for o, x, y, z, t, a, b in K: q = jp(f, t - 14, t); hilang(o, f < t - 14); taruh_di(o, x, y, z + 7 * (1 - q * q) * (q < 1), (a + (1 - q) * 6, b + (1 - q) * 4, 0))
    return g
@aksi
def akhir(s):
    p = pasang(POLISI, 0, 0, 0, 1.38); A = Asap(12, "#D8D2CA", "debu", 3); T = kata("akhir", 9) + 10
    def g(f):
        sirene(f, f > T - 26 or f % 40 < 12); d = f - T; k = msk(f, T - 7, T); b = 0
        if d >= 0: q = (d % 26) / 26; k = 1 - hl(q, .0, .5) if q < .5 else msk(q, .6, 1)
        taruh_di(p, 1.2 - .4 * k, -1.75 + .16 * k, .02 + .02 * abs(math.sin(f * .7)) * (f > T - 26), (0, 0, math.pi + .62)); asap_kap(A, f, p.location.x - .45, -2.05, .5)
    return g
