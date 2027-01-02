# cena2d.py : pemain 2D per shot, label atas, dan subtitle bawah. Satu klip G, isi dipilih menurut frame.
from ajuda import *
from ator import sprite, pinta, proj, CARA
from ator25 import Ator2 as Ator, MatTela
from pemain import *
import plano, elenco, math, numpy as np
def _lurus(a, b, q0, q1): a, b = (*a, 0.), (*b, 0.); return lambda q: tuple(x + (y - x) * (q - q0) / (q1 - q0) for x, y in zip(a, b))
U_ = .74; SANTAI = dict(E=(-.44, .92), D=(.44, .92))
jalan = lambda nama, a, b, q0, q1, wajah='sorri', K=None, **k: Ator(nama, _lurus(a, b, q0, q1), K or {q0: dict(SANTAI)}, [(q0, wajah)], q0, q1, U=k.pop('U', U_), **k)
# ------------------------------------------------------------ shot 1: gang penuh orang lewat
@uma
def _s1():
    q0, q1 = plano.SHOT[0]['q']; q1 += 20; kam = lambda q: plano.SHOT[0]['cam']
    return [jalan('pakrt', (7.0, 3.1), (6.95, 6.7), q0, q1, 'feliz', {q0: dict(SANTAI), 30: dict(E=(-.62, -.55), D=(.44, .92)), 46: dict(E=(-.74, -.72)), 60: dict(E=(-.60, -.60)), 74: dict(SANTAI)}, olhar=[(q0, None), (26, kam), (72, None)], sem=1),
            jalan('ibu', (7.35, -1.0), (7.3, 2.6), q0, q1, 'sorri', {q0: dict(E=(-.44, .92), D=(.50, .80))}, frente=tas('D'), sem=2, olhar=[(q0, None), (20, (6.0, 4.5, 1.6))]),
            jalan('warga_biru', (7.1, 5.3), (7.1, 9.1), q0, q1, 'sorri', sem=6), jalan('warga_tua', (6.6, 7.9), (6.6, 11.1), q0, q1, 'sorri', sem=7), jalan('mbak', (7.3, 13.2), (7.2, 16.6), q0, q1, 'feliz', sem=8), jalan('warga_merah', (6.6, 16.3), (6.7, 20.1), q0, q1, 'feliz', sem=9), jalan('anak', (7.35, 19.4), (7.2, 24.6), q0, q1, 'feliz', sem=10, U=.60), jalan('warga_hijau', (6.7, 23.4), (6.6, 27.0), q0, q1, 'sorri', sem=11),
            jalan('warga_hijau', (6.5, -6.9), (6.8, -3.4), q0, q1, 'calmo', sem=4, olhar=[(q0, (2, -4.9, 1.4))]), jalan('warga_tua', (7.5, -7.9), (7.4, -4.6), q0, q1, 'feliz', sem=12)]
def shot1(Q, q):
    t = q / 30.; pinta(Q, q, _s1())
    sprite(Q, q, (6.98 + .06 * t, 1.85 + .9 * t, .05), .74, lambda c: kucing(c, t), (-1.1, 1.1, -1.5, .15), chao=.05, frente=.3)
    sprite(Q, q, (.6 + 2.3 * t, -5.1, 0), .74, lambda c: sepeda(c, t), (-1.2, 1.3, -3.0, .15), chao=0)
# ------------------------------------------------------------ shot 12: satu kampung lewat dapur
JD = np.array([(7.0, -3.6), (7.0, -.75), (9.52, -.75), (9.52, 9.25), (13.3, 9.25), (13.3, 15.0), (7.0, 15.0), (7.0, 24.0)], float)
SD = np.r_[0, np.cumsum(np.hypot(*np.diff(JD, axis=0).T))]
def di_jalur(s, dx=0., dy=0.): return (float(np.interp(s, SD, JD[:, 0])) + dx, float(np.interp(s, SD, JD[:, 1])) + dy, 0.)
SISI = lambda t: dict(E=(-.34, -.10, .0) if t else (-.40, .92), D=(.34, .30), cab=-6 if t else 6)
@uma
def _s12():
    q0, q1 = plano.SHOT[11]['q']; v = .85 / 30; m = q0 + 45; A = []
    def orang(nama, s, **k): kk = k.pop('K', None); return Ator(nama, lambda q, s=s: di_jalur(s + (q - m) * v), kk or {q0: dict(SANTAI)}, [(q0, k.pop('wajah', 'sorri'))], q0, q1, U=k.pop('U', U_), **k)
    # di luar dapur: berjalan biasa, berbaris rapi
    for nama, s, k in (('warga_hijau', .6, {}), ('anak', 2.0, dict(U=.60)), ('warga_merah', 3.9, {}), ('mbak', 5.5, {}), ('warga_tua', 7.6, {}), ('warga_hijau', 9.9, {}), ('ibu', 12.2, dict(frente=tas('D'), K={q0: dict(E=(-.44, .92), D=(.50, .80))})),
                       ('warga_hijau', 21.5, {}), ('warga_tua', 23.2, {}), ('warga_merah', 26.0, {}), ('mbak', 28.4, {})): A.append(orang(nama, s, sem=int(s * 3), **k))
    # di lorong: badan miring menghadap kamera, perut ditarik, geser menyamping
    kw = dict(anda=False)
    A.append(orang('warga_biru', 15.75, sem=51, K={q0: dict(r=8, E=(-.30, -.62), D=(.30, -.62), inc=-5, ag=-.1)}, wajah='medo', **kw))
    A.append(orang('pakrt', 17.2, sem=52, K={q0: dict(r=48, fr=44, E=(-.40, .50), D=(.55, .75, -.55), cab=10, ag=.1)}, wajah='feliz', **kw))
    A.append(orang('warga_merah', 18.75, sem=53, K={q0: dict(r=-10, E=(-.62, .22), D=(.62, .22), inc=7, ag=-.1)}, wajah='confuso', **kw))
    A.append(Ator('kamu', [(q0, (12.3, 6.5))], {q0: dict(E=(-.56, -.78), D=(.56, -.78), ag=.28, inc=-7, r=25), q0 + 52: dict(inc=6)}, [(q0, 'susto')], q0, q1, U=U_, sem=9, treme=.2)); return A
def shot12(Q, q):
    pinta(Q, q, _s12()); sprite(Q, q, (12.42, 10.5, 2.15), .74, lambda c: kucing_duduk(c, q / 30., lihat=-.6), (-.8, .9, -1.6, .15), chao=2.15, frente=.3)
# ------------------------------------------------------------ shot 37: tukang balon pulang bawa tali
@uma
def _s37():
    q0, q1 = plano.SHOT[36]['q']; m = q0 + 72; f = lambda q: (6.82, 2.3 - (q - m) * .030, 0.); ke = [(q0, lambda q: (7.0, 2.3 - (q - m) * .030, 2.0))]
    return [Ator('balon', f, {q0: dict(E=(-.44, .92), D=(1.02, .05, .12), r=0)}, [(q0, dict(o='lido', b='linha', s=(0, 0)))], q0, q1, U=U_, sem=3, tras=tali_balon, olhar=[(q0, lambda q: plano.SHOT[36]['cam'])], box=(-2.2, 2.2, -4.6, 1.7)),
            Ator('kamu', [(q0, (6.98, 6.95, 2.4))], {q0: dict(E=(-.44, .92), D=(.44, -.42), fr=24, cab=10, r=-6)}, [(q0, 'medo')], q0, q1, U=U_, sem=5, olhar=ke),
            Ator('anak', [(q0, (9.75, 3.6))], {q0: dict(E=(-.56, -.78), D=(.56, -.78), ag=.25, r=-40)}, [(q0, 'susto')], q0, q1, U=.60, sem=6, olhar=ke, treme=.3),
            Ator('ibu', [(q0, (8.75, 1.5))], {q0: dict(E=(-.16, .02, .40), D=(.50, .80), r=-60, inc=-8)}, [(q0, 'uau')], q0, q1, U=U_, sem=7, olhar=ke, frente=tas('D'))]
