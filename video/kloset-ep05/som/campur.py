"""Menempelkan efek suara ke narasi Eps 5 Kloset.
Pakai:  SHORTS_HOME=<rumah skill 2.5D> python campur.py <folder-keluar>
Semua bunyi dibuat dari rumus: sfx/gen.py (repo) dan som/sons.py (mesin skill 2.5D). Tanpa rekaman orang lain.
Waktu dalam detik di narasi.mp3. 'j' = mulai di jeda pertama sesudah waktu itu, supaya tidak menimpa kata.
"""
import os, sys, subprocess, tempfile, wave
import numpy as np
AKAR = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(AKAR + '/../../..')
sys.path[:0] = [os.path.join(os.environ.get('SHORTS_HOME', os.path.expanduser('~/.2-5d-skill')), 'engine', 'motor', 'som')]
import sons as B
SR = B.SR; OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
def baca(f): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.int16).astype(float) / 32768
T_ = tempfile.mkdtemp(); subprocess.run([sys.executable, '-I', REPO + '/sfx/gen.py', T_], check=True, stdout=subprocess.DEVNULL)
G = {k: baca(f'{T_}/{k}.wav') for k in ('whoosh', 'pop', 'tik', 'koin')}
def mono(x): return x.mean(1) if x.ndim == 2 else x
def deret(x, sela, kali, naik=1.):
    d = int(sela * SR); o = np.zeros(d * (kali - 1) + len(x))
    for i in range(kali): o[i * d:i * d + len(x)] += x * naik ** i
    return o
def air(d, sem=0, besar=1.):      # siraman: desir turun + gelegak
    t = B.T(d); x = B.passa(d, d * .22, 260, 2100, .9, sem, 1.5) * .8 + B.pf(B.branco(d, sem + 1), 180, 900) * .25 * besar * np.sin(np.pi * t / d) ** 1.3
    return x * np.clip((d - t) / .25, 0, 1)
