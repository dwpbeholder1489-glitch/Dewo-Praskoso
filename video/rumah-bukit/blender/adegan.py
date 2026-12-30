"""34 shot film. Tiap fungsi menyusun set lalu mengembalikan: kam, gerak(t), obj() benda yang bergerak, dan pilihan lain.
Waktu di dalam shot ditulis memakai detik rekaman narasi lewat K()."""
from dasar import *
import dasar as D
import alam as A
from alam import *
import rumah as R
from rumah import *
from orang import *
from kambing import Kambing, buntalan
from perabot import *
from waktu import T, SHOT

_lampu = D.lampu


def lampu(jenis, p, watt, *a, **k):
    return _lampu(jenis, p, watt * {"AREA": 4.5, "POINT": 3.}.get(jenis, 1.), *a, **k)


AWAL = {n: a for n, a, b in SHOT}
SHOTS = {}
_s = [None]


def K(o):
    """detik rekaman -> detik di dalam shot ini"""
    return T(o) - AWAL[_s[0]]


def shot(f):
    SHOTS[f.__name__] = f
    return f


def susun(nama):
    _s[0] = nama
    return SHOTS[nama]()


def kam(tb, t, dari=(0, -1, .1), lens=60):
    """tb = tinggi bingkai (m) di titik t; dari = arah kamera"""
    d = V(dari).normalized() * (tb * lens / 36)
    return (tuple(V(t) + d), t, lens)


def pegas(u, k=1.):
    """0 -> 1 dengan sedikit lewat lalu kembali"""
    if u <= 0:
        return 0.
    if u >= 1:
        return 1.
    return 1 - math.exp(-6 * u) * math.cos(9 * u) * (1 - u) ** .5


def jatuh(o, t, t0, dari=1.2, lama=.28):
    """benda jatuh ke tempatnya mulai t0, memantul kecil"""
    if "z0" not in o:
        o["z0"] = o.location.z
    u = (t - t0) / lama
    o.hide_render = u <= 0
    if u < 1:
        h = dari * (1 - u * u)
    else:
        w = (u - 1) * 2.2
        h = .05 * dari * max(0, 1 - (2 * w - 1) ** 2) if w < 1 else 0
    o.location.z = o["z0"] + max(0, h)


def gumpalan(n, seed=1, r=(.03, .09), m=None):
    Q = random.Random(seed)
    m = m or tanah("tanah")
    return [batu(f"gmp{seed}_{i}", (Q.uniform(*r), Q.uniform(*r), Q.uniform(*r)), m, i, .5) for i in range(n)]


def lontar(o, t, t0, p, v, lantai=0., g=9.8, putar_=5.):
    """gerak peluru sederhana"""
    u = t - t0
    o.hide_render = u < 0
    if u < 0:
        return
    z = p[2] + v[2] * u - g * u * u / 2
    ld = 1e9
    if z < lantai:
        ut = (v[2] + math.sqrt(max(0, v[2] ** 2 + 2 * g * (p[2] - lantai)))) / g
        u, z = min(u, ut), lantai
    o.location = (p[0] + v[0] * u, p[1] + v[1] * u, z)
    o.rotation_euler = (putar_ * u, putar_ * .7 * u, 0)


def dua_tangan(alat, o, geser=0.):
    """perkakas bertangkai dipegang dua tangan: tangan kanan di atas"""
    a, b = o.titik_tangan("k"), o.titik_tangan("l")
    d = (a - b).normalized()
    pegang(alat, b + d * geser, d)


def lari(f, besar=1.):
    """pose berlari pada fase f (putaran)"""
    a = 2 * math.pi * f
    s_, c = math.sin(a), math.cos(a)
    return dict(ak=(-.09, -.05 - .34 * s_ * besar, .02 + .24 * max(0, c) * besar), al=(.09, -.05 + .34 * s_ * besar, .02 + .24 * max(0, -c) * besar),
                pinggul=(0, 0, .74 + .035 * abs(c)), condong=16, putar=10 * s_, tk=(-.24, -.10 + .26 * s_, .98), tl=(.24, -.10 - .26 * s_, .98),
                sk=(-.5, 1, -.3), sl=(.5, 1, -.3), ark=(0, -1, .5), arl=(0, -1, .5), jk=.9, jl=.9)


def kedip(t, tiap=2.6, geser=.9):
    u = (t + geser) % tiap
    return 0. if u < .13 else 1.


# ------------------------------------------------------------------ set
def tanpa_rumput(x, y):
    return 0.


def alas():
    """tanah pejal di bawah & belakang ruang supaya langit tidak bocor di sela"""
    m = tanah("tanah_dalam", "#6B452B", "#3E2617")
    balok((0, 1.75, -.30), (4.6, 3.46, .58), m, 0)
    balok((0, DALAM + .16, 1.4), (4.6, .2, 3.2), m, 0)


def set_luar(waktu="siang", muka="depan", rumput=True, bekas=False, pintu="#E0A21B", cer=False, pohon=False, isi=False, kolam_=True, jendela_nyala=0., tumbuh=None, tanah_m=None, bukaan="lengkung"):
    """tampak luar. muka: utuh | gua | lengkung (terbuka) | depan"""
    mt = A.awal_alam(waktu)
    gd = None
    if not rumput:
        gd = lambda x, y: 1. if (kubah(x, y) > .12) else 0.
    if muka == "utuh":
        A.tanah_atas("bukit", -9, 9, False, fz=lambda x, y: dasar_z(x, y) * .6 + kubah(x, y), jalan=False)
        return mt
    # tanah di depan dan di atas dipisah agar rumput tidak menutupi muka rumah
    a = A.tanah_atas("halaman", -9, -.45, gundul=gd, tumbuh=tumbuh)
    # sayap bukit di antara -0.45..0 (hanya di luar muka rumah)
    xs = rentang(-6, 6, .15)
    v, f = kisi(xs, rentang(-.45, .0, .15), lambda x, y: tinggi(x, y), lambda x, y: y > -.15 and abs(x) < 4.5)
    o = mesh("ambang", v, f, tanah("tanah"))
    atribut(o, "rapat", [halus(2.0, 2.4, abs(x)) * (0 if not rumput and kubah(x, y) > .12 else 1) for x, y, z in v])
    sebar(o, D.RUMPUT, 230, (.75, 1.35), .3, 5, "rapat", tumbuh)
    b = A.tanah_atas("bukit", .0, 9, gundul=gd, tumbuh=tumbuh)
    alas()
    if muka == "gua":
        p = profil("gua")
        k = R.bank(p)
        R.bibir_gua(p)
        R.ruang(p, tanah("tanah_dalam", "#6B452B", "#3E2617"), .22)
    else:
        p = profil("lengkung")
        k = R.bank([(x * 1.08, S_ + (z - S_) * 1.08 if z > S_ else z) for x, z in p])
        R.lengkung(-.30)
        r_ = R.ruang([(x, z) for x, z in p], bata("bata"))
    if rumput:
        sebar(k, D.RUMPUT, 230, (.6, 1.1), .3, 6, "rapat", tumbuh)
    if kolam_:
        A.kolam()
    if muka == "depan":
        mt["pintu"] = 1
        D.PORO = R.muka_depan(True, pintu)
    if isi:
        isi_kamar()
    if cer:
        g = R.cerobong(1.35, 3.6)
    if pohon:
        A.cabang_pohon((-2.0, 2.4, tinggi(-2.0, 2.4)), 2.5, 4, besar=1.35)
    return mt


def set_potong(jenis, waktu="siang", rapat=230, basah_=0., bt=True):
    mt = A.awal_alam(waktu)
    A.tanah_atas("bukit", .0, 9., False, rapat, jalan=False)
    p = profil(jenis)
    alas()
    R.potongan(p)
    if bt:
        R.batu_tanam(p)
    if jenis == "gua":
        R.ruang(p, tanah("tanah_dalam", "#6B452B", "#3E2617"), .16)
    elif jenis == "datar":
        R.ruang(p, tanah("tanah_dalam", "#6B452B", "#3E2617"), .05)
    else:
        R.ruang(p, bata("bata"))
        R.lengkung()
    for m in ("tanah", "tanah_potong", "humus", "tanah_dalam"):
        setel(m, "basah", basah_)
    return mt


PT = kam(7.8, (0, 0, 1.15), (0, -1, .09), 60)      # kamera potongan bukit


# ================================================================== 1
@shot
def dompet():
    set_luar("siang", "utuh")
    o, w, (n, sy) = Orang(), dompet_(), ngengat()
    Z = -5.2
    fz = lambda x, y: dasar_z(x, y) * .6 + kubah(x, y)
    o.atur(DIAM)
    dasar = dict(p=(-.12, Z, fz(-.12, Z)), hadap=14, tk=(-.085, -.27, 1.05), tl=(.085, -.27, 1.05), sk=(-1, .3, -.3), sl=(1, .3, -.3), ark=(.35, -.7, .5), arl=(-.35, -.7, .5), jk=.55, jl=.55)
    a = pose(**dasar, kepala=(0, -24, 0), alis=.3, alis_m=.4, senyum=.1, lihat=(0, -.7))
    b = pose(**dasar, kepala=(0, -20, 5), alis=1., alis_m=1., senyum=-.6, mata=1.25, lihat=(0, -.6))
    c = pose(**{**dasar, "tk": (-.12, -.25, .93), "tl": (.12, -.25, .93)}, kepala=(-6, -4, 7), bahu=.6, alis=.3, alis_m=1.3, senyum=-.7, mata=.75, lihat=(0, 0), bungkuk=6)
    d = pose(**{**dasar, "tk": (-.12, -.25, .89), "tl": (.12, -.25, .89)}, kepala=(-6, -8, 7), bahu=-.5, alis=0., alis_m=1.3, senyum=-.8, mata=.55, mulut=.25, lebar=.6, bungkuk=14)
    kk = [(0., a), (.7, a), (1.1, b), (2.2, b), (2.7, c), (2.95, c), (3.5, d)]

    def gerak(t):
        q = antara(kk, t)
        q["mata"] *= kedip(t, 2.3, .3)
        o.atur(q)
        x, y = o.titik_tangan("k"), o.titik_tangan("l")
        w.location = (x + y) / 2 + V((0, -.01, .045))
        w.rotation_euler = (math.radians(-28), 0, math.radians(14))
        u = t - 1.15
        n.location = w.location + V((.05 * math.sin(u * 7) + .16 * u, -.03 - .1 * u, .04 + .30 * max(0, u) + .03 * math.sin(u * 11)))
        for h, s in sy:
            h.rotation_euler.y = s * -.9 * math.sin(t * 40)
        for q_ in n.children_recursive:
            q_.hide_render = u < 0
    return dict(kam=kam(3.0, (.05, Z, .80), (.02, -1, .10), 50), gerak=gerak, obj=lambda: o.objek() + anak(w) + anak(n), zoom=(1., 1.07, .5, .36))


def anak(g):
    return [q for q in g.children_recursive if q.type in ("MESH", "CURVE")]


def dompet_():
    import perabot
    return perabot.dompet()


