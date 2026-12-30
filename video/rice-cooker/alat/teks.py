"""Subtitle 1-3 kata per tampilan: kata dari naskah, waktu dari rekaman (narasi/kata.json)."""
import json, os, re, sys, difflib
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
sys.path.insert(0, os.path.join(D, "blender"))
from waktu import T, M
KAL = [l for l in open(f"{D}/../../naskah/rice-cooker/narasi.txt").read().split("\n") if l.strip()]
b = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())


def kata():
    """[(kata, mulai, akhir, nomor kalimat)] detik rekaman"""
    W = [w for w in json.load(open(f"{D}/narasi/kata.json")) if b(w[0])]
    K = [(k, i) for i, l in enumerate(KAL) for k in l.split()]
    t = [None] * len(K)
    for a in difflib.SequenceMatcher(None, [b(k) for k, _ in K], [b(w[0]) for w in W], False).get_matching_blocks():
        for j in range(a.size):
            t[a.a + j] = W[a.b + j][1:3]
    for i, (k, n) in enumerate(K):      # kata yang tak dikenali: dibagi rata di antara tetangga pada kalimat yang sama
        if t[i] is None:
            j = i
            while j < len(K) and t[j] is None and K[j][1] == n:
                j += 1
            a = t[i - 1][1] if i and K[i - 1][1] == n else M[n]
            z = t[j][0] if j < len(K) and t[j] and K[j][1] == n else (M[n + 1] - .35 if n + 1 < len(M) else a + .4 * (j - i))
            for q in range(i, j):
                t[q] = [a + (z - a) * (q - i) / (j - i), a + (z - a) * (q - i + 1) / (j - i)]
    return [(k, max(t[i][0], M[n]), t[i][1], n) for i, (k, n) in enumerate(K)]


def potong():
    """[(teks, mulai, akhir)] detik film"""
    G, g = [], []
    K = kata()
    for i, x in enumerate(K):
        g.append(x)
        nx = K[i + 1] if i + 1 < len(K) else None
        if not nx or nx[3] != x[3] or x[0][-1] in ".,?" or len(g) == 3 or len(" ".join(q[0] for q in g + [nx])) > 19:
            G.append(g)
            g = []
    o = []
    for i, g in enumerate(G):
        a, z = T(g[0][1]), T(g[-1][2]) + .12
        if i + 1 < len(G):
            nx = T(G[i + 1][0][1])
            z = nx if nx - z < .25 else z
        o.append((" ".join(q[0] for q in g).rstrip(".,"), a, max(z, a + .2)))
    return o


if __name__ == "__main__":
    for q in potong():
        print("%7.2f %7.2f  %s" % (q[1], q[2], q[0]))
