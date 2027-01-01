"""Efek suara (semua dari rumus) + narasi 1x dengan hening tambahan sesudah candaan.
python suara.py <rekaman.mov> <keluar.wav>"""
import sys, os, subprocess
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../blender"))
from waktu import T, JEDA, SHOT, AKHIR
SR = 48000
R = np.random.default_rng(7)
AW = {n: a for n, (a, b) in SHOT.items()}
AK = {n: b for n, (a, b) in SHOT.items()}
N = int((AKHIR + .02) * SR)
efek = np.zeros((N, 2))


def t_(d):
    return np.arange(int(d * SR)) / SR


def der(d):
    return R.standard_normal(int(d * SR))


def pita(x, a, b, o=2):
    if a and b:
        s = butter(o, [a, b], "band", fs=SR, output="sos")
    elif a:
        s = butter(o, a, "high", fs=SR, output="sos")
    else:
        s = butter(o, b, "low", fs=SR, output="sos")
    return sosfilt(s, x)


def env(n, a, r):
    t = np.arange(n) / SR
    return np.clip(t / a, 0, 1) * np.exp(-np.maximum(0, t - a) / r)


def nada(f, d, r, h=(1, .4, .2)):
    t = t_(d)
    return sum(k * np.sin(2 * np.pi * f * (i + 1) * t) for i, k in enumerate(h)) * env(len(t), .003, r)


def sapu(f0, f1, d):
    t = t_(d)
    return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / d)) / SR)


def norm(x):
    return x / (np.abs(x).max() + 1e-9)


def taruh(x, t, v=.3, pan=0., gaung=0.):
    """puncak efek x ke v pada detik t"""
    x = norm(x) * v
    if gaung:
        ir = der(gaung) * np.exp(-t_(gaung) / (gaung / 5))
        ir = pita(ir, 200, 4500)
        w = fftconvolve(x, ir / np.sqrt((ir ** 2).sum()))
        w[:len(x)] += x * 1.2
        x = w * .7
    i = int(t * SR)
    if i < 0:
        x, i = x[-i:], 0
    x = x[:max(0, N - i)]
    efek[i:i + len(x), 0] += x * np.sqrt((1 - pan) / 2) * 1.41
    efek[i:i + len(x), 1] += x * np.sqrt((1 + pan) / 2) * 1.41


# ---- bunyi
def desir(d=.45, a=400, b=3200):
    x = der(d)
    n = len(x)
    return pita(x, a, b) * np.sin(np.pi * np.arange(n) / n) ** 2


def sekop():
    x = pita(der(.28), 900, 6000) * env(int(.28 * SR), .02, .07)
    return x + .8 * pita(der(.28), 80, 400) * env(int(.28 * SR), .005, .05)


def kerakal(d=.5, k=26, lo=300, hi=2600):
    o = np.zeros(int(d * SR))
    for _ in range(k):
        i = int(R.uniform(0, d * .85) * SR)
        x = pita(der(.05), lo * R.uniform(.7, 1.4), hi * R.uniform(.7, 1.3)) * env(int(.05 * SR), .001, R.uniform(.005, .014)) * R.uniform(.2, 1)
        o[i:i + len(x)] += x[:len(o) - i]
    return o


def runtuh():
    d = 1.5
    n = int(d * SR)
    return 1.1 * norm(pita(der(d), 35, 180) * env(n, .12, .45)) + .5 * norm(kerakal(d, 90, 200, 1600)) + .3 * norm(pita(der(d), 200, 900) * env(n, .1, .4))


def ketuk_kayu(f=210):
    return nada(f, .22, .045, (1, .5, .5, .2)) + .6 * norm(pita(der(.22), 500, 3000) * env(int(.22 * SR), .001, .012))


def palu():
    return nada(1450, .22, .05, (1, .3, .6)) * .4 + ketuk_kayu(330)


def bata():
    return nada(R.uniform(520, 680), .12, .022, (1, .6, .5)) + .7 * norm(pita(der(.12), 900, 5000) * env(int(.12 * SR), .001, .012))


def tetes(f=1100):
    d = .16
    return sapu(f, f * 1.9, d) * env(int(d * SR), .004, .03)


def tetes_ember():
    return tetes(780) + .5 * nada(1900, .16, .03)


def seng():
    return nada(820, .5, .12, (1, .7, .5, .5, .3)) + .5 * norm(pita(der(.5), 700, 4000) * env(int(.5 * SR), .001, .03))


def pop(f=420):
    d = .11
    return sapu(f, f * 2.2, d) * env(int(d * SR), .004, .028)


