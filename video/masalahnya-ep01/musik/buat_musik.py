"""Musik latar MASALAHNYAAA… Ep 01 — SELURUHNYA disintesis kode (sinus, harmonik, derau), tanpa sampel pihak lain.

    python3 musik/buat_musik.py   → public/musik/musik-ep01.wav  (seed tetap → hasil sama)

Waktu = detik narasi final (src/ep01/kata.ts). Ciri seri: musik PUTUS tepat "MASALAHNYAAA…", hening saat "Anjir",
dan berhenti sebelum "Penasaran gimana caranya?" (PRASARA tanpa musik).
 A  0,00–27,23  ceria-hangat: pluck mayor (I–V–vi–IV), bas, ketukan sikat
 B  30,18–52,6  penasaran-komedi: pluck staccato minor, bas melompat
 F  52,6–58,1   fanfare parodi (fantasi pahlawan): akor kuningan
 C  59,65–95,9  sadar-reflektif: pad + pluck jarang (makin sepi di 81–96)
 D  95,96–114,9 optimis (gudang baru, sales): pluck mayor lebih cepat
 E  114,9–141,0 turun pelan: pad rendah, memudar habis di 141,0
"""
import os
import wave

import numpy as np

SR = 44100
DUR = 150.1
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "musik", "musik-ep01.wav")
rng = np.random.default_rng(7)
mix = np.zeros(int(DUR * SR))


def hz(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def taruh(sig, t):
    i = int(t * SR)
    if i >= len(mix):
        return
    j = min(len(mix), i + len(sig))
    mix[i:j] += sig[: j - i]


def pluck(n, d=0.6, v=0.3, terang=1.0):
    t = np.arange(int(d * SR)) / SR
    f = hz(n)
    x = sum((0.6 ** k) * np.sin(2 * np.pi * f * (k + 1) * t) for k in range(int(4 * terang) + 1))
    env = np.exp(-t * (7 if d < 0.4 else 4.5)) * np.minimum(1, t * 400)
    return v * x * env


def bas(n, d=0.5, v=0.35):
    t = np.arange(int(d * SR)) / SR
    env = np.exp(-t * 3) * np.minimum(1, t * 200)
    return v * (np.sin(2 * np.pi * hz(n) * t) + 0.25 * np.sin(4 * np.pi * hz(n) * t)) * env


def pad(ns, d, v=0.08):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * hz(n) * t * (1 + s)) for n in ns for s in (-0.003, 0.003))
    env = np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 0.8)
    return v * x * env / len(ns)


def kuningan(ns, d, v=0.12):
    t = np.arange(int(d * SR)) / SR
    x = sum(sum((0.75 ** k) * np.sin(2 * np.pi * hz(n) * (k + 1) * t) for k in range(6)) for n in ns)
    env = np.minimum(1, t / 0.05) * np.exp(-t * 1.2)
    return v * x * env / len(ns)


def sikat(d=0.08, v=0.05):
    t = np.arange(int(d * SR)) / SR
    return v * rng.standard_normal(len(t)) * np.exp(-t * 60)


def bagian(t0, t1, bpm, akor, pola, v=1.0, bas_on=True, drum=True, oktaf=0):
    beat = 60 / bpm
    i = 0
    t = t0
    while t < t1 - 0.05:
        ak = akor[(i // 8) % len(akor)]
        step = i % 8
        if pola[step]:
            n = ak[pola[step] - 1] + 12 + oktaf
            taruh(pluck(n, 0.5, 0.22 * v), t)
        if bas_on and step in (0, 4):
            taruh(bas(ak[0] - 12, beat * 1.6, 0.3 * v), t)
        if drum and step % 2 == 1:
            taruh(sikat(v=0.04 * v), t)
        t += beat / 2
        i += 1


C, G, Am, F = [60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]
Dm, E, Em = [62, 65, 69], [52, 56, 59], [52, 55, 59]

# A ceria
bagian(0.0, 27.23, 108, [C, G, Am, F], [1, 0, 3, 2, 1, 3, 2, 3])
# B penasaran-komedi (staccato, minor)
bagian(30.18, 52.6, 116, [Am, Dm, E, Am], [1, 0, 3, 0, 2, 0, 3, 1], v=0.9)
# F fanfare parodi
for k, (ak, t) in enumerate(((C, 52.65), (F, 53.9), (G, 55.1), (C, 56.2))):
    taruh(kuningan([n + 12 for n in ak], 1.4 if k < 3 else 1.9, 0.16), t)
# C reflektif
for k, t in enumerate(np.arange(59.65, 95.9, 4.0)):
    ak = [Am, F, C, G][k % 4]
    taruh(pad(ak, min(4.2, 95.9 - t), 0.07 if t < 81 else 0.05), t)
    if t < 81:
        for j in range(4):
            if (k + j) % 2 == 0:
                taruh(pluck(ak[j % 3] + 12, 0.8, 0.12), t + j)
# D optimis
bagian(95.96, 114.9, 112, [F, G, C, Am], [1, 3, 2, 3, 1, 3, 2, 3], v=0.85)
# E turun pelan, habis di 141
for k, t in enumerate(np.arange(114.9, 141.0, 4.0)):
    ak = [Am, Em, F, Em][k % 4]
    taruh(pad([n - 12 for n in ak], min(4.2, 141.0 - t), 0.07), t)
    taruh(pluck(ak[0] + 12, 1.0, 0.07), t)

# hening wajib (musik putus / momen khas): potong keras + ekor cepat
for a, b in ((27.23, 30.18), (58.1, 59.65), (141.0, DUR)):
    i, j = int(a * SR), int(b * SR)
    mix[i:j] = 0
mix[int(52.55 * SR) : int(52.62 * SR)] *= np.linspace(1, 0, int(52.62 * SR) - int(52.55 * SR))
fade = int(3.0 * SR)  # memudar ke 141,0
i = int(141.0 * SR)
mix[i - fade : i] *= np.linspace(1, 0, fade)

mix /= np.max(np.abs(mix)) + 1e-9
mix *= 0.5
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with wave.open(OUT, "w") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok", OUT)
