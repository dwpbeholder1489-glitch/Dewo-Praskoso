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
AW = {n: a for n, a, b in SHOT}
AK = {n: b for n, a, b in SHOT}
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
def luar(a, b):
    alas(angin(b - a), a, .010)
    x = a + .7
    while x < b - .6:
        burung(x, R.uniform(-.7, .7))
        x += R.uniform(1.6, 3.2)


for n in ("dompet", "gali", "duduk", "tumbuh", "akar", "kambing", "obeng", "gelinding", "engsel", "panas", "pohon", "daun", "kaget", "palsu"):
    luar(AW[n], AK[n])
luar(AW["jemur"], T(17.0))
h0 = T(17.0)
alas(hujan(AK["jemur"] - h0 + .1), h0, .055, .5, .1)
alas(hujan(AK["beban"] - AW["lendut"] + .1), AW["lendut"], .034, .1, .1)
alas(hujan(AK["ember"] - AW["ember"], True), AW["ember"], .030, .1, .3)
alas(hujan(AK["hanyut"] - AW["hanyut"]), AW["hanyut"], .050, .1, .5)
alas(jangkrik(AKHIR - AW["jadi"]) , AW["jadi"], .006, .6, .8)
alas(angin(AKHIR - AW["jadi"]), AW["jadi"], .008, .5, .8)
alas(pita(der(AK["gelap"] - AW["gelap"]), None, 160), AW["gelap"], .014)

# ---- kejadian (detik film)
a = AW["dompet"]
taruh(kerakal(.25, 10, 1200, 5000), a + .15, .12)
for i in range(16):
    taruh(pita(der(.03), 900, 3500) * env(int(.03 * SR), .006, .01), a + 1.15 + i * .075, .05 * (1 - i / 20), .2)
taruh(helaan(.9), a + 2.95, .20)
a = AW["gali"]
for i in range(4):
    taruh(sekop(), a + .08 + i * .62, .30, -.2)
    taruh(kerakal(.45, 20), a + .48 + i * .62, .13, .1)
taruh(pop(300), AW["duduk"] + .45, .16)
a = AW["rebahan"]
for k in (.5, .95, 1.3):
    taruh(pop(900), a + k, .07, -.2)
tj = T(10.05)
taruh(kerakal(.4, 16), tj - .35, .16)
taruh(runtuh(), tj - .02, .55)
for k in (1.16, 2.1, 3.15):
    taruh(pop(700), tj + k, .08)
taruh(kerakal(.25, 6), tj + 2.5, .10)
t0 = T(13.6)
for i in range(6):
    taruh(ketuk_kayu(150 + 12 * i), t0 - .35 + i * .10 + .28, .26, (-.4, .4)[i % 2], .15)
for i in range(6):
    taruh(ketuk_kayu(240 + 14 * i), t0 + .45 + i * .11 + .2, .15, .1, .12)
for i in range(4):
    taruh(palu(), t0 + .38 + i * .36, .24, -.1, .12)
taruh(ting(980), t0 + 1.8, .13)
taruh(desir(.6, 200, 1500), h0 - .25, .22)
g = pita(der(2.2), 25, 140) * env(int(2.2 * SR), .08, .6)
taruh(g, h0 + .15, .42)
taruh(aduh(), T(18.05), .13)
t1 = T(20.9)
taruh(ngik(.7, 130, 95), AW["lendut"] + .25, .15)
taruh(ngik(1.1, 150, 80), t1, .24)
taruh(ketuk_kayu(90), t1 + .95, .32)
taruh(kerakal(1.2, 26), t1 + .3, .13)
t0, t1 = T(22.45), T(24.6)
for i in range(22):
    taruh(bata(), t0 + (t1 - t0) * i / 21 + .2, .13 + .004 * i, (-.35, .35)[i % 2], .1)
taruh(ting(784), t1 + .12, .17, 0, .4)
taruh(desir(.8, 200, 1200), t1 + .15, .12)
taruh(helaan(1.), AW["beban"] + 2.05, .24)
a, k1, k2, k3 = AW["ember"], T(31.35), T(32.2), T(33.0)
for x in (.42, .59, .76):
    taruh(tetes(1000), a + x, .13, -.3, .3)
taruh(seng(), k1 + .02, .20, -.3, .15)
for i in range(3):
    taruh(tetes(1150), k1 + .35 + i * .17 + .65, .13, .25, .3)
taruh(seng(), k2 + .5, .19, .25, .15)
taruh(tetes(650), k3 + .3, .24, 0, .15)
taruh(tetes(690), k3 + .62, .20, 0, .15)
t0, t1, t2 = T(33.9), T(35.92), T(37.0)
taruh(lapis_tarik(), t0, .16)
taruh(kerakal(1.1, 85, 500, 3600), t1, .26)
taruh(ketuk_kayu(200) + .5 * nada(480, .22, .05), t2 + .08, .20)
taruh(air(1.5), t2 + .5, .13)
taruh(air(3.6), AW["hanyut"], .11)
taruh(kerakal(2.6, 60, 200, 1400), AW["hanyut"] + .3, .13)
taruh(aduh()[::-1], AW["hanyut"] + 1.6, .08)
a = AW["tumbuh"]
taruh(desir(1.6, 1500, 6500), a, .13)
for i in range(7):
    taruh(pop(420 + 70 * i), a + .15 + i * .18, .07, -.5 + i / 6)
a = AW["akar"]
for i in range(14):
    taruh(pita(der(.12), 250, 1600) * env(int(.12 * SR), .03, .03), a + .1 + i * .13, .07, R.uniform(-.5, .5))
a = AW["kambing"]
for i in range(6):
    taruh(kerakal(.08, 4, 800, 3500), a + .1 + i * .24, .06, .4)
