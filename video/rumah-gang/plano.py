# plano.py : waktu dan kamera "Rumah yang Dibelah Gang" (30 fps). Satu gerakan kamera tanpa potongan dari awal sampai akhir.
# Angka kamera & waktu dari shot.tsv (salinan shot list dokumen pemilik). Waktu mengikuti rekaman narasi (som/frasa.tsv).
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
FRASA = {}
for _l in open(H + '/som/frasa.tsv', encoding='utf-8'):
    if _l[0] != '#': _a = _l.split('\t'); FRASA[int(_a[0]), int(_a[1])] = round(float(_a[2]) * 30)
kata = lambda n, f=1: FRASA[n, f]                    # frame saat frasa ke-f shot n mulai diucapkan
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
# Satu jalur kamera untuk seluruh film. Dibagi per adegan hanya supaya keadaan bangunan bisa berganti; posisi kamera di sambungan sama persis.
ADEGAN = dict(A1=(1, 5), A2=(6, 10), A3=(11, 13), A4=(14, 17), A5=(18, 21), A6=(22, 24), A7=(25, 28), A8=(29, 33), A9=(34, 37), A10=(38, 41), A11=(42, 45))
MALAM = dict(csombra='#1A1C40', esc='#3A3C78', luz='#FFD9A0', ar=('#26345E', 48, 150, .55), amb=(.74, .76, .98), florada=.34)
KAM = _kamera()
CLIPES = {n: dict(q=(SHOT[a - 1]['q'][0], SHOT[b - 1]['q'][1] - 1), cam=KAM, mac=4.5, viva=.25, ab=7., realce=.8) for n, (a, b) in ADEGAN.items()}
CLIPES['A11']['tons'] = MALAM
EMENDAS = []
