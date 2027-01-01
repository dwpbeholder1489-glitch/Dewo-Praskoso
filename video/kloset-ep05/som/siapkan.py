"""Menyiapkan suara dan subtitle sebelum render: som/mix.wav dan som/legendas.tsv.
Pakai:  [SHOT=05] SHORTS_HOME=<rumah skill> python som/siapkan.py     (tanpa SHOT = seluruh film)
"""
import difflib, json, os, re, subprocess, sys, tempfile
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path[:0] = [H]
from waktu import AWAL, UCAP
SHOT = int(os.environ.get('SHOT') or 0); A, Z = (AWAL[SHOT - 1], AWAL[SHOT]) if SHOT else (0, AWAL[-1])
T = tempfile.mkdtemp(); subprocess.run([sys.executable, H + '/som/campur.py', T], check=True, stdout=subprocess.DEVNULL)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', T + '/narasi+efek.mp3', '-af', f'apad,atrim={A/30}:{Z/30},asetpts=PTS-STARTPTS,afade=t=in:d=0.01', '-ar', '48000', '-ac', '2', H + '/som/mix.wav'], check=True)
# subtitle: kata dari naskah, waktu dari kata yang terdengar (som/kata.json)
n = lambda w: re.sub(r'[^a-z0-9]', '', w.lower()); W = [w for w in json.load(open(H + '/som/kata.json')) if n(w[2])]; L = []
K = [k for k in open(H + '/../../naskah/kloset-ep05/narasi.txt').read().split('\n') if k.strip()]; assert len(K) == len(UCAP) == 41
for i, k in enumerate(K):
    a = UCAP[i]; b = UCAP[i + 1] if i < 40 else 140.; P = k.split(); O = [w for w in W if a - .25 <= (w[0] + w[1]) / 2 < b - .15]; t = [None] * len(P)
    for p, o, m in difflib.SequenceMatcher(None, [n(x) for x in P], [n(w[2]) for w in O], False).get_matching_blocks():
        for j in range(m): t[p + j] = O[o + j][0]
    t[0] = a; akhir = max([w[1] for w in O], default=b - .7); pj = [len(x) + 1 for x in P]
    for j in range(len(P)):
        if t[j] is None:
            e = j - 1; d = next((x for x in range(j, len(P)) if t[x] is not None), None); t1 = t[d] if d is not None else akhir; t[j] = t[e] + (t1 - t[e]) * pj[e] / sum(pj[e:d])
    g = []
    for j, x in enumerate(P):
        baru = not g or len(g[-1]) == 3 or len(' '.join(P[q] for q in g[-1])) + len(x) > 15 or P[j - 1][-1] in ',.'
        g.append([j]) if baru else g[-1].append(j)
    if len(g) > 1 and len(g[-1]) == 1 and len(g[-2]) == 3 and P[g[-2][-1]][-1] not in ',.': g[-1].insert(0, g[-2].pop())   # jangan sisakan satu kata sendirian
    for q, c in enumerate(g): L.append((t[c[0]], t[g[q + 1][0]] if q + 1 < len(g) else min(akhir + .25, b - .2), ' '.join(P[j] for j in c).rstrip(',.')))
B = [(max(round(a * 30), A) - A, min(round(b * 30), Z) - A, x) for a, b, x in L if b * 30 > A and a * 30 < Z]
assert all(b - a >= 3 for a, b, _ in B), [x for x in B if x[1] - x[0] < 3]
open(H + '/som/legendas.tsv', 'w').write(''.join(f'{a}\t{b}\t{x}\n' for a, b, x in B)); print(len(B), 'subtitle,', (Z - A) / 30, 'detik')
