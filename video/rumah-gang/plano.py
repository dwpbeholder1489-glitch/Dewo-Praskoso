# plano.py : waktu dan kamera "Rumah yang Dibelah Gang" (30 fps). Satu klip G = satu gerakan kamera tanpa potongan.
# Angka kamera & waktu dari shot.tsv (salinan shot list dokumen pemilik). Waktu masih perkiraan sampai narasi direkam.
import json, math, os
H = os.path.dirname(os.path.abspath(__file__))
KUNCI = ('n', 't0', 't1', 'cam', 'arah', 'warna', 'label', 'narasi')
v3 = lambda s: tuple(map(float, s.split()))
def _baca():
    for l in open(H + '/shot.tsv', encoding='utf-8'):
        if l.strip() and l[0] != '#':
            a = l.rstrip('\n').split('\t'); yield dict(zip(KUNCI, (int(a[0]), float(a[1]), float(a[2]), v3(a[3]), v3(a[4]), a[5], a[6], a[7])))
SHOT = list(_baca())
for s in SHOT: s['q'] = (round(s['t0'] * 30), round(s['t1'] * 30))
NQ = SHOT[-1]['q'][1]
shot_di = lambda q: next((s for s in SHOT if q < s['q'][1]), SHOT[-1])
try: BOCA = json.load(open(H + '/som/tempo.json'))['boca'] or [0] * NQ
except Exception: BOCA = [0] * NQ
SOL = (.04, .50, -.86)                              # matahari dari depan, searah gang: gang tetap terang
TONS = dict(csombra='#4A4A6A', esc='#7A6A98', luz='#FFF0CC', ar=('#D4E6EE', 48, 150, .50), florada=.16, vinheta=.14)
LENSA = 960 / math.tan(math.radians(20))             # sudut pandang vertikal 40 derajat
E = lambda q, C, A, f, c='pico', g=0: (q, C, A, f, c, g)
PINDAH = 9                                           # setengah lama pindah: 0,6 detik = 18 frame
def _kamera():
    K = []
    for s in SHOT:
        a, b = s['q']; C, A = s['cam'], s['arah']; maju = tuple(c + (t - c) * .025 for c, t in zip(C, A))     # di dalam shot kamera tetap maju pelan
        K += [E(a + PINDAH if a else 0, C, A, LENSA), E(b - PINDAH, maju, A, LENSA)]
    return K
CLIPES = dict(G=dict(q=(0, NQ - 1), cam=_kamera(), mac=4.5, viva=.25, ab=7., realce=.8))
EMENDAS = []