def shot37(Q, q):
    k = q - plano.SHOT[36]['q'][0]; pinta(Q, q, _s37())
    for i, (x, z, d) in enumerate(((6.45, 1.75, 54), (7.55, 1.55, 62), (7.0, 1.95, 68))):
        u = (k - d) / 22.
        if 0 <= u < 1: sprite(Q, q, (x, 6.2, z), .74, lambda c, i=i, u=u: letus(c, WARNA_BALON[(i * 2) % 7], u, i + 1), (-1.4, 1.4, -1.4, 1.4), sombra=0, vol=False, alfa=min(1, (1 - u) * 3), frente=.6)
    for i in range(16):
        r = np.random.default_rng(i); d = 24 + i * 3; h = max(.06, 2.1 - max(0, k - d) * r.uniform(.03, .05)) if k >= d else None
        if h: sprite(Q, q, (r.uniform(6.2, 7.7), r.uniform(1.8, 5.9), h), .74, lambda c, i=i: serpih(c, i), (-.3, .3, -.3, .3), sombra=.3, chao=.05, frente=.3)
    sprite(Q, q, (6.28, 3.3, .05), .74, lambda c: kucing_duduk(c, q / 30., True, lihat=.7), (-.8, .9, -1.6, .15), chao=.05, frente=.3)
# ------------------------------------------------------------ shot 45: penutup malam
@uma
def _s45():
    q0, q1 = plano.SHOT[44]['q']; kam = lambda q: plano.SHOT[44]['cam']; papan = lambda q: (12.9, -.6, 3.2); m = q0 + 100
    def jl(nama, x, y, **k): return Ator(nama, lambda q: (x, y + (q - m) * .036, 0.), {q0: dict(SANTAI)}, [(q0, 'feliz')], q0, q1, U=k.pop('U', U_), **k)
    return [jl('ibu', 7.2, .9, sem=1), jl('pakrt', 6.8, 3.6, sem=2, olhar=[(q0, kam)]), jl('warga_biru', 7.1, 5.6, sem=3), jl('warga_tua', 6.65, 8.9, sem=4), jl('mbak', 7.2, 14.6, sem=5), jl('warga_merah', 6.7, 17.9, sem=6), jl('anak', 7.2, 21.0, sem=7, U=.60), jl('warga_hijau', 6.7, 24.6, sem=8), jl('warga_hijau', 6.6, -5.3, sem=9), jl('warga_merah', 7.4, -6.9, sem=10),
            Ator('calon', [(q0, (.66, -.86, .02))], {q0: dict(ag=1., r=35, E=(-.10, .34, .45), D=(.52, .50)), q0 + 62: dict(E=(-.62, -.55), D=(.92, .10, .10), fr=-10, inc=-6, ramp=5)}, [(q0, 'sorri'), (q0 + 58, 'susto')], q0, q1, U=U_, sem=11, pes='sentado', olhar=[(q0, None), (q0 + 54, papan)], frente=lambda c, s, q: mangkuk_tumpah(c, s, q) if q > q0 + 64 else None),
            Ator('kamu', [(q0, (2.70, 9.28, 3.55))], {q0: dict(ag=1., r=6, E=(-.52, -.40), D=(.52, -.40), fr=-14)}, [(q0, 'feliz')], q0, q1, U=U_, sem=12, pes='sentado')]
def shot45(Q, q):
    t = q / 30.
    sprite(Q, q, (3.95, 9.28, 4.05), .74, lambda c: kucing_duduk(c, t), (-.8, .9, -1.6, .15), chao=4.05, frente=1.9); *A, calon, kamu = _s45(); pinta(Q, q, A); pinta(Q, q, [calon], frente=1.); pinta(Q, q, [kamu], frente=1.9)      # frente 1.9: kabel lampu lewat di belakang mereka, tidak memotong wajah
    for i, (x, y, z) in enumerate(((2.05, -1.0, 2.5), (6.35, 2.6, 2.7))): sprite(Q, q, (x, y, z), .74, lambda c, i=i: asap(c, t, i * 3), (-.9, .9, -2.4, .3), sombra=0, vol=False, frente=.5)
# ============================================================ shot 2-44. Lelucon dibaca dari gerak badan karena wajah kecil.
Q01 = lambda n: plano.SHOT[n - 1]['q']
W = plano.kata
KAM = lambda n: (lambda q: plano.SHOT[n - 1]['cam'])
def diam(n, nama, P, K, wajah, **k):
    """tokoh berdiri/duduk di satu tempat selama shot n. P boleh fungsi waktu"""
    q0, q1 = Q01(n); P = P if callable(P) else [(q0, P)]; return Ator(nama, P, K, [(q0, wajah)] if not isinstance(wajah, list) else wajah, q0, q1, U=k.pop('U', .60 if nama == 'anak' else U_), **k)
def lewat(n, nama, x, y0, v=.9, wajah='sorri', K=None, x1=None, m=None, **k):
    """berjalan sepanjang gang; y0 = posisi di tengah shot, v m/detik (minus = ke arah jalan)"""
    q0, q1 = Q01(n); m = m or (q0 + q1) // 2; x1 = x if x1 is None else x1; return diam(n, nama, lambda q: (x + (x1 - x) * (q - q0) / (q1 - q0), y0 + (q - m) * v / 30, 0.), K or {q0: dict(SANTAI)}, wajah, **k)
