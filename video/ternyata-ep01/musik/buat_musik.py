"""Musik latar "TERNYATA ADA ALASANNYA" Ep01 — SELURUHNYA disintesis dari kode (sinus, gergaji, derau, filter), tanpa sampel/rekaman pihak lain.

Musik mengikuti waktu narasi: bagian & aksen memakai musik/waktu.json (awal adegan & awal tiap potongan kalimat).
Jalankan dari folder proyek (ulang setiap kali waktu narasi berubah, mis. setelah rekaman disinkronkan):
    npx tsx musik/ekspor_waktu.ts      → musik/waktu.json
    python3 musik/buat_musik.py        → public/musik/musik-ep01.m4a (lewat ffmpeg; cadangan .wav bila ffmpeg tidak ada)
Hanya butuh numpy (+ ffmpeg untuk m4a). Seed tetap → hasil sama setiap kali.

Suasana per adegan (naskah Ep01, lofi-sinematik Gen Z):
 1 Hook        jenaka: bas lofi + hat swing; "kaching" musikal saat checkout; berhenti sejenak di "nggak bisa."
 2 Konflik     arena: arpeggio kotak ringan + kick; kilau saat "skin keren"
 3 Fakta       penasaran: pad + pluck jarang, kilau di "Perceived Value"
 4 Filosofi    reflektif: drone rendah + piano jarang
 5 Solusi      optimis: progresi mayor, arpeggio tumbuh, kilau "Customer Analytics"
 6 Trigger     menggantung, memudar sebelum layar hitam → hening
"""
import json
import os
import shutil
import subprocess
import wave

import numpy as np

SR = 44100
DIR = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(DIR, "..", "public", "musik")
W = json.load(open(os.path.join(DIR, "waktu.json")))
DUR = W["durasi"]
AD = W["adegan"]
N = int(DUR * SR)
BPM = 96
BEAT = 60 / BPM
rng = np.random.default_rng(2)


def mulai(i):
    return AD[i]["mulai"]


def akhir(i):
    return AD[i + 1]["mulai"] if i + 1 < len(AD) else DUR


def pot(i, k):
    return AD[i]["potongan"][min(k, len(AD[i]["potongan"]) - 1)]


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
    x = x - np.convolve(x, np.ones(3) / 3, "same")  # buang frekuensi rendah kasar
    return g * x * np.exp(-t / tau)


def clap(g=1.0):
    t = t_(0.25)
    x = rng.uniform(-1, 1, len(t))
    e = np.exp(-t / 0.05) + 0.6 * np.exp(-np.maximum(0, t - 0.012) / 0.01) * (t > 0.012)
    return g * lp_fft(x, 3000) * e


def heartbeat(g=1.0):
    x = np.zeros(int(0.6 * SR))
    k = kick(g)
    x[: len(k)] += 0.8 * k
    i = int(0.18 * SR)
    x[i: i + len(k)] += 0.5 * k[: len(x) - i]
    return x


def pad(akor, d, fc=900, g=1.0, serang=1.5, lepas=1.5):
    x = sum(gergaji(hz(n), d) * (1 + 0.003 * np.sin(2 * np.pi * 0.3 * t_(d) + n)) for n in akor) / len(akor)
    return g * fade(lp_fft(x, fc), serang, lepas)


def riser(d, g=1.0):
    t = t_(d)
    x = rng.uniform(-1, 1, len(t))
    # sapuan: campur pita rendah → tinggi dengan crossfade antar-lowpass
    lo, hi = lp_fft(x, 400), lp_fft(x, 6000)
    p = (t / d) ** 2
    return g * (lo * (1 - p) + hi * p) * p


def ketuk_grid(dari, sampai, langkah, fn, gain=1.0, ayun=0.0):
    t = dari
    i = 0
    while t < sampai - 0.01:
        taruh(fn(), t + (ayun if i % 2 else 0), gain)
        t += langkah
        i += 1