def ngik(d=.5, f0=300, f1=460):
    """engsel berderit"""
    t = t_(d)
    f = f0 + (f1 - f0) * (t / d) + 25 * np.sin(2 * np.pi * 9 * t)
    p = np.cumsum(f) / SR
    x = np.sign(np.sin(2 * np.pi * p)) * .5 + np.sin(2 * np.pi * 3 * p) * .4
    return pita(x, 500, 3500) * np.sin(np.pi * t / d) ** .6


def embik(d=.75, f=330, buka=1.):
    """kambing: getar pita suara + dua formant"""
    t = t_(d)
    fr = f * (1 + .10 * np.sin(np.pi * t / d)) * (1 + .055 * np.sin(2 * np.pi * 8.5 * t))
    p = np.cumsum(fr) / SR
    x = 2 * (p % 1) - 1 + .15 * R.standard_normal(len(t))
    y = pita(x, 620 * buka, 1000 * buka) + .75 * pita(x, 1500, 2100) + .3 * pita(x, 2700, 3400)
    return y * (.58 + .42 * np.sin(2 * np.pi * 8.5 * t + 1)) * np.clip(t / .05, 0, 1) * np.clip((d - t) / .15, 0, 1)


def kunyah():
    return norm(pita(der(.09), 700, 4200) * env(int(.09 * SR), .008, .022))


def helaan(d=.8, a=350, b=1900):
    n = int(d * SR)
    t = np.arange(n) / n
    return pita(der(d), a, b) * np.clip(t / .15, 0, 1) * (1 - t) ** 1.3


def kentut():
    d = .75
    t = t_(d)
    f = 95 + 35 * np.sin(2 * np.pi * 1.3 * t) + 30 * t / d + 8 * np.interp(t, np.linspace(0, d, 24), R.standard_normal(24))
    p = np.cumsum(f) / SR
    x = np.maximum(0, np.sin(2 * np.pi * p)) ** 5
    return pita(x - x.mean(), 70, 1100) * np.clip(t / .03, 0, 1) * np.clip((d - t) / .2, 0, 1) * (1 + .3 * np.sin(2 * np.pi * 17 * t))


def dug():
    return sapu(150, 48, .3) * env(int(.3 * SR), .002, .07)


def aduh():
    """jeritan pendek tanpa kata, gaya kartun: siul naik-turun"""
    return np.concatenate([sapu(500, 1250, .16), sapu(1250, 620, .30)]) * env(int(.46 * SR) , .01, .22)[:int(.16 * SR) + int(.30 * SR)]


def ting(f=1250):
    return nada(f, .9, .22, (1, .5, .28, .15))


def denting_hangat():
    d = 1.8
    o = np.zeros(int(d * SR))
    for i, f in enumerate((523.25, 659.25, 784, 1046.5)):
        x = nada(f, 1.4, .4, (1, .3, .1))
        k = int(i * .09 * SR)
        o[k:k + len(x)] += x[:len(o) - k]
    return o


def tegang(d=1.5):
    """panas naik"""
    t = t_(d)
    return (sapu(260, 980, d) * .5 + pita(der(d), 2500, 7000) * .25) * (t / d) ** 1.2 * np.clip((d - t) / .06, 0, 1)


def gelinding(d=2.4):
    t = t_(d)
    put = np.cumsum(1.2 + 2.4 * t / d) / SR
    x = pita(der(d), 60, 420) * (.45 + .55 * np.sin(2 * np.pi * put) ** 8)
    return x * np.clip(t / .1, 0, 1) * np.clip((d - t) / .9, 0, 1)


def dengkur(d=1.1):
    t = t_(d)
    x = pita(der(d), 90, 900) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 27 * t)))
    return x * np.sin(np.pi * t / d) ** 2


def lapis_tarik():
    return pita(der(1.3), 300, 2200) * np.sin(np.pi * t_(1.3) / 1.3) ** 1.2 * (1 + .4 * np.sin(2 * np.pi * 23 * t_(1.3)))


def air(d):
    t = t_(d)
    x = pita(der(d), 350, 2600)
    m = np.interp(t, np.arange(0, d + .1, .06), R.uniform(.4, 1, len(np.arange(0, d + .1, .06))))
    return x * m * np.clip(t / .15, 0, 1) * np.clip((d - t) / .4, 0, 1)


def hujan(d, dalam=False):
    x = pita(der(d), 500, 9000, 1) if not dalam else pita(der(d), 90, 900, 1)
    b = np.zeros(int(d * SR))
    for _ in range(int(d * (55 if not dalam else 30))):
        i = int(R.uniform(0, max(.01, d - .05)) * SR)
        y = pita(der(.03), 1500, 7000) * env(int(.03 * SR), .001, .004) * R.uniform(.5, 2.5) if not dalam else pita(der(.03), 200, 1600) * env(int(.03 * SR), .001, .006) * R.uniform(.5, 2)
        b[i:i + len(y)] += y[:len(b) - i]
    return x / x.std() * .3 + b / (b.std() + 1e-9) * .16


