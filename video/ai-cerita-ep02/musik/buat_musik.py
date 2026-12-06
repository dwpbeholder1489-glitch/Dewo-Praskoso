"""Musik latar "AI Juga Punya Cerita" Ep02 — SELURUHNYA disintesis dari kode (sinus, gergaji, derau), tanpa sampel pihak lain.

Waktu adegan dibaca langsung dari src/ep02/jadwal.ts (dur & mulai baris), jadi musik ikut bila jadwal berubah.
Jalankan: python3 musik/buat_musik.py → public/musik/musik-ep02.m4a

Suasana: 1 mata-mata jenaka (pizzicato minor) · 2 mengendap, berhenti total di MAMPUS · 3 kejar cepat
4 tegang + riser ke portal, lalu cerah · 5 sunyi → dengung gerak lambat · 6 stinger jenaka · 7 dengung editor, status akhir hening.
"""
import os
import re
import shutil
import subprocess
import wave

import numpy as np

SR = 44100
DIR = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(DIR, "..", "public", "musik")
src = open(os.path.join(DIR, "..", "src", "ep02", "jadwal.ts")).read()
DURS = [float(x) for x in re.findall(r"dur: ([\d.]+),", src)]
BLOK = re.findall(r"baris: \[(.*?)\],\n", src)
BAR = [{k: float(v) for k, v in re.findall(r'\["(\w+)", ([\d.]+)\]', b)} for b in BLOK]
AW = list(np.cumsum([0] + DURS[:-1]))
DUR = float(sum(DURS))
N = int(DUR * SR)
rng = np.random.default_rng(5)


def m(i):
    return AW[i]


def z(i):
    return AW[i] + DURS[i]


def b(i, k):
    return AW[i] + BAR[i][k]


def hz(n):  # nomor MIDI → Hz
    return 440.0 * 2 ** ((n - 69) / 12)


def t_(d):
    return np.arange(int(d * SR)) / SR


def gergaji(f, d, harm=24):
    """Gelombang gergaji terbatas-pita (jumlah harmonik)."""
    t = t_(d)
    x = np.zeros_like(t)
    for h in range(1, harm + 1):
        if f * h > 9000:
            break
        x += np.sin(2 * np.pi * f * h * t) / h
    return x * 0.6


def piano(f, d, tau=1.2):
    t = t_(d)
    x = sum(np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1 + h * 0.9) / tau) / h ** 1.4 for h in range(1, 7))
    return x * np.minimum(1, t / 0.004)


def pluck(f, d, tau=0.18, terang=4):
    t = t_(d)
    x = sum(np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1 + h * 0.6) / tau) / h for h in range(1, terang + 1))
    return x * np.minimum(1, t / 0.002)


