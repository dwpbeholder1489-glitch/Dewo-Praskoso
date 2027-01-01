# plano.py : shot Eps 5 "Kloset" (30 fps). Nama adegan = nomor shot + huruf, sama dengan fungsi di mundo.py dan cena2d.py.
# Waktu masih SEMENTARA (per shot); nanti digeser mengikuti rekaman narasi.
# Render satu shot saja:  SHOT=05 short.py smooth video/kloset-ep05
import json, os
H = os.path.dirname(os.path.abspath(__file__))
SHOT = os.environ.get('SHOT', '')
SOL = (-.62, .50, -.62)
SIANG = dict(csombra='#3E4A3A', esc='#8A6A98', luz='#FFF0C0', ar=('#CFE8F0', 18, 260, .45), florada=.20, vinheta=.16)
SORE = dict(csombra='#5A2A4E', esc='#7A4A90', luz='#FFC478', ar=('#F4A070', 12, 200, .50), florada=.30, vinheta=.26, amb=(1.0, .93, .88))
SOL_SORE = (.55, .62, -.42)
TONS = dict(SIANG)
E = lambda q, C, A, f, c='pico', g=0: (q, C, A, f, c, g)
CLIPES = dict(
    s05a=dict(q=(0, 41), ab=7., fo=[(0, 1.75), (41, 1.55)], cam=[E(0, (.52, -.42, 1.56), (1.08, 1.2, 1.38), 1230), E(41, (.70, -.05, 1.50), (1.08, 1.2, 1.42), 1380)]),
    s05b=dict(q=(42, 82), ab=7., fo=[(42, 1.9), (82, 1.7)], cam=[E(42, (-.62, .18, 1.36), (-1.20, 1.8, 1.42), 1230), E(82, (-.84, .52, 1.44), (-1.20, 1.8, 1.46), 1380)]),
    s05c=dict(q=(83, 158), ab=5., fo=[(83, 4.1), (158, 4.4)], cam=[E(83, (.30, -2.75, .84), (-.05, 1.2, 1.08), 1290), E(158, (.02, -3.15, .66), (-.05, 1.2, 1.20), 1290)]),
    s17a=dict(q=(159, 278), ab=2., fo=[(159, 2.6), (278, 2.6)], cam=[E(159, (.06, -2.55, .12), (.06, 0, -.13), 1390), E(278, (.10, -2.50, .12), (.06, 0, -.13), 1390)]),
    s41a=dict(q=(279, 417), ab=5., sol=SOL_SORE, tons=SORE, fo=[(279, 3.2), (417, 3.9)], cam=[E(279, (-.45, -1.95, 1.36), (.0, 1.2, .78), 1240), E(417, (-.60, -2.60, 1.44), (.03, 1.2, .82), 1260)]))
if SHOT: CLIPES = {k: v for k, v in CLIPES.items() if k[1:3] == SHOT}
NQ = max(v['q'][1] for v in CLIPES.values()) + 1
try: BOCA = json.load(open(H + '/som/tempo.json'))['boca'] or [0] * NQ
except Exception: BOCA = [0] * NQ
EMENDAS = []          # shot 5 sengaja potongan cepat tanpa transisi