@shot
def gali():
    set_luar("siang", "gua")
    o, s = Orang(), sekop()
    P0 = (-1.15, -1.25, 0.)
    tusuk = pose(p=P0, hadap=118, pinggul=(0, .02, .68), condong=34, bungkuk=18, tk=(-.08, -.30, .86), tl=(.06, -.50, .52), ak=(-.12, .14, 0), al=(.12, -.24, 0), kepala=(0, 6, 0), jk=1, jl=1, ark=(.4, -.6, -.4), arl=(-.4, -.6, -.4), alis_m=-.7, senyum=-.2, mulut=.35)
    angkat = pose(p=P0, hadap=78, pinggul=(0, .05, .76), condong=-4, putar=-26, tk=(-.05, -.24, .92), tl=(.20, -.42, 1.12), ak=(-.12, .14, 0), al=(.12, -.24, 0), kepala=(26, 0, 0), jk=1, jl=1, ark=(.4, -.6, -.4), arl=(-.4, -.6, .2), alis_m=-.5, senyum=.2, mulut=.5)
    kk, sk = [], .62
    for i in range(5):
        kk += [(i * sk - .05, tusuk), (i * sk + .08, tusuk), (i * sk + .34, angkat), (i * sk + .42, angkat)]
    G = gumpalan(64, 3, (.02, .07))
    Q = random.Random(5)
    par = [(i % 4 * sk + .24 + Q.uniform(0, .1), (-.75 + Q.uniform(-.1, .1), -1.35, 1.0), (Q.uniform(-2.6, .3), Q.uniform(-3.4, -1.2), Q.uniform(1.8, 4.))) for i in range(64)]

    def gerak(t):
        o.atur(antara(kk, t))
        dua_tangan(s, o)
        for g, (t0, p, v) in zip(G, par):
            lontar(g, t, t0, p, v, .03)
    return dict(kam=kam(4.1, (-.50, -1, 1.05), (-.12, -1, .12), 45), gerak=gerak, obj=lambda: o.objek() + anak(s) + G, zoom=(1.05, 1., .5, .5))


@shot
def duduk():
    set_luar("siang", "gua")
    lampu("AREA", (-.4, -3.2, 2.), 45, "#FFE7C4", 1.2, (0, .4, .5))
    o = Orang()
    bt = batu('kursi_batu', (.30, .24, .17), polos('batu_kali', '#8D8A84', .75, tonjol=.5, sk=12), 3)
    bt.location = (0, .42, .10)
    ds = dict(p=(0, .35, .03), pinggul=(0, .05, .33), ak=(-.13, -.40, 0), al=(.13, -.40, 0), lk=(-.15, -1, .5), ll=(.15, -1, .5))
    a = pose(**ds, tk=(-.30, -.1, .40), tl=(.30, -.1, .40), kepala=(20, 6, 0), alis=.3, senyum=.5)
    b = pose(**ds, tk=(.09, -.21, .64), tl=(-.09, -.24, .69), sk=(-1, .1, -.4), sl=(1, .1, -.4), ark=(.9, .1, .3), arl=(-.9, .1, .3), jk=.3, jl=.3, condong=-5, kepala=(0, 7, 0), alis=.7, senyum=1.1, mata=.85, lebar=1.25)
    c = {**b, "kepala": (0, 9, 6), "mata": .5}

    def gerak(t):
        q = antara([(0., a), (.15, a), (.6, b), (1.1, b), (1.4, c)], t)
        o.atur(q)
    return dict(kam=kam(3.5, (0, 0, .80), (0, -1, .06), 50), gerak=gerak, obj=o.objek, zoom=(1., 1.14, .5, .5))


# ================================================================== 2
@shot
def rebahan():
    set_potong("gua")
    lampu("AREA", (-1., -3.4, 2.4), 60, "#FFE2BC", 1.4, (0, .6, .6))
    o, h = Orang(), hp()
    ds = dict(p=(-.45, 1.0, .03), hadap=52, pinggul=(0, 0, .13), condong=-46, ak=(-.09, -.69, 0), al=(.11, -.66, .10), lk=(0, -.2, 1), ll=(0, -.2, 1), sl=(1, .5, -.2))
    a = pose(**ds, tk=(-.10, -.20, .60), sk=(-1, .2, -.6), ark=(.3, -.3, .9), jk=.6, tl=(.22, .42, .72), arl=(-.8, .4, .2), kepala=(-14, -26, 0), senyum=.7, mata=.8, lihat=(0, -.4), alis=.2)
    a2 = {**a, "kepala": (-14, -24, 5), "senyum": 1., "tk": (-.10, -.21, .62)}
    b = {**a, "kepala": (-6, 26, 0), "mata": 1.35, "alis": 1.2, "senyum": -.3, "mulut": .5, "lihat": (0, 1)}
    kubur = pose(p=(-.25, .95, .06), hadap=6, pinggul=(0, 0, .13), ak=(-.1, -.3, 0), al=(.1, -.3, 0), lk=(0, 0, 1), ll=(0, 0, 1), tk=(-.12, -.1, .3), tl=(.12, -.1, .3), mata=1.35, alis=1.1, alis_m=.6, senyum=-.2, lebar=.8, mulut=.15)
    G = gumpalan(110, 6, (.03, .13), tanah("tanah_dalam"))
    Q = random.Random(4)
    tj = K(10.05)
    par = [(tj + Q.uniform(-.05, .75) if i > 6 else tj - .35 + i * .05, (Q.gauss(-.25, .42), .75 + Q.uniform(-.35, .5), 1.75), (Q.uniform(-.3, .3), Q.uniform(-.3, .1), 0), .15 if i > 40 else .02) for i in range(110)]
    # gundukan
    xs, ys = rentang(-1.35, 1.35, .05), rentang(.05, 2.2, .05)

    def gd(x, y):
        r = math.hypot((x + .25) / 1.05, (y - .95) / .85)
        return max(0, 1 - r * r) ** 1.1 * .56 + .05 * noise.noise(V((x * 5, y * 5, 0))) * (r < 1) + .03 * noise.noise(V((x * 13, y * 13, 0))) * (r < 1) - .02
    v, f = kisi(xs, ys, gd)
    gun = mesh("gundukan", v, f, tanah("tanah_dalam"))
    tk = tj + .42

    def gerak(t):
        s = halus(tj + .05, tj + .8, t)
        gun.scale.z, gun.hide_render = max(.01, s), s <= 0
        if t < tk:
            o.atur(antara([(0., a), (.6, a), (.9, a2), (tj - .3, a), (tj - .1, b)], t))
        else:
            q = dict(kubur)
            q["mata"] = 0. if t < tj + 1.1 else 1.35 * kedip(t - tj, 1.05, 0)
            q["lihat"] = (halus(tj + 2.2, tj + 2.4, t) * -1 + halus(tj + 2.9, tj + 3.1, t) * 2, 0)
            q["kepala"] = (q["lihat"][0] * 9, 3, 0)
            o.atur(q)
        for k in anak(h):
            k.hide_render = t > tk
        pegang(h, o.titik_tangan("k") + V((0, -.0, .05)), (.12, .45, 1), .75)
        for g, (t0, p, vv, lt) in zip(G, par):
            lontar(g, t, t0, p, vv, lt)
            if t > t0 + .3:
                q_ = g.location
                dk = math.hypot(q_.x + .25, q_.y - .95)
                if dk < .34:
                    q_.x += (.34 - dk) * (1 if q_.x > -.25 else -1)
                q_.z = max(.02, gd(q_.x, q_.y) * s) if q_.z < gd(q_.x, q_.y) * s + .05 else q_.z
    return dict(kam=kam(3.7, (-.1, .6, .78), (.03, -1, .10), 60), gerak=gerak, obj=lambda: o.objek() + anak(h) + G + [gun], zoom=(1., 1.1, .46, .52))


@shot
def tiang():
    set_potong("datar")
    lampu("AREA", (-1., -3.4, 2.4), 70, "#FFE2BC", 1.6, (0, .8, 1.))
    ub = R.atap_datar(0.)
    P_ = ub.semua
    tg, pp = P_[:6], P_[6:]
    o, pl = Orang(), palu()
    a = pose(p=(.15, .9, .0), hadap=-28, tk=(-.30, -.22, 1.30), jk=1, ark=(0, -.6, .8), tl=(.26, -.10, .82), jl=.5, kepala=(-10, 14, 0), senyum=.5, alis=.3, sk=(-1, 0, -.4))
    b = {**a, "tk": (-.34, -.34, 1.62), "kepala": (-10, 24, 0)}
    c = pose(p=(.15, .9, .0), hadap=0, tk=(-.30, -.05, .90), sk=(-1, .3, 0), ark=(.6, -.2, -.6), jk=1, tl=(.27, -.05, .90), sl=(1, .3, 0), arl=(-.6, -.2, -.6), kepala=(0, 6, 0), senyum=1., alis=.6, mata=.9)
    t0 = K(13.6)

    def gerak(t):
        for i, x in enumerate(tg):
            jatuh(x, t, t0 - .35 + i * .10, .9)
        for i, x in enumerate(pp):
            jatuh(x, t, t0 + .45 + i * .055, .9, .2)
        kk = [(0., a)]
        for i in range(4):
            kk += [(t0 + .2 + i * .36, a), (t0 + .38 + i * .36, b)]
        kk += [(t0 + 1.75, c)]
        o.atur(antara(kk, t))
        pegang(pl, o.titik_tangan("k"), V((.15, -.45, 1)) if t < t0 + 1.6 else (0, -.7, .5))
    return dict(kam=kam(6.3, (0, 0, 1.25), (0, -1, .09), 60), gerak=gerak, obj=lambda: o.objek() + anak(pl) + P_, zoom=(1., 1.05, .5, .5))


# ================================================================== 3
@shot
def jemur():
    mt = set_luar("siang", "utuh", kolam_=False)
    y = 1.4
    fz = lambda x, y_: dasar_z(x, y_) * .6 + kubah(x, y_)
    bj = jemuran(-1.15, 1.5, y, fz)
    o = Orang()
    p0 = (-.42, y - .42, fz(-.42, y - .42) - .02)
    a = pose(p=p0, hadap=150, tk=(-.26, -.32, 1.30), tl=(.12, -.32, 1.30), ark=(0, -.3, 1), arl=(0, -.3, 1), jk=.8, jl=.8, kepala=(20, 14, 0), senyum=.8)
    b = pose(p=p0, hadap=62, tk=(-.30, -.12, .95), tl=(.30, -.12, .95), kepala=(-30, 10, 0), senyum=1., alis=.5)
    c = pose(p=p0, hadap=30, tk=(-.26, -.26, 1.0), tl=(.30, -.34, 1.18), arl=(0, -.6, .8), ark=(0, -.7, .6), kepala=(-14, 40, 0), senyum=-.2, alis=1., mata=1.25, mulut=.3)
    d = pose(p=p0, hadap=12, tk=(-.36, -.16, 1.50), tl=(.36, -.16, 1.50), ark=(.4, 0, .9), arl=(-.4, 0, .9), sk=(-1, 0, 0), sl=(1, 0, 0), kepala=(0, 8, 0), senyum=-.6, alis=1.3, alis_m=1.2, mata=1.35, mulut=1., lebar=1.1)
    h0 = K(17.0)

    def gerak(t):
        g = halus(h0 - .2, h0 + .5, t)
        mt.data.energy = campur(6.2, .9, g)
        for i, x in enumerate(bj):
            x.rotation_euler.x = math.radians((3 + 12 * g) * math.sin(t * 5 + i) + 8 * g)
        o.atur(antara([(0., a), (h0 - .25, a), (h0 + .05, b), (h0 + .3, c), (K(17.8), c), (K(18.1), d)], t))
    return dict(kam=kam(3.7, (.05, y, fz(0, y) + .58), (0, -1, -.02), 50), gerak=gerak, obj=lambda: o.objek() + bj, penuh=True, hujan=("semua", h0), gelap=h0, zoom=(1., 1.06, .5, .45))


