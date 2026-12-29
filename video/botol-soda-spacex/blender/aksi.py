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
def varian(k, nama, ganti):
    n = kumpul(nama)
    for o in k.objects:
        c = o.copy(); c.data = o.data.copy()
        for i, m in enumerate(c.data.materials):
            if m and m.name in ganti: c.data.materials[i] = ganti[m.name]
        n.objects.link(c)
    selesai(n); return n
gs = licin("gosong", "#1D1714", .9); gs2 = licin("gosong2", "#3B2A1C", .9)
POTG = varian(POT, "potgosong", {"hijau0": gs2, "hijau1": gs, "hijau2": gs, "terakota": mat("terakotag", "#6E3A26", .85, noda=.6, skala=5, tonjol=.2)})
class Tabung:
    """tabung lengkap: badan + (pot) + (kaki) + (api). Titik 0 = ujung corong"""
    def __init__(s, sk, pot=None, kaki=False, api_=True, gemuk=1.4):
        s.sk = sk; s.a = simpul(); s.a.scale = (sk * gemuk, sk * gemuk, sk); s.t = isi(TABUNG, s.a); s.p = isi(pot, s.a, 0, 0, 14.75, (2.0, 2.0, 2.9)) if pot else None; s.k = []
        if kaki:
            for i in range(4): e = simpul(s.a); e.rotation_euler.z = i * math.pi / 2 + .785; s.k.append(isi(KAKI, e, 1.02, 0, 1.35))
        s.api = isi(APIK, s.a, 0, 0, .05) if api_ else None
        s.l = lampu("POINT", 0, 0, 0, 0, "#FF8A3A", .5 * sk ** .5) if api_ else None
    def atur(s, x, y, z, miring=0., putar_=0., kaki=None, api_=0., f=0, rol=0.):
        s.a.location = (x, y, z); s.a.rotation_euler = (rol, miring, putar_)
        if kaki is not None:
            for k in s.k: k.rotation_euler.y = .02 + 2.18 * kaki
        if s.api:
            s.api.hide_render = api_ < .02; g = 1 + .1 * math.sin(f * 2.3) + .07 * math.sin(f * 3.9 + 1); s.api.scale = (.94 + .06 * math.sin(f * 1.7), .94 + .06 * math.cos(f * 1.9), max(.02, api_ * g)); s.l.data.energy = 900 * s.sk ** 2 * api_ * g; s.l.location = (x, y - .4 * s.sk, z - 1.5 * s.sk)
def jatuhan(n, benih): r = np.random.default_rng(benih); return r.random((n, 8))
def cipratan(b, u, f, f0, X, Y, tinggi, lebar, r0=.05, r1=.16, dasar=0., lama=None):
    """air menyembur dari permukaan lalu jatuh lagi"""
    t = (f - f0) / 30 - u[:, 0] * .22; a = u[:, 1] * 6.283; vz = tinggi * (.35 + .65 * u[:, 2]); g = 2 * tinggi; h = vz * 1.9 * t - g * t * t * .95; d = lebar * (.15 + .85 * u[:, 3]) * np.clip(t, 0, 3) * .9 + .3
    r = (r0 + (r1 - r0) * u[:, 4] ** 2) * ((t > 0) & (h > -.2)); b.atur(np.stack([X + np.cos(a) * d, Y + np.sin(a) * d, dasar + h], 1), r)

AKSI = {}
def aksi(fn): AKSI[fn.__name__] = fn; return fn
# ---------- bagian 1 ----------
def _busa():
    return licin("busa", "#FFE2B8", .25, .5), licin("busa2", "#FF9A3C", .15, .35)
@aksi
def kocok(s):
    b = simpul(); bo = isi(BOTOL, b); po = isi(POT, b, 0, 0, 1.29); ro = isi(ROKET, b); fz = Butir(120, _busa()[1]); u = jatuhan(120, 2); X, Y = .42, -1.35
    def g(f):
        ik = kata("soda", 5); ko = pot_("soda", 1); jd = f >= ik; hilang(bo, jd); hilang(po, jd); hilang(ro, not jd); po.location.z = 1.29 + 1.5 * pantul(f, max(0, ik - 20), ik)
        q = jp(f, ko - 3, ko + 5) * (1 - .0 * jp(f, s["f1"] - 6, s["f1"])); z = .34 * hl(f, ko - 6, ko + 2) + .16 * q * math.sin(f * 1.9); b.scale = (1 + gtr(f, ik, .06), 1 + gtr(f, ik, .06), 1 - gtr(f, ik, .08))
        taruh_di(b, X + .05 * q * math.sin(f * 1.35), Y, .06 + z, (0, .1 + .16 * q * math.sin(f * 1.9 + .6), -.25))
        t = (f - ko) / 30 - u[:, 0] * 1.2; a = u[:, 1] * 6.283; h = .3 + 1.2 * u[:, 2] * t - 2.6 * t * t; fz.atur(np.stack([X + np.cos(a) * t * (.3 + u[:, 3] * .8), Y + np.sin(a) * t * .6, np.maximum(.03, h)], 1), (.012 + .03 * u[:, 4]) * (t > 0) * (t < .9))
    return g
