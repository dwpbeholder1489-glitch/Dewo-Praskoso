"""Gerak tokoh (rangka dari tokoh.RIG) untuk urutan gambar 12 fps.

Semua nilai dihitung per frame lalu di-keyframe di frame itu (tanpa interpolasi yang bisa meleset).
Gerak "idle" memakai sinus kelipatan bulat dari panjang putaran → frame terakhir menyambung mulus ke frame pertama.
"""
import math

from mathutils import Vector

from tokoh import _lengan

TAU = 2 * math.pi


def _rad(d):
    return math.radians(d)


def _pasang_lengan(rig, sx, pts, f):
    lg = rig["lengan"].get(sx)
    if lg is None:
        return
    sp = lg.data.splines[0]
    for i, q in enumerate(pts):
        sp.points[i].co = (q[0], q[1], q[2], 1)
        sp.points[i].keyframe_insert("co", frame=f)
    tg = rig["tangan"].get(sx)
    if tg is not None and not (rig["pose"] == "hp" and rig["hp"] == "tangan"):
        ujung = Vector(pts[-1])
        arah = (ujung - Vector(pts[-2])).normalized()
        tg.location = ujung + arah * 0.04
        tg.keyframe_insert("location", frame=f)


def _campur(a, b, w):
    return [tuple(a[i][k] + (b[i][k] - a[i][k]) * w for k in range(3)) for i in range(len(a))]


def _halus(w):
    w = max(0.0, min(1.0, w))
    return w * w * (3 - 2 * w)


def hidup(rig, n, napas=0.012, kepala=(2.0, 1.5, 2.0), kepala_kali=(1, 1, 1), kedip=(), lirik=(), mulut=None,
          lengan=None, ayun=0.0, jalan=False, mulai=1, ulang=None):
    """Isi keyframe frame mulai..mulai+n-1.

    kepala = amplitudo (yaw, pitch, roll) derajat; kepala_kali = kelipatan putaran masing-masing.
    kedip = frame (relatif 0..n-1) mata tertutup (2 frame); lirik = [(frame_rel, dyaw, dpitch), ...] (bertahap, ditahan).
    mulut = fungsi(t) → faktor tinggi mulut; lengan = fungsi(fr, t) → {sisi: titik}; ayun = goyang lengan (m).
    jalan = siklus langkah (n frame = satu siklus penuh, dua langkah).
    ulang = (frame_rel_awal) bila hanya sebagian yang berulang (untuk sinus idle).
    """
    dada, leher, pm = rig["dada"], rig["leher"], rig["mata"]
    dasar_mata = {o.name: tuple(o.scale) for o in rig["mata_obj"] + rig["kilap"]}
    dasar_mulut = tuple(rig["mulut"].scale) if rig["mulut"] else None
    dasar_dada_z = dada.location.z
    dasar_kaki = {sx: [tuple(p.co)[:3] for p in k.data.splines[0].points] for sx, k in rig["kaki"].items()}
    dasar_sepatu = {sx: tuple(o.location) for sx, o in rig["sepatu"].items()}
    tutup = rig["ekspresi"] == "puas"
    for r in range(n):
        f = mulai + r
        a0 = ulang or 0
        span = n - a0
        t = ((r - a0) % span) / span if r >= a0 else r / max(1, a0)
        ph = TAU * t
        # napas
        dada.scale = (1.0, 1.0, 1.0 + napas * (0.5 - 0.5 * math.cos(ph)))
        dada.keyframe_insert("scale", frame=f)
        # kepala
        ky, kp, kr = kepala
        my, mp, mr = kepala_kali
        leher.rotation_euler = (_rad(kp * math.sin(mp * ph + 1.1)), _rad(kr * math.sin(mr * ph + 0.4)), _rad(ky * math.sin(my * ph)))
        leher.keyframe_insert("rotation_euler", frame=f)
        # lirik (bertahap, perpindahan cepat 2 frame)
        dy = dp = 0.0
        for i, (fr0, a, b) in enumerate(lirik):
            if r >= fr0:
                pa, pb = (lirik[i - 1][1], lirik[i - 1][2]) if i else (0.0, 0.0)
                w = _halus((r - fr0 + 1) / 2)
                dy, dp = pa + (a - pa) * w, pb + (b - pb) * w
        pm.rotation_euler = (_rad(-dp), 0, _rad(dy))
        pm.keyframe_insert("rotation_euler", frame=f)
        # kedip
        tertutup = (not tutup) and any(r == k or r == k + 1 for k in kedip)
        for o in rig["mata_obj"] + rig["kilap"]:
            sx_, sy_, sz_ = dasar_mata[o.name]
            if o in rig["kilap"]:
                o.scale = (0, 0, 0) if tertutup else (sx_, sy_, sz_)
            elif not o.name.startswith("Kelopak"):
                o.scale = (sx_, sy_, sz_ * (0.1 if tertutup else 1.0))
            o.keyframe_insert("scale", frame=f)
        # mulut
        if mulut and dasar_mulut:
            m = rig["mulut"]
            m.scale = (dasar_mulut[0], dasar_mulut[1], dasar_mulut[2] * mulut(r, t))
            m.keyframe_insert("scale", frame=f)
        # lengan
        pts = lengan(r, t) if lengan else None
        if pts is None and (ayun or jalan):
            pts = {}
            for sx in (-1, 1):
                base = _lengan(rig["pose"], sx)
                if rig["pose"] == "hp" or len(base) < 4:
                    continue
                g = ayun * math.sin(ph + (math.pi if sx > 0 else 0) + (0 if jalan else 0.6 * sx))
                pts[sx] = [base[0], (base[1][0], base[1][1] + g * 0.4, base[1][2]),
                           (base[2][0], base[2][1] + g * 0.8, base[2][2] + abs(g) * 0.2),
                           (base[3][0], base[3][1] + g, base[3][2] + abs(g) * 0.3)]
        if pts:
            for sx, q in pts.items():
                _pasang_lengan(rig, sx, q, f)
        # langkah
        if jalan and rig["kaki"]:
            dada.location.z = dasar_dada_z + 0.018 * abs(math.cos(ph))
            dada.keyframe_insert("location", frame=f)
            for sx, k in rig["kaki"].items():
                fs = ph + (0 if sx < 0 else math.pi)
                maju = -0.19 * math.sin(fs)  # -Y = depan
                angkat = 0.09 * max(0.0, math.cos(fs))
                (hx, hy, hz), (lx, ly, lz), (ax, ay, az) = dasar_kaki[sx]
                titik = [(hx, hy, hz), (lx, ly + maju * 0.5 - 0.03 - angkat * 0.4, lz + angkat * 0.6), (ax, ay + maju, az + angkat)]
                sp = k.data.splines[0]
                for i, q in enumerate(titik):
                    sp.points[i].co = (q[0], q[1], q[2], 1)
                    sp.points[i].keyframe_insert("co", frame=f)
                sx0, sy0, sz0 = dasar_sepatu[sx]
                rig["sepatu"][sx].location = (sx0, sy0 + maju, sz0 + angkat)
                rig["sepatu"][sx].rotation_euler = (_rad(-14 * math.sin(fs)) * (1 if angkat > 0 else 0.3), 0, 0)
                rig["sepatu"][sx].keyframe_insert("location", frame=f)
                rig["sepatu"][sx].keyframe_insert("rotation_euler", frame=f)