@shot
def lendut():
    set_potong("datar", "hujan", basah_=1.)
    lampu_gantung((-1.05, 1.0, 1.75), .3, 26)
    lampu("AREA", (0, -3.4, 2.), 75, "#DCE6F2", 1.6, (0, .8, 1.))
    jemuran(-1.35, 1.75, .8, lambda x, y: tinggi(x, y, False), ())
    ub = R.atap_datar(0.)
    o = Orang()
    cu = [baju_jemur("#F2F2EE", .8), baju_jemur("#4F86C6", .8, "celana"), baju_jemur("#E9C24A", .7)]
    b = pose(p=(0, .9, 0), tk=(-.34, -.10, 1.44), ark=(0, 0, 1), sk=(-1, 0, 0), jk=0, tl=(.02, -.26, .98), sl=(1, .2, -.2), arl=(-.9, -.3, .1), jl=.4, kepala=(0, -2, 0), mata=1.35, alis=1.3, alis_m=1.3, senyum=-.8, mulut=.9, lebar=1.25, ak=(-.17, 0, 0), al=(.17, 0, 0))
    G = gumpalan(26, 12, (.02, .05), tanah("tanah_potong", "#855A38", "#5A3A23", True))
    Q = random.Random(3)
    par = [(Q.uniform(.2, 2.6), (Q.uniform(-1.2, 1.2), .4 + Q.uniform(-.3, .6), 2.15), (0, 0, 0)) for _ in G]
    t1 = K(20.9)

    def gerak(t):
        l = .36 + .22 * halus(-.1, .9, t) + .16 * halus(t1 - .1, t1 + 1., t) + .012 * math.sin(t * 34)
        ub(l)
        q = dict(b)
        tk_ = 2.24 - l
        # kepala menahan papan: tekuk lutut mengikuti atap
        zz = min(.80, tk_ - .02 - .80)
        q["pinggul"] = (.01 * math.sin(t * 31), 0, zz)
        q["bungkuk"] = 4
        q["tk"] = (-.36, -.08, min(1.42, tk_ - .15) + 0.)
        q["tl"] = (.02, -.26, zz + .20)
        q["kepala"] = (6 * math.sin(t * 9), -2, 4 * math.sin(t * 13))
        q["mata"] *= kedip(t, 1.4)
        o.atur(q)
        c = V(q["p"]) + V((0, -.27, zz + .30))
        for i, x in enumerate(cu):
            x.location = c + V((-.10 + .11 * i, -.035 * i, .02 * i))
            x.rotation_euler = (0, .25 * (i - 1), 0)
            x.scale = (.9, 1.6, .75)
        for g, (t0, p, v) in zip(G, par):
            lontar(g, t, t0, (p[0], p[1], tk_ - .1), v, .03)
    return dict(kam=kam(5.6, (0, 0, 1.55), (0, -1, .07), 60), gerak=gerak, obj=lambda: o.objek() + cu + ub.semua + G, hujan=("langit", -9), zoom=(1.0, 1.10, .5, .55))


@shot
def lengkung():
    set_potong("lengkung", "hujan", basah_=.8, bt=False)
    R.batu_tanam(profil("lengkung"))
    for q in [q for q in D.sc.objects if q.name.startswith(("pasak", "siar"))]:
        bpy.data.objects.remove(q)
    lampu_gantung((.95, 1.1, 1.75), .55, 30)
    lampu("AREA", (0, -3.6, 2.2), 55, "#E9EEF5", 1.6, (0, .8, 1.2))
    bt, sr = R.lengkung()
    o = Orang()
    a = pose(p=(-.30, .75, 0), hadap=8, tk=(-.30, -.05, .90), sk=(-1, .3, 0), ark=(.6, -.2, -.6), jk=1, tl=(.27, -.05, .90), sl=(1, .3, 0), arl=(-.6, -.2, -.6), jl=1, kepala=(-26, 4, 0), senyum=.2, lihat=(-.5, .2))
    b = {**a, "kepala": (0, 30, 0), "lihat": (0, .8), "alis": .7, "mulut": .2}
    c = {**a, "kepala": (24, 20, 0), "lihat": (.5, .5), "senyum": .7}
    d = {**a, "kepala": (0, 34, 0), "senyum": 1., "alis": .6, "tl": (.34, -.30, 1.20), "arl": (0, 0, 1), "jl": .95}
    t0, t1 = K(22.45), K(24.6)
    N_ = max(x["urut"] for x in bt)

    def gerak(t):
        for x in bt:
            u = (t - (t0 + (t1 - t0) * x["urut"] / N_)) / .22
            x.hide_render = u <= 0
            u = min(1, max(0, u))
            k = 1 - (1 - u) ** 3
            if "asal" not in x:
                x["asal"] = tuple(x.location)
            p = V(x["asal"])
            x.location = p + (p - V((0, p.y, S_))).normalized() * -.5 * (1 - k) + V((0, -.5 * (1 - k), 0))
        sr.hide_render = t < t1
        o.atur(antara([(0., a), (t0 + .7, a), (t0 + 1.2, b), (t1 - .2, c), (t1 + .25, c), (t1 + .6, d)], t))
    # beban membagi ke samping: panah digambar di penyusunan (alat/susun.py)
    return dict(kam=kam(6.4, (0, 0, 1.55), (0, -1, .08), 60), gerak=gerak, obj=lambda: o.objek() + bt + [sr], hujan=("langit", -9), panah=(t1 + .1,), zoom=(1., 1.04, .5, .5))


@shot
def beban():
    set_potong("lengkung", "hujan", basah_=.8)
    lampu_gantung((.95, 1.3, 1.95), .5, 34)
    lampu("AREA", (-1.2, -3.0, 1.9), 40, "#F2EBDD", 1.2, (0, .8, 1.3))
    o = Orang()
    ds = dict(p=(-.02, .9, 0), hadap=6)
    a = pose(**ds, kepala=(16, 26, 0), lihat=(.3, .8), senyum=.5, alis=.6)
    b = pose(**ds, kepala=(-4, 0, 4), lihat=(0, 0), senyum=-.1, alis=.1, alis_m=.6)
    c = pose(**ds, kepala=(-4, 4, 6), bahu=.9, senyum=-.3, alis=.5, alis_m=1.2, mata=.6)
    d = pose(**ds, kepala=(-4, -10, 8), bahu=-.6, bungkuk=14, senyum=-.7, alis_m=1.3, mata=.45, mulut=.22, lebar=.55)

    def gerak(t):
        q = antara([(0., a), (.55, a), (.95, b), (1.35, b), (1.75, c), (2.35, d)], t)
        q["mata"] *= kedip(t, 5, 3.9)
        o.atur(q)
    return dict(kam=kam(2.15, (0, .9, 1.16), (.05, -1, .02), 70), gerak=gerak, obj=o.objek, zoom=(1., 1.10, .5, .40))


