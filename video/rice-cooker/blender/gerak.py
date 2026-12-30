"""Gerak tidak kaku: tiap bagian tubuh = pegas dengan kelembaman sendiri, jadi menyusul, lewat sedikit, lalu diam.
Main(kunci)(t) -> pose. kunci = [(detik, pose)]: pose TUJUAN yang mulai dikejar pada detik itu."""
import math
from orang import DIAM

# (kecepatan Hz, redaman): kecil = lentur. Pinggul memimpin; kepala, lalu tangan menyusul.
PEGAS = dict(p=(2.4, .8), hadap=(2.4, .75), pinggul=(3.0, .55), condong=(2.8, .55), bungkuk=(2.6, .55), miring=(2.6, .5), putar=(2.6, .55), bahu=(3.2, .5), rot=(2.6, .7),
             kepala=(2.7, .48), tk=(2.9, .52), tl=(2.6, .50), sk=(2.6, .8), sl=(2.6, .8), ark=(2.4, .5), arl=(2.4, .5), ak=(4.5, .9), al=(4.5, .9),
             gepeng=(4.2, .32), gkep=(4.6, .34))
WAJAH = (7.0, .62)      # wajah berganti cepat (±4 bingkai) dan sedikit membal
SUDAH = ("mata", "lihat", "alis", "alis_m", "alis_b", "mulut", "senyum", "lebar", "tawa", "serong", "rona", "ciut")
LANGKAH = 1 / 240


def _k(v):
    return list(v) if isinstance(v, (tuple, list)) else [v]


class Main:
    def __init__(s, kunci, kedip=(1.3, 3.1, 4.7), hidup=1., lompat=()):
        s.K, s.kedip, s.hidup, s.lompat = kunci, kedip, hidup, lompat    # lompat: (mulai, lama, tinggi)
        s.t = 0.
        q = kunci[0][1]
        s.x = {k: _k(v) for k, v in q.items()}
        s.v = {k: [0.] * len(x) for k, x in s.x.items()}
        s.jb = [0., 0.]
        s.lalu = s._acu()

    def _acu(s):
        return s.x["p"][0] * 260 + s.x["kepala"][2] * 1. + s.x["miring"][0] * 1.2 + s.x["pinggul"][0] * 260 + s.x["hadap"][0] * .35

    def _tuju(s, t):
        q = s.K[0][1]
        for a, b in s.K:
            if t >= a:
                q = b
        return q

    def _maju(s, dt):
        s.t += dt
        q = s._tuju(s.t)
        for k, v in q.items():
            hz, z = PEGAS.get(k, WAJAH)
            X, V = s.x[k], s.v[k]
            lk = k in ('tk', 'tl')
            for i, y in enumerate(_k(v)):
                w = 2 * math.pi * hz * ((.85, .78, 1.12)[i] if lk else 1)      # tiap sumbu beda laju = tangan melengkung, tidak lurus
                V[i] += (w * w * (y - X[i]) - 2 * z * w * V[i]) * dt
                X[i] += V[i] * dt
        a = s._acu()                     # jambul: bandul yang tertinggal dari gerak kepala
        laju = (a - s.lalu) / dt
        s.lalu = a
        s.jb[1] += (-(2 * math.pi * 2.3) ** 2 * s.jb[0] - 2 * .16 * 2 * math.pi * 2.3 * s.jb[1] - laju * 9.) * dt
        s.jb[0] += s.jb[1] * dt

    def __call__(s, t):
        if t < s.t - 1e-6:
            s.__init__(s.K, s.kedip, s.hidup, s.lompat)
        while s.t < t - 1e-6:
            s._maju(min(LANGKAH, t - s.t))
        q = {k: (tuple(x) if isinstance(DIAM[k], (tuple, list)) else x[0]) for k, x in s.x.items()}
        h = s.hidup                      # napas & goyang berat badan: tidak pernah benar-benar diam
        n = math.sin(t * 2.3)
        q["gepeng"] += .008 * n * h
        x, y, z = q["pinggul"]
        q["pinggul"] = (x + .006 * math.sin(t * 1.1) * h, y, z + .003 * n * h)
        for m, l, h_ in s.lompat:
            u = (t - m) / l
            if 0 < u < 1:
                q["p"] = (q["p"][0], q["p"][1], q["p"][2] + 4 * h_ * u * (1 - u))
        a, b, c = q["kepala"]
        q["kepala"] = (a + 1.4 * math.sin(t * .9 + 1) * h, b + 1. * math.sin(t * 1.7) * h, c + 1.5 * math.sin(t * 1.1) * h)
        q["bahu"] += .05 * n * h
        q["jambul"] += max(-55, min(55, s.jb[0]))
        for m in s.kedip:
            u = abs(t - m) / .075
            if u < 1 and q["tawa"] < .3:
                q["mata"] *= u ** 1.5
        q["mata"], q["mulut"], q["lebar"], q["rona"], q["ciut"] = max(0, q["mata"]), max(0, q["mulut"]), max(.3, q["lebar"]), min(1, max(0, q["rona"])), max(.35, q["ciut"])
        return q
