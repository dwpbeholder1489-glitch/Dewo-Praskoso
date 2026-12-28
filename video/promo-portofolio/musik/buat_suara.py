"""Musik (sintesis kode, tanpa sampel) + efek dari ../../sfx/gen.py → public/musik/suara.wav (stereo, 60 dtk).
Pakai: python3 -I ../../sfx/gen.py public/sfx && python3 musik/buat_suara.py
120 BPM: 1 ketukan = 15 frame. Babak & klik mengikuti src/waktu.ts."""
import numpy as np, wave, os
SR = 44100; D = 60; N = SR * D; B = .5; rng = np.random.default_rng(5)
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')
L = {k: np.zeros((2, N)) for k in ('drum', 'bass', 'nada', 'sfx')}
def t(d): return np.arange(int(SR * d)) / SR
def hz(n): return 440 * 2 ** ((n - 69) / 12)
def pasang(k, x, s, v=1., pan=0.):
    i = int(s * SR)
    if i >= N: return
    x = x[:N - i]; L[k][0, i:i + len(x)] += x * v * np.cos((pan + 1) * np.pi / 4) * 1.414; L[k][1, i:i + len(x)] += x * v * np.sin((pan + 1) * np.pi / 4) * 1.414
def saring(x, lo=0, hi=20000):
    F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F / np.sqrt(1 + (f / hi) ** 6) * (1 if not lo else 1 / np.sqrt(1 + (lo / np.maximum(f, 1)) ** 6)), len(x))
def pudar(x, a=.003, r=.02):
    n = len(x); e = np.minimum(1, np.arange(n) / SR / a) * np.minimum(1, (n - np.arange(n)) / SR / r); return x * e
d = t(.32); KICK = pudar(np.sin(2 * np.pi * (48 * d + 7 * (1 - np.exp(-d * 34)))) * np.exp(-d * 9))
d = t(.22); CLAP = pudar(saring(rng.standard_normal(len(d)), 900, 7000) * (np.exp(-d * 22) + .6 * np.exp(-((d - .012) * 300) ** 2)))
d = t(.06); HAT = pudar(saring(rng.standard_normal(len(d)), 7000, 16000) * np.exp(-d * 70), .001)
def bass(n, l): d = t(l); f = hz(n); return pudar((np.sin(2 * np.pi * f * d) + .5 * np.sin(4 * np.pi * f * d) + .22 * np.sin(6 * np.pi * f * d)) * np.exp(-d * 2.2), .006)
def petik(n, l=.5, c=1.): d = t(l); f = hz(n); return pudar(sum(np.sin(2 * np.pi * f * k * d) * np.exp(-d * (5 + 3.2 * k)) / k ** (1.4 / c) for k in range(1, 8)), .002)
def bantal(ns, l, hi=1800):
    d = t(l); x = sum(sum(np.sin(2 * np.pi * hz(n) * c * k * d + rng.random() * 6) / k for k in range(1, 9)) for n in ns for c in (.997, 1.003)); return pudar(saring(x, 120, hi), .25, .35) / len(ns)
