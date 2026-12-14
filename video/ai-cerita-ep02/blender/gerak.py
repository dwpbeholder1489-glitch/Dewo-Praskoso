"""Gerak tokoh chibi Ep02 (keyframe per frame, 12 fps). Rig dari tokoh.py.

Setiap fungsi: gerak_x(rig, n) mengisi keyframe frame 1..n. Putaran (loop) memakai sinus kelipatan bulat → frame n menyambung ke frame 1.
Koordinat anak = koordinat dunia saat diam (matrix_parent_inverse), jadi offset dihitung dari posisi dasar.
"""
import math

from mathutils import Vector

TAU = 2 * math.pi


def _rad(d):
    return math.radians(d)


class Rig:
    def __init__(self, r):
        self.r = r
        self.dasar = {}
        for o in [r["akar"], r["dada"], r["kepala"]] + [o for v in r["kaki"].values() for o in v] + [t for _, t in r["lengan"].values()]:
            self.dasar[o.name] = (Vector(o.location), Vector(o.rotation_euler), Vector(o.scale))
        self.lengan0 = {sx: [Vector(p.co[:3]) for p in lg.data.splines[0].points] for sx, (lg, _) in r["lengan"].items()}
        self.mata0 = {o.name: Vector(o.scale) for o in r["mata"] + r["kilap"]}

    def pos(self, o, f, d=(0, 0, 0), rot=None, skala=None):
        l0, r0, s0 = self.dasar[o.name]
        o.location = l0 + Vector(d)
        o.keyframe_insert("location", frame=f)
        if rot is not None:
            o.rotation_euler = (r0[0] + _rad(rot[0]), r0[1] + _rad(rot[1]), r0[2] + _rad(rot[2]))
            o.keyframe_insert("rotation_euler", frame=f)
        if skala is not None:
            o.scale = (s0[0] * skala[0], s0[1] * skala[1], s0[2] * skala[2])
            o.keyframe_insert("scale", frame=f)

    def lengan(self, sx, f, siku=None, tangan=None):
        """siku/tangan = offset (dx, dy, dz) dari posisi dasar; tangan absolut bila diberi 'abs'."""
        lg, tg = self.r["lengan"][sx]
        b, s, t = self.lengan0[sx]
        s2 = s + Vector(siku or (0, 0, 0))
        t2 = t + Vector(tangan or (0, 0, 0))
        sp = lg.data.splines[0]
        for i, q in enumerate((b, s2, t2)):
            sp.points[i].co = (q.x, q.y, q.z, 1)
            sp.points[i].keyframe_insert("co", frame=f)
        tg.location = t2
        tg.keyframe_insert("location", frame=f)

    def kaki(self, sx, f, d=(0, 0, 0), rx=0.0):
        for o in self.r["kaki"][sx]:
            self.pos(o, f, d, rot=(rx, 0, 0))

    def kedip(self, f, tutup):
        for o in self.r["mata"]:
            s = self.mata0[o.name]
            o.scale = (s.x, s.y, s.z * (0.12 if tutup else 1.0))
            o.keyframe_insert("scale", frame=f)
        for o in self.r["kilap"]:
            s = self.mata0[o.name]
            o.scale = (0, 0, 0) if tutup else tuple(s)
            o.keyframe_insert("scale", frame=f)


def _isi(rig, n, fn, kedip=()):
    R = Rig(rig)
    for r in range(n):
        f = r + 1
        fn(R, r, r / n, f)
        R.kedip(f, any(r == k or r == k + 1 for k in kedip))
    return R


