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
def mobil(nama, cat, atap, polisi=False):
    """mobil mainan kaleng, depan = +x, panjang 1.55; lampu depan = mata"""
    k = kumpul(nama); c = mat("cat" + nama, cat, .28, noda=.22, skala=5, tonjol=.05); a = mat("atap" + nama, atap, .3, noda=.2, skala=5); kc = licin("kacamobil", "#22324F", .06); bn = mat("banm", "#1D1F26", .8, noda=.2); pr = mat("krom", "#D8DCE2", .22, .8, noda=.1); pt_ = licin("putihmata", "#FFFFFF", .2); ht = licin("hitammata", "#15131F", .15)
    balok(0, 0, .2, 1.55, .8, .36, c, .13); balok(-.08, 0, .52, .86, .7, .36, a, .13); balok(-.08, 0, .6, .7, .72, .2, kc, .05); balok(-.08, 0, .6, .88, .56, .2, kc, .05)
    for x in (-.48, .48):
        for y in (-.4, .4): o = putar(x, y + .08, .2, [(.001, 0), (.2, 0), (.215, .03), (.215, .13), (.2, .16), (.001, .16)], bn, 28); o.rotation_euler.x = math.pi / 2; o = putar(x, y + (.09 if y > 0 else -.07), .2, [(.001, 0), (.11, 0), (.11, .02), (.001, .03)], pr, 20); o.rotation_euler.x = -math.pi / 2 if y > 0 else math.pi / 2
    for x in (-.78, .78): balok(x, 0, .2, .1, .74, .1, pr, .04)
    for y in (-.24, .24): bola(.735, y, .47, .165, ht, 24); bola(.765, y, .47, .15, pt_, 24); bola(.885, y * .94, .46, .06, ht, 16)
    if polisi:
        bi = mat("birupol", "#1F4FC4", .3, noda=.2); balok(0, 0, .3, 1.57, .815, .1, bi, .04); balok(-.08, 0, .88, .16, .52, .06, pr, .02)
        for y, w, n in ((-.14, "#FF2A2A", "sirm"), (.14, "#2A6BFF", "sirb")): balok(-.08, y, .92, .15, .22, .13, mat(n, w, .2, pancar=2.2), .05)
        # rusak: alis galak, plester, bemper miring, kap penyok
        for y in (-.24, .24): o = balok(.84, y, .6, .1, .3, .06, ht, .02); o.rotation_euler.x = .42 if y > 0 else -.42
        for r_ in (.7, -.7): o = balok(.3, -.415, .4, .3, .02, .09, mat("plester", "#F2C79A", .7), .02); o.rotation_euler.y = r_
        o = balok(.86, .06, .1, .07, .8, .09, pr, .03); o.rotation_euler.x = .2
    selesai(k); return k
POLISI = mobil("polisi", "#F4F1E8", "#F4F1E8", True); MERAH = mobil("merah", "#E8432E", "#E8432E"); KUNING = mobil("kuning", "#F5BE35", "#F5BE35"); HIJAU = mobil("hijaum", "#3FA66B", "#3FA66B")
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
# ---------- adegan ----------
@aksi
def lantai(s):
    p = pasang(POLISI, 0, 0, 0, .92); A = Asap(10, "#EDE4D6", "debu", 3)
    def g(f): q = (f % 26) / 26; m_ = lps(q, 0, .5) if q < .5 else 1 - hl(q, .5, 1); taruh_di(p, 1.0 - .4 * m_, -1.75 + .16 * m_, .02 + .05 * abs(math.sin(f * .9)) * (q < .55), (0, -.05 * (q > .42) * (q < .6), math.pi + .75)); A.atur(lambda i, u: (1.5 + u[0] * .5 + .2 * q, -1.1 + (u[1] - .5) * .5, .06 + .1 * u[2], .12 * u[3] * (1 - q)))
    return g
@aksi
def kampung(s):
    p = pasang(POLISI, 0, 0, 0, .62); C = [pasang(k, 0, 0, 0, .6) for k in (MERAH, KUNING, HIJAU)]; r = random.Random(4); O_ = [(pasang(OR[i % 5], 0, 0, 0, .62), r.random(), r.choice((-1, 1)), r.uniform(-7, 9)) for i in range(26)]
    def g(f):
        t = f / 30
        for i, o in enumerate(C): taruh_di(o, -.45 if i % 2 else .45, (-5 + i * 4.3 + t * (1.2 if i % 2 == 0 else -1.2)) % 14 - 1.5, .02, (0, 0, math.pi / 2 * (1 if i % 2 == 0 else -1)))
        taruh_di(p, .3, -5.6 + .1 * math.sin(t * 9), .02, (0, .04 * math.sin(t * 20), math.pi / 2 + .1 * math.sin(t * 5)))
        for o, u, sd, y in O_: taruh_di(o, sd * (1.35 + .35 * u), y + .5 * math.sin(t * (.5 + u) + u * 9), .08 + .03 * abs(math.sin(t * 6 + u * 9)), (0, 0, u * 6.28))
    return g
@aksi
def tunggu(s):
    pasang(POLISI, 1.75, -1.7, 0, .72, (0, 0, 3.9)); D = [(-1.55, .3, .9, 0), (-.55, .1, .95, 1), (.45, .35, .88, 2), (1.35, .05, .92, 3), (-2.4, .9, .9, 2), (2.15, .8, .9, 0)]; O_ = [pasang(TUA[i], x, y, 0, z * 1.25, (0, 0, .25 * math.sin(x * 5))) for x, y, z, i in D]
    return lambda f: [setattr(o, "rotation_euler", (0, .03 * math.sin(f * .05 + i), .25 * math.sin(i * 5) + .06 * math.sin(f * .04 + i * 2))) for i, o in enumerate(O_)]