SPR = lambda Q, q, P, fn, box=(-1.1, 1.1, -1.6, .2), **k: sprite(Q, q, P, k.pop('U', U_), fn, box, **k)
ANGKAT = dict(E=(-.62, -.55), D=(.62, -.55)); PERUT = dict(E=(.10, .36, -.62), D=(.10, .36, -.62)); LAMBAI = lambda a, b, d=7: {a + i * d: dict(D=(.70, -.62) if i % 2 else (.42, -.72)) for i in range((b - a) // d)}
uap = lambda Q, q, P, sem=0, **k: SPR(Q, q, P, lambda c: asap(c, q / 30., sem), (-.9, .9, -2.4, .3), sombra=0, vol=False, frente=k.pop('frente', .5), **k)
# ------------------------------------------------------------ babak 1
def shot2(Q, q): SPR(Q, q, (6.84, 3.4, .10), lambda c: kucing_duduk(c, q / 30.), (-.8, .9, -1.6, .15), chao=.10, frente=.3, mat=MatTela(q, (6.84, 3.4, .10), .95)); pinta(Q, q, _s2())
@uma
def _s2(): q0 = Q01(2)[0]; return [diam(2, 'pakrt', (6.5, 11.8), {q0: dict(E=(-.50, .34), D=(.50, .34), fr=14)}, 'sorri', olhar=[(q0, (6.84, 3.4, .5))], sem=1), diam(2, 'mbak', (7.25, 12.7), {q0: dict(E=(-.10, .30, -.30), D=(.10, .30, -.30), inc=8)}, 'feliz', olhar=[(q0, (6.84, 3.4, .5))], sem=2)]
@uma
def _s3():
    q0 = Q01(3)[0]; f = lambda q: (1.2 + (q - q0) * .012, -.75, 2.2)
    K = lambda r: {q0: dict(SANTAI, r=90), W(3) + 16: dict(r=r, fr=-10, cab=-10, E=(-.66, .10), D=(.66, .10))}
    return [diam(3, 'warga_biru', lambda q: (1.5 + min(0, q - W(3) - 16) * .04, -3.1, 0), K(-25), [(q0, 'sorri'), (W(3) + 20, 'orgulho')], sem=1), diam(3, 'ibu', lambda q: (-.1 + min(0, q - W(3) - 16) * .04, -3.0, 0), K(-15), [(q0, 'sorri'), (W(3) + 20, 'orgulho')], sem=3), diam(3, 'anak', lambda q: (2.8 + min(0, q - W(3) - 16) * .04, -3.3, 0), K(-35), [(q0, 'sorri'), (W(3) + 20, 'feliz')], sem=2)]
def shot3(Q, q):
    pinta(Q, q, _s3())
    for j, (x1, y1) in enumerate(((1.5, -3.1), (-.1, -3.0), (2.8, -3.3))):
        for i in range(9):
            u = (q / 30. * .35 + i / 9 + j * .11) % 1; v = 1 - u; x, y, z = 4.6 * v * v + 2 * 8.2 * u * v + x1 * u * u, -1.1 * v * v - 2 * 1.9 * u * v + y1 * u * u, 3.0 * v * v + 2 * 3.3 * u * v + 1.9 * u * u; r = .10 + .12 * math.sin(u * 3.1)
            SPR(Q, q, (x, y, z), lambda c, r=r: (c.drawCircle(0, 0, r, F('#FFFFFF', .72)), c.drawCircle(r * .8, .05, r * .65, F('#FFFFFF', .6))), (-.5, .5, -.5, .5), sombra=0, vol=False, frente=1., alfa=min(1, 5 * u, 5 * (1 - u)))
@uma
def _s4(): q0, q1 = Q01(4); return [diam(4, 'kamu', (9.55, 4.70, 3.45), {q0: dict(r=35, E=(-.44, .60), D=(.62, -.55)), **LAMBAI(q0 + 6, q1)}, 'feliz', olhar=[(q0, KAM(4))], box=(-2.2, 2.2, -4.6, .80), sombra=0, sem=3)]
def shot4(Q, q): pinta(Q, q, _s4(), frente=.35)
@uma
def _s5():
    q0, q1 = Q01(5); J = (7.0, 7.25, 5.5)
    return [diam(5, 'kamu', (7.0, 7.05, 4.2), {q0: dict(r=-22, E=(-.44, .60), D=(.62, -.55)), **LAMBAI(q0 + 8, q1)}, 'feliz', olhar=[(q0, (7.0, -3., 1.5))], sem=3), diam(5, 'warga_hijau', lambda q: (6.9, -2.6 + min(q - q0, 26) * .02, 0), {q0: dict(r=180), q0 + 26: dict(r=168, fr=-10, E=(-.44, .7), D=(.62, -.55)), **LAMBAI(q0 + 34, q1)}, 'feliz', olhar=[(q0, J)], sem=4), lewat(5, 'ibu', 7.25, 1.0, sem=5, frente=tas('D'), K={q0: dict(E=(-.44, .92), D=(.50, .80))})]
def shot5(Q, q): K_, *A = _s5(); pinta(Q, q, A); pinta(Q, q, [K_], frente=1.)
# ------------------------------------------------------------ babak 2
@uma
def _s6(): q0, q1 = Q01(6); return [diam(6, 'kamu', lambda q: (7.5, 6.6, .06), {q0: dict(ANGKAT, ag=.2), q0 + 26: dict(E=(-.34, .46), D=(.34, .46), ag=0), q0 + 46: dict(E=(-.34, .46), D=(.62, -.20), cab=12)}, [(q0, 'susto'), (q0 + 28, 'duvida')], olhar=[(q0, KAM(6))], sem=3)]
def shot6(Q, q): q >= Q01(6)[0] + 16 and pinta(Q, q, _s6())
@uma
def _s7():
    q0, q1 = Q01(7); b = W(7, 2) + 4; g = (7.0, 18., .5)
    return [diam(7, 'calon', lambda q: (8.6 - min(max(q - q0, 0), 22) * .035 + max(0, q - b - 6) * .035, 3.0 + min(max(q - q0, 0), 22) * .09 - max(0, q - b - 6) * .05, .06), {q0: dict(SANTAI), b: dict(r=10, inc=-10, fr=-8, E=(-.62, .05, .0), D=(.62, .30, .15))}, [(q0, 'feliz'), (b, 'medo')], olhar=[(q0, g), (b, KAM(7))], anda=False, sem=11),
            diam(7, 'kamu', (11.0, 2.2, .06), {q0: dict(r=-20, E=(-.44, .7), D=(.44, .7)), b + 2: dict(r=15, E=(-.72, .15, -.35), D=(.72, .15, -.35), cab=10)}, [(q0, 'feliz'), (b, 'triste')], olhar=[(q0, lambda q: (7.8, 5., 1.4)), (b + 2, KAM(7))], sem=3)]
def shot7(Q, q): pinta(Q, q, _s7())
Q_TUA = W(8, 2) + 24                                  # frame saat kakek muda menjadi tua dalam satu langkah
@uma
def _s8():
    y = lambda q: 8.6 - (q - W(8, 2)) * .026; q0 = Q01(8)[0]; A = []
    A.append(diam(8, 'pemuda', lambda q: (6.95, y(q) if q < Q_TUA else y(Q_TUA) + .55, .05), {q0: dict(SANTAI)}, 'feliz', sem=1)); A.append(diam(8, 'warga_tua', lambda q: (6.95, y(q) - .25, .05), {q0: dict(E=(-.40, .92), D=(.40, .52), fr=16)}, 'sorri', frente=tongkat('D'), sem=2)); return A
def shot8(Q, q):
    a, b = _s8(); k = q - Q_TUA
    if q < W(8, 2) - 14: return
    if k < 34: pinta(Q, q, [a], alfa=1. if k < 0 else .62 * (1 - max(0, k - 20) / 14))
    if k >= 0: pinta(Q, q, [b])
    if 0 <= k < 30: SPR(Q, q, (6.95, 8.6 - 24 * .026, 1.2), lambda c: kilau(c, q / 30.), sombra=0, vol=False, frente=.6, alfa=min(1, (30 - k) / 8))
def shot9(Q, q):
    q0 = Q01(9)[0]; x = 7.45 - .55 * min(1, max(0, q - q0) / 24)
    SPR(Q, q, (x, 4.2, .09), lambda c: kucing(c, q / 30. if q < q0 + 24 else 0, -1), (-1.1, 1.1, -1.5, .15), chao=.09, frente=.9, mat=MatTela(q, (x, 4.2, .09), .95)); q > q0 + 20 and SPR(Q, q, (6.5, 4.2, 1.9), lambda c: tanda(c, '?'), sombra=0, vol=False, frente=1.)
@uma
def _s10(): q0, q1 = Q01(10); b = W(10, 2); return [diam(10, 'kamu', (6.98, 4.6, .05), {q0: dict(SANTAI), b - 4: dict(E=(-.80, .02, .02), D=(.80, .02, .02), cab=14, inc=4, pula=.0), b + 10: dict(cab=-12, inc=-4)}, [(q0, 'calmo'), (b - 4, 'duvida')], olhar=[(q0, KAM(10))], sem=3)]
def shot10(Q, q): pinta(Q, q, _s10())
# ------------------------------------------------------------ babak 3
@uma
def _s11():
    q0, q1 = Q01(11); b = W(11, 2) + 10; A = [diam(11, 'kamu', (7.0, 4.8, .05), {q0: dict(SANTAI), **{b + i * 5: dict(E=(.04, .42, -.18) if i % 2 else (.34, .30, -.10), D=(.04, .42, -.18) if i % 2 else (.34, .30, -.10), ramp=4) for i in range(8)}}, [(q0, 'esperto'), (b, 'orgulho')], olhar=[(q0, KAM(11))], sem=3)]
    for i, (nama, y) in enumerate((('warga_hijau', -.55), ('ibu', -1.55), ('pakrt', -2.55), ('mbak', -3.5))): A.append(diam(11, nama, lambda q, y=y, i=i: (6.95 + .12 * (i % 2), y - max(0, b - 4 + i * 2 - q) * .03, 0), {q0: dict(r=180), b + i * 2: dict(r=180, fr=-14, E=(-.60, .10), D=(.60, .10))}, 'susto', anda=False, sem=20 + i))
    for i, (nama, y) in enumerate((('warga_biru', 14.5), ('warga_merah', 15.6), ('anak', 16.5), ('warga_tua', 17.5))): A.append(diam(11, nama, lambda q, y=y, i=i: (6.95 - .12 * (i % 2), y + max(0, b + 2 + i * 2 - q) * .03, 0), {q0: dict(r=0), b + 5 + i * 2: dict(fr=-12, inc=8 if i % 2 else -8, E=(-.60, -.10) if i == 0 else (-.34, .46), D=(.60, -.10) if i == 0 else (.34, .46))}, 'confuso', anda=False, sem=30 + i))
    return A
def shot11(Q, q): pinta(Q, q, _s11())
@uma
def _s13():
    q0, q1 = Q01(13); k = W(13) + 8; A = [diam(13, 'ibu', lambda q: (11.55 + max(0, q - k - 40) * .03, 8.95, .1), {q0: dict(E=(.30, .55, -.45), D=(-.05, .40, .18)), k + 6: dict(E=(.30, .62, .02), D=(.40, .30, -.50), cab=8)}, [(q0, 'duvida'), (k + 6, 'orgulho')], frente=lambda c, s, q: garam(c, s, q) if q > k + 8 else sendok('D')(c, s, q), anda=False, sem=7),
        diam(13, 'kamu', (12.95, 6.75, .1), {q0: dict(r=-30, E=(-.62, -.30), D=(.62, -.30)), k + 8: dict(r=30, E=(-.78, .10, -.30), D=(.78, .10, -.30), cab=12, fr=-6)}, [(q0, 'susto'), (k + 8, 'cansado')], olhar=[(q0, (11.5, 8.9, 1.5)), (k + 4, KAM(13))], sem=3)]
    return A + [diam(13, nama, lambda q, s=s: (di_jalur(s + (q - q0) * .85 / 30)[0], di_jalur(s + (q - q0) * .85 / 30)[1], .05), {q0: dict(SANTAI)}, 'sorri', sem=int(s)) for nama, s in (('pakrt', 13.6), ('warga_tua', 20.6), ('mbak', 22.2), ('warga_biru', 9.0), ('anak', 7.2))]
def shot13(Q, q): pinta(Q, q, _s13())
# ------------------------------------------------------------ babak 4
@uma
def _s14():
    q0, q1 = Q01(14); L = [('warga_hijau', 6.6, 1.2, 1.3), ('ibu', 7.3, 2.6, -1.2), ('anak', 6.6, 3.9, 1.5), ('pakrt', 7.25, 5.2, -1.2), ('mbak', 6.65, 6.5, 1.2), ('warga_merah', 7.3, 8.1, -1.3), ('warga_tua', 6.65, 9.6, 1.1), ('warga_biru', 7.3, 11.2, -1.3), ('warga_hijau', 6.7, 13.4, 1.2), ('mbak', 7.3, 15.6, -1.2)]; m = W(14, 2) + 32
    return [lewat(14, n, x, y, v, 'feliz', m=m, sem=i) for i, (n, x, y, v) in enumerate(L)] + [diam(14, 'kamu', (9.6, 5.2, .05), {q0: dict(r=-30, E=(-.34, .46), D=(.34, .46)), m - 8: dict(r=-20, E=(-.90, .05), D=(.34, .46), cab=8, ramp=6)}, [(q0, 'duvida'), (m - 8, 'feliz')], olhar=[(q0, lambda q: (7., 5., 1.))], sem=3)]
def shot14(Q, q): pinta(Q, q, _s14())
@uma
def _s15():
    q0, q1 = Q01(15); b = W(15, 3) + 4
    return [diam(15, 'warga_biru', lambda q: (6.75, 1.1 + min(0, q - b) * .035, .05), {q0: dict(r=180, **SANTAI), b: dict(r=12, E=(-.66, -.10), D=(.66, -.10), fr=22, inc=8, ramp=7)}, [(q0, 'triste'), (b, 'uau')], olhar=[(q0, None), (b, (6.9, .8, 0.))], sem=1), diam(15, 'kamu', (4.9, 2.9, .05), {q0: dict(r=25, E=(-.34, .46), D=(.90, .10, .0)), W(15, 2): dict(D=(.66, -.60)), W(15, 3): dict(D=(.95, .10, -.05))}, 'feliz', olhar=[(q0, lambda q: (7., 3., 1.))], sem=3), lewat(15, 'ibu', 7.2, 7.4, -.8, 'feliz', sem=5, frente=tas('D'), K={q0: dict(E=(-.44, .92), D=(.50, .80))})]
def shot15(Q, q):
    b = W(15, 3) + 4; [SPR(Q, q, (6.85 + .22 * (-1) ** i, -4.2 + i * .62, .06), lambda c, i=i: lumpur(c, i), (-.5, .5, -.4, .2), sombra=0, vol=False) for i in range(6) if q > W(15, 2) + i * 6]; pinta(Q, q, _s15())
    if q > b: SPR(Q, q, (6.75, .95, .25), lambda c: kilau(c, q / 30.), sombra=0, vol=False, frente=.5)
@uma
def _s16():
    q0, q1 = Q01(16); A = []
    for i, (nama, x, y) in enumerate((('mbak', 6.95, 1.4), ('warga_hijau', 6.75, 3.1), ('anak', 7.1, 4.6), ('pakrt', 6.75, 6.1), ('ibu', 7.1, 7.9))):
        K = {q0: dict(SANTAI)}
        for j in range(8): s = 1 if (i + j) % 2 else -1; K[q0 + 4 + j * 7] = dict(E=(-.60, -.55) if s > 0 else (-.46, .34), D=(.60, -.55) if s < 0 else (.46, .34), inc=9 * s, cab=-7 * s, ramp=6)
        A.append(lewat(16, nama, x, y, -.75, 'feliz', K=K, sem=i))
    return A
def shot16(Q, q):
    pinta(Q, q, _s16()); [SPR(Q, q, (x, y, 2.35 + .12 * math.sin(q * .3 + i)), lambda c, j=j, w=w: tanda(c, j, w), sombra=0, vol=False, frente=.5) for i, (x, y, j, w) in enumerate(((6.35, 2.2, '♪', '#FFC928'), (7.5, 4.0, '♫', '#7ADB4E'), (6.3, 5.6, '♪', '#F07CB0')))]
@uma
def _s17():
    q0, q1 = Q01(17); b = W(17) + 22; P = (3., 2.5, .4); A = []
    for i, (nama, x, y) in enumerate((('warga_hijau', 6.65, .6), ('anak', 7.2, 2.0), ('mbak', 6.6, 3.5), ('pakrt', 7.15, 5.2), ('ibu', 6.65, 7.0), ('warga_biru', 7.1, 8.8))): A.append(diam(17, nama, lambda q, x=x, y=y: (x, y - min(0, q - b) * .025, .05), {q0: dict(SANTAI), b: dict(r=-38, **PERUT, fr=12, ramp=5)}, [(q0, 'feliz'), (b, 'uau' if i % 2 else 'bico')], olhar=[(q0, None), (b, P)], sem=i))
    return A
def shot17(Q, q): pinta(Q, q, _s17())
# ------------------------------------------------------------ babak 5
@uma
def _s18(): q0, q1 = Q01(18); return [diam(18, 'kamu', (3.45, -.62, .05), {q0: dict(r=20, E=(-.34, .46), D=(.34, .46)), q0 + 66: dict(r=40, E=(-.44, .92), D=(.90, .10, .0))}, [(q0, 'orgulho'), (q0 + 66, 'duvida')], olhar=[(q0, None), (q0 + 66, (4.7, -.6, 1.))], sem=3), lewat(18, 'pakrt', 7.1, 7.6, -.5, 'uau', olhar=[(q0, (3, 1.5, 1.8))], sem=1), lewat(18, 'mbak', 6.6, 9.4, -.5, 'feliz', olhar=[(q0, (3, 1.5, 1.8))], sem=2)]
def shot18(Q, q): pinta(Q, q, _s18()); SPR(Q, q, (4.7, -.66, .53), lambda c: kucing_duduk(c, q / 30.), (-.8, .9, -1.6, .15), chao=.07, frente=.4)
def _makan(n): q0 = Q01(n)[0]; return [diam(n, nama, (x, y, .07), {q0: dict(ag=1., E=(-.10, .34, -.30), D=(.20, .40, -.05), fr=8, r=r), **{q0 + 8 + j * 12 + i * 3: dict(D=(-.04, .36, .28) if j % 2 == 0 else (.20, .42, -.30)) for j in range(7)}}, 'feliz', pes='sentado', frente=sendok('D', False), sem=40 + i) for i, (nama, x, y, r) in enumerate((('warga_biru', 1.88, 3.58, 0), ('warga_merah', 2.52, 3.58, 0), ('warga_tua', 4.72, 3.68, 0), ('mbak', 4.72, 1.78, 0), ('anak', 4.08, 1.78, 0)))]
@uma
def _s19(): q0 = Q01(19)[0]; return _makan(19) + [diam(19, 'penjual', lambda q: (2.9 + (q - q0) * .015, 4.15, .12), {q0: dict(E=(-.44, .6), D=(.58, -.34), r=20)}, 'feliz', frente=nampan('D'), sem=8)]
def shot19(Q, q): pinta(Q, q, _s19()); uap(Q, q, (.72, 3.0, 1.5)); uap(Q, q, (.72, 3.9, 1.4), 2)
@uma
def _s20():
    q0, q1 = Q01(20); b = W(20, 2) + 12; A = [diam(20, 'ibu', lambda q: (6.62 + min(0, q - b) * .045, -.10 + min(0, q - b) * .004, .05), {q0: dict(E=(-.44, .92), D=(.50, .80)), b: dict(r=40, fr=-18, inc=-16, E=(-.72, -.30), D=(.50, .70), ramp=4)}, [(q0, 'feliz'), (b, 'susto')], frente=tas('D'), sem=1), diam(20, 'warga_biru', lambda q: (7.18, .55 - min(0, q - b) * .045, .05), {q0: dict(SANTAI), b: dict(r=-30, fr=-14, inc=16, E=(-.72, -.30), D=(.72, -.30), ramp=4)}, [(q0, 'feliz'), (b, 'susto')], sem=2)]
    return A + [diam(20, 'warga_merah', (3.6, -.75, .07), {q0: dict(r=160, E=(-.5, .3), D=(.62, -.20))}, 'feliz', sem=5), lewat(20, 'mbak', 6.9, 5.2, -.5, 'feliz', sem=6)]
def shot20(Q, q):
    b = W(20, 2) + 12; pinta(Q, q, _s20(), frente=.3)
    if b <= q < b + 26: SPR(Q, q, (6.95, .2, 2.2), lambda c: kilau(c, q / 30.), sombra=0, vol=False, frente=1.)
@uma
def _s21():
    q0, q1 = Q01(21); b = q0 + 42; return [diam(21, 'penjual', (6.55, -.35, .05), {q0: dict(r=-20, E=(-.50, .30), D=(.58, -.34)), b: dict(r=52, E=(-.72, .05), D=(.58, -.34))}, 'feliz', frente=nampan('D'), olhar=[(q0, (3.0, -2.5, 1.2)), (b, (7.6, 3.4, 1.4))], sem=8), diam(21, 'ibu', (7.1, 3.0, .05), {q0: dict(r=-20, **PERUT), b: dict(ANGKAT)}, 'feliz', olhar=[(q0, (6.5, -.3, 1.5))], sem=2), diam(21, 'pakrt', (7.15, 4.5, .05), {q0: dict(r=-20, E=(-.34, .46), D=(.34, .46))}, 'feliz', olhar=[(q0, (6.5, -.3, 1.5))], sem=3),
        diam(21, 'warga_merah', (4.6, -.75, .07), {q0: dict(r=80, **ANGKAT), b: dict(r=80, E=(-.34, .46), D=(.62, -.20))}, 'feliz', olhar=[(q0, (6.5, -.3, 1.5))], sem=4), diam(21, 'anak', (3.5, -.8, .07), {q0: dict(r=70, **PERUT)}, 'feliz', olhar=[(q0, (6.5, -.3, 1.5))], sem=5)]
def shot21(Q, q): pinta(Q, q, _s21(), frente=.5)
# ------------------------------------------------------------ babak 6
@uma
def _s22():
    q0, q1 = Q01(22); b = Q01(22)[0] + 48; f = lambda y: (lambda q: (5.7 + .85 * min(1, max(0, q - b + 6) / 10), y, .10))
    return [diam(22, 'penyewa1', f(6.45), {q0: dict(SANTAI, r=90), b + 4: dict(ANGKAT, r=45, fr=-14, inc=-8, ramp=4)}, [(q0, 'sorri'), (b + 4, 'susto')], olhar=[(q0, None), (b + 2, (6.6, 10.9, 1.5))], anda=False, sem=1, treme=.3), diam(22, 'penyewa2', f(10.95), {q0: dict(SANTAI, r=90), b + 4: dict(ANGKAT, r=20, fr=-14, inc=8, ramp=4)}, [(q0, 'sorri'), (b + 4, 'susto')], olhar=[(q0, None), (b + 2, (6.6, 6.4, 1.5))], anda=False, sem=2, treme=.3)]
def shot22(Q, q):
    b = Q01(22)[0] + 48
    if q > b - 5: pinta(Q, q, _s22(), frente=.5)
    if q > b + 5: [SPR(Q, q, (6.6, y, 2.5), lambda c: tanda(c, '!', '#FF5A4A'), sombra=0, vol=False, frente=1.2) for y in (6.45, 10.95)]
@uma
def _s23():
    q0, q1 = Q01(23); m = 1760; return [diam(23, 'penyewa1', lambda q: (6.95, .1 - (q - m) * .028, .05), {q0: dict(SANTAI)}, 'feliz', sem=1), diam(23, 'penyewa2', lambda q: (6.95, 9.3 - (q - m) * .028, .05), {q0: dict(SANTAI), m - 10: dict(D=(.62, -.55)), m + 12: dict(SANTAI)}, 'feliz', sem=2), diam(23, 'kamu', (9.4, 10.0, .05), {q0: dict(r=-10, E=(-.34, .46), D=(.34, .46)), m: dict(D=(.34, -.42), cab=8)}, 'sorri', olhar=[(q0, (6.9, 6.5, 1.2))], sem=3)]
def shot23(Q, q): q > Q01(23)[0] + 16 and pinta(Q, q, _s23())
@uma
def _s24(): q0, q1 = Q01(24); return [diam(24, 'kamu', (6.72, 7.13, .05), {q0: dict(ag=1., r=23, E=(.04, .46, -.34), D=(.14, .46, -.20), fr=6), W(24, 2) + 6: dict(r=27, fr=-6, cab=8)}, [(q0, 'foco'), (W(24, 2) + 6, 'esperto')], pes='sentado', frente=buku('E'), olhar=[(q0, (7.4, 6.2, .8)), (W(24, 2) + 6, KAM(24))], sem=3)]
def shot24(Q, q):
    k = halus2(q, W(24, 2) + 2, 8) * (1 - .7 * halus2(q, W(24, 2) + 30, 8)); SPR(Q, q, (5.99, 8.1, 1.10), lambda c: (c.skew(0, -.38), c.scale(.62, .92), tirai(c, k)), (-.8, .8, -1.5, .4), sombra=0, vol=False, frente=.4)
    if q > Q01(24)[0] + 14: pinta(Q, q, _s24(), frente=.3)
def halus2(q, a, d): t = min(max((q - a) / d, 0), 1); return t * t * (3 - 2 * t)
# ------------------------------------------------------------ babak 7
@uma
def _s25(): q0, q1 = Q01(25); return [diam(25, 'kamu', (8.75, 2.9, .12), {q0: dict(r=-70, E=(-.44, .7), D=(.44, .7)), q0 + 12: dict(r=10, fr=10, E=(-.95, .10), D=(.34, .46))}, 'feliz', olhar=[(q0, lambda q: (7.0, 3.0, 1.2)), (q0 + 12, KAM(25))], sem=3), lewat(25, 'ibu', 7.2, 2.3, .8, 'feliz', sem=1, frente=tas('D'), K={q0: dict(E=(-.44, .92), D=(.50, .80))}), lewat(25, 'pakrt', 6.7, 4.0, .8, 'feliz', sem=2), lewat(25, 'anak', 7.2, 5.4, .9, 'feliz', sem=4), lewat(25, 'warga_tua', 6.8, .4, .8, 'sorri', sem=5)]
def shot25(Q, q): pinta(Q, q, _s25())
@uma
def _s26():
    q0, q1 = Q01(26); K = {q0: dict(r=0, E=(-.70, -.30), D=(.70, -.30))}
    for j in range(9): K[q0 + 16 + j * 8] = dict(E=(-.62, -.60) if j % 2 else (-.34, -.34), D=(.62, -.60) if j % 2 else (.34, -.34), inc=5 * (-1) ** j, ramp=6)
    return [diam(26, 'kamu', (10.6, 4.35, .12), K, 'grita', olhar=[(q0, (10.8, .5, .8))], sem=3), diam(26, 'warga_hijau', (7.2, 3.1, .05), {q0: dict(r=60, E=(-.34, .46), D=(.34, .46))}, 'duvida', olhar=[(q0, (10.8, 1.5, .8))], sem=4), lewat(26, 'mbak', 6.8, 7.0, .8, sem=6)]
def shot26(Q, q): pinta(Q, q, _s26())
@uma
def _s27():
    q0 = Q01(27)[0]; z2 = lambda P: lambda q: (*P[:2], P[2] + 8 * max(0, 1 - ((q - q0 - 34) / 10) ** 2) * (q < q0 + 44))
    return [[diam(27, 'ibu', (12.7, 7.15, .08), {q0: dict(ag=1., fr=-14, E=(-.70, .0), D=(.70, .0))}, 'feliz', pes='sentado', sem=1), diam(27, 'warga_tua', (10.2, 7.5, .15), {q0: dict(ag=1., r=-20, E=(-.10, .34, -.30), D=(-.04, .36, .25))}, 'feliz', pes='sentado', frente=sendok('D'), sem=2), diam(27, 'kamu', (12.6, 10.7, .15), {q0: dict(r=10, E=(-.50, .30), D=(.62, -.50))}, 'feliz', sem=3)],
            [diam(27, 'mbak', z2((9.3, 6.9, 3.63)), {q0: dict(ag=1., r=10, E=(-.70, -.60), D=(.70, -.60), fr=-10)}, 'orgulho', pes='sentado', sem=4), diam(27, 'anak', z2((13.9, 7.2, 3.63)), {q0: dict(ANGKAT, ag=.5, r=10)}, 'feliz', sem=5), diam(27, 'kamu', z2((10.4, 10.2, 3.52)), {q0: dict(r=5, E=(-.66, -.72), D=(.66, -.72), inc=7, fr=-8)}, 'orgulho', sem=6)]]
def shot27(Q, q):
    a, b = _s27(); k = q - Q01(27)[0]
    if 18 < k < 40: pinta(Q, q, a, frente=.3)
    if 34 <= k < 74: pinta(Q, q, b, frente=3.)
def shot28(Q, q):
    if q > Q01(28)[0] + 8: SPR(Q, q, (12.1, 12.75, .08), lambda c: kucing_tidur(c, q / 30.), (-.8, .8, -.9, .2), chao=.08, frente=3., mat=MatTela(q, (12.1, 12.75, .08), .95)); SPR(Q, q, (11.9, 12.75, .7), lambda c: zzz(c, q / 30.), (-.6, 1.2, -1.7, .3), sombra=0, vol=False, frente=3., mat=MatTela(q, (11.9, 12.75, .7), .8))
# ------------------------------------------------------------ babak 8: Kamu makan, dilihat dari gang lewat dinding yang ditembus
MAKAN = (9.68, 7.6, .16)
def _kamu_makan(n, K, wajah, **k): return diam(n, 'kamu', MAKAN, K, wajah, pes='sentado', frente=k.pop('frente', sendok('D')), sem=3, **k)
@uma
def _s29():
    q0, q1 = Q01(29); K = {q0: dict(ag=1., r=-78, E=(.0, .46, -.42), D=(.10, .46, -.20))}; K.update({q0 + 14 + j * 14: dict(D=(-.06, .40, .25) if j % 2 == 0 else (.14, .46, -.34)) for j in range(4)})
    return [_kamu_makan(29, K, 'feliz'), lewat(29, 'pakrt', 7.1, 6.6, .55, 'uau', olhar=[(q0, (10., 7.5, 1.3))], sem=1), lewat(29, 'mbak', 7.1, 9.3, .6, 'feliz', olhar=[(q0 + 10, (10., 7.5, 1.3))], sem=2), lewat(29, 'warga_hijau', 6.9, 4.3, .55, 'sorri', olhar=[(q0, (10., 7.5, 1.3))], sem=4), lewat(29, 'anak', 7.0, 2.3, .7, sem=5)]
def shot29(Q, q): _makanan(Q, q); pinta(Q, q, _s29())
def _makanan(Q, q, dingin=False): SPR(Q, q, (9.10, 7.6, .94), lambda c: piring(c), (-.5, .5, -.5, .3), sombra=0, frente=.5); dingin or uap(Q, q, (9.10, 7.6, 1.1), U=.5)
@uma
def _s30():
    q0, q1 = Q01(30); K = {q0: dict(ag=1., r=-78, E=(.0, .46, -.42), D=(-.02, .46, .18)), **{W(30, 2) + j * 11: dict(fr=16 if j % 2 == 0 else -2, cab=0, ramp=5) for j in range(6)}}
    A = [_kamu_makan(30, K, 'medo', olhar=[(q0, lambda q: (7.1, 7.3, 1.3))])]; b = W(30, 2)
    for i, (nama, y) in enumerate((('pakrt', 7.35), ('ibu', 5.7), ('warga_biru', 9.1), ('warga_tua', 4.2))): A.append(diam(30, nama, lambda q, y=y: (6.9, y + (q - b - 40) * .006, .05), {q0: dict(r=70), b + i * 9: dict(r=78, fr=34, E=(-.44, .8), D=(.20, .42, -.10), ramp=6), b + i * 9 + 14: dict(fr=6), b + i * 9 + 26: dict(fr=32)}, 'feliz', anda=False, olhar=[(q0, (10., 7.5, 1.2))], sem=i))
    return A
def shot30(Q, q): _makanan(Q, q); pinta(Q, q, _s30())
@uma
def _s31():
    q0, q1 = Q01(31); A = [_kamu_makan(31, {q0: dict(ag=1., r=-70, E=(-.02, .40, .05), D=(.30, .46, -.30), fr=16, cab=14)}, 'cansado', olhar=[(q0, (7.0, 7.5, 1.0))])]
    return A + [diam(31, 'warga_merah', lambda q: (6.9, 3.6 + (q - q0) * .012, .05), {q0: dict(r=78, D=(.62, -.55)), **LAMBAI(q0 + 6, q1)}, 'feliz', anda=False, olhar=[(q0, (10., 7.5, 1.2))], sem=1), diam(31, 'mbak', lambda q: (6.9, 8.9 + (q - q0) * .012, .05), {q0: dict(r=78, fr=28, E=(-.44, .8), D=(.20, .42, -.10))}, 'feliz', anda=False, olhar=[(q0, (10., 7.5, 1.2))], sem=2)]
def shot31(Q, q):
    _makanan(Q, q, True); SPR(Q, q, (8.85, 8.0, .92), lambda c: kucing_duduk(c, q / 30., lihat=.9), (-.8, .9, -1.6, .15), chao=.92, frente=.3); pinta(Q, q, _s31()); SPR(Q, q, (9.2, 9.6, 2.6), lambda c: jam(c, (q - Q01(31)[0]) / 14.), (-.8, .8, -.8, .8), U=1.15, sombra=0, vol=False, frente=4.)
@uma
def _s32():
    q0, q1 = Q01(32); b = W(32, 2); K = {q0: dict(r=86, E=(-.44, .8), D=(.44, .8)), b + 12: dict(r=86, fr=-12, E=(-.34, .10, .72), D=(.34, .10, .72), ramp=6)}
    return [_kamu_makan(32, {q0: dict(ag=1., r=-78, E=(.0, .46, -.42), D=(.10, .46, -.20)), b + 10: dict(E=(-.34, .10), D=(.34, .10), fr=-10)}, [(q0, 'duvida'), (b + 10, 'orgulho')], olhar=[(q0, (8., 7.5, 2.0))]), diam(32, 'pakrt', lambda q: (7.45, 7.5, .05 + .22 * abs(math.sin(max(0, q - b - 16) * .25))), K, [(q0, 'feliz'), (b + 12, 'confuso')], anda=False, olhar=[(q0, (8., 7.5, 2.4))], sem=1),
            diam(32, 'anak', lambda q: (7.35, 6.3, .05 + .5 * abs(math.sin(max(0, q - b - 10) * .22))), K, [(q0, 'feliz'), (b + 12, 'bico')], anda=False, olhar=[(q0, (8., 7.5, 2.4))], sem=2), diam(32, 'warga_biru', (7.35, 8.9, .05), {q0: dict(r=86), b + 12: dict(r=60, E=(-.78, .02, .02), D=(.78, .02, .02), cab=12)}, 'duvida', anda=False, sem=4)]
def shot32(Q, q): _makanan(Q, q); pinta(Q, q, _s32())
@uma
def _s33():
    q0, q1 = Q01(33); K = {q0: dict(ag=1., r=-70, E=(.0, .46, -.42), D=(.10, .46, -.20)), **{q0 + 12 + j * 11: dict(D=(-.06, .40, .25) if j % 2 == 0 else (.14, .46, -.34), fr=8 if j % 2 else -4) for j in range(5)}}
    return [_kamu_makan(33, K, 'feliz'), lewat(33, 'pakrt', 7.3, 7.0, .35, 'feliz', K={q0: dict(E=(-.44, .9), D=(.34, .0, 1.05)), **{W(33, 2) - 6 + j * 7: dict(D=(.16, .0, 1.08) if j % 2 else (.56, .0, .98)) for j in range(6)}}, sem=1), lewat(33, 'ibu', 7.1, 4.9, .7, 'feliz', sem=2, frente=tas('D')), lewat(33, 'anak', 6.8, 3.0, .8, 'feliz', sem=5), lewat(33, 'warga_hijau', 6.9, 10.4, .7, 'sorri', sem=6)]
def shot33(Q, q): _makanan(Q, q); pinta(Q, q, _s33())
# ------------------------------------------------------------ babak 9
@uma
def _s34(): q0, q1 = Q01(34); return [diam(34, 'kamu', (7.78, 6.75, 3.5), {q0: dict(r=-70, E=(-.34, .46), D=(.44, .7)), q0 + 14: dict(r=-62, E=(.05, .34, -.42), D=(.02, .34, .05), cab=10)}, [(q0, 'sorri'), (q0 + 14, 'duvida')], olhar=[(q0, (3., 9.5, 3.5))], anda=False, sem=3), lewat(34, 'mbak', 6.9, 2.0, .8, sem=1), lewat(34, 'warga_biru', 7.0, 11.6, -.8, sem=2)]
def shot34(Q, q): K_, *A = _s34(); pinta(Q, q, A); pinta(Q, q, [K_], frente=.6); q > Q01(34)[0] + 18 and SPR(Q, q, (7.78, 6.75, 5.75), lambda c: tanda(c, '?'), sombra=0, vol=False, frente=1.)
@uma
def _s35():
    q0, q1 = Q01(35); J = (7., 7.2, 2.8); b = W(35) + 26; A = [diam(35, 'kamu', lambda q: (8.25 - .30 * halus2(q, q0 + 8, 14), 7.2, 3.5), {q0: dict(r=-60, **SANTAI), b - 8: dict(r=-25, E=(-.90, .10, .0), D=(.50, .30)), b + 44: dict(r=-10, E=(-.95, -.10), D=(.95, -.10))}, [(q0, 'esperto'), (b + 44, 'feliz')], olhar=[(q0, J)], anda=False, sem=3)]
    for i, (nama, x, y) in enumerate((('ibu', 7.35, .9), ('warga_tua', 6.7, 9.9), ('anak', 7.5, -.5), ('mbak', 7.1, 11.6))): A.append(diam(35, nama, lambda q, x=x, y=y: (x, y + min(0, q - b) * .02, .05), {q0: dict(SANTAI, r=180), b + i * 3: dict(r=168 if i % 2 == 0 else 8, fr=-16, E=(-.50, .34) if i % 2 else (-.60, -.30), D=(.50, .34) if i % 2 else (.60, -.30))}, 'uau', olhar=[(q0, None), (b, J)], sem=i))
    return A
def shot35(Q, q): K_, *A = _s35(); pinta(Q, q, A); pinta(Q, q, [K_], frente=.6)
@uma
def _s36():
    q0, q1 = Q01(36); b = q0 + 26; return [diam(36, 'warga_merah', lambda q: (7.2, 8.2 - min(q - q0, 40) * .05, .05), {q0: dict(SANTAI), b - 8: dict(r=10, fr=52, ag=.35, E=(-.30, .12, .30), D=(.30, .12, .30), cab=-16, ramp=5)}, [(q0, 'feliz'), (b - 8, 'medo')], anda=False, olhar=[(q0, KAM(36))], U=.86, sem=1), diam(36, 'ibu', (9.3, 3.4, .05), {q0: dict(r=-120, E=(-.16, .02, .40), D=(.5, .8))}, 'uau', olhar=[(q0, (6.8, 6.5, 1.6))], sem=2), diam(36, 'anak', (8.55, 2.9, .05), {q0: dict(r=-70, E=(-.90, .20, .10), D=(.10, .40, -.05))}, 'feliz', olhar=[(q0, (6.8, 6.5, 1.6))], sem=4), diam(36, 'kamu', (6.98, 6.95, 2.4), {q0: dict(r=0, E=(-.50, .10), D=(.50, .10), fr=24)}, 'medo', olhar=[(q0, (6.8, 5.8, 1.0))], sem=5)]
def shot36(Q, q): pinta(Q, q, _s36())
# ------------------------------------------------------------ babak 10
@uma
def _s38():
    q0, q1 = Q01(38); b = q0 + 30; return [diam(38, 'balon', (6.9, 10.4, .05), {q0: dict(r=0, E=(-.34, .46), D=(.62, -.10)), b: dict(r=-12, E=(-.34, .46), D=(.62, -.10), inc=-10, cab=-12, fr=10)}, dict(o='lido', b='linha', s=(.02, 10, -.04, 0)), frente=seikat(12), olhar=[(q0, (7., 7., 4.))], box=(-2.2, 2.2, -5.2, 1.7), sem=3), diam(38, 'kamu', lambda q: (7.0, 6.95, 2.4 + 1.8 * halus2(q, q0 + 8, 24)), {q0: dict(r=0, **ANGKAT, ag=.2), b + 6: dict(E=(-.34, .46), D=(.34, .46), ag=0)}, [(q0, 'susto'), (b + 6, 'orgulho')], olhar=[(q0, KAM(38))], sem=5), diam(38, 'ibu', (9.3, 3.55, .05), {q0: dict(r=-50, E=(-.16, .02, .40), D=(.5, .8))}, 'uau', olhar=[(q0, (7., 7., 3.5))], sem=7)]
def shot38(Q, q): a, k, *A = _s38(); pinta(Q, q, [a] + A); pinta(Q, q, [k], frente=.5)
@uma
def _s39():
    q0, q1 = Q01(39); m = 3060; A = [diam(39, 'balon', (9.0, 3.2, .05), {q0: dict(r=-15, E=(-.62, -.42), D=(.62, .0)), m - 20: dict(E=(-.74, -.34), D=(.62, .0))}, 'feliz', frente=gabung(seikat(1, tinggi=.7), jempol('E')), box=(-2.2, 2.2, -5.2, 1.7), olhar=[(q0, KAM(39))], sem=3), diam(39, 'anak', lambda q: (7.1, -2.3 - (q - m) * .018, 0), {q0: dict(D=(.50, -.10))}, 'feliz', frente=seikat(3, tinggi=.8), box=(-2.2, 2.2, -5.2, 1.7), sem=4)]
    for i, (nama, x, y, w) in enumerate((('warga_hijau', 6.9, 3.2, '#E8382E'), ('warga_biru', 6.9, 5.5, '#FFC928'), ('pakrt', 6.9, 8.0, '#2E8FE0'))): A.append(diam(39, nama, lambda q, x=x, y=y: (x, y - (q - m) * .022, .05), {q0: dict(E=(-.44, .8), D=(.30, .36, -.35))}, 'feliz', frente=umbul(w, L=1.9), box=(-2.2, 2.2, -5.2, 1.7), sem=10 + i))
    return A + [diam(39, 'kamu', (7.0, 6.95, 4.2), {q0: dict(ANGKAT)}, 'feliz', olhar=[(q0, (7., 2., 1.))], sem=5)]
def shot39(Q, q): *A, k = _s39(); pinta(Q, q, A); pinta(Q, q, [k], frente=.5)
@uma
def _s40(): q0, q1 = Q01(40); return [diam(40, 'kamu', lambda q: (8.2 - .9 * halus2(q, q0 + 30, 40), 7.25, 4.2 if q > q0 + 34 else 4.2), {q0: dict(r=-60, E=(-.44, .7), D=(.80, .05, .0)), q0 + 50: dict(r=-30, E=(-.74, .20, -.40), D=(.74, .20, -.40), cab=10)}, [(q0, 'feliz'), (q0 + 50, 'duvida')], olhar=[(q0, (4.5, 7.2, 3.8))], anda=False, sem=3)]
def shot40(Q, q):
    q0 = Q01(40)[0]; u = min(1, max(0, q - q0 - 8) / 66); x = 7.9 - 4.3 * u; z = 4.22 if x > 5.9 else max(3.53, 4.22 - (5.9 - x) * .6); SPR(Q, q, (x, 7.25, z), lambda c: kucing(c, q / 30., -1), (-1.1, 1.1, -1.5, .15), chao=z, frente=1.2); pinta(Q, q, _s40(), frente=.8)
@uma
def _s41(): q0, q1 = Q01(41); b = W(41) + 30; return [diam(41, 'kamu', (1.35, 5.45, 3.5), {q0: dict(r=-25, E=(-.44, .7), D=(.44, .7)), b: dict(r=-30, fr=12, E=(-.28, .44, -.40), D=(.28, .44, -.30))}, 'feliz', olhar=[(q0, (1.7, -1.6, 1.))], sem=3), diam(41, 'penjual', (-.38, 1.75, .0), {q0: dict(r=180, **ANGKAT, fr=-16)}, 'feliz', olhar=[(q0, (1.7, 5.5, 5.))], sem=8)]
def shot41(Q, q):
    b = W(41) + 30; k, p = _s41(); pinta(Q, q, [p]); pinta(Q, q, [k], frente=.6)
    if q < b: return
    A, B_ = np.array((1.2, 5.12, 4.55)), np.array((-.38, 1.7, 2.15)); u = .08 + .62 * halus2(q, b, 44); T = lambda u: A + (B_ - A) * u - np.array((0, 0, 1)) * .5 * math.sin(math.pi * u) * .0; P = T(u); a, c_, d = (proj(q, v)[0] for v in (A, P, B_))
    def tali(c): c.drawPath(cur([tuple(a), tuple(c_), tuple(d)], False, .4), S(9, '#1A1420')); c.drawPath(cur([tuple(a), tuple(c_), tuple(d)], False, .4), S(4.5, '#F4E2B8'))
    Q.pinta(tali); SPR(Q, q, tuple(P - np.array((0, 0, .38))), lambda c: keranjang(c), (-.6, .6, -.9, .3), U=1.5, sombra=0, frente=6.)
# ------------------------------------------------------------ babak 11: malam
@uma
def _s42():
    q0, q1 = Q01(42); w = W(42, 2); A = [diam(42, 'anak', lambda q, i=i: (6.65 + .45 * (i % 2), min(1.5, -3.2 + (q - q0) * .04) + max(0, q - w - 2) * .20 - i * 1.15, 0), {q0: dict(SANTAI), w + i * 3: dict(ANGKAT)}, 'feliz', sem=i) for i in range(3)]
    return A + [diam(42, 'kamu', (7.0, 7.05, 4.2), {q0: dict(E=(-.44, -.30), D=(.62, -.50))}, 'feliz', sem=7, olhar=[(q0, (7., 2., 1.))])]
def shot42(Q, q): *A, k = _s42(); pinta(Q, q, A); pinta(Q, q, [k], frente=1.)
def _atap(n): q0 = Q01(n)[0]; return diam(n, 'kamu', (2.70, 9.28, 3.55), {q0: dict(ag=1., r=6, E=(-.52, -.40), D=(.52, -.40), fr=-14)}, 'feliz', pes='sentado', sem=12)
@uma
def _s43(): q0, q1 = Q01(43); return [lewat(43, n, x, y, v, 'feliz', sem=i) for i, (n, x, y, v) in enumerate((('warga_biru', 7.1, .6, .8), ('mbak', 6.7, 2.4, -.8), ('warga_hijau', 7.2, -2.4, .8), ('warga_merah', 7.0, 16.0, -.7)))] + [diam(43, 'ibu', (3.2, -1.0, .07), {q0: dict(r=170, **PERUT)}, 'feliz', sem=7), diam(43, 'penjual', (2.9, .75, .12), {q0: dict(E=(-.50, .30), D=(.58, -.34))}, 'feliz', frente=nampan('D'), sem=8), *_makan(43), _atap(43)]
def _kucing_atap(Q, q): SPR(Q, q, (3.95, 9.28, 4.05), lambda c: kucing_duduk(c, q / 30.), (-.8, .9, -1.6, .15), chao=4.05, frente=1.9)
def _uap_soto(Q, q): uap(Q, q, (2.05, -1.0, 2.5)); uap(Q, q, (6.35, 2.6, 2.7), 3)
def shot43(Q, q): *A, k = _s43(); _kucing_atap(Q, q); pinta(Q, q, A); pinta(Q, q, [k], frente=1.9); _uap_soto(Q, q); uap(Q, q, (.72, 3.0, 2.4), 5)
@uma
def _s44():
    q0, q1 = Q01(44); K = {q0: dict(ag=1., r=35, E=(-.10, .34, -.20), D=(.10, .40, .10)), **{q0 + 10 + j * 12: dict(D=(-.04, .36, .28) if j % 2 == 0 else (.20, .42, -.20)) for j in range(7)}}
    return [lewat(44, n, x, y, v, 'feliz', sem=i) for i, (n, x, y, v) in enumerate((('ibu', 7.2, .6, .8), ('pakrt', 6.8, 2.9, .9), ('warga_biru', 7.1, 4.9, .8), ('warga_tua', 6.65, 9.2, .8), ('mbak', 7.2, 14.4, .8), ('warga_merah', 6.7, 17.2, .8), ('anak', 7.2, 20.2, 1.), ('warga_hijau', 6.6, -5.9, .8)))] + [diam(44, 'calon', (.66, -.86, .02), K, 'feliz', pes='sentado', frente=sendok('D', False), sem=11), _atap(44)]
def shot44(Q, q): *A, c_, k = _s44(); _kucing_atap(Q, q); pinta(Q, q, A); pinta(Q, q, [c_], frente=1.); pinta(Q, q, [k], frente=1.9); _uap_soto(Q, q)
ISI = {n: globals()[f'shot{n}'] for n in range(1, 46)}
# ------------------------------------------------------------ label & subtitle
WARNA = dict(merah=('#E23B34', '#FFFFFF'), hijau=('#1F9650', '#FFFFFF'), kuning=('#FFC928', '#2A2230'), biru=('#1E74E0', '#FFFFFF'), putih=('#FFFFFF', '#2A2230'))
@uma
def huruf(t): return skia.Font(skia.Typeface.MakeFromFile(plano.H + '/font/PlusJakartaSans-800.ttf'), t)
def kotak_teks(c, s, x, y, t, lat, fg, px=.55, py=.36, bayang=True):
    f = huruf(t); w = f.measureText(s); r = skia.Rect.MakeLTRB(x - px * t, y - t * .72 - py * t, x + w + px * t, y + py * t)
    if bayang: p = F('#1A1420', .38); p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 9)); c.drawRoundRect(r.makeOffset(0, 7), t * .32, t * .32, p)
    c.drawRoundRect(r, t * .32, t * .32, F(lat)); c.drawString(s, x, y, f, F(fg)); return w
