# cena2d.py : pemain 2D per shot, label atas, dan subtitle bawah. Satu klip G, isi dipilih menurut frame.
from ajuda import *
from ator import sprite, pinta, proj, CARA
from ator25 import Ator2 as Ator
from pemain import *
import plano, elenco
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
ISI = {1: shot1}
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
    for i, b in enumerate(s['narasi'].split('*')): W += [(w, i % 2) for w in b.split()]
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
def G(Q, q):
    s = plano.shot_di(q); k = q - s['q'][0]; ISI.get(s['n'], lambda Q, q: None)(Q, q); label(Q, s, k); subtitle(Q, s)