# Akor (MIDI): Am, F, C, G, Dm, E
AM, F, C, G, DM, E = [57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62], [50, 53, 57], [52, 56, 59]
PROG_TEGANG = [AM, F, DM, E]
PROG_RINGAN = [AM, F, C, G]

def kotak(f, d, g=1.0):
    """Nada 'game' kotak (harmonik ganjil) pendek — nuansa game generik, bukan musik game tertentu."""
    t = t_(d)
    x = sum(np.sin(2 * np.pi * f * h * t) / h for h in (1, 3, 5, 7) if f * h < 9000)
    return g * x * np.exp(-t / 0.09) * np.minimum(1, t / 0.002)


# ------------------------------------------------------------------ 1 Hook — jenaka lofi
a, b = mulai(0), akhir(0)
henti = pot(0, 4)  # "nggak bisa."
LOFI = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]]  # Am7 Fmaj7 Cmaj7 G7
for j, t0 in enumerate(np.arange(a, henti, BEAT * 2)):
    akor = LOFI[j % 4]
    taruh(pad(akor, min(BEAT * 2 + 0.2, henti - t0 + 0.05), fc=900, g=0.24, serang=0.05, lepas=0.08), t0)
    taruh(fade(lp_fft(gergaji(hz(akor[0] - 24), BEAT * 0.9), 300), 0.005, 0.1), t0, 0.45)
ketuk_grid(a + 0.2, henti, BEAT, lambda: kick(0.8), 0.32)
ketuk_grid(a + 0.2 + BEAT / 2, henti, BEAT, lambda: hat(0.7, 0.025), 0.12, ayun=0.04)
for d, n in enumerate([84, 88, 91]):  # checkout
    taruh(pluck(hz(n), 0.8, 0.3, 2), pot(0, 1) + 2.55 + d * 0.05, 0.1)
TRACK[int(henti * SR): int((henti + 0.35) * SR)] *= 0
taruh(kick(1.2), henti, 0.5)
taruh(pad([45, 48, 52], b - henti + 0.5, fc=500, g=0.3, serang=0.05, lepas=0.5), henti)

# ------------------------------------------------------------------ 2 Konflik — arena ringan
a, b = mulai(1), akhir(1)
for j, t0 in enumerate(np.arange(a, b, BEAT * 4)):
    akor = [AM, F, C, G][j % 4]
    taruh(pad(akor, BEAT * 4 + 0.3, fc=1000, g=0.24, serang=0.4 if j == 0 else 0.1, lepas=0.3), t0)
for j, t0 in enumerate(np.arange(pot(1, 1), pot(1, 4), BEAT / 2)):
    n = [69, 72, 76, 72, 69, 74, 77, 74][j % 8]
    taruh(kotak(hz(n), 0.16), t0, 0.06)
ketuk_grid(pot(1, 1), b - 0.2, BEAT, lambda: kick(0.85), 0.36)
ketuk_grid(pot(1, 1) + BEAT / 2, b - 0.2, BEAT, lambda: hat(0.7, 0.025), 0.11, ayun=0.03)
for d, n in enumerate([84, 88, 91, 96]):  # skin keren
    taruh(pluck(hz(n), 1.2, 0.5, 2), pot(1, 2) + 1.5 + d * 0.06, 0.1)

# ------------------------------------------------------------------ 3 Fakta — penasaran
a, b = mulai(2), akhir(2)
for j, t0 in enumerate(np.arange(a, b, BEAT * 4)):
    akor = [DM, AM, F, E][j % 4]
    taruh(pad(akor, BEAT * 4 + 0.4, fc=800, g=0.26, serang=0.6 if j == 0 else 0.15, lepas=0.4), t0)
    for s in range(8):
        tt = t0 + s * BEAT / 2
        if tt < b - 0.1 and s in (0, 3, 5, 6):
            taruh(pluck(hz(akor[s % 3] + 24), 0.5, 0.25, 3), tt, 0.1)