def lp_fft(x, fc, lebar=1.0):
    """Lowpass halus di ranah frekuensi (statis) — cepat untuk bagian panjang."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (f / fc) ** (4 / lebar))
    return np.fft.irfft(X, len(x))


def fade(x, a=0.05, b=0.05):
    n = len(x)
    e = np.ones(n)
    ia, ib = min(n, int(a * SR)), min(n, int(b * SR))
    if ia:
        e[:ia] = np.linspace(0, 1, ia)
    if ib:
        e[n - ib:] *= np.linspace(1, 0, ib)
    return x * e


TRACK = np.zeros(N)


def taruh(x, detik, gain=1.0):
    i = int(detik * SR)
    if i >= N or i + len(x) <= 0:
        return
    j = min(N, i + len(x))
    TRACK[max(0, i):j] += gain * x[max(0, -i): j - i]


def kick(g=1.0):
    t = t_(0.35)
    f = 50 + 90 * np.exp(-t / 0.03)
    return g * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12)


def hat(g=1.0, tau=0.03):
    t = t_(0.12)
    x = rng.uniform(-1, 1, len(t))
    x = x - np.convolve(x, np.ones(3) / 3, "same")
    return g * x * np.exp(-t / tau)


def snare(g=1.0):
    t = t_(0.2)
    return g * (lp_fft(rng.uniform(-1, 1, len(t)), 5000) * np.exp(-t / 0.06) + 0.4 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.05))


def pad(akor, d, fc=900, g=1.0, serang=1.5, lepas=1.5):
    x = sum(gergaji(hz(n), d) for n in akor) / len(akor)
    return g * fade(lp_fft(x, fc), serang, lepas)


def bas(n, d, g=1.0):
    return g * fade(lp_fft(gergaji(hz(n), d), 280), 0.005, 0.06)


def riser(d, g=1.0):
    t = t_(d)
    x = rng.uniform(-1, 1, len(t))
    lo, hi = lp_fft(x, 400), lp_fft(x, 6000)
    p = (t / d) ** 2
    return g * (lo * (1 - p) + hi * p) * p


def diam(a, z_, pudar=0.08):
    i, j = int(a * SR), int(z_ * SR)
    k = int(pudar * SR)
    TRACK[max(0, i - k):i] *= np.linspace(1, 0, min(k, i))
    TRACK[i:j] = 0


# ---------------------------------------------------------------- 1 & 2: mata-mata jenaka (96 bpm, D minor)
BT = 60 / 96
POLA = [62, None, 65, 62, 69, None, 68, None, 62, None, 65, 62, 70, 69, 65, None]
def mata_mata(a, z_, g=1.0, kick_on=True):
    for j, t0 in enumerate(np.arange(a, z_, BT / 2)):
        n = POLA[j % 16]
        if n:
            taruh(pluck(hz(n), 0.3, 0.09, 3), t0, 0.16 * g)
        if j % 4 == 0:
            taruh(bas([38, 38, 43, 45][(j // 8) % 4], BT * 1.6), t0, 0.32 * g)
        if kick_on and j % 4 == 0:
            taruh(kick(0.7), t0, 0.28 * g)
        if j % 2 == 1:
            taruh(hat(0.6, 0.02), t0, 0.07 * g)

mata_mata(m(0) + 0.3, m(0) + 21.0, 0.9)
taruh(kick(1.4), m(0) + 21.2, 0.6)
taruh(pad([50, 53, 57], 3.6, fc=700, g=0.28, serang=0.02, lepas=1.2), m(0) + 21.2)
mata_mata(m(1), b(1, "12a"), 1.0)
diam(b(1, "12a") - 0.05, b(1, "12a") + 3.2)
taruh(kick(1.6), b(1, "12a"), 0.7)

# ---------------------------------------------------------------- 3: kejar (152 bpm)
BK = 60 / 152
a3, z3 = m(2), z(2)
for j, t0 in enumerate(np.arange(a3, z3 - 0.1, BK / 2)):
    if j % 2 == 0:
        taruh(kick(0.9), t0, 0.34)
    if j % 4 == 2:
        taruh(snare(0.9), t0, 0.2)
    taruh(hat(0.5, 0.015), t0 + 0.005, 0.06)
    akar = [50, 50, 46, 48][(j // 16) % 4]
    taruh(bas(akar + (12 if j % 2 else 0), BK / 2 * 0.9), t0, 0.3)
    n = [74, 77, 81, 77][j % 4] + [0, 0, -4, -2][(j // 16) % 4]
    taruh(pluck(hz(n), 0.18, 0.05, 2), t0, 0.07)
taruh(riser(2.2, 1.0), z3 - 2.2, 0.12)

# ---------------------------------------------------------------- 4: tegang → portal → cerah
a4 = m(3)
porta = a4 + 19.6
baru = a4 + 22.4
for t0 in np.arange(a4, porta, 0.5):
    taruh(kick(0.6), t0, 0.22)
    taruh(bas(38, 0.4), t0, 0.22)
taruh(pad([50, 53, 56, 59], porta - a4, fc=650, g=0.22, serang=1.0, lepas=0.5), a4)
taruh(riser(porta - (a4 + 15) + 0.4, 1.0), a4 + 15, 0.2)
diam(porta + 0.3, baru)
LOFI = [[62, 65, 69, 72], [58, 62, 65, 69], [60, 64, 67, 70], [57, 60, 64, 67]]
for j, t0 in enumerate(np.arange(baru, z(3), 2 * BT)):
    taruh(pad(LOFI[j % 4], 2 * BT + 0.2, fc=1200, g=0.22, serang=0.05, lepas=0.15), t0)
    taruh(bas(LOFI[j % 4][0] - 24, BT * 0.9), t0, 0.3)

# ---------------------------------------------------------------- 5: sunyi → gerak lambat
a5 = m(4)
taruh(pad([50, 57, 62], 5.0, fc=500, g=0.16, serang=0.8, lepas=1.0), a5)
lam = a5 + 5.3
t = t_(6.6)
fase = 2 * np.pi * np.cumsum(hz(38) * (1 - 0.3 * t / 6.6)) / SR
taruh(fade(sum(np.sin(h * fase) / h for h in range(1, 8)) * 0.5, 0.3, 0.8), lam, 0.3)
taruh(pad([38, 45, 50], 6.6, fc=300, g=0.25, serang=0.3, lepas=0.8), lam)

# ---------------------------------------------------------------- 6: stinger jenaka + mata-mata pelan
a6 = m(5)
for k, n in enumerate([62, 61, 60, 59]):  # "wah-wah" turun
    taruh(fade(lp_fft(gergaji(hz(n), 0.32), 900), 0.01, 0.1), a6 + 2.2 + k * 0.32, 0.18)
mata_mata(a6 + 5.4, z(5), 0.7, kick_on=False)

# ---------------------------------------------------------------- 7: editor (dengung) → status akhir (hening + kilau)
a7 = m(6)
taruh(pad([50, 53, 57], 14.4, fc=400, g=0.2, serang=0.5, lepas=0.6), a7)
for t0 in np.arange(a7 + 1.6, a7 + 14.0, BT):
    taruh(pluck(hz(74), 0.2, 0.06, 2), t0, 0.05)
diam(a7 + 14.4, DUR)

# ---------------------------------------------------------------- master
TRACK = TRACK - np.mean(TRACK)
TRACK = np.tanh(TRACK * 1.4) / 1.4
TRACK = TRACK / np.max(np.abs(TRACK)) * 0.8
os.makedirs(OUT, exist_ok=True)
wav = os.path.join(OUT, "musik-ep02.wav")
with wave.open(wav, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((TRACK * 32767).astype("<i2").tobytes())
if shutil.which("ffmpeg"):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "aac", "-b:a", "128k", os.path.join(OUT, "musik-ep02.m4a")], check=True)
    os.remove(wav)
print("musik-ep02", round(DUR, 1), "dtk")
