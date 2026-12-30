"""Lembar pratinjau hasil akhir tanpa membuat video: python lihat.py <folder render> <keluar.jpg> <kolom> shot[:detik,detik] ..."""
import sys, os
ARG = sys.argv[:]
sys.argv = [ARG[0], ARG[1], "", ""]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from susun import *
im = []
for q in ARG[4:]:
    n, _, w = q.partition(":")
    s = Shot(n)
    L = s.b - s.a
    for t in ([float(x) for x in w.split(",")] if w else [L * .2, L * .55, L * .92]):
        o = s.bingkai(t)
        teks(o, s.a + t)
        im.append(cv2.resize(np.clip(o, 0, 255).astype(np.uint8), (432, 768), interpolation=3))
k = int(ARG[3])
while len(im) % k:
    im.append(im[0] * 0)
cv2.imwrite(ARG[2], np.vstack([np.hstack(im[i:i + k]) for i in range(0, len(im), k)]), [1, 90])
