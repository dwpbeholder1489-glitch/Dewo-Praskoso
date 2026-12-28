"""Efek suara buatan kode (tanpa rekaman/aset pihak ketiga) -> WAV mono 44,1 kHz.

Pakai:  python3 -I sfx/gen.py <folder-tujuan>      (bawaan: sfx/out)
Hasil selalu sama (seed tetap). Puncak tiap efek dinormalkan 0,8;
atur keras-pelan di Remotion lewat <Audio volume>, bukan di sini.
"""
import numpy as np, wave, sys, os

SR = 44100
rng = np.random.default_rng(7)
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), 'out')
os.makedirs(OUT, exist_ok=True)

def t(d): return np.arange(int(SR * d)) / SR

def env(x, a=.005, r=.2):
    n = len(x); e = np.ones(n); A = int(a * SR)
    if A: e[:A] = np.linspace(0, 1, A)
    return x * e * np.exp(-np.arange(n) / SR / r)

def tone(f, d, r=.3, h=(1,)):  # nada + harmonik (k = kelipatan frekuensi)
    return env(sum(np.sin(2 * np.pi * f * k * t(d)) / (i + 1) for i, k in enumerate(h)), r=r)

def lp(x, a):  # low-pass sederhana; a boleh berubah per sampel
    a = np.broadcast_to(a, x.shape); y = np.zeros_like(x)
    for i in range(1, len(x)): y[i] = y[i - 1] + a[i] * (x[i] - y[i - 1])
    return y

def mix(*xs):
    n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)

def save(name, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * .8
    with wave.open(os.path.join(OUT, name + '.wav'), 'w') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
    return x

S = {}
bell = (1, 2.76, 5.4)
S['kasir'] = mix(tone(2093, .6, .25, bell) * .7, np.concatenate([np.zeros(int(.09 * SR)), tone(2637, .7, .35, bell)]))
d = t(.4); S['kardus'] = env(np.sin(2 * np.pi * (90 - 60 * d) * d), r=.08) + lp(env(rng.standard_normal(len(d)), r=.05), .15) * .6
d = t(.7); sw = np.sin(np.pi * d / .7) ** 2; S['whoosh'] = lp(rng.standard_normal(len(d)), .04 + .25 * sw) * sw
S['koin'] = np.concatenate([tone(3520, .25, .08, (1, 1.5)), tone(4186, .35, .12, (1, 1.5))])
S['notif'] = np.concatenate([tone(880, .15, .1, (1, 2)), tone(1318, .4, .2, (1, 2))])
bip = np.concatenate([np.sign(np.sin(2 * np.pi * 1000 * t(.12))) * .4, np.zeros(int(.1 * SR))])
S['bip'] = bip
S['alarm'] = np.tile(bip, 3)
d = t(2.5); f = 55 + 8 * np.sin(2 * np.pi * 3 * d)
S['truk'] = lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .5 + lp(rng.standard_normal(len(d)), .05), .08) * np.sin(np.pi * d / 2.5)
d = t(.12); S['pop'] = env(np.sin(2 * np.pi * (300 + 900 * d / .12) * d), a=.002, r=.04)
S['tik'] = env(lp(rng.standard_normal(int(.05 * SR)), .5) + tone(1800, .05, .01), a=.001, r=.01)

d = t(.34); sw = np.sin(np.pi * (d / .34) ** .6) ** 2; S['desir'] = (lp(rng.standard_normal(len(d)), .08 + .5 * sw) - lp(rng.standard_normal(len(d)), .03)) * sw
d = t(.5); S['hantam'] = env(np.sin(2 * np.pi * (52 * d + 6 * (1 - np.exp(-d * 30)))), a=.001, r=.13) + env(lp(rng.standard_normal(len(d)), .35), a=.001, r=.03) * .7
S['klik'] = np.concatenate([env(tone(2400, .03, .006) + rng.standard_normal(int(.03 * SR)) * .3, a=.0005, r=.005), np.zeros(int(.035 * SR)), env(tone(1700, .05, .008), a=.0005, r=.008)])
S['kilau'] = mix(*[np.concatenate([np.zeros(int(i * .055 * SR)), tone(f, .7, .22, (1, 2.01))]) * .8 ** i for i, f in enumerate([1568, 1976, 2349, 3136])])

gap = np.zeros(int(.6 * SR)); demo = []
for k, v in S.items(): demo += [save(k, v), gap]
save('_contoh_semua', np.concatenate(demo))
print('Dibuat di', OUT + ':', ', '.join(S))