def label(Q, s, k):
    lat, fg = WARNA[s['warna']]; t = 54
    while huruf(t).measureText(s['label']) > 760: t -= 1
    w = huruf(t).measureText(s['label']); z = salta(k, .35, .32, .55)
    def g(c): c.save(); c.translate(540, 300); c.scale(z, z); kotak_teks(c, s['label'], -w / 2, t * .36, t, lat, fg); c.restore()
    Q.pinta(g, alfa=min(1, (k + 1) / 4))
def subtitle(Q, s):
    """kalimat narasi, dua baris, tiga bila kalimatnya panjang; kata di antara *bintang* masuk kotak warna label"""
    t = 58; f = huruf(t); sp = f.measureText(' ') * 1.05; W = []
    for i, b in enumerate(s['narasi'].split('*')): W += ([(b.strip(), 1)] if i % 2 else [(w, 0) for w in b.split()])
    for i in range(len(W) - 1, -1, -1):      # tanda kutip ikut kata di dalam kotak
        if W[i][0] == "'": j = i + 1 if i + 1 < len(W) and W[i + 1][1] else i - 1; W[j] = (("'" + W[j][0]) if j > i else (W[j][0] + "'"), W[j][1]); W.pop(i)
    lebar = lambda L: sum(f.measureText(w) + (t * .44 if k else 0) for w, k in L) + sp * (len(L) - 1)
    L = [W]
    if lebar(W) > 800: n = min(range(1, len(W)), key=lambda i: max(lebar(W[:i]), lebar(W[i:]))); L = [W[:n], W[n:]]
    if max(map(lebar, L)) > 940: i, j = min(((i, j) for i in range(1, len(W) - 1) for j in range(i + 1, len(W))), key=lambda p: max(lebar(W[:p[0]]), lebar(W[p[0]:p[1]]), lebar(W[p[1]:]))); L = [W[:i], W[i:j], W[j:]]
    lat, fg = WARNA['kuning' if s['warna'] == 'putih' else s['warna']]
    def g(c):
        for j, l in enumerate(L):
            x = 540 - lebar(l) / 2; y = 1500 - (len(L) - 1 - j) * 84
            for w, k in l:
                if k: m = w.rstrip('.,?!'); x += t * .22; n = kotak_teks(c, w, x, y, t, lat, fg, .22, .20, False); x += n + t * .22 + sp
                else: c.drawString(w, x, y, f, S(13, '#1A1420')); c.drawString(w, x, y, f, F('#FFFFFF')); x += f.measureText(w) + sp
    Q.pinta(g)