def bicara(seed=3, buka=1.5, tutup=0.35):
    """Faktor tinggi mulut acak-tapi-tetap (suku kata), 0 = tutup."""
    import random

    rnd = random.Random(seed)
    pola = [rnd.choice((tutup, 0.8, buka, 1.1, tutup, buka)) for _ in range(64)]
    return lambda r, t: pola[r % len(pola)]


def raih(rig, n_raih, n, mulai=1):
    """Lengan kanan bergerak dari pose meja ke pose raih (ease), lalu sedikit bergetar di ujung."""
    a = _lengan("meja", 1)
    b = _lengan("raih", 1)
    kiri = _lengan("raih", -1)

    def fn(r, t):
        if r < n_raih:
            w = _halus(r / (n_raih - 1))
            q = _campur(a, b, w)
        else:
            tt = (r - n_raih) / (n - n_raih)
            q = [(x, y + 0.012 * math.sin(TAU * tt), z + 0.015 * math.sin(TAU * tt + 1)) for x, y, z in b]
            q[0] = b[0]
        return {1: q, -1: kiri}

    return fn


def jelaskan(rig):
    """Lengan kanan pemilik bergerak menjelaskan (naik-turun pelan), kiri diam."""
    a = _lengan("jelaskan", 1)

    def fn(r, t):
        g = math.sin(TAU * t * 2)
        q = [a[0], a[1], (a[2][0], a[2][1] - 0.03 * g, a[2][2] + 0.05 * g), (a[3][0] - 0.02 * g, a[3][1] - 0.05 * g, a[3][2] + 0.08 * g)]
        return {1: q}

    return fn


def hero_idle(obj, n, mulai=1, fase=0.0, amp=0.03, putar=3.0):
    """Ksatria bernapas & bergoyang di tempat (putaran mulus)."""
    z0 = obj.location.z
    rz0 = obj.rotation_euler.z
    for r in range(n):
        ph = TAU * r / n + fase
        obj.location.z = z0 + amp * (0.5 - 0.5 * math.cos(ph))
        obj.rotation_euler.z = rz0 + _rad(putar * math.sin(ph))
        obj.keyframe_insert("location", frame=mulai + r)
        obj.keyframe_insert("rotation_euler", frame=mulai + r)