# ================================================================== 4
@shot
def ember():
    import perabot
    set_potong("lengkung", "hujan", basah_=.8)
    lantai_kayu()
    lampu_gantung((1.0, 1.6, 1.95), .5, 40)
    lampu("AREA", (-1.4, -3.0, 2.), 45, "#F2EBDD", 1.2, (0, .8, 1.))
    o, e = Orang(), perabot.ember()
    X = (-.75, .55, .0)     # letak bocor 1, 2, 3 (hidung)
    air = polos("tetes", "#BFE3F2", .05, kilap=1., variasi=0.)
    tt = [bola((0, 0, 0), (.014, .014, .024), air, None, 10, 8, "tetes") for _ in range(9)]
    t1, t2, t3 = K(31.35), K(32.2), K(33.0) + .0
    y = .95

    def berdiri(x, h, **k):
        return pose(p=(x, y + .12, .024), hadap=h, **k)
    bawa = dict(tk=(-.15, -.33, .86), tl=(.15, -.33, .86), ark=(.2, -.8, -.4), arl=(-.2, -.8, -.4), jk=.7, jl=.7, sk=(-1, .3, -.2), sl=(1, .3, -.2))
    a = berdiri(-.25, -30, **bawa, kepala=(-12, 34, 0), lihat=(-.3, .8), alis=.6, senyum=-.1)
    taruh1 = berdiri(-.62, -10, tk=(-.15, -.40, .42), tl=(.13, -.40, .42), ark=(.2, -.6, -.7), arl=(-.2, -.6, -.7), jk=.7, jl=.7, pinggul=(0, .12, .60), condong=48, bungkuk=18, kepala=(0, 12, 0), senyum=.4)
    lega = berdiri(-.50, 10, kepala=(6, 8, 0), senyum=1., alis=.5)
    lihat2 = berdiri(-.35, 40, **bawa, kepala=(10, 30, 0), lihat=(.4, .7), alis=1., mata=1.2, senyum=-.3)
    taruh2 = berdiri(.42, 14, tk=(-.13, -.40, .42), tl=(.15, -.40, .42), ark=(.2, -.6, -.7), arl=(-.2, -.6, -.7), jk=.7, jl=.7, pinggul=(0, .12, .60), condong=48, bungkuk=18, kepala=(0, 14, 0))
    datar = berdiri(0.02, 0, kepala=(0, 14, 0), mata=1., senyum=.1, alis=.2)
    basah = berdiri(0.02, 0, kepala=(0, 14, 0), mata=0., senyum=-.4, alis=-.2)
    lurus = berdiri(0.02, 0, kepala=(0, 2, 0), mata=.55, senyum=-.35, alis=-.1)
    kk = [(0., a), (.5, a), (t1 - .25, a), (t1, taruh1), (t1 + .1, taruh1), (t1 + .4, lega), (t2 - .15, lega), (t2 + .1, lihat2), (t2 + .45, taruh2), (t2 + .55, taruh2), (t3 - .05, datar), (t3 + .22, datar), (t3 + .27, basah), (t3 + .52, basah), (t3 + .75, lurus)]
    z_hid = 1.42

    def gerak(t):
        q = antara(kk, t)
        o.atur(q)
        if t < t1 + .05 or t2 + .05 < t < t2 + .5:
            m = (o.titik_tangan("k") + o.titik_tangan("l")) / 2
            e.location = m + V((0, 0, -.19))
            e.location.z = max(.025, e.location.z)
            if t1 - .02 < t < t2:
                e["a"] = tuple(e.location)
        elif t < t2:
            e.location = (X[0] + .02, y - .28, .025)
        else:
            e.location = (X[1], y - .28, .025)
        for i, d in enumerate(tt):
            j = i % 3
            t0 = [.05 + i * .17, t1 + .35 + (i - 3) * .17, t3 - .1 + (i - 6) * .28][i // 3]
            pil = i // 3
            u = t - t0
            zz = 2.55 - 4.9 * u * u
            lt = [(.03 if t < t1 - .1 else .2), .03 if t < t2 + .4 else .2, z_hid][pil]
            d.hide_render = u < 0 or zz < lt
            d.location = (X[pil] + (.02 if pil == 2 else 0), y - (.28 if pil < 2 else .12), max(zz, lt))
    return dict(kam=kam(3.9, (0, .5, 1.02), (0, -1, .07), 60), gerak=gerak, obj=lambda: o.objek() + anak(e) + tt, zoom=(1., 1.10, .5, .42))


@shot
def lapis():
    set_potong("lengkung", "siang", basah_=.25)
    lantai_kayu()
    lampu_gantung((.9, 1.3, 1.95), .5, 30)
    lampu("AREA", (-1.2, -3.4, 2.), 45, "#F2EBDD", 1.4, (0, .8, 1.))
    mk = polos("kedap", "#15171B", .28, tonjol=.3, sk=25, kilap=.8)
    kr = R.kerikil()
    pp = R.pipa_buang()
    # parit galian di belakang lapisan
    R.pita(R_ + .24, R_ + .56, tanah("humus"), -.006, nama="parit")
    lp = [None]
    o = Orang()
    a = pose(p=(-.1, .85, .024), hadap=0, tk=(-.30, -.05, .90), sk=(-1, .3, 0), ark=(.6, -.2, -.6), jk=1, tl=(.27, -.05, .90), sl=(1, .3, 0), arl=(-.6, -.2, -.6), jl=1, kepala=(-22, 18, 0), lihat=(-.3, .5), senyum=.3)
    b = {**a, "kepala": (24, 20, 0), "lihat": (.4, .5)}
    c = {**a, "kepala": (0, 2, 0), "lihat": (0, 0), "senyum": 1.1, "alis": .5, "mata": .85, "tl": (.32, -.30, 1.16), "arl": (0, 0, 1), "jl": .95}
    t0, t1, t2 = K(33.9), K(35.92), K(37.0)
    air = polos("tetes", "#8CCBE8", .05, kilap=1., variasi=0.)
    tt = [bola((0, 0, 0), (.018, .018, .024), air, None, 10, 8, "tetes") for _ in range(36)]

    def gerak(t):
        u = halus(t0, t0 + 1.5, t)
        if lp[0]:
            bpy.data.objects.remove(lp[0])
            lp[0] = None
        if u > .02:
            lp[0] = R.pita(R_ + .245, R_ + .305, mk, -.035, .5 - u / 2, .5 + u / 2, "kedap")
        for x in kr:
            jatuh(x, t, t1 + .85 * (x["z"] / 3.2) + .2 * (x["t"] * 7 % 1), .5, .16)
        for i, x in enumerate(pp):
            w = pegas((t - t2 - .1 * (i // 2)) / .5)
            x.scale = (max(.001, w),) * 3
            x.hide_render = w <= .01
        for i, d in enumerate(tt):
            s = -1 if i % 2 else 1
            uu = (t - t2 - .45 - (i // 2) * .055)
            d.hide_render = not 0 < uu < .7
            d.location = (s * (R_ + .42) + .02 * math.sin(i * 7), -.17 - .22 * uu, -.20 - 3.5 * uu * uu)
        o.atur(antara([(0., a), (t0 + .5, a), (t0 + 1.2, b), (t1 + .6, b), (t2, a), (t2 + .5, c)], t))
    return dict(kam=kam(6.4, (0, 0, 1.35), (0, -1, .08), 60), gerak=gerak, obj=lambda: o.objek() + kr + pp + tt + ([lp[0]] if lp[0] else []), zoom=(1., 1.05, .5, .55))


# ================================================================== 5
def tanah_hujan():
    """tanah basah dengan alur air mengalir & lapisan hitam tersingkap"""
    def f(s, b):
        p = s.posisi()
        w = s.nilai("alir")
        ad = s.N.new("ShaderNodeVectorMath")
        k = s.N.new("ShaderNodeCombineXYZ")
        s.L.new(w, k.inputs[2])
        s.L.new(p, ad.inputs[0]), s.L.new(k.outputs[0], ad.inputs[1])
        butir, pasir = s.bising(p, 8, 6, .7), s.bising(p, 45, 4, .8)
        alur = s.bising(s.skala(ad.outputs[0], (3.2, 1., .55)), 1.5, 4, .6, .6)
        al = s.peta(alur, .52, .60)
        kikis = s.nilai("kikis")
        bk = s.bising(s.skala(p, (1, 1, .7)), .9, 3)
        lb = s.peta(s.hit("ADD", bk, s.hit("MULTIPLY", kikis, .20)), .66, .69)
        lb = s.hit("MULTIPLY", lb, s.peta(s.xyz(p)[2], 1.9, 2.5))
        c = s.campur(s.peta(butir, .3, .7), "#4A2E1B", "#7A5030")
        c = s.campur(s.hit("MULTIPLY", al, .8), c, "#A87B50")
        c = s.campur(lb, c, "#15171B")
        s.isi(b.inputs["Base Color"], c)
        s.isi(b.inputs["Roughness"], s.campur(s.hit("MAXIMUM", al, lb), "#b0b0b0", "#303030"))
        s.isi(b.inputs["Normal"], s.timbul(s.bising(s.skala(ad.outputs[0], (6, 2, 1.2)), 4, 3), .5, .03, s.timbul(butir, .7, .05)))
    return bahan("tanah_hujan", f)


@shot
def hanyut():
    set_luar("hujan", "lengkung", rumput=False)
    m = tanah_hujan()
    for q in D.sc.objects:
        if q.name.startswith(("bukit", "bank", "ambang", "halaman")) and q.type == "MESH":
            q.data.materials.clear()
            q.data.materials.append(m if not q.name.startswith("halaman") else tanah("tanah"))
    setel("tanah", "basah", 1.)
    lampu("AREA", (0, -8, 5), 500, "#DCE6F2", 5, (0, 0, 1.5))
    lampu_gantung((0, 1.5, 1.95), .5, 60)
    o = Orang()
    p0 = (-.15, -.62, 0)
    G = gumpalan(40, 21, (.02, .07), m)
    Q = random.Random(7)
    par = [(Q.uniform(-.4, 4.2), Q.uniform(-2.6, 2.6)) for _ in G]
    # membelakangi bukit, tangan merentang menahan tanah di atas pintu
    a = pose(p=(1.35, -1.0, 0.0), hadap=205, tk=(-.42, -.22, 1.28), tl=(.42, -.22, 1.28), ark=(-.3, -.3, 1), arl=(.3, -.3, 1), sk=(-1, .2, -.5), sl=(1, .2, -.5), condong=12, ak=(-.16, .22, 0), al=(.16, .05, 0), kepala=(-30, 20, 0), mata=1.3, alis=1, alis_m=1.2, senyum=-.7, mulut=.7)
    b = pose(p=(1.35, -1.0, 0.0), hadap=18, tk=(-.46, .10, 1.10), tl=(.46, .10, 1.10), ark=(-.6, .5, .5), arl=(.6, .5, .5), sk=(-1, 0, -.5), sl=(1, 0, -.5), condong=-8, ak=(-.18, -.15, 0), al=(.18, -.15, 0), kepala=(0, 0, 0), mata=1.3, alis=1.1, alis_m=1.3, senyum=-.8, mulut=.9)
    c = {**b, "mulut": .1, "mata": .6, "kepala": (-8, 6, 6), "senyum": -.6}

    def gerak(t):
        setel("tanah_hujan", "alir", t * 1.5)
        setel("tanah_hujan", "kikis", halus(.2, 3.4, t))
        q = antara([(0., a), (1.5, a), (1.95, b), (3.2, b), (3.6, c)], t)
        g = .03 * math.sin(t * 12) * (t < 3.2)
        q["tk"], q["tl"] = V(q["tk"]) + V((0, 0, g)), V(q["tl"]) + V((0, 0, -g))
        o.atur(q)
        for x, (t0, xx) in zip(G, par):
            u = (t - t0) * .8
            x.hide_render = not 0 < u < 2.2
            y = 1.9 - 1.6 * u
            yy = max(y, -.35)
            x.location = (xx * (1 + .1 * u), yy, tinggi(xx, max(yy, .02)) + .03 if yy > 0 else max(.03, tinggi(xx, .02) - (0 - y) * 4))
            x.rotation_euler = (u * 8, u * 3, 0)
    return dict(kam=kam(6.6, (.35, 0, 2.0), (-.08, -1, .12), 45), gerak=gerak, obj=lambda: [], penuh=True, hujan=("semua", -9), zoom=(1., 1.05, .55, .5))


@shot
def tumbuh():
    set_luar("siang", "lengkung", tumbuh=-1.2, cer=False)
    lampu_gantung((0, 1.5, 1.95), .5, 60)
    t_ = [g for g in bpy.data.node_groups if "tumbuh" in g.nodes]
    b = pose(p=(1.45, -1.5, 0.), hadap=-24, tk=(-.32, -.06, .90), sk=(-1, .3, 0), ark=(.6, -.2, -.6), jk=1, tl=(.29, -.06, .90), sl=(1, .3, 0), arl=(-.6, -.2, -.6), jl=1, kepala=(-14, 16, 0), senyum=1., alis=.6)
    o = Orang()
    o.atur(b)

    def gerak(t):
        for g in t_:
            g.nodes["tumbuh"].outputs[0].default_value = campur(-1.0, 13., halus(.0, 1.5, t) * .55 + .45 * min(1, t / 1.5))
    return dict(kam=kam(6.6, (.2, 0, 2.0), (-.08, -1, .12), 45), gerak=gerak, obj=lambda: [], penuh=True, zoom=(1.05, 1., .5, .5))


@shot
def akar():
    set_potong("lengkung")
    z0 = tinggi(0, .01, False)
    Q = random.Random(11)
    m = polos("akar", "#D8BD8E", .7, tonjol=.3, sk=30)
    J = []
    for i in range(84):
        x = Q.uniform(-1.25, 1.25)
        p, d, r = V((x, -.012 + Q.uniform(-.01, .008), tinggi(x, .01, False) - .02)), V((Q.uniform(-.3, .3), 0, -1)), Q.uniform(.0045, .010)
        L_ = Q.uniform(.5, 1.25) if i % 3 == 0 else Q.uniform(.22, .6)
        n = 16
        pts = [p.copy()]
        for k in range(n):
            d = (d + V((Q.uniform(-.42, .42), Q.uniform(-.05, .05), -.12))).normalized()
            p = p + d * L_ / n
            p.y = min(-.006, max(-.035, p.y))
            if math.hypot(p.x, p.z - S_) < R_ + .29:
                break
            pts.append(p.copy())
        if len(pts) < 14:
            pts += [pts[-1] + V((.004 * j, 0, -.001)) for j in range(1, 15 - len(pts))]
        J.append((pts, r, Q.uniform(0, .25)))
        for c in range(3 if i % 3 == 0 else 1):
            k0 = Q.randrange(4, 11)
            q, dd, cc = pts[k0].copy(), V((Q.choice((-1, 1)) * .9, 0, -.6)), [pts[k0].copy()]
            for k in range(9):
                dd = (dd + V((Q.uniform(-.4, .4), 0, -.12))).normalized()
                q = q + dd * L_ * .35 / 9
                if math.hypot(q.x, q.z - S_) < R_ + .29:
                    break
                cc.append(q.copy())
            J.append((cc, r * .55, .25 + k0 / 16 * .6))
    ob = mesh("akar", [(0, 0, 0)] * 3, [(0, 1, 2)], m)

    def gerak(t):
        v, f = [], []
        for pts, r, t0 in J:
            u = halus(0, 1, (t - .1 - t0 * 1.6) / 1.7)
            if u <= .02:
                continue
            k = u * (len(pts) - 1)
            i = int(k)
            P = pts[:i + 1]
            if i < len(pts) - 1:
                P = P + [pts[i].lerp(pts[i + 1], max(.05, k - i))]
            if len(P) < 2:
                continue
            n = len(P)
            hv, hf = selongsong(P, [r * (1 - .85 * j / (n - 1)) * (.4 + .6 * u) for j in range(n)], 6)
            b = len(v)
            v += hv
            f += [tuple(x + b for x in q) for q in hf]
        if f:
            ganti(ob, v, f)
    return dict(kam=kam(2.9, (0, 0, z0 - .72), (0, -1, .05), 60), gerak=gerak, obj=lambda: [ob], zoom=(1.08, 1., .5, .4))


def set_kambing(**k):
    set_luar("siang", "lengkung", **k)
    lampu_gantung((0, 1.5, 1.95), .5, 60)


@shot
def kambing():
    set_kambing()
    o, g = Orang(), Kambing()
    Y = -2.6
    po = (-.75, Y + .3, 0.)
    a = pose(p=po, hadap=20, tk=(-.32, -.06, .90), sk=(-1, .3, 0), ark=(.6, -.2, -.6), jk=1, tl=(.29, -.06, .90), sl=(1, .3, 0), arl=(-.6, -.2, -.6), jl=1, kepala=(0, 6, 0), senyum=.9)
    b = pose(p=po, hadap=52, tk=(-.30, -.10, .88), tl=(.30, -.16, .95), kepala=(10, -8, 0), senyum=.1, alis=1., mata=1.25, lihat=(.1, -.3), mulut=.25)
    c = pose(p=po, hadap=46, tk=(-.36, -.20, 1.02), tl=(.36, -.24, 1.02), ark=(-.6, -.5, .3), arl=(.6, -.5, .3), sk=(-.6, .6, -.6), sl=(.6, .6, -.6), bahu=.8, kepala=(-30, 0, 10), senyum=-.1, alis=.9, alis_m=.7, mata=.9)
    x0, x1, t1 = 2.5, .62, K(49.6)

    def gerak(t):
        u = min(1, t / t1)
        x = campur(x0, x1, u)
        jl_ = u < 1
        mk = halus(t1 + .1, t1 + .5, t)
        ky = mk * .5 * (1 + math.sin(t * 13))
        lt = halus(K(50.2), K(50.5), t) - halus(K(51.2), K(51.6), t)
        g.atur(p=(x, Y, dasar_z(x, Y) + (.012 * abs(math.sin(t * 9)) if jl_ else 0)), hadap=-90 + 22 * mk * lt, leher=campur(6 * math.sin(t * 9) * jl_, 92, mk * (1 - lt)), kepala=(-20 * lt, 0, 0), rahang=ky if lt < .5 else .4 * (math.sin(t * 16) > 0),
               kaki=g.jalan(t * 1.75, 24) if jl_ else {}, mata=.5, ekor=16 * math.sin(t * 11), telinga=6 * math.sin(t * 5))
        q = antara([(0., a), (.35, a), (.75, b), (K(50.1), b), (K(50.5), c)], t)
        q["mata"] *= kedip(t, 2.2)
        o.atur(q)
    return dict(kam=kam(3.7, (-.02, Y, .98), (.04, -1, .12), 50), gerak=gerak, obj=lambda: o.objek() + g.objek(), zoom=(1., 1.05, .55, .5))


# ================================================================== 6
@shot
def gelap():
    w = bpy.data.worlds.new("gelap")
    D.sc.world = w
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[1].default_value = 0
    lampu("AREA", (-1.6, -1.2, 2.2), 1.3, "#6E8BFF", .8, (0, 0, 1.4))
    lampu("AREA", (1.7, .9, 1.9), 1.6, "#5F7BE8", .8, (0, 0, 1.4))
    ml = pancar("mata_gelap", "#FFFFFF", 1.)
    o = Orang()
    # mata sedikit berpendar supaya terbaca di gelap
    for m in bpy.data.materials:
        if m.name.startswith("mata#4A"):
            b = m.node_tree.nodes["Principled BSDF"]
            m.node_tree.links.new(b.inputs["Base Color"].links[0].from_socket, b.inputs["Emission Color"])
            b.inputs["Emission Strength"].default_value = .55
    a = pose(kepala=(0, 0, 0), senyum=.1, mata=.95, lihat=(-.5, 0))
    th = K(55.35)

    def gerak(t):
        x = -.24 + .30 * halus(.6, th, t) + .015 * math.sin(t * 6)
        q = dict(a)
        q["lihat"] = (math.sin(t * 1.9) * .9 if t < th - .5 else .3, 0)
        q["mata"] = .95 * kedip(t, 1.7)
        z = .012 * abs(math.sin(t * 6))
        if t >= th:
            u = t - th
            q["mata"] = 1.38 if u < .55 else 1.25 * (kedip(u, .5, .1))
            q["lihat"] = (0, 0)
            q["alis"], q["alis_m"], q["mulut"], q["senyum"], q["lebar"] = 1.4, 1.2, .1 if u < .42 else .8, -.8, 1.1
            if u > .42:
                w_ = (u - .42) * 3.1
                z = .16 * abs(math.sin(math.pi * w_)) * max(.4, 1 - u * .2)
                q["miring"] = 7 * math.sin(math.pi * w_)
            x = .06
        q["p"] = (x, 0, z)
        o.atur(q)
    return dict(kam=kam(1.55, (0, 0, 1.30), (0, -1, 0), 70), gerak=gerak, obj=lambda: o.objek(), eks=.2)


def kabut_ruang(rapat=.05, y0=-.1):
    """volume kabut sungguhan di dalam ruang -> berkas cahaya terlihat"""
    m = bpy.data.materials.new("kabut")
    m.use_nodes = True
    s = Simpul(m.node_tree)
    s.N.remove(s.N["Principled BSDF"])
    v = s.N.new("ShaderNodeVolumeScatter")
    v.inputs["Density"].default_value = rapat
    v.inputs["Anisotropy"].default_value = .55
    s.L.new(v.outputs[0], s.N["Material Output"].inputs["Volume"])
    o = balok((0, (y0 + DALAM) / 2, 1.36), (2 * R_ - .02, DALAM - y0 - .02, 2.70), m, 0)
    c = D.sc.cycles
    c.volume_bounces = 0
    o.visible_shadow = True
    return o


@shot
def buka():
    mt = set_luar("siang", "depan", isi=False, kolam_=False)
    mt.location = (-1.2, -9, 4.6)
    mt.rotation_euler = (V((.15, 1.6, .3)) - V((-1.2, -9, 4.6))).to_track_quat("-Z", "Y").to_euler()
    mt.data.energy = 11
    lantai_kayu()
    karpet((0, 1.35, .025))
    lampu("AREA", (.6, 2.9, 2.3), 7, "#FFC98A", .8, (-.2, .9, 1.))
    kabut_ruang(.055)
    po = D.PORO
    cx, cz, r = JENDELA
    tp = piringan((cx, .13, cz), r + .06, kayu("tutup", "#6B4526", "#3E2512", (8, 8, 1), .7))
    meja((-1.05, 1.55, .024))
    o = Orang()
    P0 = (-.18, 1.25, .024)
    a = pose(p=P0, hadap=0, tk=(-.30, -.15, .85), tl=(.30, -.15, .85), kepala=(0, 0, 0), alis=.5)
    b = pose(p=P0, hadap=8, tk=(-.02, -.30, 1.42), ark=(.9, .1, .2), sk=(-1, -.2, -.2), tl=(.30, -.12, .86), kepala=(0, -4, 0), condong=-6)
    c = pose(p=P0, hadap=128, tk=(-.30, -.12, .88), tl=(.10, -.28, 1.44), arl=(-.7, .3, .4), sl=(1, 0, -.2), kepala=(30, 2, 0), senyum=1.15, alis=.7, mata=.62, mulut=.3)
    d = {**c, "tk": (-.42, -.20, 1.05), "ark": (-.5, -.4, .6), "mata": .85}
    t0 = K(57.6)

    def gerak(t):
        u = halus(t0, t0 + 1.2, t)
        po.rotation_euler.z = math.radians(112 * u)
        w = halus(t0 - .7, t0 - .2, t)
        tp.location = (cx - 1.0 * w, .13, cz)
        tp.hide_render = w >= 1
        o.atur(antara([(0., a), (t0 - .5, a), (t0 + .1, b), (t0 + 1.2, b), (t0 + 1.9, c), (t0 + 2.4, d)], t))
    return dict(kam=((.62, 3.05, 1.50), (-.12, 0, 1.02), 21), gerak=gerak, obj=lambda: [], penuh=True, eks=.35, debu=True, zoom=(1., 1.05, .55, .45), spl=1.5)


# ================================================================== 7
@shot
def obeng():
    import perabot
    set_luar("siang", "depan", kolam_=False)
    for q in [q for q in D.PORO.children_recursive if q.parent and q.parent.name.startswith("engsel")]:
        bpy.data.objects.remove(q)
    balok((-.05, -.05, 0), (.10, .02, .06), polos("engsel_kecil", "#B9BDC2", .3, 1.), .004, induk=D.PORO)
    o, b_ = Orang(), perabot.obeng()
    ds = dict(p=(-.38, -.95, 0.), hadap=22)
    a = pose(**ds, tk=(-.30, -.28, 1.18), ark=(.1, -.3, 1), jk=1, sk=(-1, .2, -.5), tl=(.30, -.06, .90), sl=(1, .3, 0), arl=(-.6, -.2, -.6), jl=1, kepala=(-12, 8, 0), senyum=1.1, alis=.7, mata=.8, condong=-4)
    b = {**a, "tk": (-.34, -.30, 1.42), "kepala": (-12, 12, 5), "lebar": 1.2}
    c = {**a, "tk": (-.10, -.24, .98), "ark": (.8, -.2, .6), "kepala": (-16, 6, -4), "mata": .55}

    def gerak(t):
        q = antara([(0., a), (.3, a), (.7, b), (1.2, b), (1.45, a), (1.7, b), (2.1, b)], t)
        q["mata"] *= kedip(t, 3, .8)
        o.atur(q)
        pegang(b_, o.titik_tangan("k"), (.15, -.1, 1))
        b_.rotation_quaternion = b_.rotation_quaternion @ Euler((0, 0, t * 9)).to_quaternion()
    return dict(kam=kam(3.15, (-.08, -.6, .98), (-.05, -1, .05), 55), gerak=gerak, obj=lambda: o.objek() + anak(b_), zoom=(1., 1.07, .5, .42))


@shot
def gelinding():
    set_luar("siang", "depan")
    po = D.PORO
    for q in [q for q in po.children_recursive if q.parent and q.parent.name.startswith("engsel")]:
        bpy.data.objects.remove(q)
    bd = next(q for q in po.children if q.name.startswith("badan_pintu"))
    lampu_gantung((0, 1.5, 1.95), .5, 60)
    lantai_kayu()
    r = PINTU[2] - .012
    ek = balok((PINTU[0] + PINTU[2] + .02, -.2, 1.02), (.09, .02, .06), polos("engsel_kecil", "#B9BDC2", .3, 1.), .004)
    o, g = Orang(), Kambing()
    PO = (-.85, -.75, 0.)
    t1 = K(65.45)          # pintu ditarik
    t2 = K(66.35)          # lepas & mulai menggelinding
    buka_ = pose(p=PO, hadap=100, tk=(-.12, -.36, .98), ark=(0, -1, .1), jk=1, tl=(.24, -.10, .92), kepala=(-50, 4, 0), senyum=1., alis=.6)
    tarik = {**buka_, "tk": (-.10, -.16, .98), "condong": -8}
    kaget_ = pose(p=PO, hadap=62, tk=(-.36, -.22, 1.20), tl=(.36, -.22, 1.20), ark=(-.3, -.3, 1), arl=(.3, -.3, 1), kepala=(10, 0, 0), senyum=-.4, mata=1.35, alis=1.3, mulut=.8)
    A0, A1 = V((PINTU[0], -.22, PINTU[1])), None

    def jalur(u):
        """u: jarak tempuh (m) -> posisi & arah pintu"""
        p = [V((.52, -.30, 0)), V((1.1, -1.5, 0)), V((2.4, -2.9, 0)), V((5.4, -4.2, 0))]
        tt = min(1.4, u / 6.6)
        a_ = [p[0].lerp(p[1], tt), p[1].lerp(p[2], tt), p[2].lerp(p[3], tt)]
        b_ = [a_[0].lerp(a_[1], tt), a_[1].lerp(a_[2], tt)]
        return b_[0].lerp(b_[1], tt), (b_[1] - b_[0]).normalized()

    def gerak(t):
        if t < t2:
            u = halus(t1, t2 - .25, t)
            po.rotation_euler.z = math.radians(38 * u)
            j = halus(t2 - .25, t2, t)
            bd.rotation_euler = (0, .25 * j, 0)
            bd.location = (-r, 0, -.23 * j)
            o.atur(antara([(0., buka_), (t1, buka_), (t2 - .3, tarik), (t2 - .02, kaget_)], t))
        else:
            u = t - t2
            s = .6 * u + 1.25 * u * u
            p, d = jalur(s)
            po.rotation_euler = (0, 0, 0)
            po.location = (0, 0, 0)
            bd.rotation_mode = "XYZ"
            hd = math.atan2(d.y, d.x)
            w = halus(0, .35, u)
            bd.location = V((PINTU[0] - .1, -.45, PINTU[1] - .23)).lerp(V((p.x, p.y, r + tinggi(p.x, p.y) * .6)), w)
            bd.rotation_euler = (.10 * math.sin(u * 5), s / r, hd)
            tl_ = u - .55
            if tl_ < 0:
                o.atur(antara([(0, kaget_), (.6, kaget_)], u))
            else:
                x, dx = jalur(max(0, 1.55 * tl_ + .75 * tl_ * tl_ - .1))
                h = math.degrees(math.atan2(dx.x, -dx.y))
                m = halus(0, .3, tl_)
                q = pose(p=tuple(V(PO).lerp(V((x.x - .25, x.y - .1, 0)), halus(0, .6, tl_))), hadap=campur(62, h, m), kepala=(0, 4, 0), mata=1.3, alis=1.2, alis_m=1., mulut=.9, senyum=-.5)
                l = lari(tl_ * 2.6)
                q.update({k: _c(q[k], l[k], m) for k in l})
                q["tk"], q["tl"] = _c(q["tk"], (-.2, -.48, 1.12), .55), _c(q["tl"], (.2, -.48, 1.12), .55)
                o.atur(q)
        # kambing menoleh mengikuti pintu
        px = bd.matrix_world.translation if t >= t2 else V((.5, 0, 0))
        gx, gy = 1.85, -1.0
        ar = math.degrees(math.atan2(px.x - gx, -(px.y - gy)))
        hd = -40
        g.atur(p=(gx, gy, tinggi(gx, gy)), hadap=hd, kepala=(max(-75, min(75, ar - hd)) * .9, -4, 0), rahang=.5 * (1 + math.sin(t * 10)) * .8, mata=.42, ekor=10 * math.sin(t * 6))
    from orang import _campur as _c
    return dict(kam=kam(6.1, (.58, -1.1, 1.30), (.04, -1, .15), 45), gerak=gerak, obj=lambda: o.objek() + g.objek() + anak(bd), fps=30, zoom=(1.03, 1., .5, .5))


@shot
def engsel():
    set_luar("siang", "depan", kolam_=False)
    lampu_gantung((0, 1.5, 1.95), .5, 60)
    lantai_kayu()
    po = D.PORO
    o = Orang()
    ds = dict(p=(-.47, -.80, 0.))
    a = pose(**ds, hadap=60, tk=(-.22, -.20, .92), tl=(.10, -.40, 1.02), arl=(0, -1, .1), jl=.9, kepala=(-24, 2, 0), senyum=.5, alis=.3)
    b = pose(**ds, hadap=24, tk=(-.30, -.05, .90), sk=(-1, .3, 0), ark=(.6, -.2, -.6), jk=1, tl=(.27, -.05, .90), sl=(1, .3, 0), arl=(-.6, -.2, -.6), jl=1, kepala=(-4, 4, 0), senyum=1.1, alis=.6, mata=.8)
    c = {**b, "kepala": (-4, -14, 0), "mata": .5}

    def gerak(t):
        u = halus(.35, 1.05, t) - halus(1.25, 1.95, t)
        po.rotation_euler.z = math.radians(62 * u)
        q = antara([(0., a), (1.9, a), (2.25, b), (2.45, c), (2.65, b), (2.85, c), (3.05, b)], t)
        if t < 1.95:
            q["tl"] = (.10 - .05 * u, -.40 + .10 * u, 1.02)
            q["kepala"] = (-24 + 30 * u, 2, 0)
        o.atur(q)
    return dict(kam=kam(3.5, (.24, -.3, 1.0), (.10, -1, .04), 55), gerak=gerak, obj=lambda: o.objek() + anak(po), zoom=(1., 1.10, .60, .45))


# ================================================================== 8
@shot
def pengap():
    A.awal_alam("siang")
    p = profil("lengkung")
    R.ruang(p, bata("bata"))
    isi_kamar(lamp=70)
    D.sc.world.node_tree.nodes["Background"].inputs[1].default_value = .12
    next(q for q in D.sc.objects if q.name == "matahari").hide_render = True
    lampu("AREA", (-1.3, -1.6, 2.2), 38, "#FFE9C2", 1., (0, 1.1, .9))
    lampu("SPOT", (1.5, .1, 2.35), 420, "#FFE3A8", .05, (-.7, 1.5, .0)).data.spot_size = .55
    kabut_ruang(.10, -.0)
    balok((0, -.02, -.28), (4, .04, .6), kayu('lantai_tepi', '#7A5232', '#4A2F1B', (1.5, 7, 7), .5), 0)
    o, g = Orang(), Kambing()
    ds = dict(p=(-.40, .95, .03), tk=(-.05, -.275, 1.30), ark=(.35, .1, .9), jk=.92, sk=(-1, -.5, -.9), tl=(.29, -.06, .84))
    a = pose(**ds, hadap=6, kepala=(0, 0, 0), alis=.6, alis_m=1., senyum=-.7, mata=.6)
    b = pose(**ds, hadap=16, kepala=(38, -10, 0), alis=-.3, alis_m=-.8, senyum=-.5, mata=.62, lihat=(.6, -.4))
    t1, t2 = K(73.6), K(74.6)

    def gerak(t):
        u = halus(t2, t2 + .9, t)
        q = antara([(0., a), (t1, a), (t1 + .9, b)], t)
        q["mata"] *= kedip(t, 2.4)
        if t < .9:
            q["tk"] = _campur((-.28, -.1, .8), q["tk"], halus(.25, .75, t))
        o.atur(q)
        k2 = halus(t2 + 1.9, t2 + 2.1, t)
        g.atur(p=(.50, 1.0, .03), hadap=-14, kepala=(campur(6, -44, u), campur(-2, 2, u), 0), mata=campur(.55, .42, u) * (0 if .0 < t - t2 - 1.6 < .14 else 1), lihat=(campur(0, -.5, u), .2 * u), rahang=.4 * (1 + math.sin(t * 9)) * (1 - u), telinga=-6 * u, ekor=8 * math.sin(t * 5))
    from orang import _campur
    return dict(kam=kam(2.75, (.02, .95, 1.08), (0, -1, .03), 50), gerak=gerak, obj=lambda: o.objek() + g.objek(), zoom=(1., 1.12, .5, .42), bau=True, eks=.35, spl=1.3)


@shot
def cerobong():
    set_potong("lengkung", bt=False)
    isi_kamar(lamp=45)
    lampu("AREA", (-1.2, -3.4, 2.), 45, "#F2EBDD", 1.4, (0, .8, 1.))
    Q = R.batu_tanam(profil("lengkung"))
    for q in list(D.sc.objects):
        if q.name.startswith("tanam") and .5 < q.location.x < 1.4 and q.location.z > 2:
            bpy.data.objects.remove(q)
    g = R.cerobong(2.55)
    bd = next(q for q in g.children if q.name.startswith("cerobong"))
    tp = [q for q in g.children if q != bd]
    zt = {q.name: q.location.z for q in tp}
    vz = [v.co.z for v in bd.data.vertices]
    z0, z1 = min(vz), max(vz)
    uv = bd.data.uv_layers.active
    o, kb = Orang(), Kambing()
    a = pose(p=(-.45, .85, .03), hadap=8, tk=(-.05, -.275, 1.30), ark=(.35, .1, .9), jk=.92, sk=(-1, -.5, -.9), kepala=(0, 0, 0), alis_m=1., senyum=-.7, mata=.6)
    b = pose(p=(-.45, .85, .03), hadap=8, tk=(-.42, -.02, .98), tl=(.42, -.02, .98), ark=(-.6, -.2, .3), arl=(.6, -.2, .3), condong=-9, bahu=.7, kepala=(0, 22, 0), senyum=1., mata=0., alis=.6)
    t0 = K(76.2)

    def gerak(t):
        u = pegas((t - t0) / 1.0)
        u = halus(0, .75, t - t0) if t < t0 + .75 else 1.
        zz = campur(z0 + .02, z1, u)
        for v, q in zip(bd.data.vertices, vz):
            v.co.z = z0 if q == z0 else zz
        for l in bd.data.loops:
            c = uv.data[l.index].uv
            uv.data[l.index].uv = (c[0], bd.data.vertices[l.vertex_index].co.z)
        bd.data.update()
        for q in tp:
            q.location.z = zt[q.name] - (z1 - zz)
        for q in [bd] + tp:
            q.hide_render = t < t0
        o.atur(antara([(0., a), (t0 + .7, a), (t0 + 1.2, b)], t))
        kb.atur(p=(.42, 1.0, .03), hadap=-16, kepala=(-10, 14 * halus(t0 + .6, t0 + 1., t), 0), mata=.5)
    return dict(kam=kam(7.4, (0, 0, 1.75), (0, -1, .08), 60), gerak=gerak, obj=lambda: o.objek() + kb.objek() + [bd] + tp, asap=((.95, .16, z1 + .4), t0 + .8), zoom=(1., 1.04, .55, .45))


# ================================================================== 9
@shot
def panas():
    set_luar("panas", "depan", cer=True)
    g, ub = termometer((-1.02, -3.3, -.05), 1.75, .4)
    g.rotation_euler.z = math.radians(-6)
    balok((0, .05, .1), (.07, .05, 1.3), kayu("papan_termo", "#C89B63", "#8E6537", (6, 6, 1.2), .5), .01, induk=g)

    def gerak(t):
        ub(campur(.38, .97, halus(.15, 1.35, t)) + .012 * math.sin(t * 26) * (t > 1.2))
        g.scale = (1.75 * (1 + .02 * math.sin(t * 26) * (t > 1.2)),) * 3
    return dict(kam=kam(5.6, (-.35, -1.6, 1.62), (.02, -1, .12), 45), gerak=gerak, obj=lambda: anak(g), terik=True, zoom=(1., 1.05, .4, .45))


def kamar_tidur(lamp=26):
    isi_kamar(lamp=lamp)
    rj = ranjang((.72, 2.45, .024), 90)
    kr = kursi((-.86, 1.15, .024), 24)
    jam((.0, DALAM - .03, 2.12), 1.1)
    tm, ub = termometer((-.08, DALAM - .04, 1.05), .62, .20)
    meja((-.15, .95, .024), .2, .42)
    return rj, kr, ub


def tidur_kursi(o, t, kr=(-.86, 1.15), hd=24):
    n = math.sin(t * 2.1)
    r = math.radians(hd)
    q = pose(p=(kr[0], kr[1], .024), hadap=hd, pinggul=(0, .04, .53), condong=-16 + .8 * n, ak=(-.11, -.52, 0), al=(.11, -.50, 0), lk=(-.1, -1, .6), ll=(.1, -1, .6),
             tk=(-.10, -.20, .72 + .008 * n), tl=(.10, -.19, .74 + .008 * n), ark=(.8, -.3, 0), arl=(-.8, -.3, 0), sk=(-1, .2, -.4), sl=(1, .2, -.4), kepala=(14, -14 - 1.5 * n, 15), mata=0., senyum=.5, mulut=.12 + .10 * max(0, n), lebar=.7)
    o.atur(q)


def kambing_ranjang(g, t, rj=(.72, 2.45)):
    """berbaring di ranjang: kepala di bantal (arah -X), menghadap kamera"""
    n = math.sin(t * 1.8 + 1)
    g.atur(p=(rj[0] - .12, rj[1] - .02, 0), hadap=-78, badan=(0, 0, .60), rot=(0, 0, 0), leher=34, kepala=(34, -16 - n, 0), mata=0., rahang=.12 + .1 * max(0, n), kaki={"dk": (-80, 150), "dl": (-80, 150), "bk": (-80, 150), "bl": (-80, 150)})


@shot
def adem():
    set_potong("lengkung", "panas")
    rj, kr, ub = kamar_tidur(30)
    R.cerobong(2.55)
    lampu("AREA", (-1.0, -3.4, 2.2), 42, "#CFE4FF", 1.6, (0, 1., .9))
    o, g = Orang(), Kambing(False)
    se = selimut(None, (-.70, .86, .60), (.62, .62), .10, "#35507A", 2)
    se.rotation_euler = (math.radians(22), 0, math.radians(24))
    s2 = selimut(None, (.98, 2.45, .50), (.86, .95), .30, "#B5462F", 4)
    s2.rotation_euler.z = math.pi / 2 * 0
    bt = kosong("bt", None, (.35, 1.45, .03))
    buntalan(bt, .9)

    def gerak(t):
        tidur_kursi(o, t)
        kambing_ranjang(g, t)
        s2.scale.z = 1 + .03 * math.sin(t * 1.8 + 1)
        ub(.20)
    return dict(kam=PT, gerak=gerak, obj=lambda: o.objek() + g.objek() + [s2], terik="luar", zoom=(1., 1.28, .5, .47), zz=((-.8, .9, 1.45), (.25, 2.2, 1.25)))


@shot
def suhu():
    A.awal_alam("siang")
    R.ruang(profil("lengkung"), bata("bata"))
    D.sc.world.node_tree.nodes["Background"].inputs[1].default_value = .35
    next(q for q in D.sc.objects if q.name == "matahari").hide_render = True
    lantai_kayu()
    tm, ub = termometer((0, DALAM - .05, .95), .95, .20)
    jam((-.42, DALAM - .03, 1.95), 1.4)
    rak_buku((.80, DALAM - .12, 1.05), .7)
    lampu("AREA", (-1.0, .8, 2.2), 26, "#FFE3BE", .7, (0, DALAM, 1.4))
    lampu("AREA", (1.2, 1.2, 1.6), 9, "#A9CFFF", .8, (0, DALAM, 1.4))

    def gerak(t):
        ub(.205 + .012 * math.sin(t * 3))
    return dict(kam=kam(2.2, (.0, DALAM, 1.22), (.18, -1, .02), 60), gerak=gerak, obj=lambda: anak(tm), zoom=(1., 1.14, .5, .42))


@shot
def tidur():
    A.awal_alam("siang")
    R.ruang(profil("lengkung"), bata("bata"))
    balok((0, -.02, -.28), (4, .04, .6), kayu('lantai_tepi', '#7A5232', '#4A2F1B', (1.5, 7, 7), .5), 0)
    D.sc.world.node_tree.nodes["Background"].inputs[1].default_value = .3
    next(q for q in D.sc.objects if q.name == "matahari").hide_render = True
    rj, kr, ub = kamar_tidur(30)
    lampu("AREA", (-1.3, -1.3, 2.2), 26, "#CFE4FF", 1.2, (-.4, 1.2, .8))
    lampu("AREA", (1.6, .9, 2.0), 14, "#FFD9A0", .5, (.4, 2.4, .7))
    o, g = Orang(), Kambing(False)
    se = selimut(None, (-.70, .86, .60), (.62, .62), .10, "#35507A", 2)
    se.rotation_euler = (math.radians(22), 0, math.radians(24))
    s2 = selimut(None, (.98, 2.45, .50), (.86, .95), .30, "#B5462F", 4)

    def gerak(t):
        tidur_kursi(o, t)
        kambing_ranjang(g, t)
        s2.scale.z = 1 + .03 * math.sin(t * 1.8 + 1)
    return dict(kam=kam(3.45, (-.14, 1.4, 1.02), (.16, -1, .14), 50), gerak=gerak, obj=lambda: o.objek() + g.objek() + [s2], zoom=(1., 1.07, .45, .45), zz=((-.62, .9, 1.35), (.30, 2.2, 1.15)))


# ================================================================== 10
def puncak(waktu="siang"):
    """puncak bukit untuk pohon"""
    mt = A.awal_alam(waktu)
    A.tanah_atas("bukit", -9, 9, True, jalan=False)
    x, y = 0., 2.0
    return x, y, tinggi(x, y)


@shot
def pohon():
    x, y, z = puncak()
    o, s = Orang(), sekop()
    ak, _, uj = A.cabang_pohon((x + .35, y, z), 2.3, 4, daun=False)
    gd = [batu(f"gd{i}", (.15, .13, .08), tanah("tanah"), i, .5) for i in range(7)]
    for i, q in enumerate(gd):
        q.location = (x + .35 + .19 * math.cos(i * .9), y + .16 * math.sin(i * .9), z + .0)
    p0 = (x - .32, y - .12, tinggi(x - .32, y - .12) - .01)
    a = pose(p=p0, hadap=72, tk=(-.14, -.34, 1.02), tl=(.10, -.34, .80), ark=(.4, -.8, 0), arl=(.4, -.8, 0), jk=.7, jl=.7, kepala=(-14, 6, 0), senyum=.4)
    b = pose(p=p0, hadap=60, tk=(-.10, -.26, 1.12), tl=(.12, -.34, .78), jk=1, jl=1, ark=(.4, -.6, -.4), arl=(.4, -.6, -.4), condong=16, kepala=(0, -10, 0), senyum=.6)
    c = {**b, "tk": (-.10, -.24, .98), "tl": (.12, -.32, .64), "condong": 24}
    d = pose(p=p0, hadap=18, tk=(-.30, -.05, .90), sk=(-1, .3, 0), ark=(.6, -.2, -.6), jk=1, tl=(.34, -.26, 1.18), arl=(0, 0, 1), jl=.95, kepala=(-6, 6, 4), senyum=1.2, alis=.6, mata=.85)
    t0 = K(93.7)
    bg = anak(ak)

    def gerak(t):
        u = (t - t0) / .3
        ak.location.z = z + (1.5 * (1 - u * u) if u < 1 else .06 * max(0, 1 - (2 * (u - 1) - 1) ** 2) if u < 2 else 0)
        ak.rotation_euler.y = .06 * math.exp(-3 * max(0, t - t0 - .3)) * math.sin((t - t0) * 16) if t > t0 else 0
        for q in bg:
            q.hide_render = t < t0
        for i, q in enumerate(gd):
            jatuh(q, t, t0 + .25 + i * .04, .3, .15)
        kk = [(0., a), (t0 + .35, a), (t0 + .6, b), (t0 + .75, c), (t0 + .95, b), (t0 + 1.1, c), (t0 + 1.3, b), (t0 + 1.45, c), (t0 + 1.9, d)]
        o.atur(antara(kk, t))
        if t0 + .5 < t < t0 + 1.65:
            dua_tangan(s, o)
        else:
            s.rotation_mode = "QUATERNION"
            pegang(s, V((x - .85, y - .3, tinggi(x - .85, y - .3) + .80)), (.12, .1, 1))
    return dict(kam=kam(3.9, (x + .05, y, z + .72), (0, -1, -.04), 50), gerak=gerak, obj=lambda: o.objek() + anak(s) + bg + gd, zoom=(1., 1.05, .5, .45))


def pohon_daun(x, y, z):
    ak, _, uj = A.cabang_pohon((x + .15, y, z), 2.3, 4, daun=False)
    kl = bpy.data.materials['kulit_kayu']
    rd = [V((-.10, 0, .55)), V((.12, .03, .80)), V((.34, .06, 1.02)), V((.50, .08, 1.16))]
    pipa(rd, [.032, .024, .016, .007], kl, ak, 'batang', 9)
    uj = uj + [rd[-1], rd[-1] + V((-.06, 0, .06)), rd[2], rd[-1] + V((.04, 0, .02))]
    bpy.context.view_layer.update()
    W = [ak.matrix_world @ u for u in uj]
    kiri, kanan = sorted([u for u in W if u.x < x + .15], key=lambda u: u.x), sorted([u for u in W if u.x >= x + .15], key=lambda u: -u.x)
    cth = [bpy.data.objects[f"daun{i}"].data for i in range(3)]
    Q = random.Random(8)

    def daun(p, s=1.):
        o = bpy.data.objects.new("daunpalsu", Q.choice(cth))
        taruh(o)
        o.location = p + V((Q.uniform(-.13, .13), Q.uniform(-.13, .10), Q.uniform(-.10, .13)))
        o.rotation_euler = (Q.uniform(-.9, .4), Q.uniform(-.8, .8), Q.uniform(0, 6.28))
        o.scale = (1.5 * s,) * 3
        return o
    return ak, kiri, kanan, daun


@shot
def daun():
    x, y, z = puncak()
    ak, kiri, kanan, bd = pohon_daun(x, y, z)
    tg = tangga(1.75)
    tx, ty = x - .72, y - .30
    tg.location = (tx, ty, tinggi(tx, ty) - .02)
    tg.rotation_euler.z = math.radians(118)
    o, g = Orang(), Kambing()
    # daun lama (sudah terpasang) + yang dipasang satu per satu + yang dimakan
    D_kiri = [bd(kiri[i % len(kiri)]) for i in range(170)]
    D_kanan = [bd(kanan[i % len(kanan)]) for i in range(150)]
    Q = random.Random(2)
    N_ = 7.17
    zt = tg.location.z + tg["anak"][3] + .012
    p0 = (tx + .08, ty + .02, zt)
    dkt = min(kiri, key=lambda u: (u - V((tx + .35, ty, zt + 1.35))).length)
    a = pose(p=p0, hadap=62, tk=(-.10, -.34, 1.30), ark=(.2, -.6, .8), jk=.85, sk=(-1, 0, -.6), tl=(.16, -.36, 1.42), arl=(0, -.5, .9), jl=.8, sl=(1, 0, -.6), ak=(-.07, 0, 0), al=(.07, 0, 0), kepala=(-6, 12, 0), mata=.65, alis_m=.9, senyum=-.3, mulut=.1)
    b = {**a, "tk": (-.16, -.24, 1.10), "kepala": (-10, 2, 4), "mulut": .3}
    lap = {**a, "tk": (-.04, -.20, 1.60), "ark": (.9, .2, .1), "kepala": (0, -6, 6), "mata": .3, "mulut": .4, "bahu": -.4}
    kk, u0 = [(0., a)], .0
    for i in range(9):
        k = .45 + i * .72
        kk += [(k, b if i % 4 != 3 else lap), (k + .36, a)]
    G0 = (x + .92, y + .16)

    def gerak(t):
        o.atur(antara(kk, t))
        n1 = 60 + int(16 * t)
        for i, q in enumerate(D_kiri):
            q.hide_render = i > n1
        n2 = 150 - int(19 * max(0, t - .4))
        for i, q in enumerate(D_kanan):
            q.hide_render = i > n2 or i < 8
        ky = .5 * (1 + math.sin(t * 15))
        gt = halus(.0, .3, math.sin(t * 2.4))
        g.atur(p=(G0[0], G0[1], tinggi(*G0) - .02), hadap=-62, badan=(0, .10, .66), rot=(-58, 0, 0), leher=22 - 14 * gt, kepala=(6 * math.sin(t * 2.4), 26 + 10 * gt, 0), rahang=ky, mata=.5,
               kaki={"dk": (-12, 70), "dl": (4, 80), "bk": (58, 0), "bl": (52, 6)}, ekor=20 * math.sin(t * 9), telinga=8 * math.sin(t * 6))
    return dict(kam=kam(4.75, (x + .12, y, z + 1.08), (0, -1, -.05), 50), gerak=gerak, obj=lambda: o.objek() + g.objek() + D_kiri + D_kanan, zoom=(1., 1.10, .52, .40))


@shot
def kaget():
    x, y, z = puncak()
    ak, kiri, kanan, bd = pohon_daun(x, y, z)
    tg = tangga(1.75)
    tx, ty = x - .72, y - .30
    tg.location = (tx, ty, tinggi(tx, ty) - .02)
    tg.rotation_euler.z = math.radians(118)
    o, g = Orang(), Kambing()
    dn = [bd(kiri[i % len(kiri)]) for i in range(160)]
    zt = tg.location.z + tg["anak"][3] + .012
    p0 = (tx + .08, ty + .02, zt)
    ds = dict(p=p0, ak=(-.07, 0, 0), al=(.07, 0, 0))
    a = pose(**ds, hadap=62, tk=(-.10, -.34, 1.30), ark=(.2, -.6, .8), jk=.85, tl=(.16, -.36, 1.42), arl=(0, -.5, .9), jl=.8, kepala=(-6, 10, 0), mata=.7, senyum=.2)
    b = pose(**ds, hadap=52, tk=(-.20, -.30, 1.14), jk=.85, ark=(.2, -.6, .8), tl=(.24, -.32, 1.14), arl=(0, -.5, .9), jl=.8, kepala=(16, -14, 0), mata=1.35, alis=1.3, senyum=-.2, mulut=.35, lihat=(.3, -.5))
    c = pose(**ds, hadap=14, tk=(-.27, -.14, .86), tl=(.27, -.14, .86), kepala=(-6, -2, 6), mata=.55, alis=0, alis_m=1.1, senyum=-.7, bungkuk=10, bahu=-.5)
    G0 = (x + .66, y - .12)
    pegd = bd(V((0, 0, 0)), .9)
    t1 = K(105.0)

    def gerak(t):
        q = antara([(0., a), (.25, a), (.55, b), (t1 + .5, b), (t1 + 1.1, c)], t)
        q["mata"] *= kedip(t, 2.9, .9)
        o.atur(q)
        ky = .5 * (1 + math.sin(t * 13)) * (t > .9)
        g.atur(p=(G0[0], G0[1], tinggi(*G0)), hadap=-24, leher=-4, kepala=(campur(-30, 12, halus(1.0, 1.5, t)), 10, 0), rahang=ky, mata=.42 * (0 if 2.2 < t < 2.34 else 1), ekor=14 * math.sin(t * 7))
        bpy.context.view_layer.update()
        m = g.rahang.matrix_world
        pegd.location = m @ V((.03, -.115, .012))
        pegd.rotation_euler = (1.2, .3 + .25 * ky, -.8)
    return dict(kam=kam(4.3, (x - .06, y, z + 1.12), (.03, -1, -.02), 55), gerak=gerak, obj=lambda: o.objek() + g.objek() + [pegd], zoom=(1., 1.12, .5, .42))


# ================================================================== 11
def rumah_jadi(waktu="senja"):
    mt = set_luar(waktu, "depan", cer=True, pohon=True, isi=True)
    lampu("POINT", (JENDELA[0], .5, 1.4), 30, "#FFB45E", .1)
    lampu("POINT", (.4, .9, 1.7), 45, "#FFB45E", .1)
    # lentera di samping pintu
    lampu_gantung((1.55, -.52, 1.30), .22, 22)
    balok((1.55, -.40, 1.53), (.03, .30, .03), polos("besi", "#24262A", .42, .9), .004)
    return mt


@shot
def jadi():
    rumah_jadi("senja")
    a, b = kam(6.6, (.1, -.6, 1.45), (.30, -1, .16), 38), kam(8.6, (.0, -.6, 1.95), (.02, -1, .12), 38)

    def kamera(t):
        u = halus(-.3, 2.9, t)
        return (tuple(V(a[0]).lerp(V(b[0]), u)), tuple(V(a[1]).lerp(V(b[1]), u)), 38)
    return dict(kam=a, kamera=kamera, gerak=lambda t: setel("air", "waktu", t * .5), obj=lambda: [], penuh=True, asap=((.95, .16, 5.35), -5), eks=.35, zoom=(1., 1., .5, .5))


@shot
def palsu():
    set_luar("siang", "depan", pintu="#B3261E", kolam_=False)
    po = D.PORO
    piringan((PINTU[0], .02, PINTU[1]), PINTU[2] + .02, tanah("tanah_palsu", "#8A5E3B", "#4F321F"))
    Q = random.Random(3)
    mb = polos("batu_tanam", "#A08D78", .85, tonjol=.5, sk=14)
    for i in range(16):
        a_, r = Q.uniform(0, 6.28), .72 * math.sqrt(Q.random())
        q = batu(f"plsu{i}", Q.uniform(.02, .055), mb, i)
        q.location = (PINTU[0] + r * math.cos(a_), .02, PINTU[1] + r * math.sin(a_))
    ma = polos("akar", "#D8BD8E", .7, tonjol=.3, sk=30)
    for i in range(7):
        x = PINTU[0] + Q.uniform(-.5, .5)
        zz = PINTU[1] + math.sqrt(max(0, .78 ** 2 - (x - PINTU[0]) ** 2))
        pipa([(x + .03 * math.sin(j * 1.3 + i), -.005, zz - j * .07) for j in range(6)], [.008, .007, .006, .005, .004, .001], ma)
    o = Orang()
    ds = dict(p=(-.55, -.75, 0.))
    a = pose(**ds, hadap=62, tk=(-.22, -.16, .92), tl=(.08, -.40, 1.02), arl=(0, -1, .1), jl=.9, kepala=(-20, 2, 0), senyum=.9, alis=.5)
    b = pose(**ds, hadap=66, tk=(-.26, -.20, .95), tl=(.28, -.20, .98), kepala=(6, 0, 0), condong=8, mata=1.3, alis=1., senyum=-.1, mulut=.3)
    c = pose(**ds, hadap=70, tk=(-.12, -.47, 1.06), ark=(0, -1, .7), jk=.0, tl=(.28, -.14, .92), kepala=(4, 0, 0), condong=12, mata=1.1, alis=.8, senyum=-.2)
    d = pose(**ds, hadap=14, tk=(-.40, -.22, 1.02), tl=(.40, -.22, 1.02), ark=(-.6, -.5, .4), arl=(.6, -.5, .4), sk=(-.6, .6, -.6), sl=(.6, .6, -.6), bahu=.9, kepala=(-6, 2, 9), mata=.95, alis=.9, alis_m=.9, senyum=-.5)
    t0 = K(111.0)

    def gerak(t):
        u = halus(t0, t0 + .8, t)
        po.rotation_euler.z = math.radians(108 * u)
        q = antara([(0., a), (t0 + .4, a), (t0 + .9, b), (t0 + 1.5, b), (t0 + 1.8, c), (t0 + 2.0, {**c, "tk": (-.12, -.42, 1.06)}), (t0 + 2.2, c), (t0 + 2.6, c), (t0 + 3.1, d)], t)
        q["mata"] *= kedip(t, 2.7, 1.4)
        o.atur(q)
    return dict(kam=kam(3.5, (-.02, -.3, 1.05), (-.10, -1, .05), 50), gerak=gerak, obj=lambda: o.objek() + anak(po), zoom=(1., 1.08, .5, .42))


def kambing_kursi(g, t, p=(.50, 1.75), toleh=0., rahang=0., mata=.42, hd=0):
    """duduk seperti pemilik rumah"""
    g.atur(p=(p[0], p[1], .024), hadap=hd, badan=(0, .02, .70), rot=(-64, 0, 0), leher=52, kepala=(toleh, -44, 0), rahang=rahang, mata=mata,
           kaki={"dk": (42, 30), "dl": (30, 46), "bk": (-2, 26), "bl": (-10, 34)}, ekor=0)


def set_pulang():
    mt = rumah_jadi("senja")
    kr = kursi((.50, 1.75, .024), 0)
    jam((.10, DALAM - .03, 1.58), 11.3)
    lampu("AREA", (.5, .35, 2.1), 9, "#FFCF94", .5, (.5, 1.8, .7))
    return mt


@shot
def pulang():
    set_pulang()
    lampu("AREA", (-2.6, -4.2, 2.6), 45, "#FFC58A", 1.4, (-.4, -.6, 1.))
    po = D.PORO
    o, g = Orang(), Kambing(False)
    ds = dict(p=(-.62, -.95, 0.))
    a = pose(**ds, hadap=70, tk=(-.22, -.16, .92), tl=(.08, -.40, 1.02), arl=(0, -1, .1), jl=.9, kepala=(-8, 2, 0), senyum=.9, alis=.4)
    b = pose(**ds, hadap=74, tk=(-.28, -.20, 1.0), tl=(.30, -.24, 1.04), ark=(-.2, -.5, .6), arl=(.2, -.5, .6), kepala=(4, 2, 0), condong=-7, mata=1.38, alis=1.3, senyum=-.2, mulut=.55)
    t0 = K(115.35)

    def gerak(t):
        u = halus(t0, t0 + .9, t)
        po.rotation_euler.z = math.radians(112 * u)
        o.atur(antara([(0., a), (t0 + .75, a), (t0 + 1.1, b), (9, b)], t))
        w = halus(K(117.7), K(118.1), t) - halus(K(118.7), K(119.1), t)
        kambing_kursi(g, t, toleh=campur(-22, 40, w), mata=.42 * (0 if 0 < t - K(118.35) < .14 else 1))
    return dict(kam=kam(3.6, (.12, -.4, 1.06), (.02, -1, .07), 50), gerak=gerak, obj=lambda: o.objek() + g.objek() + anak(po), zoom=(1., 1.10, .60, .46))


@shot
def tanya():
    set_pulang()
    D.PORO.rotation_euler.z = math.radians(112)
    g = Kambing(False)

    def gerak(t):
        kambing_kursi(g, t, toleh=-16 + 3 * math.sin(t * 3), rahang=(.5 + .5 * math.sin(t * 21)) * (t < 1.05), mata=.50)
    return dict(kam=kam(1.55, (.52, 1.6, .98), (-.02, -1, .03), 50), gerak=gerak, obj=g.objek, zoom=(1.04, 1.14, .5, .4))


@shot
def akhir():
    set_pulang()
    D.PORO.rotation_euler.z = math.radians(112)
    lampu("AREA", (-2.6, -4.2, 2.6), 40, "#FFC58A", 1.4, (-.4, -.6, 1.))
    o, g = Orang(), Kambing(False)
    o.atur(pose(p=(-.62, -.95, 0.), hadap=74, tk=(-.28, -.20, 1.0), tl=(.30, -.24, 1.04), ark=(-.2, -.5, .6), arl=(.2, -.5, .6), kepala=(4, 2, 0), condong=-7, mata=1.38, alis=1.3, senyum=-.2, mulut=.55))
    kambing_kursi(g, 0, toleh=-22)
    a, b = kam(3.6, (.12, -.4, 1.10), (.02, -1, .08), 38), kam(9.0, (.0, -.6, 2.05), (-.05, -1, .14), 38)

    def kamera(t):
        u = halus(-.35, 2.9, t)
        return (tuple(V(a[0]).lerp(V(b[0]), u)), tuple(V(a[1]).lerp(V(b[1]), u)), 38)
    return dict(kam=a, kamera=kamera, gerak=lambda t: setel("air", "waktu", t * .5), obj=lambda: [], penuh=True, asap=((.95, .16, 5.35), -5), eks=.35, zoom=(1., 1., .5, .5))