ketuk_grid(pot(2, 4), b - 0.3, BEAT * 2, lambda: kick(0.7), 0.3)
for d, n in enumerate([84, 88, 91, 96]):  # Perceived Value
    taruh(pluck(hz(n), 1.2, 0.5, 2), pot(2, 2) + 1.7 + d * 0.06, 0.12)

# ------------------------------------------------------------------ 4 Filosofi — reflektif
a, b = mulai(3), akhir(3)
taruh(pad([33, 40, 45], b - a + 1.0, fc=300, g=0.5, serang=1.5, lepas=1.0), a)
not_piano = [64, 60, 62, 57, 64, 65, 64, 60]
for j, t0 in enumerate(np.arange(a + 0.8, b - 1.0, BEAT * 3)):
    taruh(piano(hz(not_piano[j % len(not_piano)]), 3.0, 1.5), t0, 0.15)

# ------------------------------------------------------------------ 5 Solusi — optimis, tumbuh
a, b = mulai(4), akhir(4)
for j, t0 in enumerate(np.arange(a, b, BEAT * 4)):
    akor = [C, G, AM, F][j % 4]
    taruh(pad(akor, BEAT * 4 + 0.4, fc=1300, g=0.28, serang=0.6 if j == 0 else 0.1, lepas=0.4), t0)
    tingkat = min(1.0, (t0 - a) / max(1, pot(4, 7) - a))
    for s in range(16):
        tt = t0 + s * BEAT / 4
        if tt >= b - 0.1:
            break
        if tingkat < 0.5 and s % 2:
            continue
        taruh(pluck(hz(akor[s % 3] + 24 - (12 if s % 4 == 3 else 0)), 0.25, 0.1, 3), tt, 0.07 + 0.05 * tingkat)
ketuk_grid(pot(4, 1), b - 0.3, BEAT, lambda: kick(0.8), 0.33)
ketuk_grid(pot(4, 4) + BEAT, b - 0.3, BEAT * 2, lambda: clap(0.7), 0.14)
for d, n in enumerate([84, 88, 91, 96]):  # Customer Analytics
    taruh(pluck(hz(n), 1.2, 0.5, 2), pot(4, 8) + 1.3 + d * 0.06, 0.12)

# ------------------------------------------------------------------ 6 Trigger — menggantung, memudar sebelum layar hitam
a = mulai(5)
henti = pot(5, 4)  # layar hitam
for j, t0 in enumerate(np.arange(a, henti, BEAT * 4)):
    akor = [AM, F, DM, E][j % 4]
    taruh(pad(akor, BEAT * 4 + 0.3, fc=800, g=0.28, serang=0.3 if j == 0 else 0.1, lepas=0.35), t0)
    for s in range(4):
        tt = t0 + s * BEAT
        if tt < henti - 0.5:
            taruh(piano(hz(akor[0] + 12), 1.2, 0.5), tt, 0.1)
pudar = int((henti - 1.5) * SR)
TRACK[pudar: int(henti * SR)] *= np.linspace(1, 0, int(henti * SR) - pudar)
TRACK[int(henti * SR):] = 0
taruh(pad([45, 52, 57], DUR - henti, fc=250, g=0.18, serang=1.0, lepas=1.5), henti)  # dengung sangat pelan di layar hitam

# ------------------------------------------------------------------ master
TRACK = TRACK - np.mean(TRACK)
TRACK = np.tanh(TRACK * 1.4) / 1.4  # lembutkan puncak
TRACK = TRACK / np.max(np.abs(TRACK)) * 0.8
TRACK[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
os.makedirs(OUT, exist_ok=True)
wav = os.path.join(OUT, "musik-ep01.wav")
with wave.open(wav, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((TRACK * 32767).astype("<i2").tobytes())
if shutil.which("ffmpeg"):
    m4a = os.path.join(OUT, "musik-ep01.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "aac", "-b:a", "128k", m4a], check=True)
    os.remove(wav)
    print("public/musik/musik-ep01.m4a", DUR, "dtk")
else:
    print("public/musik/musik-ep01.wav (ffmpeg tidak ada)", DUR, "dtk")
