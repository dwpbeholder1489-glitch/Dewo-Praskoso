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
# ---- shot 40
a = AW[40]
taruh(desir(.7, 300, 2600), a + .10, .16)
taruh(denting_hangat(), a + .42, .17, 0, .6)
efek[int((a + 1.42) * SR):int((AW[41]) * SR)] *= np.exp(-np.arange(int(AW[41] * SR) - int((a + 1.42) * SR)) / SR / .015)[:, None]      # musik PUTUS saat senyum membeku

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