def alas(x, t, v, masuk=.25, keluar=.25):
    """suasana: v = rms"""
    n = len(x)
    u = np.arange(n) / SR
    x = x / (x.std() + 1e-9) * v * np.clip(u / masuk, 0, 1) * np.clip((n / SR - u) / keluar, 0, 1)
    i = int(t * SR)
    x = x[:N - i]
    efek[i:i + len(x), 0] += x
    efek[i:i + len(x), 1] += np.roll(x, 911)


def angin(d):
    x = pita(der(d), 120, 700, 1)
    t = t_(d)
    return x * (.6 + .4 * np.sin(2 * np.pi * .23 * t + 1))


def burung(t, pan):
    for i in range(R.integers(2, 5)):
        f = R.uniform(2700, 3900)
        d = R.uniform(.05, .10)
        taruh(sapu(f, f * R.uniform(.75, 1.3), d) * np.sin(np.pi * t_(d) / d), t + i * .13, .035, pan)


def jangkrik(d):
    t = t_(d)
    return np.sin(2 * np.pi * 4300 * t) * np.maximum(0, np.sin(2 * np.pi * 21 * t)) ** 2 * (np.sin(2 * np.pi * 1.1 * t) > -.2)


# ---- suasana per bagian
# ---- bunyi khusus episode ini
def kriuk():
    """gigitan beras keras: rentetan retakan pendek"""
    d = .42
    o = np.zeros(int(d * SR))
    for u, k in ((0, 1.), (.035, .8), (.06, .9), (.11, .5), (.15, .65), (.21, .4), (.27, .3)):
        x = pita(der(.06), 1400, 8500) * env(int(.06 * SR), .0008, .007) + .5 * nada(R.uniform(420, 800), .06, .008)
        q = int(u * SR)
        o[q:q + len(x)] += norm(x) * k
    return o


def tak():
    """magnet menempel ke logam"""
    return norm(nada(2150, .5, .06, (1, .6, .5, .3))) * .6 + norm(ketuk_kayu(260)[:int(.5 * SR)].tolist() + [0] * int(.28 * SR))


def per_regang(d=.4):
    t = t_(d)
    return np.sin(2 * np.pi * np.cumsum(240 + 380 * (t / d) ** 2 + 26 * np.sin(2 * np.pi * 27 * t)) / SR) * env(len(t), .02, .2)


def kunyah_beras():
    return norm(pita(der(.10), 900, 5200) * env(int(.10 * SR), .004, .02))


def dengung(d, f=100):
    t = t_(d)
    return np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * 2 * f * t + 1) + .25 * np.sin(2 * np.pi * 3 * f * t) + .15 * pita(der(d), 80, 500) / .1


def desis(d, a=2500, b=9000):
    return pita(der(d), a, b)


def wus_api():
    d = .55
    return pita(der(d), 90, 1400) * env(int(d * SR), .05, .14)


def api(d):
    t = t_(d)
    return pita(der(d), 70, 700) * (1 + .4 * np.interp(t, np.arange(0, d + .1, .05), R.uniform(-1, 1, len(np.arange(0, d + .1, .05)))))


def tik(f=2600):
    return nada(f, .05, .006, (1, .5)) + .5 * norm(pita(der(.05), 2500, 9000) * env(int(.05 * SR), .0005, .003))


def cetek():
    """saklar: dua klik logam-plastik rapat + badan kecil"""
    o = np.zeros(int(.20 * SR))
    for u, k, f in ((0, .55, 1700), (.028, 1., 980)):
        x = nada(f, .16, .012, (1, .7, .5, .3)) + .9 * norm(pita(der(.16), 1200, 8000) * env(int(.16 * SR), .0005, .006)) + .6 * nada(230, .16, .02)
        q = int(u * SR)
        x = x[:len(o) - q]
        o[q:q + len(x)] += norm(x) * k
    return o


def klek():
    return cetek()[:int(.14 * SR)] + .8 * ketuk_kayu(190)[:int(.14 * SR)]


def tuk(f=240):
    return ketuk_kayu(f)


def tawa_kecil(f=290):
    o = np.zeros(int(.62 * SR))
    for i in range(4):
        d = .10
        t = t_(d)
        p = np.cumsum(f * (1.12 - .05 * i) * (1 - .25 * t / d)) / SR
        x = 2 * (p % 1) - 1
        y = (pita(x, 600, 1000) + .5 * pita(x, 1500, 2300) + .10 * pita(der(d), 1500, 5000)) * np.sin(np.pi * t / d)
        q = int(i * .145 * SR)
        o[q:q + len(y)] += y * (1 - .15 * i)
    return o