def plung(f=260, d=.14): return B.estalo(f, f * 2.3, d)
E = [  # (waktu, cara, bunyi, volume, keterangan)
 (0.00, '', deret(B.passo(1, 190), .17, 4), .16, 'langkah cepat menahan kebelet'),
 (3.55, '', deret(B.capim(.16, 2), .24, 4), .16, 'sekop menggali cepat'), (4.60, 'j', B.baque(.35, 62, 3), .30, 'sekop berhenti mendadak'),
 (8.08, '', G['whoosh'], .22, 'pindah adegan'), (9.70, 'j', deret(B.passo(4, 150), .26, 2, .8), .30, 'sandal tetangga, lalu berhenti'),
 (17.10, '', deret(B.madeira(300, .25, 2), .28, 3), .20, 'bata dan papan bilik terpasang'), (18.33, '', B.madeira(210, .35, 5), .32, 'pintu bilik menutup'),
 (22.20, 'j', B.baque(.5, 48, 6), .38, 'jatuh ke rumput'), (26.95, 'j', G['tik'], .25, 'ketukan HP'), (29.43, '', B.tinido(2100, .7, 2), .22, 'dudukan keramik terpasang'),
 (31.95, 'j', B.vapor(.6, 3, .08, .3), .22, 'uap bau naik'), (34.35, 'j', deret(B.passo(7, 320), .15, 4, .8), .24, 'kambing pergi'), (36.25, '', B.pancada(150, .9, .6, 3), .20, 'pipa tersambung'),
 (39.38, '', G['whoosh'], .22, 'pindah adegan'), (43.55, 'j', B.passa(.6, .48, 1500, 350, .7, 5), .26, 'bau balik lagi'), (46.30, 'j', deret(B.madeira(260, .25, 8), .17, 3), .34, 'tok tok tok penagih'), (48.60, '', B.gemido(.9, 95, 1.3, 4), .14, 'pipa membengkok'),
 (52.90, 'j', deret(plung(210), .19, 2, .8), .28, 'air tertinggal di lekukan'), (58.40, 'j', deret(B.baque(.25, 75, 9), .24, 2, .75), .28, 'uap menabrak air, mental'),
 (65.50, 'j', deret(G['tik'], .25, 3), .26, 'jam berdetak'), (69.28, '', G['whoosh'], .22, 'pindah adegan'),
 (71.75, '', air(.55, 3, .6), .16, 'air dari gayung'), (75.40, 'j', plung(190), .32, 'muncul lagi'), (78.30, 'j', plung(150), .36, 'muncul lagi, lebih berat'), (82.25, '', air(1.9, 6, 1.4), .22, 'siraman tangki menyedot'),
 (84.54, '', G['whoosh'], .22, 'pindah adegan'), (87.55, 'j', air(.9, 9, .8), .18, 'air luber'), (89.55, 'j', B.papel(.6, 4), .24, 'kertas tagihan'), (91.75, 'j', plung(330), .34, 'pelampung jatuh ke air'), (96.63, '', B.tinido(1500, .35, 4), .20, 'keran menutup sendiri'),
 (100.10, 'j', deret(plung(170), .21, 2, 1.1), .32, 'gelembung blup blup'), (104.75, 'j', plung(240), .20, 'udara mencari jalan'), (108.34, '', B.vapor(.7, 8, .03, .35), .24, 'udara lepas di atap'),
 (111.75, 'j', air(1.0, 11, 1.3), .22, 'siraman seember'), (113.75, 'j', deret(G['pop'], .15, 2), .26, 'dua tombol'), (115.30, '', B.vapor(.3, 2), .14, 'siraman kecil'), (116.45, 'j', air(.8, 13, 1.4), .22, 'siraman besar'),
 (125.47, '', G['whoosh'], .18, 'pindah adegan'), (127.35, 'j', mono(B.brilho_()), .20, 'kloset jadi'), (132.70, 'j', B.clique(.08, 900, 6000, .004, 2), .34, 'pencet tombol, lalu hening'),
 (135.80, 'j', plung(620, .08), .30, 'satu tetes terlambat'), (137.90, 'j', B.tinido(2600, .5, 7), .18, 'ember berkilau')]
v = baca(AKAR + '/narasi.mp3'); N = len(v); w = int(.01 * SR); k = np.array([np.abs(v[i:i + w]).max() for i in range(0, N - w, w)]) < 10 ** (-38 / 20)
def jeda(t):
    i = int(t * 100)
    while i < len(k) - 12 and not k[i:i + 12].all(): i += 1
    return i / 100 + .04
e = np.zeros(N + 5 * SR); W = []
for t, cara, x, vol, ket in E:
    x = np.asarray(mono(x), float); x = x / (np.abs(x).max() + 1e-9) * .8 * vol; f = min(len(x) // 2, int(.01 * SR)); x = x.copy(); x[-f:] *= np.linspace(1, 0, f)
    a = jeda(t) if cara else t; assert a - t < 1.2, (t, a, ket); i = int(a * SR); e[i:i + len(x)] += x; W.append((a, len(x) / SR, vol, ket))
e = e[:N]; W.sort()
for p, q in zip(W, W[1:]): assert q[0] - p[0] >= .25, (p, q)
hening = (W_ := next(x for x in W if 'lalu hening' in x[3]))[0] + .15
assert np.abs(e[int(hening * SR):int(134.6 * SR)]).max() < 1e-3, 'hening adegan 11 terisi bunyi'
def tulis(x, f, naik): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'volume={naik}dB,alimiter=limit=0.84:level=disabled:attack=3:release=60', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', '192k', f], input=(np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
tulis(v + e, OUT + '/narasi+efek.mp3', 5.); tulis(v, OUT + '/narasi.mp3', 5.); tulis(e, OUT + '/efek-saja.mp3', 5.)
for a, d, vol, ket in W: print(f'{a:7.2f}  {d:4.2f}  {vol:.2f}  {ket}')
print(len(W), 'efek,', round(N / SR, 1), 'detik')