# ------------------------------------------------------------------ gerak
def hidup(rig, n=24, gaya="lyra"):
    """Diam bernapas + bicara santai (lengan kanan menjelaskan)."""
    def fn(R, r, t, f):
        ph = TAU * t
        R.pos(R.r["dada"], f, rot=(1.5 * math.sin(ph), 0, 2 * math.sin(ph)), skala=(1, 1, 1 + 0.018 * (0.5 - 0.5 * math.cos(2 * ph))))
        R.pos(R.r["kepala"], f, rot=(4 * math.sin(2 * ph + 1), 4 * math.sin(ph + 0.4), 7 * math.sin(ph)))
        g = 0.5 - 0.5 * math.cos(2 * ph)
        if gaya == "dewo":  # tangan kiri di saku, kanan menunjuk pelan
            R.lengan(-1, f, siku=(0.04, -0.06, 0.0), tangan=(0.2, -0.17, 0.04))
            R.lengan(1, f, siku=(0.02, -0.08, 0.05 + 0.03 * g), tangan=(-0.02, -0.22, 0.22 + 0.08 * g))
        else:
            R.lengan(1, f, siku=(0.03, -0.05, 0.04 * g), tangan=(0.02, -0.12, 0.08 + 0.14 * g))
            R.lengan(-1, f, siku=(0, 0, 0.01 * math.sin(ph)), tangan=(0, -0.02, 0.02 * math.sin(ph)))
        for sx in (-1, 1):
            R.kaki(sx, f)
    return _isi(rig, n, fn, kedip=(n // 2,))


def panik(rig, n=16):
    """Panik: lengan mengibas di atas kepala, kepala menggeleng, badan memantul."""
    def fn(R, r, t, f):
        ph = TAU * t
        R.pos(R.r["akar"], f, (0, 0, 0.035 * abs(math.sin(2 * ph))))
        R.pos(R.r["dada"], f, rot=(0, 0, 4 * math.sin(2 * ph)), skala=(1, 1, 1))
        R.pos(R.r["kepala"], f, rot=(-3, 0, 12 * math.sin(2 * ph)))
        for sx in (-1, 1):
            w = math.sin(4 * ph + (0 if sx > 0 else math.pi))
            R.lengan(sx, f, siku=(0.06 * sx, -0.02, 0.22), tangan=(0.1 * sx + 0.05 * w * sx, -0.05, 0.55 + 0.08 * w))
            R.kaki(sx, f, (0, 0, 0.02 * max(0, math.sin(2 * ph + (0 if sx > 0 else math.pi)))))
    return _isi(rig, n, fn)


def lari(rig, n=12, condong=14, langkah=0.19, angkat=0.1, ayun=0.2, pantul=0.05):
    """Lari (satu siklus = dua langkah). Tokoh menghadap arah akar (putar diatur saat membuat)."""
    def fn(R, r, t, f):
        ph = TAU * t
        R.pos(R.r["akar"], f, (0, 0, pantul * abs(math.cos(ph))))
        R.pos(R.r["dada"], f, rot=(condong, 0, 4 * math.sin(ph)), skala=(1, 1, 1))
        R.pos(R.r["kepala"], f, rot=(-condong * 0.5, 0, -3 * math.sin(ph)))
        for sx in (-1, 1):
            fs = ph + (0 if sx < 0 else math.pi)
            R.kaki(sx, f, (0, -langkah * math.sin(fs), angkat * max(0.0, math.cos(fs))), rx=-18 * math.sin(fs))
            a = -math.sin(fs)
            R.lengan(sx, f, siku=(0.02 * sx, ayun * 0.5 * a, 0.03), tangan=(0.03 * sx, ayun * a * -1, 0.1 + 0.05 * abs(a)))
    return _isi(rig, n, fn)


def lompat(rig, n=12):
    """Kaget melompat (MAMPUS!): jongkok, melambung, mendarat. Tidak berulang (tahan frame terakhir)."""
    def fn(R, r, t, f):
        if r < 2:
            z, sq, up = 0.0, 0.9, 0.2
        elif r < 9:
            u = (r - 2) / 6
            z, sq, up = 0.26 * math.sin(math.pi * u), 1.06, 1.0
        else:
            z, sq, up = 0.0, 0.93 if r == 9 else 1.0, 0.85
        R.pos(R.r["akar"], f, (0, 0, z))
        R.pos(R.r["dada"], f, rot=(-4 * up, 0, 0), skala=(1 + (1 - sq) * 0.6, 1, sq))
        R.pos(R.r["kepala"], f, rot=(-8 * up, 0, 0))
        for sx in (-1, 1):
            R.lengan(sx, f, siku=(0.1 * sx * up, 0, 0.25 * up), tangan=(0.16 * sx * up, -0.04, 0.6 * up))
            R.kaki(sx, f, (0.03 * sx * up, 0, 0.03 * up if 2 <= r < 9 else 0))
    return _isi(rig, n, fn)


def lempar(rig, n=16):
    """Mas Dewo melempar kartu dengan tangan kanan, santai."""
    def fn(R, r, t, f):
        if r < 6:
            w = r / 5
            hand, twist = (0.0, 0.18 * w, 0.42 * w), 10 * w
        elif r < 10:
            w = (r - 6) / 3
            hand, twist = (-0.05 * w, 0.18 - 0.6 * w, 0.42 - 0.02 * w), 10 - 22 * w
        else:
            w = (r - 10) / 5
            hand, twist = (-0.05 + 0.05 * w, -0.42 * (1 - w), 0.4 * (1 - w)), -12 * (1 - w)
        R.pos(R.r["dada"], f, rot=(0, 0, twist), skala=(1, 1, 1))
        R.pos(R.r["kepala"], f, rot=(2, 0, -twist * 0.6))
        R.lengan(1, f, siku=(0.04, hand[1] * 0.5, hand[2] * 0.6), tangan=hand)
        R.lengan(-1, f, siku=(0.04, -0.06, 0.0), tangan=(0.2, -0.17, 0.04))
        for sx in (-1, 1):
            R.kaki(sx, f)
    return _isi(rig, n, fn)


def ketik(rig, n=16):
    """Kode mengetik cepat (kedua tangan di depan, bergantian)."""
    def fn(R, r, t, f):
        ph = TAU * t
        R.pos(R.r["dada"], f, rot=(6, 0, 1.5 * math.sin(ph)), skala=(1, 1, 1 + 0.01 * math.sin(2 * ph)))
        R.pos(R.r["kepala"], f, rot=(8 + 2 * math.sin(4 * ph), 0, 5 * math.sin(ph)))
        for sx in (-1, 1):
            k = max(0.0, math.sin(8 * ph + (0 if sx > 0 else math.pi)))
            R.lengan(sx, f, siku=(-0.04 * sx, -0.14, 0.05), tangan=(-0.17 * sx, -0.3, 0.12 + 0.05 * k))
            R.kaki(sx, f)
    return _isi(rig, n, fn)


def jalan_santai(rig, n=16):
    return lari(rig, n, condong=2, langkah=0.08, angkat=0.04, ayun=0.06, pantul=0.015)
