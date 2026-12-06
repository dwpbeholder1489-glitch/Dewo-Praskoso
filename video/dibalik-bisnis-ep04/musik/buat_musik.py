"""Musik latar Episode 04 — SELURUHNYA disintesis dari kode (sinus, gergaji, derau, filter), tanpa sampel/rekaman pihak lain.

Musik mengikuti waktu narasi: bagian & aksen memakai musik/waktu.json (awal adegan & awal tiap potongan kalimat).
Jalankan dari folder proyek (ulang setiap kali waktu narasi berubah, mis. setelah rekaman disinkronkan):
    npx tsx musik/ekspor_waktu.ts      → musik/waktu.json
    python3 musik/buat_musik.py        → public/musik/musik-ep04.m4a (lewat ffmpeg; cadangan .wav bila ffmpeg tidak ada)
Hanya butuh numpy (+ ffmpeg untuk m4a). Seed tetap → hasil sama setiap kali.

Suasana per adegan (naskah Ep04):
 1 Hook        jenaka-tegang: bas staccato; bagian game generik = arpeggio "kotak" cepat, nada jatuh di "KALAH"
 2 Konflik     makin cepat tiap harga turun; DIAM di "Pemilik toko?", hantaman di "Kerja bakti"
 3 Ilmu        tenang & penasaran: pad + pluck jarang, kilau saat istilah
 4 Filosofi    reflektif, rendah: drone + piano jarang
 5 Solusi      optimis: progresi mayor, arpeggio tumbuh, kilau "Decision Support System"
 6 Tantangan   reflektif, memudar 2 dtk sebelum "Komen satu kata: PRASARA" → hening (layar hitam)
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


# ------------------------------------------------------------------ 1 Hook — jenaka-tegang
a, b = mulai(0), akhir(0)
game, kill, balik = pot(0, 2), pot(0, 4), pot(0, 5)
# bas staccato "jahil" + hat (adu dua toko)
for j, t0 in enumerate(np.arange(a + 0.1, game, BEAT / 2)):
    n = [45, 45, 52, 45, 48, 45, 52, 50][j % 8] - 12
    taruh(fade(lp_fft(gergaji(hz(n), BEAT / 2 * 0.5), 500), 0.004, 0.03), t0, 0.4)
ketuk_grid(a + 0.1, game, BEAT, lambda: hat(0.7, 0.02), 0.13)
taruh(pad([45, 52, 57], game - a + 0.3, fc=600, g=0.3, serang=0.8, lepas=0.3), a)
# bagian game generik: arpeggio kotak cepat + kick, berhenti di "KALAH"
kalah = kill + 0.75
for j, t0 in enumerate(np.arange(game, kalah, BEAT / 4)):
    n = [69, 72, 76, 72, 69, 74, 77, 74][j % 8]
    taruh(kotak(hz(n), 0.18), t0, 0.1)
ketuk_grid(game, kalah, BEAT, lambda: kick(1.0), 0.45)
taruh(fade(np.sin(2 * np.pi * np.cumsum(np.linspace(hz(64), hz(40), int(0.9 * SR))) / SR) * 0.5, 0.01, 0.3), kalah, 0.3)  # nada jatuh "KALAH"
# kembali ke dua toko: groove tegang, makin rapat sampai "dendam pribadi"
dendam = pot(0, 8)
for j, t0 in enumerate(np.arange(balik, dendam, BEAT / 2)):
    n = [45, 45, 48, 45, 50, 45, 52, 51][j % 8] - 12
    taruh(fade(lp_fft(gergaji(hz(n), BEAT / 2 * 0.6), 700), 0.004, 0.03), t0, 0.42)
ketuk_grid(balik, dendam, BEAT, lambda: kick(1.0), 0.45)
ketuk_grid(balik + BEAT / 2, dendam, BEAT, lambda: hat(0.8, 0.03), 0.14)
taruh(kick(1.3), dendam, 0.6)
taruh(pad([45, 51, 57], b - dendam + 0.5, fc=500, g=0.35, serang=0.05, lepas=0.6), dendam)

# ------------------------------------------------------------------ 2 Konflik — perang harga makin cepat, berhenti sebelum punchline
a, b = mulai(1), akhir(1)
henti = pot(1, 8)  # "Pemilik toko?" — musik diam
for j, t0 in enumerate(np.arange(a, henti, BEAT * 4)):
    akor = PROG_TEGANG[j % 4]
    taruh(pad(akor, min(BEAT * 4 + 0.3, henti - t0 + 0.05), fc=1300, g=0.28, serang=0.1, lepas=0.05), t0)
# kepadatan naik tiap harga turun (k3 → k4 → k5 → k6 rame)
tahap = [(a, BEAT), (pot(1, 3), BEAT / 2), (pot(1, 4), BEAT / 2), (pot(1, 5), BEAT / 4), (pot(1, 6), BEAT / 4)]
for ti, (t0, langkah) in enumerate(tahap):
    t1 = tahap[ti + 1][0] if ti + 1 < len(tahap) else henti
    ketuk_grid(t0, t1, langkah, lambda: hat(0.8, 0.025), 0.12 + 0.02 * ti)
    for j, tt in enumerate(np.arange(t0, t1, BEAT / 2)):
        taruh(fade(lp_fft(gergaji(hz(33 + [0, 0, 3, 5][j % 4] + ti), BEAT / 2 * 0.7), 380 + 120 * ti), 0.004, 0.03), tt, 0.4)
ketuk_grid(pot(1, 3), henti, BEAT, lambda: kick(0.95), 0.45)
taruh(riser(henti - pot(1, 6), 0.3), pot(1, 6))
TRACK[int(henti * SR): int(pot(1, 9) * SR)] *= 0  # hening sejenak
taruh(kick(1.3), pot(1, 9), 0.55)
taruh(pad([45, 48, 52], b - pot(1, 9) + 0.6, fc=450, g=0.32, serang=0.05, lepas=0.6), pot(1, 9))  # "Kerja bakti" — getir

# ------------------------------------------------------------------ 3 Ilmu — tenang & penasaran
a, b = mulai(2), akhir(2)
for j, t0 in enumerate(np.arange(a, b, BEAT * 4)):
    akor = [DM, AM, F, E][j % 4]
    taruh(pad(akor, BEAT * 4 + 0.4, fc=800, g=0.26, serang=0.6 if j == 0 else 0.15, lepas=0.4), t0)
    for s in range(8):
        tt = t0 + s * BEAT / 2
        if tt < b - 0.1 and s in (0, 3, 5, 6):
            taruh(pluck(hz(akor[s % 3] + 24), 0.5, 0.25, 3), tt, 0.1)
for k in (7, 8):  # kilau istilah Game Theory, Prisoner's Dilemma
    for d, n in enumerate([84, 88, 91, 96]):
        taruh(pluck(hz(n), 1.2, 0.5, 2), pot(2, k) + d * 0.06, 0.11)

# ------------------------------------------------------------------ 4 Filosofi — reflektif, rendah
a, b = mulai(3), akhir(3)
taruh(pad([33, 40, 45], b - a + 1.0, fc=300, g=0.5, serang=1.5, lepas=1.0), a)
not_piano = [64, 60, 62, 57, 64, 65, 64, 60]
for j, t0 in enumerate(np.arange(a + 0.8, b - 1.0, BEAT * 3)):
    taruh(piano(hz(not_piano[j % len(not_piano)]), 3.0, 1.5), t0, 0.15)
taruh(pad([45, 52, 57, 60], b - pot(3, 7) + 0.6, fc=900, g=0.3, serang=0.3, lepas=0.6), pot(3, 7))  # "Tujuan lo cari uang"

# ------------------------------------------------------------------ 5 Solusi — optimis, tumbuh
a, b = mulai(4), akhir(4)
for j, t0 in enumerate(np.arange(a, b, BEAT * 4)):
    akor = [C, G, AM, F][j % 4]
    taruh(pad(akor, BEAT * 4 + 0.4, fc=1300, g=0.3, serang=0.6 if j == 0 else 0.1, lepas=0.4), t0)
    tingkat = min(1.0, (t0 - a) / max(1, pot(4, 7) - a))
    for s in range(16):
        tt = t0 + s * BEAT / 4
        if tt >= b - 0.1:
            break
        if tingkat < 0.5 and s % 2:
            continue
        taruh(pluck(hz(akor[s % 3] + 24 - (12 if s % 4 == 3 else 0)), 0.25, 0.1, 3), tt, 0.08 + 0.06 * tingkat)
ketuk_grid(pot(4, 5), b - 0.3, BEAT, lambda: kick(0.8), 0.35)
ketuk_grid(pot(4, 9) + BEAT, b - 0.3, BEAT * 2, lambda: clap(0.7), 0.16)
for d, n in enumerate([84, 88, 91, 96]):  # kilau "Decision Support System"
    taruh(pluck(hz(n), 1.2, 0.5, 2), pot(4, 12) + d * 0.06, 0.12)

# ------------------------------------------------------------------ 6 Tantangan — reflektif, memudar sebelum "PRASARA"
a = mulai(5)
henti = pot(5, 8)  # "Komen satu kata: PRASARA" → hening, layar hitam
for j, t0 in enumerate(np.arange(a, henti, BEAT * 4)):
    akor = [AM, F, C, G][j % 4]
    taruh(pad(akor, BEAT * 4 + 0.3, fc=800, g=0.28, serang=0.3 if j == 0 else 0.1, lepas=0.35), t0)
    for s in range(4):
        tt = t0 + s * BEAT
        if tt < henti - 0.5:
            taruh(piano(hz(akor[0] + 12), 1.2, 0.5), tt, 0.11)
pudar = int((henti - 2.0) * SR)
TRACK[pudar: int(henti * SR)] *= np.linspace(1, 0, int(henti * SR) - pudar)
TRACK[int(henti * SR):] = 0

# ------------------------------------------------------------------ master
TRACK = TRACK - np.mean(TRACK)
TRACK = np.tanh(TRACK * 1.4) / 1.4  # lembutkan puncak
TRACK = TRACK / np.max(np.abs(TRACK)) * 0.8
TRACK[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
os.makedirs(OUT, exist_ok=True)
wav = os.path.join(OUT, "musik-ep04.wav")
with wave.open(wav, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((TRACK * 32767).astype("<i2").tobytes())
if shutil.which("ffmpeg"):
    m4a = os.path.join(OUT, "musik-ep04.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "aac", "-b:a", "128k", m4a], check=True)
    os.remove(wav)
    print("public/musik/musik-ep04.m4a", DUR, "dtk")
else:
    print("public/musik/musik-ep04.wav (ffmpeg tidak ada)", DUR, "dtk")
