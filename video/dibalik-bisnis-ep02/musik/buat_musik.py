"""Musik latar Episode 02 — SELURUHNYA disintesis dari kode (sinus, gergaji, derau, filter), tanpa sampel/rekaman pihak lain.

Musik mengikuti waktu narasi: bagian & aksen memakai musik/waktu.json (awal adegan & awal tiap potongan kalimat).
Jalankan dari folder proyek (ulang setiap kali waktu narasi berubah, mis. setelah rekaman disinkronkan):
    npx tsx musik/ekspor_waktu.ts      → musik/waktu.json
    python3 musik/buat_musik.py        → public/musik/musik-ep02.m4a (lewat ffmpeg; cadangan .wav bila ffmpeg tidak ada)
Hanya butuh numpy (+ ffmpeg untuk m4a). Seed tetap → hasil sama setiap kali.

Suasana per adegan (naskah Ep02):
 1 Hook          tegang: drone + bas berdenyut + detak; kick masuk saat berita; riser ke adegan 2
 2 Realitas      groove ringan "lagi viral" → minggu ketiga: drum hilang, filter menutup (tren memudar)
 3 Membongkar    musik TURUN: drone rendah + piano jarang; detak jantung pelan di 50→30→15
 4 Solusi        arpeggio pelan tumbuh, kilau saat istilah, tegang lagi di "ribuan produk"
 5 Plot twist    penuh (bas, arp, drum) → turun ke pad di "punya vs memahami"
 6 Pertanyaan    pad menggantung + sapuan naik
 7 Ending        denyut piano lembut; BERHENTI setelah kalimat terakhir (layar hitam = hening)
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

# ------------------------------------------------------------------ 1 Hook — tegang
a, b = mulai(0), akhir(0)
taruh(pad([45, 52, 57], b - a + 1, fc=700, g=0.5, serang=2.0, lepas=0.8), a)
# bas berdenyut 8-an (A1), makin terang
t = a + 0.2
i = 0
while t < b - 0.3:
    nada_bas = [33, 33, 33, 33, 29, 29, 26, 28][(i // 8) % 8]
    taruh(fade(lp_fft(gergaji(hz(nada_bas), BEAT / 2 * 0.9), 260 + 300 * (t - a) / (b - a)), 0.005, 0.04), t, 0.42)
    t += BEAT / 2
    i += 1
ketuk_grid(a + 0.2, b - 0.3, BEAT / 4, lambda: hat(0.6, 0.015), 0.12)  # detak jam
ketuk_grid(pot(0, 4), b - 0.3, BEAT, lambda: kick(1.0), 0.5)  # kick masuk saat "Coba lihat berita ini"
taruh(riser(b - pot(0, 9) + 0.2, 0.35), pot(0, 9))
taruh(kick(1.2), b - 0.05, 0.55)
taruh(lp_fft(rng.uniform(-1, 1, int(0.6 * SR)), 900) * np.exp(-t_(0.6) / 0.15), b - 0.05, 0.4)  # hantaman masuk adegan 2

# ------------------------------------------------------------------ 2 Realitas — groove ringan → memudar
a, b = mulai(1), akhir(1)
pudar = pot(1, 4)  # "Minggu ketiga…"
batas_drum = pot(1, 5)
for j, t0 in enumerate(np.arange(a, b, BEAT * 4)):
    akor = PROG_RINGAN[j % 4]
    gain_pad = 0.35 if t0 < pudar else 0.22
    taruh(pad(akor, BEAT * 4 + 0.3, fc=1800 if t0 < pudar else 600, g=gain_pad, serang=0.1, lepas=0.4), t0)
    # arpeggio pluck 8-an (riang); setelah tren pindah: lebih jarang & lebih gelap
    for s in range(8):
        tt = t0 + s * BEAT / 2
        if tt >= b - 0.1:
            break
        if tt >= pudar and s % 2:
            continue
        n = akor[[0, 1, 2, 1, 0, 2, 1, 2][s]] + 12
        taruh(pluck(hz(n), 0.4, 0.16 if tt < pudar else 0.3, 4 if tt < pudar else 2), tt, 0.22 if tt < pudar else 0.13)
ketuk_grid(a, batas_drum, BEAT, lambda: kick(0.9), 0.45)
ketuk_grid(a + BEAT, batas_drum, BEAT * 2, lambda: clap(0.8), 0.22)
ketuk_grid(a + BEAT / 2, pudar, BEAT, lambda: hat(0.7, 0.04), 0.14)
taruh(pad([45, 48, 52], b - pot(1, 7) + 0.5, fc=400, g=0.3, serang=0.5, lepas=0.6), pot(1, 7))  # "kolektor barang viral" — sedih

# ------------------------------------------------------------------ 3 Membongkar — musik turun
a, b = mulai(2), akhir(2)
taruh(pad([33, 40, 45], b - a + 1.0, fc=320, g=0.55, serang=1.2, lepas=1.0), a)
not_piano = [69, 64, 65, 64, 62, 60, 64, 57]
for j, t0 in enumerate(np.arange(a + 0.6, b - 1.0, BEAT * 3)):
    taruh(piano(hz(not_piano[j % len(not_piano)]), 3.0, 1.4), t0, 0.16)
for k in (3, 4, 5):  # 50 → 30 → 15: detak jantung, makin pelan
    taruh(heartbeat(1.0), pot(2, k) + 0.05, [0.4, 0.3, 0.22][k - 3])

# ------------------------------------------------------------------ 4 Solusi — tumbuh, lalu tegang lagi
a, b = mulai(3), akhir(3)
tegang = pot(3, 10)  # "Tapi bentar, kalau punya ribuan produk…"
for j, t0 in enumerate(np.arange(a, tegang, BEAT * 4)):
    akor = [C, G, AM, F][j % 4]
    taruh(pad(akor, BEAT * 4 + 0.4, fc=1200, g=0.3, serang=0.6 if j == 0 else 0.1, lepas=0.4), t0)
    tingkat = min(1.0, (t0 - a) / max(1, pot(3, 3) - a))  # arp tumbuh sampai "memperkirakan"
    for s in range(16):
        tt = t0 + s * BEAT / 4
        if tt >= tegang:
            break
        if tingkat < 0.5 and s % 2:
            continue
        n = akor[s % 3] + 24 - (12 if s % 4 == 3 else 0)
        taruh(pluck(hz(n), 0.25, 0.1, 3), tt, 0.09 + 0.06 * tingkat)
ketuk_grid(pot(3, 3), tegang, BEAT, lambda: kick(0.8), 0.35)
# kilau saat istilah "Demand Forecasting"
for d, n in enumerate([84, 88, 91, 96]):
    taruh(pluck(hz(n), 1.2, 0.5, 2), pot(3, 6) + d * 0.06, 0.12)
taruh(pad([45, 52, 57, 60], b - tegang + 0.6, fc=900, g=0.4, serang=0.8, lepas=0.4), tegang)
taruh(riser(b - tegang, 0.3), tegang)

# ------------------------------------------------------------------ 5 Plot twist — penuh
a, b = mulai(4), akhir(4)
turun = pot(4, 9)  # "Karena punya informasi dan memahami informasi…"
taruh(kick(1.3), a, 0.6)
for j, t0 in enumerate(np.arange(a, turun, BEAT * 4)):
    akor = PROG_TEGANG[j % 4]
    taruh(pad(akor, BEAT * 4 + 0.3, fc=1600, g=0.32, serang=0.05, lepas=0.3), t0)
    for s in range(8):
        tt = t0 + s * BEAT / 2
        if tt >= turun:
            break
        taruh(fade(lp_fft(gergaji(hz(akor[0] - 24), BEAT / 2 * 0.85), 420), 0.004, 0.05), tt, 0.36)
    for s in range(16):
        tt = t0 + s * BEAT / 4
        if tt >= turun:
            break
        taruh(pluck(hz(akor[(s * 2) % 3] + 24), 0.22, 0.09, 3), tt, 0.08)
ketuk_grid(a, turun, BEAT, lambda: kick(1.0), 0.48)
ketuk_grid(a + BEAT, turun, BEAT * 2, lambda: clap(0.9), 0.2)
ketuk_grid(a + BEAT / 2, turun, BEAT, lambda: hat(0.8, 0.05), 0.16)
taruh(pad([45, 52, 60, 64], b - turun + 0.8, fc=700, g=0.42, serang=0.4, lepas=0.6), turun)

# ------------------------------------------------------------------ 6 Pertanyaan — menggantung
a, b = mulai(5), akhir(5)
taruh(pad([50, 57, 62, 64], b - a + 0.6, fc=1000, g=0.42, serang=0.6, lepas=0.4), a)
taruh(riser(b - a, 0.28), a)

# ------------------------------------------------------------------ 7 Ending — denyut lembut, lalu berhenti
a = mulai(6)
henti = AD[6]["akhirSuara"][-1] + 0.6  # sesudah kalimat terakhir ("Tulis di komentar" / "Komen satu kata: PRASARA") → hening (layar hitam)
for j, t0 in enumerate(np.arange(a, henti, BEAT * 4)):
    akor = [AM, F, C, G][j % 4] if t0 < pot(6, 8) else [F, G, AM, AM][j % 4]
    taruh(pad(akor, BEAT * 4 + 0.3, fc=800, g=0.28, serang=0.3 if j == 0 else 0.1, lepas=0.35), t0)
    for s in range(4):
        tt = t0 + s * BEAT
        if tt < henti - 0.2:
            taruh(piano(hz(akor[0] + 12), 1.2, 0.5), tt, 0.12)
# akor terakhir lembut di kalimat ajakan terakhir
K_AKHIR = len(AD[6]["potongan"]) - 1
taruh(pad([45, 52, 57, 64], henti - pot(6, K_AKHIR) + 0.2, fc=1100, g=0.4, serang=0.2, lepas=0.5), pot(6, K_AKHIR))
TRACK[int(henti * SR):] = 0  # musik berhenti

# ------------------------------------------------------------------ master
TRACK = TRACK - np.mean(TRACK)
TRACK = np.tanh(TRACK * 1.4) / 1.4  # lembutkan puncak
TRACK = TRACK / np.max(np.abs(TRACK)) * 0.8
TRACK[: int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))
os.makedirs(OUT, exist_ok=True)
wav = os.path.join(OUT, "musik-ep02.wav")
with wave.open(wav, "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((TRACK * 32767).astype("<i2").tobytes())
if shutil.which("ffmpeg"):
    m4a = os.path.join(OUT, "musik-ep02.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "aac", "-b:a", "128k", m4a], check=True)
    os.remove(wav)
    print("public/musik/musik-ep02.m4a", DUR, "dtk")
else:
    print("public/musik/musik-ep02.wav (ffmpeg tidak ada)", DUR, "dtk")