def notif():
    a, b = nada(1318, .5, .09, (1, .25)), nada(1760, .5, .14, (1, .25))
    o = np.zeros(int(.65 * SR))
    o[:len(a)] += a
    k = int(.11 * SR)
    o[k:k + len(b)] += b
    return o


def dering(d=.9):
    t = t_(d)
    return (np.sin(2 * np.pi * 660 * t) + np.sin(2 * np.pi * 880 * t)) * (np.sin(2 * np.pi * 9 * t) > -.1) * (np.sin(2 * np.pi * 1.4 * t) > -.5) * np.clip((d - t) / .05, 0, 1)


def alarm(d):
    t = t_(d)
    return np.sign(np.sin(2 * np.pi * 1480 * t)) * .4 * ((t % .32) < .20) * ((t % .10) < .065) + np.sin(2 * np.pi * 1480 * t) * ((t % .32) < .20) * ((t % .10) < .065)


def bibir(d=.4):
    """seruput"""
    t = t_(d)
    return pita(der(d), 700, 4500) * (.5 + .5 * np.sin(2 * np.pi * (28 + 30 * t / d) * t)) * (t / d) ** .7 * np.clip((d - t) / .03, 0, 1)


def plop():
    d = .22
    return sapu(260, 620, d) * env(int(d * SR), .004, .045) + .3 * pita(der(d), 200, 1500) * env(int(d * SR), .003, .03)


def paduan(d=1.4, fs=(261.6, 329.6, 392, 523.2)):
    """aaah: gergaji bergetar lewat formant a"""
    t = t_(d)
    o = np.zeros(len(t))
    for f in fs:
        for k in (-.004, 0, .005):
            p = np.cumsum(f * (1 + k + .006 * np.sin(2 * np.pi * 5.2 * t + 40 * k))) / SR
            x = 2 * (p % 1) - 1
            o += pita(x, 650, 1000) + .5 * pita(x, 1050, 1400) + .12 * pita(x, 2500, 3200)
    return o * np.clip(t / .18, 0, 1) * np.clip((d - t) / .5, 0, 1)


def didih(d):
    o = np.zeros(int(d * SR))
    for _ in range(int(d * 42)):
        q = int(R.uniform(0, max(.01, d - .09)) * SR)
        f = R.uniform(180, 620)
        x = sapu(f, f * R.uniform(1.5, 2.2), .07) * env(int(.07 * SR), .003, .016) * R.uniform(.3, 1)
        o[q:q + len(x)] += x
    return o + .25 * o.std() * norm(pita(der(d), 150, 900)) * 4


def jantung():
    a = sapu(75, 42, .22) * env(int(.22 * SR), .006, .05)
    o = np.zeros(int(.5 * SR))
    o[:len(a)] += a
    q = int(.19 * SR)
    o[q:q + len(a)] += .7 * a
    return o


def piano(f, d=2.6, r=.8):
    t = t_(d)
    x = sum(k * np.sin(2 * np.pi * f * (i + 1) * (1 + .0004 * (i + 1) ** 2) * t) * np.exp(-t / (r / (1 + .55 * i))) for i, k in enumerate((1, .55, .32, .18, .10, .06)))
    return x * np.clip(t / .003, 0, 1) + .05 * norm(pita(der(d), 300, 2500) * env(len(t), .001, .01))


def lagu(nn, tm, r=.5, d=1.6):
    o = np.zeros(int((max(tm) + d) * SR))
    for f, u in zip(nn, tm):
        x = piano(f, d, r)
        q = int(u * SR)
        o[q:q + len(x)] += x
    return o


