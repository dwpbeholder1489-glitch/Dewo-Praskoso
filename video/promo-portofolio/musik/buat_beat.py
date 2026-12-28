"""Suara versi "beat": lagu kiriman pemilik (public/musik/lagu.wav, tidak di-commit) + efek dari ../../sfx/gen.py → public/musik/beat.wav.
CUE memakai KETUKAN (130 BPM), sama dengan src/waktu-beat.ts. Kerasnya tiap efek disetel OTOMATIS terhadap lagu di titik itu
(angka = perbandingan efek : lagu untuk bunyi di atas 300 Hz), jadi selalu terdengar tetapi tidak menutupi lagu."""
import numpy as np, wave, os
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public'); SR = 44100; KET = 60 / 130; N = 60 * SR
def baca(p):
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).T / 32768
def atas(x): F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(F * (f > 300), len(x))
lagu = .66 * baca(f'{A}/musik/lagu.wav')[:, :N]; lagu = np.pad(lagu, ((0, 0), (0, N - lagu.shape[1])))
CUE = [*[(b, 'pop', 1.1, p) for b, p in ((2, .4), (3.5, -.4), (5.5, .4), (7, -.4), (9, .4))], (10.9, 'desir', .8, 0), (11.75, 'desir', .9, 0), (12.6, 'kilau', .8, 0), (14, 'hantam', 1, 0), (15, 'pop', .9, .5), (16, 'pop', 1, 0), (17.9, 'desir', .6, 0),
  (19.75, 'desir', .9, -.3), (21, 'pop', .9, 0), *[(22 + i * .5, 'tik', 1.1, -.2 + i * .07) for i in range(6)], (25, 'pop', 1, -.4), (25.7, 'pop', .9, .3), (27.3, 'klik', 1.4, 0), (28.3, 'pop', .8, 0), (30, 'hantam', .8, 0),
  (31.75, 'desir', 1, 0), (32.5, 'hantam', 1, 0), (34.2, 'pop', 1, .2), (36.4, 'kasir', 1, .1), (40.5, 'tik', 1.2, 0), (41.1, 'tik', 1.2, 0), (44.9, 'koin', 1, .1), (48.9, 'notif', 1, 0), (50, 'pop', 1, .5),
  (51.75, 'desir', 1, .3), (53.2, 'hantam', .9, 0), (55.9, 'desir', .6, 0), (57, 'klik', 1.5, 0), (57.7, 'pop', .8, 0), (58.3, 'pop', 1, .5), (60.9, 'desir', .6, 0), (63.75, 'desir', 1, -.3), (65.1, 'hantam', .9, 0), (66.4, 'desir', .6, .3), (68.2, 'pop', 1, -.5), (69, 'pop', 1, 0), (70.2, 'pop', 1, .5), (72, 'kilau', .8, .3),
  (75.75, 'desir', 1, 0), (77, 'hantam', 1.3, 0), (78, 'pop', .9, 0), (79.6, 'desir', .8, .4), (82, 'klik', 1.2, .3), (83, 'pop', 1, .5), (84.5, 'klik', 1.2, .3),
  *[x for i in range(4) for x in ((87.75 + i * 4, 'desir', 1, (-.4, .4)[i % 2]), (89 + i * 4, 'pop', .8, 0), (90 + i * 4, 'tik', 1.1, 0), (91 + i * 4, 'tik', 1.1, 0))],
  (103.75, 'desir', 1, 0), (106, 'hantam', 1, 0), *[(109 + i, 'pop', 1, (-.5, .5)[i % 2]) for i in range(4)], (113, 'kilau', 1.1, 0), *[(116 + i * 2, 'hantam', .9, 0) for i in range(4)], (117, 'desir', .5, 0), (123.7, 'desir', 1, 0), (125, 'hantam', 1, 0), (126, 'pop', 1, 0), (128, 'klik', 1.6, .1), (128.35, 'kilau', 1, 0)]
W = {n: baca(f'{A}/sfx/{n}.wav')[0] for n in {c[1] for c in CUE}}; PUNCAK = {'desir': .13, 'whoosh': .3}  # detik menuju puncak bunyi
sfx = np.zeros((2, N)); tunduk = np.ones(N); lm = atas(lagu.mean(0)); rasio = []
for b, n, v, p in CUE:
    x = W[n]; i = max(0, int((b * KET - PUNCAK.get(n, 1 / 30)) * SR)); x = x[:N - i]; m = min(len(x), int(.18 * SR)); e = np.sqrt((atas(x)[:m] ** 2).mean()) + 1e-6; g = min(.95, v * np.sqrt((lm[i:i + m] ** 2).mean()) / e)
    sfx[0, i:i + len(x)] += x * g * np.cos((p + 1) * np.pi / 4) * 1.41; sfx[1, i:i + len(x)] += x * g * np.sin((p + 1) * np.pi / 4) * 1.41; rasio.append(g * e / np.sqrt((lm[i:i + m] ** 2).mean()))
    j = np.arange(int(.3 * SR)); j = j[i + j < N]; tunduk[i + j] = np.minimum(tunduk[i + j], .74 + .26 * (j / (.3 * SR)) ** 2)
s = sorted(c[0] for c in CUE); print('terlemah', sorted(zip(np.round(rasio, 2), [c[1] for c in CUE]))[:4]); print('efek', len(CUE), '· jarak terdekat', round(min(b - a for a, b in zip(s, s[1:])) * KET, 2), 'dtk · efek:lagu', round(min(rasio), 2), '-', round(max(rasio), 2))
tunduk = np.convolve(tunduk, np.ones(441) / 441, 'same'); x = lagu * tunduk + sfx; e = np.ones(N); e[-int(.7 * SR):] = np.linspace(1, 0, int(.7 * SR)) ** 1.3; e[:220] = np.linspace(0, 1, 220); x = np.tanh(x * 1.05 * e); x *= .86 / np.abs(x).max()
with wave.open(f'{A}/musik/beat.wav', 'w') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x.T * 32767).astype(np.int16).tobytes())
