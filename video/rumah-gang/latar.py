"""Render latar 3D film dengan hemat: frame jarang dulu, sisanya dihitung (antara.py), yang meleset dirender asli.
Pakai: python latar.py <rumah keluaran> hemat [KLIP ...]  tiap frame ke-8, lalu dibagi dua terus selama frame tengahnya meleset
       python latar.py <rumah keluaran> KLIP:f,f,... ...  frame tertentu
Aman diulang: frame yang sudah ada dilewati."""
import os, subprocess as sp, sys, time
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.abspath(__file__)); RUMAH = os.path.expanduser('~/.2-5d-skill'); MOT = RUMAH + '/engine/motor'; sys.path[:0] = [MOT, H]
import plano, antara
ESC, SMP, SELA = 40, 4, 8
def hemat(c):
    a, b = plano.CLIPES[c]['q']; F = sorted({*range(a, b + 1, SELA), b}); S_ = {}
    while F:
        if not satu((c, F)): return False
        A = antara.ada(OUT, c); F = []
        for x, y in zip(A, A[1:]):
            if y - x < 2: continue
            m = (x + y) // 2; S_[x, y] = S_.get((x, y)) or antara.tengah(OUT, c, m, x, y)[2]
            if S_[x, y] > antara.AMBANG: F.append(m)
    print(time.strftime('%H:%M'), c, 'SELESAI', len(A), 'asli dari', b - a + 1, flush=True); return True
def satu(j):
    c, F = j; d = f'{OUT}/{c}'; os.makedirs(d, exist_ok=True); t = time.time()
    F = [q for q in F if not all(os.path.exists(f'{d}/{p}{q:04d}.png') for p in 'qz')]
    if F:
        with open(f'{OUT}/_{c}.log', 'a') as f: r = sp.run([RUMAH + '/bin/blender', '-b', '--factory-startup', '-P', 'cena3.py', '--', H, c, d, str(ESC), str(SMP), ','.join(map(str, F))], cwd=MOT, env=dict(os.environ, CPU='1'), stdout=f, stderr=sp.STDOUT, stdin=sp.DEVNULL)
        K = [q for q in F if not all(os.path.exists(f'{d}/{p}{q:04d}.png') for p in 'qz')]
    else: K = []
    print(time.strftime('%H:%M'), c, len(F), 'frame', f'{(time.time() - t) / 60:.1f} menit', 'KURANG ' + str(K) if K else 'ok', flush=True); return not K
if __name__ == '__main__':
    OUT = os.path.abspath(sys.argv[1]); os.makedirs(OUT, exist_ok=True)
    if sys.argv[2] == 'hemat':
        with ThreadPoolExecutor(2) as ex: sys.exit(0 if all(list(ex.map(hemat, sys.argv[3:] or plano.CLIPES))) else 1)
    J = [(a.split(':')[0], [int(x) for x in a.split(':')[1].split(',')]) for a in sys.argv[2:]]
    print(sum(len(f) for _, f in J), 'frame', flush=True)
    with ThreadPoolExecutor(2) as ex: sys.exit(0 if all(list(ex.map(satu, sorted(J, key=lambda j: -len(j[1]))))) else 1)