def ayam():
    o = []
    for f0, f1, d in ((620, 760, .13), (0, 0, .04), (760, 800, .12), (0, 0, .04), (800, 1060, .20), (1060, 640, .42)):
        n = int(d * SR)
        if not f0:
            o.append(np.zeros(n))
            continue
        t = np.arange(n) / SR
        p = np.cumsum(f0 + (f1 - f0) * t / d + 14 * np.sin(2 * np.pi * 31 * t)) / SR
        x = 2 * (p % 1) - 1
        o.append((pita(x, 700, 1700) + .5 * pita(x, 2200, 3600)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .4)
    return np.concatenate(o)


def kertas_balik():
    d = .38
    t = t_(d)
    return pita(der(d), 1200, 9000) * (np.sin(np.pi * t / d) ** 2) * (1 + .7 * np.sin(2 * np.pi * 19 * t))


def gong():
    d = 2.4
    t = t_(d)
    return sum(k * np.sin(2 * np.pi * f * t + i) * np.exp(-t / r) for i, (f, k, r) in enumerate(((147, 1, .9), (221, .6, .7), (317, .5, .5), (409, .35, .35), (593, .25, .22), (881, .15, .12)))) * np.clip(t / .004, 0, 1)


def terompet(f, d):
    t = t_(d)
    p = np.cumsum(f * (1 + .006 * np.sin(2 * np.pi * 5.5 * t) * np.clip(t / .15, 0, 1))) / SR
    x = 2 * (p % 1) - 1
    return (pita(x, 200, 2600) + .4 * pita(x, 900, 1900)) * np.clip(t / .02, 0, 1) * np.clip((d - t) / .07, 0, 1)


def menang():
    o = np.zeros(int(2.1 * SR))
    for u, d, fs in ((0, .13, (392,)), (.15, .13, (392,)), (.30, .13, (392,)), (.45, 1.1, (523.2, 659.3, 784))):
        for f in fs:
            x = terompet(f, d)
            q = int(u * SR)
            o[q:q + len(x)] += x
    return o


def cess():
    d = .55
    return pita(der(d), 2600, 11000) * env(int(d * SR), .006, .13)


def peluit():
    d = .34
    t = t_(d)
    return np.sin(2 * np.pi * np.cumsum(1500 + 900 * np.sin(np.pi * t / d) + 40 * np.sin(2 * np.pi * 30 * t)) / SR) * np.sin(np.pi * t / d) ** .5


def tepuk():
    return pita(der(.14), 700, 5200) * env(int(.14 * SR), .0008, .016) + .4 * dug()[:int(.14 * SR)]


def detak(t0, d, laju, v=.05):
    """jam: laju = tik per detik (angka atau pasangan awal-akhir)"""
    t, i = 0., 0
    while t < d:
        taruh(tik(2500 if i % 2 else 2050), t0 + t, v, -.2)
        u = t / d
        t += 1 / (laju if not isinstance(laju, tuple) else laju[0] * (laju[1] / laju[0]) ** u)
        i += 1


L_ = lambda n: AK[n] - AW[n]
# ---- suasana kamar per kelompok (pelan sekali)
alas(pita(der(AW[12] - AW[1]), 90, 500, 1), AW[1], .0035)
alas(pita(der(AW[18] - AW[13]), 90, 500, 1), AW[13], .0035)
for t in (AW[1] + 1.9, AW[3] + 2.6, AW[4] + 1.6, AW[37] + 1.0, AW[38] + 1.7):
    burung(t, .5)
# ---- 1 kulkas
a = AW[1]
taruh(klek(), a + .02, .20, .3), taruh(ngik(.45, 240, 330), a + .06, .05, .3)
alas(dengung(L_(1) - .1), a + .05, .011)
taruh(pop(380), a + 1.18, .09, .3)
taruh(embik(.5, 300), a + 2.62, .07, .4)
# ---- 2 beras
a = AW[2]
for i in range(16):
    taruh(tik(R.uniform(2200, 4200)), a + .10 + R.uniform(0, .34), R.uniform(.05, .11))
taruh(nada(2900, .3, .05), a + .98, .13)      # butir terakhir
# ---- 3 beras, air, api
a = AW[3]
taruh(desis(.55, 1800, 8000) * np.sin(np.pi * t_(.55) / .55), a + 1.12, .11)
taruh(air(.62), a + 1.76, .15)
taruh(cetek(), a + 2.98, .14, .2), taruh(wus_api(), a + 3.08, .32)
alas(api(AK[4] - a - 3.15), a + 3.15, .010)
# ---- 4 jam
detak(AW[4] + .1, L_(4) - .15, 2., .07)
# ---- 5 HP
a = AW[5]
taruh(notif(), a + .33, .16, .1, .15), taruh(tawa_kecil(), a + 1.60, .13)
taruh(desir(.5), a + 1.85, .05), taruh(tawa_kecil(330), a + 2.35, .11)
# ---- 6 satu jam
a = AW[6]
detak(a + .02, 1.36, (5., 24.), .085)
taruh(sapu(300, 900, 1.3) * (t_(1.3) / 1.3) ** 2, a + .08, .05)
taruh(dug(), a + 1.40, .30), taruh(desir(.35), a + 1.50, .13)
alas(desis(1.2, 1500, 6000), a + 1.75, .007), taruh(sapu(420, 180, .7) * env(int(.7 * SR), .02, .3), a + 2.0, .11)
# ---- 7 pelat listrik
a = AW[7]
taruh(desir(.7, 250, 1600), a + .38, .13, -.4), taruh(desir(.5, 300, 2200), a + 1.14, .13, .4)
taruh(tuk(200), a + 1.52, .14), taruh(tuk(170), a + 2.42, .32), taruh(nada(900, .3, .05), a + 2.42, .06)
alas(dengung(.75), a + 2.55, .012)
# ---- 8 panas merambat
a = AW[8]
alas(dengung(L_(8)), a, .008)
taruh(tegang(2.75), a + .10, .13)
# ---- 9 cess
a = AW[9]
taruh(cess(), a + .46, .30, -.2), taruh(aduh(), a + .62, .15), taruh(peluit(), a + .90, .11)
taruh(dug(), a + 1.32, .15)
for i in range(4):
    taruh(helaan(.20, 700, 4200), a + 1.60 + .24 * i, .07, .3 if i % 2 else -.1)
# ---- 10 badan luar
a = AW[10]
taruh(desir(.45), a + .10, .13, -.4), taruh(tuk(230), a + .48, .15)
taruh(sapu(700, 420, .6) * env(int(.6 * SR), .1, .25), a + 1.1, .035)
taruh(klek(), a + 1.75, .28), taruh(pop(500), a + 1.96, .09, -.3), taruh(pop(620), a + 2.08, .09, .3)
taruh(desir(.35), a + 3.0, .11), taruh(ting(1560), a + 3.28, .10, 0, .4)
for i in range(4):
    taruh(ngik(.22, 420, 520), a + 3.35 + .32 * i, .022, -.2)
# ---- 11 uap kabur
a = AW[11]
alas(desis(L_(11)), a, .009)
taruh(desir(1.3, 500, 5000), a + 1.0, .15, -.4), taruh(pop(300), a + 1.40, .12)
for m in (1.62, 2.22):
    taruh(desir(.3), a + m, .07, -.4), taruh(tuk(300), a + m + .24, .12, -.4)
# ---- shot 12
a = AW[12]
taruh(desir(1.1, 300, 1500), a, .05)
for i in range(6):
    taruh(kunyah_beras(), a + 1.29 + i * .13, .10, -.05)
taruh(kriuk(), a + 1.25 + 1.13, .46, 0, .15)
for i in range(4):
    taruh(kunyah_beras(), a + 2.72 + i * .16, .07, .35)      # kambing tetap menikmati
# ---- shot 26
a = AW[26]
taruh(per_regang(), a + .70, .12)
taruh(tak(), a + .98, .42, 0, .35)
taruh(per_regang(.7)[::-1], a + 1.02, .06)
# ---- 13 tutup
a = AW[13]
alas(desis(1.35), a, .008)
taruh(klek(), a + 1.45, .34), taruh(tuk(150), a + 1.45, .14)
alas(desis(L_(13) - 2.6, 4000, 11000), a + 2.60, .010), taruh(sapu(1700, 2100, .5) * np.sin(np.pi * t_(.5) / .5), a + 2.65, .022)
taruh(desir(.4), a + 2.75, .06, .4), taruh(tuk(320), a + 3.42, .09, .1), taruh(helaan(.6, 250, 1200), a + 3.6, .05, .1)
# ---- 14 panggilan video, jari dicelup
a = AW[14]
taruh(dering(.75), a + .05, .085, -.3, .1)
taruh(pop(460), a + 2.70, .12), taruh(plop(), a + 3.32, .14)
for i in range(3):
    taruh(tetes(R.uniform(900, 1400)), a + 3.55 + .17 * i, .06)
# ---- 15 jari ibu
a = AW[15]
taruh(paduan(1.55), a + .32, .17, 0, .9), taruh(denting_hangat(), a + .50, .05, .2, .5)
# ---- 16 bubur
a = AW[16]
taruh(lapis_tarik()[:int(.8 * SR)], a + .02, .07), taruh(plop(), a + .84, .30), taruh(plop()[::-1], a + .62, .07)
taruh(bibir(.42), a + 1.28, .12, .3), taruh(embik(.45, 290), a + 1.75, .05, .4)
# ---- 17 garis takaran
a = AW[17]
for i, u in enumerate((1.10, 1.33, 1.56, 1.79, 1.99)):
    taruh(tik(1500 + 160 * i), a + u, .17)
taruh(air(1.9), a + .25, .06), taruh(desir(.35), a + 1.98, .08, .3)
taruh(ting(1250), a + 2.62, .19, 0, .4), taruh(tepuk(), a + 2.62, .10, -.2)
# ---- 18 malam
alas(jangkrik(AW[21] - AW[18]), AW[18], .0042)
a = AW[18]
alas(dengung(L_(18)), a, .008)
taruh(helaan(.75), a + .95, .08), taruh(dengkur(.8), a + 1.9, .045, .4)
# ---- 19 alarm ditunda dua kali
a = AW[19]
taruh(alarm(.86), a + .10, .13, -.1), taruh(tuk(260), a + .95, .22, -.1), taruh(tik(1800), a + .97, .12)
taruh(alarm(.69), a + 1.43, .13, -.1), taruh(tepuk(), a + 1.37 + .74, .22, -.4), taruh(embik(.45, 300), a + 1.37 + .82, .12, -.4)
alas(alarm(max(.3, L_(19) - 2.3)), a + 2.18, .007)
# ---- 20 mikir
a = AW[20]
taruh(ngik(.4, 210, 260), a + .55, .05), taruh(ngik(.35, 230, 200), a + 1.45, .04)
for i in range(4):
    taruh(tik(1500), a + 2.25 + .13 * i, .035, .1)
# ---- 21 tanpa mata: hening total
taruh(tik(1300), AW[21] + 1.45, .05)          # satu kedip
taruh(pop(260), AW[21] + 1.74, .06)
# ---- 22 masuk ke air
a = AW[22]
taruh(desir(1.2, 200, 4200), a + .02, .22), taruh(plop(), a + 1.12, .30)
alas(pita(didih(AK[22] - a - 1.12), None, 520), a + 1.12, .030, .1)
alas(pita(der(AK[22] - a - 1.12), 40, 260), a + 1.12, .022, .1)
# ---- 23 tertahan di seratus
a = AW[23]
alas(didih(L_(23)), a, .016)
for u in (2.25, 2.92, 3.60):
    taruh(tuk(330), a + u, .17), taruh(nada(1250, .2, .03), a + u, .04)
# ---- 24 air habis
a = AW[24]
alas(didih(1.25), a, .013, .1, .5)
taruh(bibir(.45), a + 1.18, .15), taruh(tetes(1500), a + 1.62, .06)
taruh(sapu(320, 1500, .36) * (t_(.36) / .36) ** .8, a + 2.10, .15), taruh(ting(980), a + 2.42, .13, 0, .3), taruh(dug(), a + 2.42, .16)
# ---- 25 matang
a = AW[25]
taruh(lagu((523.25, 659.25, 784), (0, .16, .32), .6), a + .30, .13, 0, .5), taruh(pop(420), a + 1.12, .07)
alas(jangkrik(AW[31] - AW[30]), AW[30], .0042)
# ---- 27 daya tarik hilang
a = AW[27]
for u in (.05, 1.02, 1.95, 2.80):
    taruh(jantung(), a + u, .16 + .05 * u)
alas(desis(L_(27) - .4, 900, 4000), a + .4, .005, 2.)
taruh(tegang(2.1), a + 1.6, .05)
# ---- 28 CETEK
a = AW[28]
taruh(jantung(), a + .05, .30)
taruh(per_regang(.45), a + .62, .20), taruh(tuk(180), a + .70, .22)
taruh(cetek(), a + 1.335, .62, 0, .25), taruh(ting(1400), a + 1.44, .05, 0, .4)
# ---- 29 dingin menempel, panas lepas
a = AW[29]
taruh(desir(.5, 600, 5000), a + .15, .06), taruh(tak(), a + .66, .36, 0, .3)
taruh(tegang(.65), a + 1.35, .05), taruh(per_regang(.4), a + 1.98, .08), taruh(cetek(), a + 2.02, .30, 0, .2)
# ---- 30 satu nada piano
a = AW[30]
taruh(piano(220, 3.0, 1.1), a + 1.30, .17, 0, 1.2), taruh(tepuk(), a + 1.24, .05, -.3)
# ---- 31 dengkur, ayam
a = AW[31]
for u in (.05, 1.15, 2.2):
    taruh(dengkur(.95), a + u, .10, .3)
for u in (.75, 1.30, 1.85, 2.45):
    taruh(desir(.3, 600, 4500), a + u, .05, -.3)
taruh(ayam(), a + 2.85, .10, -.5, .6)
# ---- 32 pemanas kecil
a = AW[32]
taruh(cetek(), a + 1.42, .20), alas(dengung(L_(32) - 1.5, 120), a + 1.5, .011, .5)
taruh(denting_hangat(), a + 1.62, .07, 0, .5)
# ---- 33 ditemani
a = AW[33]
taruh(lagu((392, 523.25, 659.25, 587.33, 523.25), (0, .28, .56, .98, 1.26), .55), a + .08, .13, 0, .7), taruh(helaan(.7, 250, 1100), a + .9, .05)
# ---- 34 dapur lama
a = AW[34]
detak(a + .2, L_(34) - .3, 1., .055)
for u, p in ((.7, .5), (2.4, -.5), (4.4, .3)):
    burung(a + u, p)
alas(angin(L_(34)), a, .004), alas(desis(L_(34) - .6, 3500, 9000), a + .3, .0035)
# ---- 35 bertahun-tahun
a = AW[35]
for i, u in enumerate((.45, 1.75, 3.25, 4.75)):
    taruh(kertas_balik(), a + u, .11, (-.3, .3)[i % 2])
alas(angin(L_(35)), a, .011), taruh(lagu((329.63, 392, 440, 523.25), (0, 1.3, 2.7, 3.7), .9, 2.4), a + .5, .07, 0, .9)
# ---- 36 hormat
a = AW[36]
taruh(desir(.35, 300, 1800), a + 1.05, .07), taruh(gong(), a + 1.40, .22, 0, .6)
# ---- 37 kemenangan
a = AW[37]
taruh(menang(), a + .02, .20, 0, .5), taruh(desir(.6), a + .1, .07)
# ---- 38 menunggu, tos
a = AW[38]
detak(a + .02, 1.40, (6., 20.), .06)
for u in (.60, 1.02):
    taruh(tik(1500), a + u, .06, .2)
taruh(tepuk(), a + 1.66, .34, .1)
# ---- 39 piring, kecap
a = AW[39]
taruh(tuk(210), a + .33, .26), taruh(nada(1500, .3, .05), a + .33, .07)
taruh(tuk(260), a + .98 + .20, .26), taruh(nada(1050, .3, .04), a + .98 + .20, .06), taruh(desir(.25, 900, 4000), a + .98 + .34, .05)
# ---- shot 40
a = AW[40]
taruh(desir(.7, 300, 2600), a + .10, .16)
taruh(denting_hangat(), a + .42, .17, 0, .6)
efek[int((a + 1.42) * SR):int((AW[41]) * SR)] *= np.exp(-np.arange(int(AW[41] * SR) - int((a + 1.42) * SR)) / SR / .015)[:, None]      # musik PUTUS saat senyum membeku

# ---- 41 belum dicetekin
a = AW[41]
taruh(tetes(860), a + .40, .26, 0, .9)
taruh(tik(1200), a + 1.74 + .75, .035)
# ---- 42 kambing tahu
a = AW[42]
for i in range(6):
    taruh(kunyah(), a + .10 + i * .30, .10, .3)
taruh(cetek(), a + 1.90, .42, 0, .25)
for i in range(4):
    taruh(kunyah(), a + 2.35 + i * .30, .06 - .012 * i, .2)
alas(jangkrik(AKHIR - a - 2.2), a + 2.2, .012, .8, .3)
taruh(cetek(), a + 4.30, .16)               # lampu padam

# ---- narasi
p = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-vn", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
nr = np.frombuffer(p, np.float32).astype(float)
nar = np.zeros(N)
pos = 0.
batas = [0] + [a for a, _ in JEDA] + [len(nr) / SR]
for i, (a, b) in enumerate(zip(batas, batas[1:])):
    seg = nr[int(a * SR):int(b * SR)].copy()
    k = int(.008 * SR)
    seg[:k] *= np.linspace(0, 1, k)
    seg[-k:] *= np.linspace(1, 0, k)
    j = int((T(a) + (JEDA[i - 1][1] if i else 0)) * SR)
    seg = seg[:N - j]
    nar[j:j + len(seg)] += seg
# efek mengecil saat narator bicara
e = np.sqrt(np.maximum(0, sosfilt(butter(1, 6, "low", fs=SR, output="sos"), nar ** 2)))
e = np.clip(e / .05, 0, 1)
duk = (1 - .36 * sosfilt(butter(1, 4, "low", fs=SR, output="sos"), e))[:, None]
mix = nar[:, None] * .95 + efek * duk * 1.95
fo = int(.5 * SR)
mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
wavfile.write(sys.argv[2] + ".tmp.wav", SR, (np.tanh(mix * .8) * .98 * 32767).astype(np.int16))
# penguatan tetap (bukan otomatis) supaya bagian hening tetap hening
q = subprocess.run(["ffmpeg", "-hide_banner", "-i", sys.argv[2] + ".tmp.wav", "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
kuat = -14 - float(q[q.rindex("I:") + 2:].split()[0])
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", sys.argv[2] + ".tmp.wav", "-af", f"volume={kuat:.2f}dB,alimiter=limit=0.84:level=disabled", "-ar", str(SR), sys.argv[2]], check=True)
os.remove(sys.argv[2] + ".tmp.wav")
r = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
if len(sys.argv) > 3:            # lintasan efek saja, untuk memeriksa tiap shot
    np.save(sys.argv[3], (efek * duk * 1.95).mean(1).astype(np.float32))
print("rms narasi", round(r(nar), 1), "rms efek", round(r(efek * duk * 1.95), 1), "panjang", N / SR)
