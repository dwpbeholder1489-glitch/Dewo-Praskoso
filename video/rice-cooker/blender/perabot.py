"""Perabot kecil yang dipakai ulang dari video rumah-bukit. Semua dibuat dari kode, tanpa merek."""
from dasar import *

V = Vector


def kaca_(s, b):
    s.N.remove(b)
    g = s.N.new("ShaderNodeBsdfGlossy")
    g.inputs["Roughness"].default_value = .03
    t = s.N.new("ShaderNodeBsdfTransparent")
    mx = s.N.new("ShaderNodeMixShader")
    emb = s.nilai("embun", .12)
    s.L.new(emb, mx.inputs[0])
    s.L.new(t.outputs[0], mx.inputs[1]), s.L.new(g.outputs[0], mx.inputs[2])
    s.L.new(mx.outputs[0], s.N["Material Output"].inputs["Surface"])


def piringan(p, r, m, induk=None, n=48):
    o = mesh("piringan", [(r * math.cos(2 * math.pi * i / n), 0, r * math.sin(2 * math.pi * i / n)) for i in range(n)], [tuple(range(n))], m, False, induk)
    o.location = p
    return o


def cincin(p, r0, r1, tebal, m, induk=None, n=56):
    v, f = [], []
    b = .018
    pr = [(r0, -tebal / 2 + b), (r0 + b, -tebal / 2), (r1 - b, -tebal / 2), (r1, -tebal / 2 + b), (r1, tebal / 2), (r0, tebal / 2)]
    for i in range(n):
        a = 2 * math.pi * i / n
        v += [(r * math.cos(a), y, r * math.sin(a)) for r, y in pr]
    k = len(pr)
    for i in range(n):
        j = (i + 1) % n
        f += [(i * k + q, j * k + q, j * k + (q + 1) % k, i * k + (q + 1) % k) for q in range(k)]
    o = mesh("cincin", v, f, m, True, induk)
    o.data.set_sharp_from_angle(angle=.9)
    o.location = p
    return o


def hp():
    g = kosong("hp")
    balok((0, 0, 0), (.072, .009, .15), polos("badan_hp", "#1B1D22", .3), .006, induk=g)
    balok((0, -.0052, 0), (.064, .001, .138), pancar("layar_hp", "#9FD4FF", 1.6), 0, induk=g)
    for i in range(4):
        balok((0, -.006, .05 - i * .034), (.052, .001, .024), pancar(f"kartu_hp{i % 2}", ("#FFFFFF", "#FFC46B")[i % 2], 1.3), 0, induk=g)
    return g


def selimut(induk, p, u, tinggi_=.18, warna="#B5462F", seed=0, bentuk=None):
    """selimut menggembung; u = (lebar, panjang)"""
    def f(s, b):
        x, y, z = s.xyz(s.koor("UV"))
        a = s.hit("MULTIPLY", s.peta(s.hit("SINE", s.hit("MULTIPLY", x, 38.)), .1, .3), .5)
        c = s.hit("MULTIPLY", s.peta(s.hit("SINE", s.hit("MULTIPLY", y, 60.)), .1, .3), .5)
        w = s.campur(s.hit("ADD", a, c), warna, "#E8D9B8")
        s.isi(b.inputs["Base Color"], w)
        b.inputs["Roughness"].default_value = .95
        b.inputs["Sheen Weight"].default_value = .5
        s.isi(b.inputs["Normal"], s.timbul(s.bising(s.koor("UV"), 120, 3), .4, .006))
    m = bahan("selimut" + warna, f)
    n, k = 40, 48
    v, uv = [], []
    for j in range(k + 1):
        for i in range(n + 1):
            x, y = -1 + 2 * i / n, -1 + 2 * j / k
            h = tinggi_ * (1 - abs(x) ** 3) * (1 - abs(y) ** 6) * (.8 + .35 * noise.noise(V((x * 1.5 + seed, y * 1.8, 0))))
            h += .016 * noise.noise(V((x * 5, y * 3 + seed, 1)))
            if bentuk:
                h += bentuk(x, y)
            t = abs(x) ** 8 * .16
            v.append((x * u[0] / 2, y * u[1] / 2, h - t))
            uv.append((i / n, j / k))
    f_ = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(k) for i in range(n)]
    o = mesh("selimut", v, f_, m, True, induk)
    lu = o.data.uv_layers.new()
    for l in o.data.loops:
        lu.data[l.index].uv = uv[l.vertex_index]
    q = o.modifiers.new("s", "SOLIDIFY")
    q.thickness = .02
    o.location = p
    return o


def lampu_gantung(p, panjang=.45, watt=45, nyala=True):
    g = kosong("lampu_gantung", None, p)
    mb = polos("besi", "#24262A", .42, .9, tonjol=.4, sk=50)
    pipa([(0, 0, panjang), (0, 0, .15)], .006, mb, g)
    putar([(.02, .16), (.09, .12), (.10, .10), (.085, .105), (.02, .145)], mb, 24, induk=g)
    putar([(.075, -.075), (.085, -.07), (.085, -.055), (.02, -.05)], mb, 24, induk=g)
    for i in range(4):
        a = math.pi / 2 * i + .4
        pipa([(.075 * math.cos(a), .075 * math.sin(a), -.06), (.078 * math.cos(a), .078 * math.sin(a), .11)], .005, mb, g)
    bola((0, 0, .015), (.042, .042, .055), pancar("nyala", "#FFB45E", 26 if nyala else 0.), g, 18, 12)
    if nyala:
        lampu("POINT", (0, 0, .0), watt * 3, "#FFB870", .06, induk=g)
    return g


def jam(p=(0, 0, 0), jj=9.6):
    """jam dinding tanpa angka; menghadap -Y"""
    g = kosong("jam", None, p)
    cincin((0, 0, 0), .15, .185, .05, kayu("jam", "#8A5A33", "#5A3519"), g)
    piringan((0, -.005, 0), .152, polos("muka_jam", "#F5EFDF", .6), g)
    mh = polos("jarum", "#1C1A18", .4)
    for i in range(12):
        a = i * math.pi / 6
        balok((.128 * math.sin(a), -.009, .128 * math.cos(a)), (.007, .003, .024 if i % 3 == 0 else .013), mh, 0, (0, a, 0), g)
    j, mn = kosong("jj", g), kosong("mn", g)
    balok((0, -.013, .035), (.013, .003, .08), mh, .001, induk=j)
    balok((0, -.017, .052), (.009, .003, .115), mh, .001, induk=mn)
    j.rotation_euler.y, mn.rotation_euler.y = jj / 12 * 2 * math.pi, (jj % 1) * 2 * math.pi
    bola((0, -.018, 0), .009, mh, g, 10, 6)
    g["mn"] = mn.name
    return g