TANYA = ('Kalau kamu, gangnya', 'ditutup atau dimanfaatkan?'); Q_TANYA = plano.SHOT[44]['q'][0] + 84      # sesudah narasi selesai
def pertanyaan(Q, k):
    """teks akhir di layar: kartu kuning di bawah label, supaya papan harga dan calon pembeli tetap terlihat"""
    t = 62; f = huruf(t); z = salta(k, .35, .32, .55)
    def g(c):
        c.save(); c.translate(540, 480); c.scale(z, z); w = max(f.measureText(s) for s in TANYA) / 2 + 44; r = skia.Rect.MakeLTRB(-w, -104, w, 104); p = F('#1A1420', .45); p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle, 10)); c.drawRoundRect(r.makeOffset(0, 8), 26, 26, p); c.drawRoundRect(r, 26, 26, F('#FFC928'))
        for i, s in enumerate(TANYA): c.drawString(s, -f.measureText(s) / 2, -18 + i * 82, f, F('#2A2230'))
        c.restore()
    Q.pinta(g, alfa=min(1, (k + 1) / 4))
def film(Q, q):
    s = plano.shot_di(q); k = q - s['q'][0]; ISI.get(s['n'], lambda Q, q: None)(Q, q); label(Q, s, k)
    pertanyaan(Q, q - Q_TANYA) if q >= Q_TANYA else subtitle(Q, s)
for _n in plano.CLIPES: globals()[_n] = film
