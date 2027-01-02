"""Mengisi frame latar di antara dua frame yang sudah dirender.
Posisi kamera tiap frame diketahui dan jarak tiap titik ada di gambar z, jadi gambar A dan B digeser tepat ke posisi kamera frame tengah lalu dicampur.
Bila hasil geseran A dan B tidak sama (ada benda bergerak/berubah warna), frame tengah ditandai untuk dirender asli.
Pakai: python antara.py <latar> <latar jadi> [KLIP ...]   -> mencetak daftar frame yang perlu dirender asli"""
import os, re, sys, glob
from concurrent.futures import ProcessPoolExecutor
import cv2, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [os.path.expanduser('~/.2-5d-skill/engine/motor'), H]
import camera as CM, plano
AMBANG = 20.; cv2.setNumThreads(1)
def baca(L, c, q):
    a = cv2.imread(f'{L}/{c}/q{q:04d}.png').astype(np.float32); z = cv2.imread(f'{L}/{c}/z{q:04d}.png', -1); z = z if z.ndim == 2 else z[..., 0]
    return a, .05 * 2 ** (z.astype(np.float32) / 65535 * 18), z
def kisi(h, w): y, x = np.mgrid[:h, :w].astype(np.float32); k = 1080 / w; return (x + .5) * k - 540, (y + .5) * k - 960, k
def geser(c, q, s, a, z):
    """gambar a (frame s) dilihat dari kamera frame q -> gambar, jarak"""
    P = plano.CLIPES[c]; C, R, f, _ = CM.posec(P, q); D, S, g, _ = CM.posec(P, s); M = (S.T @ R).astype(np.float32); t = (S.T @ (C - D)).astype(np.float32)
    def ke(X, Y, d):
        x, y = X / f * d, Y / f * d; p = [M[i, 0] * x + M[i, 1] * y + M[i, 2] * d + t[i] for i in range(3)]; w = np.maximum(p[2], .02); return g * p[0] / w + 540, g * p[1] / w + 960, p[2]
    X, Y, k = kisi(*z.shape); d = z.copy()
    for _ in range(5): u, v, w = ke(X, Y, d); n = cv2.remap(z, u / k - .5, v / k - .5, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REPLICATE); d = np.clip(d * n / np.maximum(w, .02), .05, 12000)
    h, l = a.shape[:2]; X, Y, k = kisi(h, l); d2 = cv2.resize(d, (l, h), interpolation=cv2.INTER_NEAREST); u, v, _ = ke(X, Y, d2); u, v = u / k - .5, v / k - .5
    return cv2.remap(a, u, v, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), d, (u >= 0) & (u <= l - 1) & (v >= 0) & (v <= h - 1)
def tengah(L, c, q, a, b):
    A, za, _ = baca(L, c, a); B, zb, _ = baca(L, c, b); ia, da, ma = geser(c, q, a, A, za); ib, db, mb = geser(c, q, b, B, zb); t = (q - a) / (b - a)
    beda = np.abs(cv2.GaussianBlur(ia, (0, 0), 2.) - cv2.GaussianBlur(ib, (0, 0), 2.)).max(2) * (ma & mb); K = cv2.resize(beda, (beda.shape[1] // 8, beda.shape[0] // 8), interpolation=cv2.INTER_AREA)
    w = np.where(ma & ~mb, 0., np.where(mb & ~ma, 1., t)).astype(np.float32)[..., None]
    return np.clip(ia * (1 - w) + ib * w, 0, 255), (da if t < .5 else db), float(np.sort(K.ravel())[-4:].mean())     # nilai = 4 petak terburuk
def _satu(j):
    L, O, c, q, a, b = j
    im, d, e = tengah(L, c, q, a, b); cv2.imwrite(f'{O}/{c}/q{q:04d}.png', (im + .5).clip(0, 255).astype(np.uint8), [1, 1]); cv2.imwrite(f'{O}/{c}/z{q:04d}.png', (np.log2(d / .05) / 18 * 65535).clip(0, 65535).astype(np.uint16)); return c, q, e
def ada(L, c): return sorted(int(re.search(r'q(\d+)', f)[1]) for f in glob.glob(f'{L}/{c}/q*.png') if os.path.exists(f.replace('/q', '/z')))
if __name__ == '__main__':
    L, O = map(os.path.abspath, sys.argv[1:3]); J = []
    for c in sys.argv[3:] or plano.CLIPES:
        os.makedirs(f'{O}/{c}', exist_ok=True); A = ada(L, c)
        for q in A:
            for p in 'qz':
                t = f'{O}/{c}/{p}{q:04d}.png'; os.path.lexists(t) and os.remove(t); os.symlink(f'{L}/{c}/{p}{q:04d}.png', t)
        J += [(L, O, c, q, a, b) for a, b in zip(A, A[1:]) for q in range(a + 1, b)]
    with ProcessPoolExecutor(int(os.environ.get('N', 4))) as ex: R = list(ex.map(_satu, J, chunksize=6))
    G = {}; [G.setdefault(c, []).append(q) for c, q, e in R if e > AMBANG]
    print(len(R), 'dihitung,', sum(map(len, G.values())), 'perlu asli', file=sys.stderr); print(' '.join(f'{c}:' + ','.join(map(str, v)) for c, v in G.items()))
