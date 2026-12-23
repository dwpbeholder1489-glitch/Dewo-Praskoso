"""Musik latar uji gaya, dibuat dari rumus (tanpa rekaman/aset pihak ketiga).
python3 alat/musik.py -> public/musik/uji-gaya.wav"""
import os, wave
import numpy as np
SR = 44100
DUR = 504 / 30
BPM = 112
b = 60 / BPM
out = np.zeros(int(SR * (DUR + 2)))
rng = np.random.default_rng(7)
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
def taruh(x, t0, v):
    i = int(t0 * SR); n = min(len(x), len(out) - i)
    if n > 0: out[i:i + n] += x[:n] * v
def kayu(n, d=.5):  # mirip marimba
    t = np.arange(int(SR * d)) / SR
    return np.sin(2*np.pi*hz(n)*t)*np.exp(-t/.16) + .35*np.sin(2*np.pi*hz(n)*3.93*t)*np.exp(-t/.035)
def bas(n, d=.45):
    t = np.arange(int(SR * d)) / SR
    return np.tanh(1.6*np.sin(2*np.pi*hz(n)*t))*np.exp(-t/.2)*np.minimum(1, t/.006)
def kocok():
    t = np.arange(int(SR * .06)) / SR
    return np.diff(rng.standard_normal(len(t) + 1))*np.exp(-t/.014)
def bantal(ns, d):
    t = np.arange(int(SR * d)) / SR
    return sum(np.sin(2*np.pi*hz(n)*t) + np.sin(2*np.pi*hz(n)*1.004*t) for n in ns)*np.minimum(1, t/.25)*np.minimum(1, (d - t)/.25)
AKOR = [(60, 64, 67, 71), (57, 60, 64, 67), (65, 69, 72, 76), (67, 71, 74, 77)]
POLA = [0, 2, 1, 3, 2, 1, 3, 2]
LORONG = (200/30, 286/30)
k = 0
while k * b / 2 < DUR - .6:
    t0 = k * b / 2; a = AKOR[(k // 8) % 4]; dalam = LORONG[0] <= t0 < LORONG[1]
    if not dalam:
        if k % 8 not in (3, 6): taruh(kayu(a[POLA[k % 8]] + 12), t0, .34)
        if k % 4 == 0: taruh(bas(a[0] - 24), t0, .5)
        if k % 2: taruh(kocok(), t0, .1)
    elif k % 2 == 0: taruh(kayu(a[POLA[k % 8]] + 24), t0, .16)
    if k % 8 == 0: taruh(bantal([n - (12 if dalam else 0) for n in a[:3]], b * 4), t0, .05)
    k += 1
taruh(bantal((60, 64, 67), 1.2), DUR - 1.2, .06)
out = out[:int(SR * DUR)]
out[-int(SR*.5):] *= np.linspace(1, 0, int(SR*.5))
out *= .8 / np.abs(out).max()
p = os.path.join(os.path.dirname(__file__), "..", "public", "musik", "uji-gaya.wav")
with wave.open(p, "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
