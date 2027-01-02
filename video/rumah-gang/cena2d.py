# cena2d.py : pemain 2D per shot, label atas, dan subtitle bawah. Satu klip G, isi dipilih menurut frame.
from ajuda import *
from ator import sprite, pinta, proj, CARA
from ator25 import Ator2 as Ator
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
    q0, q1 = plano.SHOT[36]['q']; m = q0 + 88; f = lambda q: (6.82, 2.3 - (q - m) * .030, 0.); ke = [(q0, lambda q: (7.0, 2.3 - (q - m) * .030, 2.0))]
    return [Ator('balon', f, {q0: dict(E=(-.44, .92), D=(1.02, .05, .12), r=0)}, [(q0, dict(o='lido', b='linha', s=(0, 0)))], q0, q1, U=U_, sem=3, tras=tali_balon, olhar=[(q0, lambda q: plano.SHOT[36]['cam'])], box=(-2.2, 2.2, -4.6, 1.7)),
            Ator('kamu', [(q0, (6.98, 6.95, 2.4))], {q0: dict(E=(-.44, .92), D=(.44, -.42), fr=24, cab=10, r=-6)}, [(q0, 'medo')], q0, q1, U=U_, sem=5, olhar=ke),
            Ator('anak', [(q0, (9.75, 3.6))], {q0: dict(E=(-.56, -.78), D=(.56, -.78), ag=.25, r=-40)}, [(q0, 'susto')], q0, q1, U=.60, sem=6, olhar=ke, treme=.3),
            Ator('ibu', [(q0, (8.75, 1.5))], {q0: dict(E=(-.16, .02, .40), D=(.50, .80), r=-60, inc=-8)}, [(q0, 'uau')], q0, q1, U=U_, sem=7, olhar=ke, frente=tas('D'))]
def shot37(Q, q):
    k = q - plano.SHOT[36]['q'][0]; pinta(Q, q, _s37())
    for i, (x, z, d) in enumerate(((6.45, 1.75, 70), (7.55, 1.55, 78), (7.0, 1.95, 84))):
        u = (k - d) / 22.
        if 0 <= u < 1: sprite(Q, q, (x, 6.2, z), .74, lambda c, i=i, u=u: letus(c, WARNA_BALON[(i * 2) % 7], u, i + 1), (-1.4, 1.4, -1.4, 1.4), sombra=0, vol=False, alfa=min(1, (1 - u) * 3), frente=.6)
    for i in range(16):
        r = np.random.default_rng(i); d = 40 + i * 3; h = max(.06, 2.1 - max(0, k - d) * r.uniform(.03, .05)) if k >= d else None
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
ISI = {1: shot1, 12: shot12, 37: shot37, 45: shot45}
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
    """kalimat narasi, maksimal dua baris; kata di antara *bintang* masuk kotak warna label"""
    t = 58; f = huruf(t); sp = f.measureText(' ') * 1.05; W = []
    for i, b in enumerate(s['narasi'].split('*')): W += ([(b.strip(), 1)] if i % 2 else [(w, 0) for w in b.split()])
    lebar = lambda L: sum(f.measureText(w) + (t * .44 if k else 0) for w, k in L) + sp * (len(L) - 1)
    L = [W]
    if lebar(W) > 800: n = min(range(1, len(W)), key=lambda i: max(lebar(W[:i]), lebar(W[i:]))); L = [W[:n], W[n:]]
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
