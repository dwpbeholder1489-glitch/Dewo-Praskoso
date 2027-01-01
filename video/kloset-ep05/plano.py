# plano.py : shot Eps 5 "Kloset" (30 fps). Nama adegan = nomor shot + huruf, sama dengan fungsi di mundo.py dan cena2d.py.
# Waktu tiap shot dari narasi (waktu.py). Frame di dalam shot ditulis LOKAL: 0 = awal shot; O[n] = tempat shot itu di film.
# Render satu shot saja:  SHOT=05 short.py smooth video/kloset-ep05
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [H]
from waktu import awal, panjang
SHOT = os.environ.get('SHOT', '')
SOL = (-.62, .50, -.62)
SIANG = dict(csombra='#3E4A3A', esc='#8A6A98', luz='#FFF0C0', ar=('#CFE8F0', 18, 260, .45), florada=.20, vinheta=.16)
SORE = dict(csombra='#5A2A4E', esc='#7A4A90', luz='#FFC478', ar=('#F4A070', 12, 200, .50), florada=.30, vinheta=.26, amb=(1.0, .93, .88))
SOL_SORE = (.55, .62, -.42)
TONS = dict(SIANG)
E = lambda q, C, A, f, c='pico', g=0: (q, C, A, f, c, g)
O = {n: 0 if SHOT else awal(n) for n in range(1, 42)}      # SHOT=05: film hanya berisi shot itu, mulai dari 0
def klip(n, a, b, cam, fo, **k):
    o = O[n]; return dict(q=(a + o, b + o), cam=[E(q + o, *r) for q, *r in cam], fo=[(q + o, f) for q, f in fo], **k)
P5, P17, P41 = panjang(5) - 1, panjang(17) - 1, panjang(41) - 1
CLIPES = dict(
    s05a=klip(5, 0, 32, [(0, (.52, -.42, 1.56), (1.08, 1.2, 1.38), 1230), (32, (.70, -.05, 1.50), (1.08, 1.2, 1.42), 1380)], [(0, 1.75), (32, 1.55)], ab=7.),
    s05b=klip(5, 33, 74, [(33, (-.62, .18, 1.36), (-1.20, 1.8, 1.42), 1230), (74, (-.84, .52, 1.44), (-1.20, 1.8, 1.46), 1380)], [(33, 1.9), (74, 1.7)], ab=7.),
    s05c=klip(5, 75, P5, [(75, (.30, -2.75, .84), (-.05, 1.2, 1.08), 1290), (P5, (.02, -3.15, .66), (-.05, 1.2, 1.20), 1290)], [(75, 4.1), (P5, 4.4)], ab=5.),
    s17a=klip(17, 0, P17, [(0, (.06, -2.55, .12), (.06, 0, -.13), 1390), (P17, (.10, -2.50, .12), (.06, 0, -.13), 1390)], [(0, 2.6), (P17, 2.6)], ab=2.),
    s41a=klip(41, 0, P41, [(0, (-.45, -1.95, 1.36), (.0, 1.2, .78), 1240), (P41, (-.60, -2.60, 1.44), (.03, 1.2, .82), 1260)], [(0, 3.2), (P41, 3.9)], ab=5., sol=SOL_SORE, tons=SORE))
if SHOT: CLIPES = {k: v for k, v in CLIPES.items() if k[1:3] == SHOT}
NQ = max(v['q'][1] for v in CLIPES.values()) + 1
try: BOCA = json.load(open(H + '/som/tempo.json'))['boca'] or [0] * NQ
except Exception: BOCA = [0] * NQ
EMENDAS = []          # shot 5 sengaja potongan cepat tanpa transisi