def naik(l): d = t(l); return saring(rng.standard_normal(len(d)), 1500, 9000) * (d / l) ** 2.4 + .35 * np.sin(2 * np.pi * np.cumsum(220 + 700 * (d / l) ** 2) / SR) * (d / l) ** 2
# Dua birama per akor: Fmaj7, G6, Em7, Am9 (terang, tenang)
AK = [([65, 69, 72, 76], 41), ([67, 71, 74, 76], 43), ([64, 67, 71, 74], 40), ([57, 64, 67, 71], 45)]
def akor(s): return AK[int(s // 4) % 4]
def penuh(s): return 11 <= s < 45.5 or 52 <= s < 54.6
def pelan(s): return 46 <= s < 52
for s in np.arange(0, 55, 4): pasang('nada', bantal(akor(s)[0], min(4.3, 55 - s), 900 if s < 8 else 2200), s, .075 if s < 8 else .1)
for i in range(int(56 / .25)):
    s = i * .25; ns, b = akor(s); j = i % 16; pola = [0, 2, 1, 3, 2, 0, 3, 1]
    if s < 7 and i % 2 == 0 and (i // 2) % 4 in (0, 3): pasang('nada', petik(ns[(i // 2) % 4] + 12, .7), s, .16, .3)
    if 7 <= s < 11 or pelan(s): pasang('nada', petik(ns[pola[i % 8]] + 12, .4), s, .13, (-.4, .4)[i % 2])
    if penuh(s) and j in (0, 3, 6, 8, 11, 14): pasang('nada', petik(ns[pola[j % 8]] + 12, .45, 1.25), s, .19, (-.35, .35)[i % 2])
    if penuh(s) and j in (3, 11): pasang('nada', petik(ns[3] + 24, .5), s + .125, .06, .6)
    if penuh(s) or 9 <= s < 10.5:
        if i % 2 == 0: pasang('drum', KICK, s, .62)
        if i % 4 == 2 and penuh(s): pasang('drum', CLAP, s, .24, .08)
        if i % 2 == 1: pasang('drum', HAT, s, .17, -.2)
        elif penuh(s): pasang('drum', HAT, s + .125, .07, .3)
    if penuh(s) and j in (0, 3, 6, 10, 13): pasang('bass', bass(b, .3), s, .34)
    if pelan(s) and i % 8 == 0: pasang('bass', bass(b, 1.2), s, .26); pasang('drum', KICK, s, .4)
for a, b in ((9, 11), (24.5, 26), (36.5, 38), (50, 52)): pasang('nada', naik(b - a), a, .1)
for i, n in enumerate([65, 69, 72, 76, 79, 84]): pasang('nada', petik(n + 0, 3.2, 1.2), 56.5 + i * .06, .24, -.5 + i * .2)
pasang('nada', bantal([53, 60, 64, 69], 3.4, 1700), 56.5, .15); pasang('bass', bass(41, 2.2), 56.5, .34); pasang('drum', KICK, 56.5, .6)
# Musik menunduk tiap kick supaya terasa berdenyut
duk = np.ones(N)
for s in np.arange(0, 56, .5):
    if penuh(s) or 9 <= s < 10.5: i = int(s * SR); m = int(.26 * SR); duk[i:i + m] = np.minimum(duk[i:i + m], .5 + .5 * np.arange(m) / m)
L['nada'] *= duk; L['bass'] *= .35 + .65 * duk
# Efek repo: (frame visual, nama, volume, pan). Mulai 2 frame sebelum puncak visual (aturan sfx/README.md).
KETIK = [(1154 + i * 8, 'tik', .3, -.1) for i in range(6)]
CUE = [(8, 'pop', .4, -.4), (62, 'pop', .4, .4), (92, 'pop', .4, -.4), (137, 'pop', .4, .4), (167, 'pop', .42, -.4), (200, 'whoosh', .4, 0), (238, 'whoosh', .3, 0), (262, 'pop', .28, .4), (325, 'whoosh', .45, 0),
  (484, 'kasir', .3, .1), (559, 'tik', .4, 0), (567, 'tik', .34, 0), (636, 'koin', .24, .1), (711, 'notif', .3, 0), (770, 'whoosh', .4, 0),
  (828, 'pop', .26, .4), (892, 'whoosh', .4, .2), (928, 'pop', .26, .4), (1012, 'whoosh', .4, -.2), (1045, 'kardus', .55, 0), (1058, 'pop', .24, .3), (1132, 'whoosh', .4, 0),
  *KETIK, (1204, 'pop', .34, 0), (1262, 'whoosh', .2, .3), (1294, 'whoosh', .2, .3), (1326, 'whoosh', .2, .3), (1372, 'whoosh', .4, 0), (1390, 'pop', .28, -.4),
  *[(1448 + i * 18, 'pop' if i < 4 else 'notif', .3, -.4 + i * .2) for i in range(5)], (1552, 'whoosh', .4, 0), (1622, 'pop', .3, 0), (1658, 'pop', .3, 0), (1695, 'tik', .55, .2), (1702, 'whoosh', .4, 0), (1748, 'notif', .26, 0)]
def baca(n):
    with wave.open(f'{A}/sfx/{n}.wav') as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
for f, n, v, p in CUE: pasang('sfx', baca(n), max(0, f - 2) / 30, v, p)
f = sorted(c[0] for c in CUE); print('efek', len(f), '· jarak terdekat', min(b - a for a, b in zip(f, f[1:])), 'frame')
x = L['drum'] * .8 + L['bass'] * .8 + L['nada'] + L['sfx'] * .85
g = np.zeros_like(x)
for q, v in ((.19, .16), (.31, .1), (.47, .06)): m = int(q * SR); g[:, m:] += (L['nada'][::-1] + .4 * L['sfx'])[:, :-m] * v
x = np.tanh((x + g) * 1.25); e = np.ones(N); e[-int(1.2 * SR):] = np.linspace(1, 0, int(1.2 * SR)) ** 1.5; x = x * e; x = x / np.abs(x).max() * .84
os.makedirs(f'{A}/musik', exist_ok=True)
with wave.open(f'{A}/musik/suara.wav', 'w') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T * 32767).astype(np.int16).tobytes())