taruh(embik(.6), a + .55, .26, .35)
for i in range(3):
    taruh(kunyah(), T(49.6) + .35 + i * .22, .09, .3)
taruh(embik(.4, 370), T(51.55), .18, .3)
th = T(55.35)
for i in range(5):
    taruh(ketuk_kayu(110), AW["gelap"] + .7 + i * .48, .08, -.3 + i * .08, .3)
taruh(ketuk_kayu(130) + .8 * sapu(140, 50, .22) * env(int(.22 * SR), .002, .06), th, .50, 0, .2)
taruh(aduh(), th + .42, .26)
for i in range(6):
    taruh(ketuk_kayu(120), th + .74 + i * .325, .15, 0, .2)
t0 = T(57.6)
taruh(ketuk_kayu(170), t0 - .65, .18, .4)
taruh(ngik(1.1, 220, 300), t0 + .05, .15, -.3, .2)
taruh(denting_hangat(), t0 + .75, .13, 0, .5)
a = AW["obeng"]
for x in (.7, 1.7):
    taruh(desir(.25, 900, 5000), a + x - .12, .11, -.2)
taruh(ting(1600), a + .72, .12, -.2)
t1, t2 = T(65.45), T(66.35)
taruh(ngik(.6, 260, 380), t1, .20, .1)
taruh(nada(2100, .3, .06, (1, .6, .5)), t2 - .22, .20, .3)
taruh(ketuk_kayu(95), t2 + .22, .42, .1)
taruh(gelinding(2.3), t2 + .3, .34, .35)
taruh(aduh(), t2 + .12, .13, -.3)
for i in range(9):
    taruh(kerakal(.07, 4, 500, 2600), t2 + .7 + i * .19, .10, -.3 + i * .09)
taruh(embik(.45, 300), t2 + 1.35, .15, .4)
a = AW["engsel"]
taruh(ngik(.5, 210, 240), a + .35, .06)
taruh(ketuk_kayu(140) + .5 * nada(620, .22, .04), a + 1.93, .28, .1, .1)
taruh(ting(1046), a + 2.3, .14)
t1 = T(73.6)
taruh(ketuk_kayu(120), AW["pengap"] + .05, .24, 0, .3)
taruh(kentut(), T(73.0), .24, .2, .15)
taruh(embik(.32, 280), T(75.0) + 1.2, .10, .3)
t0 = T(76.2)
taruh(kerakal(.8, 34, 300, 2400), t0, .22, .3)
for i in range(6):
    taruh(bata(), t0 + .08 + i * .11, .14, .3)
taruh(helaan(1.1, 250, 1400), t0 + 1.0, .22)
taruh(tegang(1.35), AW["panas"] + .15, .10)
taruh(ting(1400), AW["panas"] + 1.5, .12)
taruh(desir(.5, 200, 1600), AW["adem"] - .1, .14)
x = AW["adem"] + 1.0
while x < AK["tidur"] - 1.1:
    if not AW["suhu"] - .8 < x < AK["suhu"] - .3:
        taruh(dengkur(), x, .075, -.35)
        taruh(dengkur(.7) , x + 1.45, .04, .4)
    x += 3.0
taruh(ting(660), AW["suhu"] + .3, .08)
t0 = T(93.7)
taruh(sapu(130, 45, .3) * env(int(.3 * SR), .002, .07) + 0, t0 + .28, .40)
taruh(kerakal(.4, 24), t0 + .3, .15)
for x in (.75, 1.1, 1.45):
    taruh(kerakal(.1, 8, 200, 1500), t0 + x, .16)
taruh(ting(880), t0 + 1.9, .11)
a = AW["daun"]
for i in range(9):
    taruh(kerakal(.12, 9, 2200, 7500), a + .45 + i * .72 + .30, .10, -.4)
for i in range(16):
    taruh(kunyah(), a + .3 + i * .42, .11, .45)
taruh(helaan(.5), a + .45 + 3 * .72, .11, -.4)
a = AW["kaget"]
taruh(np.concatenate([sapu(700, 420, .10), sapu(420, 300, .16)]) * env(int(.10 * SR) + int(.16 * SR), .004, .1), a + .45, .20)
for i in range(6):
    taruh(kunyah(), a + 1.0 + i * .48, .12, .45)
taruh(np.concatenate([nada(f, .26, .12, (1, .4, .3)) for f in (311, 294, 277)] + [nada(262, .8, .3, (1, .4, .3))]), T(107.3), .11)
taruh(denting_hangat(), AW["jadi"] + .1, .14, 0, .6)
t0 = T(111.0)
taruh(ngik(.8, 200, 270), t0, .13, .1)
taruh(sapu(260, 130, .35) * env(int(.35 * SR), .01, .12), t0 + .95, .20)
for x in (1.8, 2.2):
    taruh(kerakal(.12, 7, 200, 1300), t0 + x, .15)
t0 = T(115.35)
taruh(ngik(.8, 200, 270), t0, .12, .1)
for i in range(7):
    taruh(nada(2600, .03, .006), T(117.0) + i * .5, .045, .1)
taruh(embik(.62, 300), T(119.42), .34, .05, .1)
taruh(embik(.34, 360), T(119.42) + .70, .26, .05, .1)
taruh(denting_hangat(), AW["akhir"] + .35, .16, 0, .7)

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
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", sys.argv[2] + ".tmp.wav", "-af", "loudnorm=I=-14:TP=-1.2:LRA=11", "-ar", str(SR), sys.argv[2]], check=True)
os.remove(sys.argv[2] + ".tmp.wav")
r = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print("rms narasi", round(r(nar), 1), "rms efek", round(r(efek * duk * 1.95), 1), "panjang", N / SR)
