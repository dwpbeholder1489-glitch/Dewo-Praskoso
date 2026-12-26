"""Lagu + efek suara -> public/musik/campuran.wav. Pakai: python campur.py lagu.wav(44100 stereo 16-bit) folder_sfx keluar.wav"""
import sys, wave
import numpy as np

SR = 44100
def baca(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768
    x = x.reshape(-1, w.getnchannels())
    if w.getnchannels() == 1: x = np.repeat(x, 2, 1)
    if w.getframerate() != SR:
        n = int(len(x) * SR / w.getframerate()); t = np.linspace(0, len(x) - 1, n)
        x = np.stack([np.interp(t, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    return x
lagu, sfx, out = sys.argv[1:]
N = int(39.2 * SR); y = baca(lagu)[:N].copy()
r = np.random.default_rng(7)
def jepret():
    t = np.arange(int(.13 * SR)) / SR; n = r.normal(size=len(t))
    return np.repeat((n * np.exp(-t * 90) + np.where(t > .06, n * np.exp(-(t - .06) * 80), 0))[:, None], 2, 1) * .5
def cap():
    t = np.arange(int(.35 * SR)) / SR
    return np.repeat((np.sin(2 * np.pi * (60 * t + 9 * (1 - np.exp(-t * 20)))) * np.exp(-t * 11) + .3 * r.normal(size=len(t)) * np.exp(-t * 60))[:, None], 2, 1)
B = {n: baca(f'{sfx}/{n}.wav') for n in ('whoosh', 'pop', 'tik', 'notif', 'koin')}; B['jepret'] = jepret(); B['cap'] = cap()
# (efek, ketukan, puncak)
E = [('tik', b, .3) for b in np.arange(4, 6, .25)] + [('tik', b, .3) for b in np.arange(42.5, 47.6, .36)]
E += [('whoosh', b - 1.1, .28) for b in (8, 20, 22, 32, 42, 52, 60, 67, 75, 79, 82, 86)]
E += [('jepret', b, .5) for b in (4.6, 8, 12, 16, 24, 25.7, 27.7, 78.3, 80, 86.6)]
E += [('cap', b, .55) for b in (20, 30, 32, 36, 56.2, 62, 75.8, 76.8, 84)]
E += [('pop', b, .4) for b in (33, 34, 50.8, 51.7, 52.05, 52.4, 54, 72, 82)]
E += [('koin', b, .3) for b in (63, 64, 65)] + [('notif', 68, .4), ('notif', 70, .35), ('notif', 87.6, .25)]
fx = np.zeros_like(y); duck = np.ones(N)
for n, b, v in E:
    s = B[n]; s = s / np.abs(s).max() * v; i = int((.15 + b * .4138) * SR); s = s[:N - i]; fx[i:i + len(s)] += s
    j = np.arange(min(int(.22 * SR), N - i)); duck[i:i + len(j)] = np.minimum(duck[i:i + len(j)], 1 - .3 * np.cos(j / len(j) * np.pi / 2))
y = y * .82 * duck[:, None] + fx
a, z = int(37.6 * SR), N; y[a:z] *= np.cos(np.linspace(0, np.pi / 2, z - a))[:, None] ** 1.3
y = np.tanh(y * 1.0); y *= min(1, .95 / np.abs(y).max())
w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
print(len(E), 'efek')