def semburan(n, benih):
    m1, m2 = _busa(); return Butir(n, m1), Butir(n // 2, m2), jatuhan(n, benih), jatuhan(n // 2, benih + 1)
def alir(S_, f, X, Y, Z, miring, kuat, mulai):
    """aliran busa dari corong ke tanah + gundukan"""
    for b, u, r in ((S_[0], S_[2], .055), (S_[1], S_[3], .05)):
        n = len(u); batas = int(n * .5); t = np.zeros(n); lahir = u[:, 0]; ph = (lahir + f / 30 * 2.6) % 1; a = u[:, 1] * 6.283; g = (.03 + .3 * ph ** 1.5) * u[:, 2] ** .5; P = np.stack([X - math.sin(miring) * Z * .9 * ph + np.cos(a) * g, Y + np.sin(a) * g, Z * (1 - ph) + .04], 1); R = r * (.35 + .8 * ph) * (.4 + .8 * u[:, 3]) * (u[:, 4] < kuat)
        tu = np.clip((f - mulai) / 26, 0, 1); gd = (.15 + 1.1 * tu) * u[batas:, 2] ** .6; cx = X - math.sin(miring) * Z * .9; P[batas:, 0] = cx + np.cos(a[batas:]) * gd; P[batas:, 1] = Y + np.sin(a[batas:]) * gd; P[batas:, 2] = .02 + np.maximum(0, .42 * tu - gd * .34) * u[batas:, 5]; R[batas:] = (.035 + .065 * u[batas:, 3]) * (u[batas:, 4] < tu * 1.2)
        lp = u[:, 6] < .12; t2 = (u[:, 7] + f / 30 * 1.3) % 1; P[lp, 0] = cx + np.cos(a[lp]) * (.4 + 1.5 * t2[lp]); P[lp, 1] = Y + np.sin(a[lp]) * (.4 + 1.5 * t2[lp]); P[lp, 2] = .05 + 3 * t2[lp] * (1 - t2[lp]) * u[lp, 3]; R[lp] = .035 * (.4 + u[lp, 3]) * kuat; b.atur(P, R)
@aksi
def soda(s):
    ro = pasang(ROKET, 0, 0, 0, 1.12); S_ = semburan(2600, 21); X, Y, T = .3, -.9, .15
    def g(f):
        q = f - s["f0"]; n = s["f1"] - s["f0"]; z = .22 - .1 * math.sin(jp(q, 0, 5) * 3.14) + 1.46 * lps(q, 4, n * .72) + .5 * msk(q, n * .6, n); taruh_di(ro, X + .02 * math.sin(f * 1.7), Y, z, (0, T + .02 * math.sin(f * 1.3), -.25 + q * .012)); alir(S_, f, X, Y, z, T, jp(q, 2, 7), s["f0"] + 3)
    return g
@aksi
def habis(s):
    b = simpul(); ro = isi(ROKET, b, 0, 0, -.9, 1.0); S_ = semburan(500, 31); te = Butir(60, _busa()[1]); u = jatuhan(60, 5); ff = pot_("habis", 1) + 2; ld = s["f1"] - 26
    def g(f):
        ht = kata("habis", 2) + 4; k = 1 - jp(f, s["f0"], ht); j = msk(f, ff, ld); z = 5.3 + .35 * math.sin(jp(f, s["f0"], ff) * 3.14) - 3.35 * j; x = lerp(.3, -.55, hl(f, ff, ld)); r = .1 + gtr(f, ht, .12, 1.1, .07) + 6.283 * hl(f, ff - 4, ld) * 1.
        z += gtr(f, ld, -.16, .55, .16); taruh_di(b, x, -1.45, z, (0, r, -.2)); X, Z = x - math.sin(.1) * .9, z - .9
        p = (u[:, 0] + f / 30 * 1.5) % 1; te.atur(np.stack([X + (u[:, 1] - .5) * .5 * p, -1.45 + (u[:, 2] - .5) * .3, Z - 3.6 * p ** 1.5], 1), (.02 + .05 * u[:, 3]) * (u[:, 4] < k * 1.1) * (f < ff + 6))
        for q, w in ((S_[0], S_[2]), (S_[1], S_[3])): ph = (w[:, 0] + f / 30 * 2.6) % 1; a = w[:, 1] * 6.283; d = (.03 + .4 * ph) * w[:, 2] ** .5; q.atur(np.stack([X + np.cos(a) * d, -1.45 + np.sin(a) * d, Z - 4.4 * ph * max(.25, k)], 1), (.05 * (.4 + ph)) * (w[:, 4] < k ** 2) * (f < ff))
    return g
def rakit(s, urut, sk=.27, pot=POT, x=0., y=1.):
    """mesin → badan → pot jatuh menumpuk; urut = frame tiap benturan"""
    M, Bd, Pt = pasang(MESIN, x, y, 0, sk), pasang(BADAN, x, y, 0, sk, (0, 0, .4)), pasang(pot, x, y, 0, sk * 2.3); db = Asap(26, "#D8CFC2", "debu", 3); al = .32
    balok(x, y, 0, 1.5, 1.5, al, mat("palet", "#8E5F38", .7, noda=.35, skala=4), .03)
    def g(f):
        for o, dz, h, k in ((M, 0, 5.5, 0), (Bd, 0, 6, 1), (Pt, 14.75 * sk, 3.2, 2)): z = pantul(f, urut[k] - 15, urut[k] + 9); g_ = gtr(f, urut[k] - 2, .05, .8, .15); o.location.z = al + dz + h * z; kk, kw = (sk * 2.9, sk * 2.8) if o is Pt else (sk, sk * 1.4); o.scale = (kw * (1 + g_), kw * (1 + g_), kk * (1 - g_))
        db.atur(lambda i, u: (lambda t, a: None if t < 0 or t > 1 else (x + math.cos(a) * (.5 + 1.5 * t ** .5), y + math.sin(a) * (.5 + 1.2 * t ** .5), al * .4 + .25 * t, .3 * math.sin(t * 3.14) * (.5 + u[1])))((f - urut[i % 2] + 3) / 20, u[0] * 6.283))
    return g
@aksi
def tabung(s): n = s["f0"]; return rakit(s, (n + 20, kata("tabung", 4) + 2, kata("tabung", -1) + 12))
@aksi
def sisa(s):
    sk, x, y, al = .27, 0., 1., .32; r = np.random.default_rng(9); L_ = []; balok(x, y, 0, 1.5, 1.5, al, mat("palet", "#8E5F38", .7, noda=.35, skala=4), .03)
    M, Bd = pasang(MESIN, x, y, al, sk), pasang(BADAN, x, y, al, sk, (0, 0, .4)); Pt = pasang(POTG, x, y, 0, sk * 2.8); M.scale = (sk * 1.4, sk * 1.4, sk); bn = [mat("terakota"), mat("bajat"), mat("jingga"), mat("tambal2"), mat("gelap")]
    for i in range(26): m = bn[i % 5]; o = balok(0, 0, 0, .34, .06, .26, m, .02) if i % 3 else putar(0, 0, 0, [(.13, 0), (.13, .07), (.07, .07), (.07, 0)], m, 6 if i % 2 else 20); L_.append((o, r.random(6)))
    n0, n1 = s["f0"] + 6, kata("sisa", 7)
    def g(f):
        kM = pantul(f, n0, n0 + 24); M.location.z = al + 5 * kM; q = lps(f, n0 + 22, n1); Bd.location.z = al; Bd.scale = (sk * 1.4, sk * 1.4, max(.001, sk * q)); Bd.location.z = al + 1.75 * sk * (1 - q); hilang(Bd, f < n0 + 22); Pt.location.z = al + 14.75 * sk + 3 * pantul(f, n1 + 4, n1 + 28)
        for i, (o, u) in enumerate(L_):
            t0 = n0 + 14 + i * (n1 - n0 - 26) / 26; t = jp(f, t0, t0 + 20); a = u[0] * 6.283; h = al + sk * (2 + 11.5 * i / 26); e = t * t * (3 - 2 * t); s0 = (math.cos(a) * 4.2, y - 1.5 + math.sin(a) * 2.5, .3 + u[1] * 1.2); e1 = (x + math.cos(a) * sk * 1.4, y + math.sin(a) * sk * 1.4, h)
            o.location = (lerp(s0[0], e1[0], e), lerp(s0[1], e1[1], e), lerp(s0[2], e1[2], e) + 1.8 * math.sin(e * 3.14)); o.rotation_euler = (t * 9 * u[2], t * 8 * u[3], t * 7); hilang(o, t <= 0 or t >= 1)
    return g
@aksi
def bocor(s):
    T = Tabung(.36, POT); G = Tabung(.36, POTG); fb = kata("bocor", 5); ft = kata("bocor", -1); jl = Asap(40, "#6A5F66", "hitam", 4); jp_ = Asap(26, "#FFFFFF", "uap", 6); bb = Butir(90, licin("bensin", "#E9B04A", .1, .2)); u = jatuhan(90, 7)
    pa = isi(APIK, simpul(), 0, 0, 0, .5); pb = isi(APIK, simpul(), 0, 0, 0, .34); li = lampu("POINT", 0, -1, 2, 0, "#FF7A2A", .3)
    def g(f):
        k = jp(f, fb, ft); w = .05 + .09 * k; x = .16 * math.sin(f * .16) + .05 * k * math.sin(f * 1.7); z = .35 + .3 * math.sin(f * .1) + 1.4 * (1 - lps(f, s["f0"], s["f0"] + 22)) * -1; r = .1 + w * math.sin(f * .21); gos = f >= ft + 6
        for o, y in ((T, gos), (G, not gos)): o.atur(x, 0, z if not y else -500, r, f * .012, None, 1.1, f)
        A = lambda h, d=0: (x + math.sin(r) * h * .36 + d, -.36, z + math.cos(r) * h * .36); S1, S2 = A(6.4, .28), A(10.5, -.2); kb = lps(f, ft, ft + 10); pa.location = S1; pa.rotation_euler = (.5, -1.15, 0); pa.scale = (.6 * kb + .001, .6 * kb + .001, (.55 + .1 * math.sin(f * 2.1)) * kb + .001); pb.location = S2; pb.rotation_euler = (.4, .95, 0); pb.scale = (.42 * kb + .001,) * 2 + ((.4 + .08 * math.sin(f * 2.7)) * kb + .001,); hilang(pa, kb <= 0); hilang(pb, kb <= 0); li.data.energy = 260 * kb * (1 + .2 * math.sin(f * 2)); li.location = (S1[0], -1.4, S1[2])
        t = (u[:, 0] + f / 30 * 1.7) % 1; bb.atur(np.stack([S1[0] + t * (.9 + u[:, 1]) * .9, -.36 - t * u[:, 2] * .8, S1[2] + .3 * t - 3.2 * t * t], 1), (.018 + .04 * u[:, 3]) * (u[:, 4] < jp(f, fb, fb + 8)))
        jl.atur(lambda i, v: (lambda t: (S1[0] + .3 + t * (1.2 + 1.8 * v[1]) + .25 * math.sin(t * 7 + v[3] * 6), .3 + v[2] * 1.4 * t, S1[2] - (4.2 + 1.8 * v[4]) * t, (.12 + .95 * t) * (.45 + .75 * v[5]) * (1 - hl(t, .7, 1))) if f > ft + t * 24 else None)(((v[0] + f / 30 * .8) % 1)))
        jp_.atur(lambda i, v: (lambda t: (x - math.sin(r) * .4 + (v[1] - .5) * 1.2 * t, .3 + v[2] * .4, z - 1.3 - 4.5 * t, .15 + .8 * t))(((v[0] + f / 30 * .9) % 1)))
    return g
CELENGAN = kumpul("celengan"); pk = licin("merahjambu", "#F58FB0", .35, .2); kpk = bola(0, 0, .42, .38, pk, 40); kpk.scale = (1.22, .95, 1)
for a in (-1, 1): [putar(b * .24, a * .17, 0, [(.08, 0), (.09, .2)], pk, 16) for b in (-1, 1)]; o = putar(-.33, a * .17, .7, [(.09, 0), (.001, .18)], pk, 12); bola(-.41, a * .14, .52, .035, licin("mata", "#2B1F3A", .2), 14)
o = putar(-.44, 0, .42, [(.13, 0), (.13, .1), (.1, .12), (.001, .12)], licin("moncong", "#E8719A", .4, .2), 24); o.rotation_euler.y = -math.pi / 2; balok(.02, 0, .785, .22, .035, .02, licin("mata", "#2B1F3A", .2), 0); selesai(CELENGAN)
KOIN = kumpul("koin"); em = mat("emask2", "#F5BE35", .25, .7, noda=.05); putar(0, 0, 0, [(.13, 0), (.145, .008), (.145, .03), (.13, .038), (.118, .03), (.001, .03)], em, 32); mesh("bint", [(math.cos(i * .628 + 1.57) * (.085 if i % 2 == 0 else .038), math.sin(i * .628 + 1.57) * (.085 if i % 2 == 0 else .038), .034) for i in range(10)], [tuple(range(10))], mat("emask3", "#FFE58A", .3, .5)).modifiers.new("t", "SOLIDIFY").thickness = .012; selesai(KOIN)
@aksi
def uang(s):
    T = Tabung(.27, POT, api_=False); T.atur(-1.05, 2.2, .32, 0, .4); balok(-1.05, 2.2, 0, 1.5, 1.5, .32, mat("palet", "#8E5F38", .7, noda=.35, skala=4), .03); balok(.8, -1.3, 0, 1.5, .95, .72, mat("peti", "#B07A45", .7, noda=.3, skala=3, tonjol=.15), .03)
    pasang(CELENGAN, 1.12, -1.2, .72, .78, (0, 0, .5)); K_ = [pasang(KOIN, .48, -1.42, .72, 1.05, (0, 0, i)) for i in range(9)]; a0, a1 = s["f0"] + 34, kata("uang", 6)
    def g(f):
        for i, o in enumerate(K_):
            t0 = a1 - i * (a1 - a0) / 8; t = jp(f, t0, t0 + 13) if i else 0; o.location = (.48 + .006 * math.sin(i * 5) - 1.5 * t, -1.42 + 2.2 * t, .72 + i * .042 + 1.9 * t * (1.25 - t) + (gtr(f, a1 + 14, .1, .5, .12) if i == 0 else 0) ** 2 * 4); o.rotation_euler = (t * 14, t * 5, i); hilang(o, t >= 1)
    return g
def kepulan_tanah(A, f, f0, X, Y, lebar, besar, laju=1., dasar=0., tahan=99):
    """asap menggulung ke samping di atas tanah sejak frame f0"""
    def fn(i, u):
        t = (f - f0 - u[0] * 26) / 30 * laju
        if t <= 0: return None
        if t > tahan: return None
        a = u[1] * 6.283; d = lebar * (.12 + .88 * u[2] ** .6) * (1 - math.exp(-t * 1.9)); r = besar * (.45 + .75 * u[3]) * (1 - math.exp(-t * 3.2)); return (X + math.cos(a) * d * 1.25, Y + math.sin(a) * d * .8, dasar + r * .35 + .25 * t * besar * u[4], r)
    A.atur(fn)
@aksi
def api(s):
    T = Tabung(.5, POT); A = Asap(70, "#F4EDE6", "asp", 2); f1 = kata("nyala", 1)
    def g(f): k = lps(f, f1, f1 + 5); T.atur(.05 * k * math.sin(f * 2.1), 4, .75 + 6.5 * msk(f, f1 + 13, s["f1"] + 9), .008 * k * math.sin(f * 1.6), .3, None, k * 1.15, f); kepulan_tanah(A, f, f1 + 1, 0, 4, 5.2, .95, 1.5, .06)
    for a in (-1, 1): balok(a * .75, 4, .06, .3, 1.3, .75, mat("gelap"), .03)
    return g
@aksi
def nyala(s):
    P = pasang(POT, 0, 0, 0, 1.5); C = simpul(); P.parent = C; P.location = (0, 0, -.75); T = Tabung(.6, api_=False); tb = Butir(60, tn, 1); u = jatuhan(60, 9); te = Butir(24, licin("tetes", "#BFE6FF", .05, 0, .55), 3); v = jatuhan(24, 8); dn = [helai((0, 0, 0), .8, .3, .2, .05, hj[1]), helai((0, 0, 0), 3.6, 1., .16, .04, hj[0])]; rg = np.random.default_rng(4); G1, G2 = rg.normal(size=(60, 3)), rg.normal(size=(24, 3))
    def g(f):
        t = (f - s["f0"]) / 30; q = lps(f, s["f0"], s["f0"] + 30); C.location = (.1 + .03 * math.sin(t * 1.1), 0, .42 + .05 * math.sin(t * .9) - .9 * (1 - q)); C.rotation_euler = (.32 - .1 * math.sin(t * .5), .42 + .12 * t - .3, .3 + .22 * t); T.atur(3.0 + 1.1 * t, 21 + 5 * t, 4.6 + .5 * t, .5 - .95 - .28 * t, .3 + .3 * t, rol=.5 + .2 * t)
        d = 1 + .13 * t; tb.atur(np.stack([.25 + G1[:, 0] * .5 * d, -.1 + G1[:, 1] * .4 * d, .6 + G1[:, 2] * .6 * d - .5 * (1 - q)], 1), np.array([.008, .012, .02, .035])[(u[:, 0] * 4).astype(int)]); te.atur(np.stack([-.1 + G2[:, 0] * .75 * d, -.3 + G2[:, 1] * .5, .3 + G2[:, 2] * .7 * d], 1), np.array([.012, .02, .03, .05])[(v[:, 0] * 4).astype(int)])
        for i, o in enumerate(dn): o.location = ((.62, -.35, .78), (-.82, -.1, -.35))[i]; o.rotation_euler = (t * .3, t * .5 * (-1) ** i, t * .4)
    return g
BK = licin("buih", "#F2FBFF", .3, .4)
def jatuh_laut(s, fk, X, Y, T, B_, u, R_, v, f, arah=1, tenggelam=True):
    """satu tabung jatuh: masuk laut di frame fk, mengapung miring, lalu tenggelam"""
    if f < fk: q = (fk - f) / 30; T.atur(X - arah * q * 2.2, Y, 13. * q + 4.2 * q * q - 1.2, arah * (.32 - .16 * q), f * .05)
    else: t = (f - fk) / 30; T.atur(X + arah * .3 * t, Y, -1.2 - 1.7 * math.sin(min(t, 1) * 1.9) * math.exp(-t * .8) - (.62 * max(0, t - 1.1) if tenggelam else 0), arah * (.32 + .5 * hl(t, 0, 1.7) + .04 * math.sin(t * 2.4)), fk * .05 + t * .1)
    cipratan(B_, u, f, fk, X, Y, 4.6, 2.3, .05, .2, -.1); t = max(0, (f - fk) / 30); a = v[:, 0] * 6.283; d = (.6 + 2.6 * v[:, 1] * (1 - math.exp(-t * 1.6))); R_.atur(np.stack([X + np.cos(a) * d, Y + np.sin(a) * d * .8, .06 + .03 * np.sin(f * .2 + v[:, 2] * 6)], 1), (.05 + .15 * v[:, 3]) * (t > 0) * max(0, 1 - t / 5))
@aksi
def laut(s):
    T = Tabung(.4, api_=False); B_, R_ = Butir(520, BK), Butir(260, BK); u, v = jatuhan(520, 3), jatuhan(260, 4); fk = kata("laut", 2) + 8
    return lambda f: jatuh_laut(s, fk, 1.0, .5, T, B_, u, R_, v, f, 1, False)
@aksi
def gagal(s):
    A = [(Tabung(.36, api_=False), Butir(420, BK), Butir(200, BK), jatuhan(420, 13 + i), jatuhan(200, 17 + i), fk, x, y, d) for i, (fk, x, y, d) in enumerate(((kata("gagal", 1) + 8, 1.8, 5.5, -1), (kata("gagal", 3) + 14, 3.2, .8, 1)))]
    def g(f):
        for T, B_, R_, u, v, fk, x, y, d in A: jatuh_laut(s, fk, x, y, T, B_, u, R_, v, f, d)
    return g
@aksi
def kaki(s):
    T = Tabung(.42, kaki=True); A = Asap(54, "#E9DFCF", "debu", 5); fb = kata("kaki", 2); fl = kata("kaki", -1) + 6
    def g(f): q = lps(f, s["f0"], fl); z = .56 + 6.6 * (1 - q) ** 1.35 + gtr(f, fl, -.07, .5, .14); T.atur(.5 * (1 - q), 4, z, .1 * (1 - q) + .01 * math.sin(f * .3), .35, lps(f, fb, fb + 20) + gtr(f, fb + 14, .05, .7, .13), 1.0 * (1 - jp(f, fl - 4, fl + 3)), f); kepulan_tanah(A, f, fl - 24, 0, 4, 4.6, .55, 1.2, .06)
    return g
@aksi
def gedung(s):
    T = Tabung(1., api_=False, kaki=True, gemuk=1); A = Asap(50, "#E4DCD0", "debu", 5); f1 = kata("gedung", 7)
    def g(f): q = lps(f, f1, f1 + 20); k = .17 + (1.12 - .17) * q + gtr(f, f1 + 15, .035, .55, .12); T.a.scale = (k * 1.25, k * 1.25, k); T.atur(0, lerp(4, 12.5, q), k * 1.35 + (1 - q) * .3 * abs(math.sin((f - s["f0"]) * .22)) * (f < f1), 0, .3 + .0 * q, 1.); kepulan_tanah(A, f, f1 + 3, 0, 12, 5.2, 1.0, 1.3)
    return g
@aksi
def berat(s):
    T = Tabung(.72, api_=False, kaki=True); A = Asap(46, "#D8CFC0", "debu", 5); fl = kata("berat", 3) + 4; rt = []; r = random.Random(3); gt_ = mat("retak", "#2E2A2A", .95)
    for i in range(11):
        a = i / 11 * 6.283 + r.uniform(-.2, .2); p = [(0, 4)]; d = 1.4; v = []
        for j in range(7): a += r.uniform(-.38, .38); d += r.uniform(.55, .95); v.append((math.cos(a) * d, 4 + math.sin(a) * d, .072))
        rt.append([batang([(v[j], v[j + 1])], .045 * (1 - j / 8), gt_) for j in range(6)])
    def g(f):
        q = lps(f, fl, fl + 12); T.atur(gtr(f, fl, .05, 1.6, .1), 4, 1.02 + gtr(f, s["f0"] - 2, .1, .5, .1) - .78 * q, .035 * q, .35, 1. - .22 * q); kepulan_tanah(A, f, fl + 1, 0, 4, 4.4, .55, 1.4, .05)
        for v in rt:
            for j, o in enumerate(v): hilang(o, f < fl + 1 + j * 1.6)
    return g
def lengan():
    """dua lengan menara (sumpit) yang bisa menutup: sudut 1 = terbuka"""
    E = []
    for i in (-1, 1):
        e = simpul(None, MX - 1.5, MY + i * 2.1, JZ); y1 = TY + i * (SK * 1.05 + .62) - (MY + i * 2.1); q = Vector((TX - 5.6 - (MX - 1.5), y1 - i * .15, 0)); t1 = q * .56
        p = [rangka((0, 0, 0), t1, 2.2, 1.5, 6, bs_, .13), rangka(t1, q, 1.5, .5, 8, mr, .12)]; b = balok(t1.x, t1.y, -.65, .3, 1.3, 1.3, bj); c = balok(TX - (MX - 1.5), TY + i * (SK * 1.03 + .16) - (MY + i * 2.1), -.3, 1.5, .34, .6, gl)
        for o in p + [b, c]: o.parent = e
        E.append((e, i))
    def atur(buka, naik_=0.):
        for e, i in E: e.rotation_euler.z = -i * .42 * buka; e.location.z = JZ + naik_
    return atur
def tangkap_(s, fj, tinggi, copot=None, asap=True):
    L_ = lengan(); T = Tabung(SK, gemuk=1); A = Asap(64, "#F1E4DA", "asp", 2) if asap else None; KK = [(pasang(KAKI, 0, 0, -99, SK), i) for i in range(4)] if copot else []
    def g(f):
        q = lps(f, s["f0"], fj + 2); z = DASAR + tinggi * (1 - q) ** 1.5 + gtr(f, fj + 2, -.22, .45, .13); mi = .035 + .05 * (1 - q) * math.sin(f * .11); T.atur(TX - 1.2 * (1 - q), TY, z, mi, .4, None, 1.15 - .45 * lps(f, fj + 6, fj + 26), f); L_(1 - hl(f, fj - 15, fj + 1) + gtr(f, fj + 1, .05, .9, .16), gtr(f, fj + 2, -.18, .45, .13))
        if A: kepulan_tanah(A, f, s["f0"] - 60, TX, TY + 2, 13, 2.0, 1.1)
        for o, i in KK:
            a = i * 1.5708 + 1.1; t = max(0, (f - copot - i * 3) / 30); d = 1.05 * SK + 3.2 * t; o.location = (TX - 1.2 * (1 - q) + math.cos(a) * d, TY + math.sin(a) * d, z + 1.35 * SK - 9 * t * t + 1.2 * t); o.rotation_euler = (0, 2.2 * (t == 0) * 0 + .05 + 5 * t, a); hilang(o, o.location.z < -2)
    return g
@aksi
def sumpit(s): pasang(POT, .35, -15.4, .02, .82, (0, 0, .4)); return tangkap_(s, kata("sumpit", -2) + 4, 9., kata("sumpit", 2))
@aksi
def spacex(s):
    L_ = lengan(); T = Tabung(SK, api_=False, gemuk=1); L_(0); T.atur(TX, TY, DASAR, .035, .4); A = Asap(50, "#F1E4DA", "asp", 2); P = pasang(POT, -1.2, -15.4, .02, .82)
    def g(f): kepulan_tanah(A, f, s["f0"] - 70, TX, TY + 3, 14, 1.7, 1.); P.rotation_euler.z = .4 + (f - s["f0"]) * .004
    return g
@aksi
def tangkap(s): return tangkap_(s, kata("tangkap", 8) + 6, 15.)
@aksi
def julukan(s):
    L_ = lengan(); a = kata("julukan", 1)
    def g(f): L_(max(0., .5 + .5 * math.cos(jp(f, a, a + 40) * 12.566)) * (1 if f < a + 40 else 1) * (1 - hl(f, a + 40, a + 52) * .75))
    return g
# ---------- bagian 2 ----------
@aksi
def bohong(s):
    b = pasang(BOTOL, .55, -1.3, 1.36, 1.0, (0, math.pi, 0)); fz = Butir(160, _busa()[0]); u = jatuhan(160, 6); f1 = kata("bohong", 1); P = pasang(POT, 1.25, -.5, .02, .8, (0, 0, .5))
    def g(f): t = (u[:, 0] + f / 30 * .8) % 1; k = 1 - jp(f, f1 + 6, f1 + 26); a = u[:, 1] * 6.283; b.rotation_euler = (0, math.pi + gtr(f, f1, .14, .6, .09), 0); fz.atur(np.stack([.55 + np.cos(a) * .26 * t, -1.3 + np.sin(a) * .26 * t, 1.36 + 1.1 * t * u[:, 2] - 1.3 * t * t], 1), (.018 + .035 * u[:, 3]) * (u[:, 4] < k * .9))
    return g
@aksi
def mars(s): P = pasang(POT, 0, 0, .2, 1.25, (0, 0, .3)); return lambda f: setattr(P, "scale", (1.25 + gtr(f, kata("mars", 6), .1, .5, .1),) * 3)
def salju_turun(s):
    B_ = Butir(420, sj, 1); u = jatuhan(420, 12)
    def g(f): t = f / 30; B_.atur(np.stack([(u[:, 0] * 14 + t * (.5 + u[:, 4] * .7)) % 14 - 7 + .15 * np.sin(t * 2 + u[:, 5] * 6), -7 + 21 * u[:, 1], (u[:, 2] * 11 - t * (.9 + u[:, 6])) % 11], 1), .018 + .03 * u[:, 3])
    return g
@aksi
def rusia(s): return salju_turun(s)
@aksi
def mahal(s): return salju_turun(s)
@aksi
def sendiri(s): n = s["f0"]; return rakit(s, (n + 14, n + 34, n + 54), .25)
@aksi
def mur(s):
    R_ = bpy.data.materials.new("karat"); R_.use_nodes = True; t = R_.node_tree; N, L = t.nodes, t.links; b = N["Principled BSDF"]; c = N.new("ShaderNodeTexCoord"); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 3.2; n.inputs["Detail"].default_value = 9; r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[0].color = hexa("#5E2410"); r.color_ramp.elements[1].position = .66; r.color_ramp.elements[1].color = hexa("#D8702C"); L.new(c.outputs["Object"], n.inputs[0]); L.new(n.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .85; u_ = N.new("ShaderNodeBump"); u_.inputs["Strength"].default_value = .7; u_.inputs["Distance"].default_value = .06; L.new(n.outputs[0], u_.inputs["Height"]); L.new(u_.outputs[0], b.inputs["Normal"])
    M = simpul(); o = putar(0, 0, -.52, [(.95, 0), (1.12, .1), (1.12, .94), (.95, 1.04), (.6, 1.04)], R_, 6); o.data.polygons.foreach_set("use_smooth", [False] * len(o.data.polygons)); o.parent = M; q = o.modifiers.new("b", "BEVEL"); q.width = .035; q.segments = 3
    q_ = [(-.05, .5), (.1, .34), (-.09, .2), (.12, .03), (-.03, -.12), (.13, -.27), (.04, -.44)]; ht = licin("retakmur", "#120805", 1.); rt = [[batang([((a[0], -1.1, a[1]), (b[0], -1.1, b[1]))], .026 + .008 * (i % 2), ht) for i, (a, b) in enumerate(zip(q_, q_[1:]))]]
    MR = simpul(M); [(setattr(z, "parent", MR), setattr(z, "location", z.location + Vector((0, .115, 0)))) for v in rt for z in v]
    te = Butir(150, licin("bensin", "#F0B040", .08, .2, .3), 3); u = jatuhan(150, 3); f1, f2 = pot_("mur", 1), kata("mur", -3); APM = kumpul("apimakro"); [nyala_api(x, y, 0, r, p, "#FF6200", "#FFB02A", .8) for x, y, r, p in ((0, -.15, .26, 3.6), (-.36, 0, .22, 2.6), (.36, 0, .22, 2.9), (-.62, .2, .16, 1.7), (.62, .2, .16, 1.9))]; selesai(APM); AP = isi(APM, simpul(), 0, -1.2, .3, 1.); li = lampu("POINT", .4, -2.4, -.6, 0, "#FF7A2A", .4); A = Asap(30, "#4A4048", "hitam", 4); f3 = kata("mur", -1) + 4
    def g(f):
        q = lps(f, f2, f2 + 14); M.rotation_euler.z = gtr(f, f1, .05, 1.2, .08); M.location.x = gtr(f, f2, .03, 1.5, .1)
        for v in rt:
            for i, z in enumerate(v): hilang(z, f < f2 + i * 2.2)
        k = .16 * jp(f, f1, f1 + 10) + .8 * q; t = (u[:, 0] + f / 30 * 1.25) % 1; te.atur(np.stack([(u[:, 1] - .5) * (.12 + .7 * t * q) + .06, -1.12 - t * (.2 + 1. * q) * u[:, 2], -.36 - 4.2 * t * t], 1), (.03 + .06 * u[:, 3]) * (u[:, 4] < k)); e = lps(f, f3, f3 + 8); AP.scale = (.8 * e + .001, .8 * e + .001, (.9 + .1 * math.sin(f * 2.2)) * e + .001); AP.location = (0, -1.05, -.45); hilang(AP, e <= 0); li.data.energy = 160 * e
        A.atur(lambda i, v: (lambda t: (.3 + (v[1] - .5) * 2.4 * t, -.9 + v[2] * .5, -.5 + 4.2 * t, .2 + .75 * t) if f > f3 + 4 + t * 26 else None)((v[0] + f / 30 * .7) % 1))
    return g
@aksi
def tutup(s): T = Tabung(.27, POTG, api_=False); T.atur(1.35, 2.6, .32, 0, .4); balok(1.35, 2.6, 0, 1.5, 1.5, .32, mat("palet", "#8E5F38", .7, noda=.35, skala=4), .03); K_ = pasang(KOIN, .62, -2.4, .03, 1.2); return lambda f: setattr(K_, "rotation_euler", (0, 0, f * .01))
@aksi
def berhasil(s):
    T = Tabung(.3, POTG); jl = Asap(34, "#F4F1EE", "uap", 6)
    def g(f):
        t = (f - s["f0"]) / 30; q = lps(t, 0, 1.7); x, y, z = lerp(-2.6, .75, q), lerp(-1.6, 6, q), lerp(-2.6, 1.6, q); r = .52; T.atur(x, y, z, r, .3 + t * .3, None, 1.2, f, -.15)
        jl.atur(lambda i, v: (lambda u: (x - math.sin(r) * (.5 + 5 * u) + (v[1] - .5) * u, y - .6 * u, z - math.cos(r) * (.5 + 5 * u) + (v[2] - .5) * u, .06 + .4 * u) if t > u * .7 else None)((v[0] + f / 30 * 1.1) % 1))
    return g
@aksi
def nasa(s):
    f1 = kata("nasa", -3); r = random.Random(5); K_ = [(pasang(KOIN, 0, 0, -99, 1.9), [r.random() for _ in range(7)]) for _ in range(150)]
    T = Tabung(.42, POTG, kaki=True, api_=False); T.atur(1.7, 8.5, .56, 0, .35, 1.)
    def g(f):
        for i, (o, u) in enumerate(K_):
            t = (f - f1 - u[0] * 40) / 30; x, y = -2.8 + 5.6 * u[1], -2.6 + 6 * u[2]; dz = .07 + .3 * max(0, 1 - abs(x) / 2.6) * u[3]; h = 7.5 - 6.4 * t * t - 1.2 * t; di = h < dz; o.location = (x, y, dz if di else h); o.rotation_euler = (.25 * u[4], .25 * u[5], u[6] * 6) if di else (t * 7 * u[4] + 1, t * 6 * u[5], u[6] * 6); hilang(o, t < 0)
    return g
@aksi
def akhir(s):
    P = pasang(POTG, 0, -.42, .02, 1.35, (0, 0, .5)); C = simpul(None, .02, -.42, .02 + 1.35 * .8); d = [helai((0, 0, 0), -.9, .75, .34, .1, hj[1], .8), helai((0, 0, 0), 2.1, 1.0, .2, .055, hj[0], .7)]; [setattr(o, "parent", C) for o in d]; lengkung([(0, 0, -.05), (.0, 0, .02)], .014, hj[2]).parent = C; f1 = kata("akhir", 3)
    def g(f):
        q = lps(f, f1, f1 + 45); k = 1.35 * q + gtr(f, f1 + 26, .06, .35, .08); C.scale = (max(.001, k),) * 3; C.rotation_euler = (0, .9 * (1 - q) + .03 * math.sin(f * .09), .3); d[1].scale = (max(.001, lps(f, f1 + 34, f1 + 70)),) * 3
    return g
