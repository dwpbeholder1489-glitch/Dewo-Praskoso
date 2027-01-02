# mundo.py : kampung mini dan bangunan "Rumah yang Dibelah Gang". Satuan meter, sesuai tabel ukuran dokumen:
# x kiri ke kanan (0..15), y jalan ke belakang (0..14), z ke atas. Jalan di y < 0.
# Tiap bagian bangunan punya induk sendiri (GRUP) supaya nanti bisa jatuh, terangkat, atau hilang per shot.
from contextlib import contextmanager
from kit import *
import verde as VD, plano, alam as AL
from refina import chao4
def rg(s): return np.random.default_rng(s)
GRUP = {}; B_KACA = [None]
@contextmanager
def grup(nama):
    """semua benda yang dibuat di dalam blok ini menjadi anak satu induk"""
    lama = set(bpy.data.objects); v = vazio('grup_' + nama); GRUP[nama] = v; yield v
    for o in set(bpy.data.objects) - lama - {v}:
        if o.parent is None: o.parent = v

# ------------------------------------------------------------ bahan
M = lambda n, c, **k: mat(n, c, **dict(dict(rug=.85), **k))
def bahan():
    return dict(
        putih=M('tembok_putih', '#F6F1E6'), krem=M('tembok_krem', '#F3DDB0'), toska=M('tembok_toska', '#7CC0B0'), biru=M('tembok_biru', '#8DB8DC'),
        abu=M('beton', '#B9B6B0'), gelap=M('aspal', '#6A6E7A'), hitam=M('hitam', '#33343E', rug=.5), kaca=M('kaca', '#6FA6C8', rug=.12, esp=.8), lampu=M('kaca_hangat', '#FFD890', emi=.25),
        kayu=mtex('kayu', 'tabuado9', (.9, .9), alt='tabuado9_alt', rug=.75, tinta='#E0B080', cor_mul=1.25), deck=mtex('deck', 'tabuado9', (.8, .8), alt='tabuado9_alt', rug=.8, tinta='#F0C090', cor_mul=1.35),
        paving=mtex('paving_gang', 'paver', (.55, .55), rug=.9, tinta='#FFE6C4', cor_mul=1.45), parkir=mtex('paving_parkir', 'paver', (.5, .5), rug=.9, tinta='#C9CCD2', cor_mul=1.0),
        besi=M('besi', '#4A5260', rug=.45), oranye=M('oranye', '#F08A2C', rug=.6), kain=M('kain_putih', '#FFF6E4'), merah=M('merah', '#D8433A', rug=.5), hijau=M('hijau', '#4E9E58', rug=.6),
        pot=M('pot', '#C0623C'), tanah=M('tanah_pot', '#5A3E30'), batas=M('batas', '#E4DCCB'), garis=M('garis_putih', '#FFFFFF'), plastik=M('kursi_plastik', '#3E8AD0', rug=.4))

# ------------------------------------------------------------ alat bentuk
def kotak(n, x0, x1, y0, y1, z0, z1, m, bis=.02, uvm=1.): return caixa(n, (x1 - x0, y1 - y0, z1 - z0), ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), m, bis=bis, uvm=uvm)
def dinding(n, sb, a0, a1, tetap, z0, z1, m, lubang=(), tb=.16):
    """dinding lurus dengan lubang pintu/jendela. sb 'x' = membentang di x (tetap = y); 'y' = membentang di y (tetap = x). lubang: (a0,a1,z0,z1)"""
    if sb == 'y': a0 += tb; a1 -= tb      # sudut tembok tidak saling menimpa
    f = lambda a, b, c, d: (kotak(n, a, b, tetap - tb / 2, tetap + tb / 2, c, d, m, 0) if sb == 'x' else kotak(n, tetap - tb / 2, tetap + tb / 2, a, b, c, d, m, 0)) if b - a > .01 and d - c > .01 else None
    c = a0
    for la, lb, lc, ld in sorted(lubang): f(c, la, z0, z1); f(la, lb, z0, lc); f(la, lb, ld, z1); c = lb
    f(c, a1, z0, z1)
def jendela(sb, a0, a1, tetap, z0, z1, B, daun=2, kusen='kayu', isi='kaca', luar=-1):
    """kusen + kaca di lubang dinding; luar = arah luar rumah (-1/+1)"""
    t = tetap + luar * .05; k = .07
    def b(n, p0, p1, c, d, m, tb): return kotak(n, p0, p1, t - tb / 2, t + tb / 2, c, d, m, .008) if sb == 'x' else kotak(n, t - tb / 2, t + tb / 2, p0, p1, c, d, m, .008)
    b('kaca', a0, a1, z0, z1, B[isi], .03)
    for z in (z0, z1): b('kusen', a0 - k, a1 + k, z - k, z + k, B[kusen], .18)
    for i in range(daun + 1): a = a0 + (a1 - a0) * i / daun; b('kusen', a - k * .8, a + k * .8, z0, z1, B[kusen], .15)
GENTING = ('#CC6844', '#B85636', '#DA7E50', '#A84A30', '#C4603E')
def atap(n, x0, x1, y0, y1, ze, zr, pal=GENTING, sumbu='x', seed=0, tepi=None, seg=4, w=.30, l=.38):
    """atap pelana genting bergelombang. sumbu = arah bubungan; ze = tinggi tepi; zr = tinggi bubungan"""
    r = rg(seed); P = np.array([lin(c) for c in pal]); tukar = sumbu == 'y'
    if tukar: x0, x1, y0, y1 = y0, y1, x0, x1
    ym = (y0 + y1) / 2; pj = math.hypot(ym - y0, zr - ze); nx = max(2, int((x1 - x0) / w)); ny = max(2, int(pj / l)); wx = (x1 - x0) / nx; V = []; F = []; C = []; t = np.linspace(0, 1, seg + 1)
    for sisi in (-1, 1):
        for j in range(ny):
            for i in range(nx):
                k = len(V); c = P[r.integers(len(P))] * r.uniform(.90, 1.10)
                for s, naik in ((j / ny, .00), ((j + 1.12) / ny, .05)):
                    for u in t: V.append((x0 + (i + u) * wx, ym + sisi * (ym - y0) * s, zr - (zr - ze) * s + .075 * math.sin(math.pi * u) + naik)); C.append(c * (.72 if u in (0, 1) else 1.))
                for q in range(seg): f = (k + q, k + q + 1, k + seg + 2 + q, k + seg + 1 + q); F.append(f if sisi < 0 else f[::-1])
    V = np.array(V)
    if tukar: V = V[:, [1, 0, 2]]; F = [f[::-1] for f in F]
    malha(n, V, F, mat('genting_' + n, rug=.8, esp=.2, atrib='cor'), cor=np.array(C))
    A = [(x0, y0, ze), (x1, y0, ze), (x1, ym, zr), (x0, ym, zr), (x1, y1, ze), (x0, y1, ze)]; A = [(q[1], q[0], q[2] - .04) if tukar else (q[0], q[1], q[2] - .04) for q in A]; malha('alas_atap', A, [(0, 1, 2, 3), (3, 2, 4, 5)], mat('alas_' + pal[3], pal[3], rug=.9))      # alas rapat di bawah genting: tidak ada celah tembus
    b = mat('bubung_' + pal[3], pal[3], rug=.8); c = ((x0 + x1) / 2, ym) if not tukar else (ym, (x0 + x1) / 2)
    cil('bubungan', .13, x1 - x0 + .1, (*c, zr + .05), b, (0, math.pi / 2, 0) if not tukar else (math.pi / 2, 0, 0), 14)
    if tepi:      # dinding segitiga + plafon tepi
        m, o = tepi
        for a in (x0 + o, x1 - o):
            T = [(a, y0 + o, ze), (a, y1 - o, ze), (a, ym, zr - .06)]; T = [(q[1], q[0], q[2]) for q in T] if tukar else T; malha('segitiga', T, [(0, 1, 2)], m)
def pagar_besi(a, b, z, B, h=.95, jarak=.30, m='garis', rel='kayu'):
    a, b = np.array(a, float), np.array(b, float); n = max(1, round(np.linalg.norm(b - a) / jarak)); d = b - a; L_ = np.linalg.norm(d); rot = math.atan2(d[1], d[0]); c = (a + b) / 2
    for i in range(n + 1): p = a + d * i / n; tebal = i % 4 == 0 or i == n; caixa('tiang', (.08,) * 2 + (h,) if tebal else (.035, .035, h), (*p, z + h / 2), B[m], bis=0)
    caixa('pegangan', (L_ + .08, .10, .07), (*c, z + h), B[rel], (0, 0, rot), .01); caixa('palang', (L_, .04, .04), (*c, z + .14), B[m], (0, 0, rot), 0)
def pot(x, y, z, s, B, seed=0, buah=None, pal=('#4E8A3A', '#78B048', '#3E7030', '#A0CC58')):
    o = torno('pot', [(0, 0), (.15, 0), (.21, .30), (.23, .33), (.19, .33), (.17, .27), (0, .27)], (x, y, z), B['pot'], n=18); o.scale = (s,) * 3
    r = rg(seed + 50); n = 9; E_ = np.array([x, y, z + .62 * s]) + r.normal(0, .12 * s, (n, 3)); VD.copa(E_, np.full(n, .17 * s), .5 * s, seed, pal, .55, .11, base=z + .3 * s)
    if buah:
        V, F = ico(1); P = np.array([x, y, z + .62 * s]) + r.normal(0, .17 * s, (16, 3)); malha('buah', (V[None] * .045 * s + P[:, None]).reshape(-1, 3), (F[None] + np.arange(16)[:, None, None] * len(V)).reshape(-1, 3), mat('buah' + buah, buah, rug=.4), liso=True)
def kursi(x, y, z, rot, B, m='kayu', s=1.):
    v = vazio('kursi', (x, y, z)); v.rotation_euler = (0, 0, rot); v.scale = (s,) * 3
    caixa('dd', (.56, .54, .07), (0, 0, .42), B[m], pai=v); caixa('sd', (.56, .07, .58), (0, .27, .74), B[m], (-.18, 0, 0), pai=v); [caixa('kk', (.06, .06, .42), (a * .23, b * .22, .21), B[m], bis=0, pai=v) for a in (-1, 1) for b in (-1, 1)]
def meja(x, y, z, a, b, B, h=.74, m='kayu'): caixa('meja', (a, b, .06), (x, y, z + h), B[m]); [caixa('km', (.06, .06, h), (x + i * (a / 2 - .06), y + j * (b / 2 - .06), z + h / 2), B[m], bis=0) for i in (-1, 1) for j in (-1, 1)]
def tulisan(txt, x, y, z, t, warna, sb='x', tebal=.03):
    """huruf timbul di papan nama; sb 'x' menghadap jalan (-y), 'y' menghadap gang (+x)"""
    c = bpy.data.curves.new('huruf', 'FONT'); c.body = txt; c.font = bpy.data.fonts.load(plano.H + '/font/PlusJakartaSans-800.ttf', check_existing=True); c.size = t; c.extrude = tebal; c.align_x = 'CENTER'; c.align_y = 'CENTER'
    o = bpy.data.objects.new('huruf', c); o.location = (x, y, z); o.rotation_euler = (math.pi / 2, 0, 0 if sb == 'x' else math.pi / 2); c.materials.append(mat('huruf' + warna, warna, rug=.5)); return liga(o)
def tenda(x0, x1, y0, y1, za, zb, B, sb='x', n=9):
    """tenda belang: dari tepi dinding (za) turun ke luar (zb). sb 'x' = membentang di x dan turun ke y0; 'y' = membentang di y dan turun ke x1"""
    V = []; F = []; mi = []
    for i in range(n):
        for k, (t0, t1) in enumerate(((0, 1), (1, 1.14))):
            p = []
            for a in (i / n, (i + 1) / n):
                for t in (t0, t1):
                    u = min(t, 1); z = za + (zb - za) * u - (.22 if t > 1 else 0); p.append((x0 + (x1 - x0) * a, y1 + (y0 - y1) * u, z) if sb == 'x' else (x0 + (x1 - x0) * u, y0 + (y1 - y0) * a, z))
            q = len(V); V += p; F.append((q, q + 1, q + 3, q + 2)); mi.append(i % 2)
    o = malha('tenda', V, F, mats=[B['oranye'], B['kain']], mi=mi); s = o.modifiers.new('t', 'SOLIDIFY'); s.thickness = .03

# ------------------------------------------------------------ bagian tanah pemilik
def gang(B):
    with grup('gang'):
        kotak('paving', 6, 7.66, 0, 14, -.05, .05, B['paving'], 0); kotak('tepi', 5.94, 6.02, 0, 14, -.05, .08, B['batas'], 0)
        for i in range(20):      # selokan bertutup di tepi kanan
            kotak('tutup', 7.68, 7.98, i * .7 + .03, i * .7 + .67, 0, .07, B['abu'], .01); [kotak('celah', 7.74, 7.92, i * .7 + .14 + j * .14, i * .7 + .18 + j * .14, .07, .075, B['hitam'], 0) for j in range(4)]
    with grup('lampu_gang'):
        for y in (.45, 5.6, 9.6, 13.6):
            cil('tl', .05, 2.9, (7.86, y, 1.45), B['besi'], n=12); cil('kaki', .10, .18, (7.86, y, .12), B['besi'], n=12); tubo('leher', [(7.86, y, 2.88), (7.85, y, 3.04), (7.80, y, 3.08), (7.74, y, 3.02)], .035, B['besi'], 8)
            torno('kap', [(.03, .12), (.10, .10), (.20, 0), (.18, 0), (.09, .07)], (7.74, y, 2.90), B['besi'], n=20); cil('bohlam', .085, .09, (7.74, y, 2.88), B['lampu'], n=14)
    with grup('pot_gang'):
        for i, y in enumerate((1.3, 8.9, 10.2, 12.8)): pot(6.24, y, .05, .85, B, i, ('#F0508A', None, '#F4C430', None)[i])
def gerobak(x, y, B):
    k = vazio('gerobak', (x, y, 0)); caixa('bak', (1.7, .8, .55), (0, 0, .78), B['hijau'], pai=k); caixa('alas', (1.9, .95, .07), (0, 0, 1.08), B['kayu'], pai=k); caixa('etalase', (.85, .62, .60), (-.42, 0, 1.42), B['kaca'], pai=k)
    [caixa('tg', (.05, .05, 1.0), (a * .88, b * .42, 1.6), B['kayu'], bis=0, pai=k) for a in (-1, 1) for b in (-1, 1)]; caixa('atapg', (2.05, 1.1, .07), (0, 0, 2.12), B['merah'], pai=k); cil('panci', .27, .36, (.45, 0, 1.28), mat('panci', '#C8CCD4', met=.8, rug=.3), pai=k); cil('kuah', .24, .02, (.45, 0, 1.465), mat('kuah', '#F2B640', rug=.3), pai=k)
    for a in (-.6, .6): cil('roda', .30, .08, (a, -.45, .30), B['hitam'], (math.pi / 2, 0, 0), 24, pai=k)
def warung(B):
    with grup('warung'):
        kotak('lantai_w', 0, 6, 0, 5, -.05, .12, mtex('ubin_w', 'marmore_x', (.5, .5), rug=.4, tinta='#F4D8B0', cor_mul=1.1), 0)
        dinding('dw', 'y', 0, 5, .08, .12, 3.0, B['krem']); dinding('dw', 'x', 0, 6, 4.92, .12, 3.0, B['krem'])
        [kotak('tiang_w', x - .11, x + .11, y - .11, y + .11, .12, 3.0, B['putih']) for x, y in ((.11, .11), (3, .11), (5.89, .11), (5.89, 2.6), (5.89, 4.89))]
        kotak('balok', 0, 6, 0, .2, 2.72, 3.02, B['oranye']); kotak('balok', 5.8, 6, 0, 5, 2.72, 3.02, B['oranye'])
        gerobak(1.6, .95, B)
        for i, (x, y) in enumerate(((4.4, 1.2), (2.2, 3.0), (4.4, 3.1), (4.4, 4.3))): meja(x, y, .12, 1.1, .68, B); [cil('bangku', .17, .45, (x + s * .32, y + t * .58, .34), B['plastik'] if (i + s) % 2 else B['merah'], n=16, r2=.14) for s in (-1, 1) for t in (-1, 1)]; [cil('mangkuk', .11, .06, (x + s * .28, y, .93), B['garis'], n=16) for s in (-1, 1)]
        kotak('dapur_w', .2, 1.3, 2.3, 4.8, .12, .95, B['toska']); cil('dandang', .30, .45, (.72, 3.0, 1.2), mat('panci', '#C8CCD4', met=.8, rug=.3)); cil('dandang', .24, .36, (.72, 3.9, 1.13), mat('panci', '#C8CCD4', met=.8, rug=.3))
    with grup('atap_warung'):
        atap('warung', -.25, 6.2, -.25, 5.0, 3.02, 4.0, seed=3, tepi=(B['krem'], .3))
        tenda(.1, 5.95, -1.15, .0, 2.85, 2.35, B, 'x', 13); tenda(6.0, 6.5, .15, 4.9, 2.85, 2.6, B, 'y', 11)
        kotak('papan', 1.3, 4.7, -.42, -.30, 3.02, 3.72, B['merah'], .03); kotak('papan2', 1.38, 4.62, -.44, -.41, 3.10, 3.64, B['kain'], 0); tulisan('WARUNG SOTO', 3.0, -.46, 3.37, .42, '#B8302A')
def kontrakan(B):
    for i, (y0, y1, w) in enumerate(((5, 9.5, 'toska'), (9.5, 14, 'biru'))):
        with grup(f'kontrakan{i+1}'):
            kotak('lantai_k', 0, 6, y0, y1, -.05, .12, mtex('ubin_k', 'marmore', (.5, .5), rug=.4, tinta='#F0E4D0'), 0); yp = y0 + 1.0
            dinding('dk', 'y', y0, y1, 5.92, .12, 3.3, B[w], [(yp, yp + .9, .12, 2.15), (y0 + 2.5, y0 + 3.7, 1.0, 2.1)]); dinding('dk', 'y', y0, y1, .08, .12, 3.3, B[w])
            [dinding('dk', 'x', 0, 6, y, .12, 3.3, B[w]) for y in (y0 + .08, y1 - .08)]; dinding('sekat', 'y', y0 + 2.2, y1, 2.9, .12, 3.0, B['putih'], [(y0 + 2.5, y0 + 3.3, .12, 2.1)]); dinding('sekat', 'x', 0, 2.9, y0 + 2.2, .12, 3.0, B['putih'])
            kotak('pintu_k', 5.94, 6.0, yp + .03, yp + .87, .12, 2.12, B['oranye'] if i == 0 else B['merah']); jendela('y', y0 + 2.5, y0 + 3.7, 5.92, 1.0, 2.1, B, luar=1); o = kotak('tritis', 5.95, 6.5, yp - .25, yp + 1.15, 2.35, 2.43, B['kayu']); GRUP[f'tritis{i+1}'] = o
    with grup('dak'):
        kotak('dak', -.05, 6.05, 5, 14, 3.28, 3.42, B['abu'])
def taman_atap(B):
    """6 x 9 m di atas kontrakan, lantai di 3,5"""
    z = 3.5
    with grup('deck'):
        kotak('deck', 0, 6, 5, 14, 3.42, z, B['deck'], 0)
        for a, b in (((.06, 5.08), (.06, 13.94)), ((.06, 13.94), (5.94, 13.94)), ((5.94, 13.94), (5.94, 8.1)), ((5.94, 6.4), (5.94, 5.08)), ((5.94, 5.08), (.06, 5.08))): pagar_besi(a, b, z, B)
    with grup('jemuran'):
        for y in (12.1, 13.0):
            AL.jemuran(.7, 4.0, y, 1.75)
        for o in [o for o in bpy.data.objects if o.parent is None and o.name.split('.')[0] in ('tj', 'tali', 'kain', 'jepit')]: o.location.z += z
    with grup('cabai'):
        kotak('bak_t', .25, .95, 5.5, 8.9, z, z + .42, B['kayu']); kotak('tanah_t', .32, .88, 5.57, 8.83, z + .38, z + .44, B['tanah'], 0)
        for i in range(4): pot(.60, 5.95 + i * .84, z + .12, 1.0, B, 20 + i, '#E8302A')
        for i, (x, y) in enumerate(((5.45, 9.0), (5.45, 9.8), (5.5, 13.4))): pot(x, y, z, 1.0, B, 30 + i, (None, '#F4C430', '#F0508A')[i])
    with grup('santai'):
        kotak('karpet', 2.0, 4.6, 8.2, 10.4, z, z + .025, mat('karpet', '#3E8A7A', rug=.95), 0); kotak('karpet2', 2.15, 4.45, 8.35, 10.25, z + .02, z + .032, mat('karpet_b', '#F4E2B8', rug=.95), 0)
        kursi(2.7, 9.5, z, .35, B, 'oranye', 1.25); kursi(3.95, 9.5, z, -.35, B, 'oranye', 1.25); cil('mejab', .30, .05, (3.32, 9.15, z + .48), B['kayu'], n=24); cil('kmb', .05, .46, (3.32, 9.15, z + .24), B['besi'], n=10)
        for p in ((1.5, 7.6), (5.0, 7.9), (5.0, 11.1), (1.5, 11.1)): cil('tlk', .035, 2.1, (*p, z + 1.05), B['kayu'], n=10)
        Q_ = [(1.5, 7.6), (5.0, 7.9), (5.0, 11.1), (1.5, 11.1), (1.5, 7.6)]
        for a, b in zip(Q_, Q_[1:]):
            pts = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z + 2.08 - 1.3 * t * (1 - t)) for t in np.linspace(0, 1, 11)]; tubo('kabel', pts, .012, B['hitam'], 6); [cil('bolam', .055, .09, (p[0], p[1], p[2] - .06), B['lampu'], n=10) for p in pts[1:-1:2]]
def jembatan(B):
    """x 6..8, y 6,5..8; bawah di 4, lantai di 4,2; empat anak tangga tiap ujung"""
    with grup('jembatan'):
        kotak('balok_j', 5.9, 8.1, 6.5, 6.66, 4.0, 4.2, B['besi']); kotak('balok_j', 5.9, 8.1, 7.84, 8.0, 4.0, 4.2, B['besi'])
        for i in range(11): kotak('papan_j', 5.92 + i * .198, 6.10 + i * .198, 6.5, 8.0, 4.10, 4.2, B['deck'], .01)
        for y in (6.55, 7.95): pagar_besi((6, y), (8, y), 4.2, B, 1.0, .25, 'oranye')
        for i in range(4):
            h = 4.2 - .175 * i; kotak('anak_tangga', 5.92 - .28 * (i + 1), 5.92 - .28 * i, 6.5, 8.0, 3.5, h - .0, B['deck'], .01); kotak('anak_tangga', 8.08 + .28 * i, 8.08 + .28 * (i + 1), 6.5, 8.0, 3.5, h, B['deck'], .01)
def parkir(B):
    with grup('parkir'):
        kotak('lantai_p', 8, 15, 0, 5, -.05, .05, B['parkir'], 0)
        for x in (8.45, 9.45, 10.45, 11.45): kotak('grs', x - .04, x + .04, .5, 2.9, .05, .056, B['garis'], 0)
        for x in (12.0, 14.55): kotak('grs', x - .05, x + .05, .35, 4.75, .05, .056, B['garis'], 0)
        kotak('grs', 12.0, 14.55, 4.65, 4.75, .05, .056, B['garis'], 0)
    with grup('mobil'):
        v = vazio('mobil', (13.28, 2.55, 0)); c = mat('cat_mobil', '#E9B93C', rug=.25, esp=.6)
        b = caixa('bodi', (1.72, 3.9, .62), (0, 0, .62), c, bis=.16, pai=v); b.modifiers[0].segments = 5; k = caixa('kabin', (1.52, 2.25, .62), (0, .25, 1.18), B['kaca'], bis=.18, pai=v); k.modifiers[0].segments = 5; a = caixa('atapm', (1.44, 1.85, .10), (0, .28, 1.50), c, bis=.05, pai=v)
        for s in (-1, 1): [cil('ban', .33, .22, (s * .80, y, .33), B['hitam'], (0, math.pi / 2, 0), 24, pai=v) for y in (-1.2, 1.2)]; caixa('lmp', (.34, .06, .16), (s * .58, -1.95, .70), B['lampu'], pai=v); caixa('spion', (.18, .10, .12), (s * .92, -.72, 1.02), c, pai=v)
        caixa('bumper', (1.5, .10, .16), (0, -1.96, .42), B['hitam'], pai=v)
    for i, (x, w) in enumerate(((8.95, '#D8433A'), (9.95, '#3E8AD0'), (10.95, '#4E9E58'))):
        with grup(f'motor{i+1}'):
            v = vazio('motor', (x, 1.7, 0)); c = mat('cat_motor' + w, w, rug=.3, esp=.6); [cil('bn', .28, .11, (0, y, .28), B['hitam'], (0, math.pi / 2, 0), 22, pai=v) for y in (-.64, .62)]
            caixa('bdm', (.30, .85, .34), (0, .30, .62), c, bis=.09, pai=v); caixa('dek', (.28, .5, .10), (0, -.22, .36), c, bis=.03, pai=v); caixa('tameng', (.36, .10, .62), (0, -.52, .72), c, (.28, 0, 0), .04, pai=v); caixa('jok', (.28, .80, .11), (0, .30, .84), B['hitam'], bis=.05, pai=v)
            cil('setang', .025, .66, (0, -.48, 1.08), B['hitam'], (0, math.pi / 2, 0), 10, pai=v); caixa('lmpm', (.20, .10, .14), (0, -.62, 1.00), B['lampu'], pai=v)
JENDELA_MAKAN = (1.9, 2.8)      # akhir cerita; awalnya (.8, 2.0)
def rumah(B):
    x0, x1, y0, y1 = 8.0, 15.0, 5.0, 12.0
    with grup('rumah_lt1'):
        kotak('lantai_r', x0, x1, y0, y1, -.05, .15, mtex('ubin_r', 'marmore', (.5, .5), rug=.35, tinta='#F4E8D4'), 0)
        dinding('d1', 'x', x0, x1, y0 + .08, .15, 3.35, B['putih'], [(9.0, 10.05, .15, 2.35), (11.0, 14.2, .7, 2.5)]); dinding('d1', 'x', x0, x1, y1 - .08, .15, 3.35, B['putih'], [(12, 14, .15, 2.4)])
        dinding('d1', 'y', y0, y1, x0 + .08, .15, 3.35, B['putih'], [(6.8, 8.2, *JENDELA_MAKAN)]); dinding('d1', 'y', y0, y1, x1 - .08, .15, 3.35, B['putih'])
        kotak('pintu_r', 9.03, 10.02, y0 + .02, y0 + .10, .15, 2.33, B['kayu']); cil('gagang', .03, .3, (9.9, y0 - .02, 1.2), B['besi'], n=8); jendela('x', 11.0, 14.2, y0 + .08, .7, 2.5, B, 4); jendela('y', 6.8, 8.2, x0 + .08, *JENDELA_MAKAN, B, 2)
        kotak('teras', 8.5, 10.6, 4.4, 5.0, .0, .12, B['abu']); pot(8.5, 4.65, .05, 1.1, B, 40); pot(10.6, 4.65, .05, 1.1, B, 41, '#F4C430')
        kotak('kanopi', 8.3, 10.8, 3.9, 5.0, 2.62, 2.72, B['kayu'])
    with grup('rumah_lt2'):
        kotak('plat2', x0 - .05, x1 + .05, y0 - .05, y1 + .05, 3.32, 3.5, B['abu'], .01)
        dinding('d2', 'x', x0, x1, y0 + .08, 3.5, 6.55, B['putih'], [(8.7, 10.4, 4.3, 5.9), (11.5, 14.1, 3.55, 5.9)]); dinding('d2', 'x', x0, x1, y1 - .08, 3.5, 6.55, B['putih'])
        dinding('d2', 'y', y0, y1, x0 + .08, 3.5, 6.55, B['putih'], [(6.55, 7.95, 3.5, 6.25)]); dinding('d2', 'y', y0, y1, x1 - .08, 3.5, 6.55, B['putih'], [(8, 9.5, 4.3, 5.8)]); jendela('y', 8, 9.5, x1 - .08, 4.3, 5.8, B, luar=1)
        # jendela kiri terbuka (tempat Kamu melambai), pintu kaca + balkon di kanan
        kotak('ruang_gelap', 8.5, 10.6, 5.5, 5.6, 3.5, 6.4, M('kamar', '#E8C890'), 0); [kotak('ks2', a, b, y0 - .06, y0 + .14, c, d, B['kayu'], .01) for a, b, c, d in ((8.62, 10.48, 4.2, 4.32), (8.62, 10.48, 5.88, 6.0), (8.62, 8.74, 4.32, 5.88), (10.36, 10.48, 4.32, 5.88))]
        for s, x in ((-1, 8.70), (1, 10.40)): caixa('daunj', (.62, .05, 1.5), (x + s * .24, y0 - .22, 5.1), B['toska'], (0, 0, -s * .8))
        jendela('x', 11.5, 14.1, y0 + .08, 3.55, 5.9, B, 3); kotak('balkon', 11.2, 14.5, 4.1, 5.0, 3.36, 3.5, B['putih'])
        for a, b in (((11.25, 4.15), (14.45, 4.15)), ((11.25, 4.15), (11.25, 4.95)), ((14.45, 4.15), (14.45, 4.95))): pagar_besi(a, b, 3.5, B, .9, .22, 'besi')
        kotak('aksen', 10.75, 11.15, 4.88, 5.0, .15, 6.5, B['kayu'])
        caixa('ac', (.85, .32, .58), (14.55, y0 - .2, 2.95), B['garis'], bis=.04)
    with grup('atap_rumah'):
        atap('rumah', x0 - .2, x1 + .45, y0 - .5, y1 + .5, 6.5, 7.75, pal=('#5A6478', '#4E586C', '#68738A', '#424B5E', '#56607A'), seed=8, tepi=(B['putih'], .5)); kotak('lis', x0 - .2, x1 + .45, y0 - .56, y0 - .48, 6.36, 6.56, B['garis'])
        # toren air di tower kecil belakang
        torno('toren', [(0, 0), (.48, 0), (.50, .05), (.50, .95), (.42, 1.12), (.16, 1.20), (.16, 1.28), (0, 1.28)], (13.9, 11.2, 7.15), B['oranye'], n=28)
def taman_belakang(B):
    with grup('taman'):
        kotak('rumput_t', 8, 15, 12, 14, -.05, .06, chao4('rumputhalus', ('#4E8A34', '#6CA442', '#8EC054', '#B4DC70'), 1.2, racha=0.), 0); AL.mangga(13.8, 13.1, .85, 4); meja(10.6, 13.0, .06, .9, .6, B, .6); [kursi(10.6 + s * .8, 13.0, .06, -s * math.pi / 2, B, 'plastik', .9) for s in (-1, 1)]; [pot(8.4 + i * .55, 13.7, .05, .8, B, 60 + i, ('#F0508A', '#F4C430', None)[i % 3]) for i in range(3)]
    with grup('pagar_tanah'):
        kotak('pg', 15.0, 15.14, .0, 14, 0, 1.5, B['batas']); kotak('pg', 8, 15.14, 14, 14.14, 0, 1.5, B['batas']); kotak('pg', -.14, 0, 0, 14, 0, 1.2, B['batas'])

# ------------------------------------------------------------ kampung sekitar
def tetangga(x0, y0, l, d, dd, pal, seed, sumbu='x', zt=2.9):
    r = rg(seed); n = f't{seed}'; m = M('tmbk' + dd, dd); kotak('tembok', x0, x0 + l, y0, y0 + d, 0, zt, m, .02); atap(n, x0 - .4, x0 + l + .4, y0 - .4, y0 + d + .4, zt, zt + (d if sumbu == 'x' else l) * .24, pal, sumbu, seed, (m, .4), 3)
    k = mat('pintu_t' + str(seed % 3), ('#5A8A9A', '#8A5A3C', '#4E7A54')[seed % 3]); kc = B_KACA[0] if seed % 3 else mat('kaca', '#6FA6C8', rug=.12, esp=.8); px = x0 + l * r.uniform(.25, .7); kotak('pt', px, px + .9, y0 - .05, y0 + .02, 0, 2.1, k)
    for s in (-1.5, 1.7):
        if x0 + .3 < px + s and px + s + 1. < x0 + l - .2: kotak('jt', px + s, px + s + 1., y0 - .05, y0 + .02, 1.0, 2.1, kc)
def kampung(B):
    B_KACA[0] = B['kaca']
    r = rg(5); G = ('#56903E', '#74AE4C', '#92C45C', '#B8DC78'); n = 40; u = np.linspace(-1, 1, n); u = np.sign(u) * np.abs(u) ** 1.8 * 220; X, Y = np.meshgrid(u + 7, u + 10); V = np.c_[X.ravel(), Y.ravel(), np.full(n * n, -.08)]; I = np.arange(n * n).reshape(n, n); F = np.stack([I[:-1, :-1], I[:-1, 1:], I[1:, 1:], I[1:, :-1]], -1).reshape(-1, 4)
    malha('tanah_luas', V, F, chao4('terra', G, .6, racha=0.), V[F.ravel()][:, :2])
    kotak('jalan', -60, 75, -6.6, -1.1, -.10, .0, B['gelap'], 0); [kotak('trotoar', a, b, -1.1, 0, -.06, .07, B['abu'], .02) for a, b in ((-60, 6), (8, 75))]; kotak('trotoar', -60, 75, -7.8, -6.6, -.06, .07, B['abu'], .02); kotak('mulut', 5.9, 8.1, -1.2, 0, -.06, .05, B['paving'], 0)
    [kotak('putus', x, x + 1.5, -3.92, -3.78, .0, .008, B['garis'], 0) for x in np.arange(-58, 74, 3.)]
    for i in range(7): kotak('zebra', 6.0, 8.0, -6.2 + i * .74, -5.84 + i * .74, .0, .010, B['garis'], 0)
    kotak('gang_lanjut', 6, 8, 14, 62, -.06, .04, B['paving'], 0)      # gang terus ke kampung belakang
    kotak('gang_lintang', -40, 55, 24.2, 26.0, -.06, .035, B['paving'], 0)
    T = ('#F2D9B0', '#D8E4D0', '#F4C8B0', '#CFE0EA', '#F0E6D2', '#E8D0DC', '#F6E0A0'); P = (GENTING, ('#B8705A', '#A4604C', '#C47E66', '#8E5040', '#B06852'), ('#8A7A70', '#7A6C64', '#9A8A7E', '#6A5E58', '#84766C')); k = 0
    for x0, y0, l, d, s in ((-9.0, 1.6, 7.6, 7.2, 'y'), (-8.6, 11.0, 7.2, 6.4, 'x'), (16.6, 1.8, 7.8, 7.4, 'y'), (17.0, 11.4, 7.4, 6.2, 'x'), (-19.5, 2.2, 8.6, 7.0, 'x'), (-19, 11.6, 8.0, 6.5, 'y'), (26.5, 2.4, 8.4, 7.0, 'x'), (27, 11.6, 8.0, 6.6, 'x'),
                            (-1.9, 16.6, 7.2, 6.4, 'y'), (8.8, 16.4, 7.6, 6.6, 'x'), (-11.5, 19.4, 7.4, 4.2, 'x'), (18.4, 19.6, 7.2, 4.0, 'x'), (-2.4, 27.6, 7.6, 6.8, 'x'), (8.9, 27.4, 7.0, 7.2, 'y'), (-13, 28, 8, 6.8, 'y'), (18.4, 28.2, 8, 6.4, 'x'), (-2.6, 37.5, 7.4, 6.6, 'y'), (9.0, 37.8, 7.6, 6.2, 'x'), (-14, 38, 8.4, 6.4, 'x'), (19.6, 38, 8, 6.8, 'y'), (-25, 27, 8, 7, 'x'), (30, 28, 8, 7, 'x'), (-3, 48, 7.6, 6.6, 'x'), (9, 48, 7.6, 6.6, 'y'), (-15, 49, 8, 7, 'y'), (20, 49, 8, 7, 'x')):
        tetangga(x0, y0, l, d, T[(k * 3) % 7], P[(k * 2 + k // 3) % 3], 100 + k, s); k += 1
    for x, y, s, sd in ((-10.3, 10.2, 1.25, 1), (26.0, 10.6, 1.3, 2), (-3.4, 25.0, 0, 0), (17.4, 26.6, 1.3, 4), (-12.4, 26.8, 1.3, 5), (16.9, 36.6, 1.5, 6), (-4.2, 36.0, 1.4, 7), (5, 46.5, 1.4, 8), (17.8, 47, 1.5, 9)):
        if s: AL.mangga(x, y, s, sd)
    for x, y, s, sd in ((-1.9, 24.6, 1.25, 1), (16.9, 9.9, 1.15, 2), (25.9, 20.5, 1.4, 3), (-13.2, 18.4, 1.3, 4), (4.9, 35.6, 1.4, 6), (28.5, 36, 1.5, 7), (-16, 36.5, 1.5, 8)): AL.kelapa(x, y, s, sd)
    for x, y, s, sd in ((-1.3, 10.1, 1.0, 1), (16.2, 15.2, 1.0, 2), (9.4, 24.0 - .6, .9, 3), (-.9, 15.5, .9, 4), (24.9, 2.6, 1.0, 5), (-10.4, 2.2, 1.0, 6)): AL.pisang(x, y, s, sd)
    for i, x in enumerate((-12, -4.6, 19.4, 29)): cil('tlistrik', .10, 6.2, (x, -.75, 3.1), B['abu'], n=14); caixa('palangl', (.08, 1.1, .08), (x, -.75, 5.9), B['abu'], bis=0)
def dasar(malam=False):
    if malam: mundo('ceu_limpo', amb='#6078D0', forca=.56, rot=20, chao='#3A3A58'); sol(plano.SOL, 1.0, '#A8BCFF', 1.2)
    else: mundo('ceu_limpo', amb='#A8C4F4', forca=.78, rot=20, chao='#C4B49A'); sol(plano.SOL, 4.3, '#FFEDD0', 1.2)
def malamkan(B): B.update(kaca=mat('kaca_malam', '#FFC466', emi=1.5), lampu=mat('lampu_malam', '#FFC860', emi=2.4)); return B
def lampu_malam():
    """cahaya lampu: tiang gang, taman atap, warung, teras"""
    for y in (.45, 5.6, 9.6, 13.6): luz((7.62, y, 2.72), 190, '#FFC670', .12, True)
    for y in (18, 23, 29, 36): luz((7.2, y, 2.9), 170, '#FFC670', .12, True)
    for x, y in ((1.9, 8.2), (4.6, 8.3), (4.6, 10.8), (1.9, 10.8)): luz((x, y, 5.25), 26, '#FFCE80', .1, True)
    for x in (1.2, 3.0, 4.8): luz((x, -.75, 1.9), 90, '#FFB860', .1, True)
    luz((9.5, 4.4, 2.3), 26, '#FFC670', .1, True); luz((12.8, 4.3, 5.6), 24, '#FFC670', .1, True)
def bening(nama, cor, alfa, emi=.0):
    """bahan tembus pandang; benda yang memakainya wajib ditandai lewat hantu()"""
    m = mat(nama, cor, rug=.6, emi=emi); m.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value = alfa; return m
@contextmanager
def hantu():
    """benda di dalam blok ini tembus pandang: tidak menutupi tokoh 2D dan tidak menjatuhkan bayangan"""
    lama = set(bpy.data.objects); yield
    for o in set(bpy.data.objects) - lama: o['semz'] = 1; o.visible_shadow = False; o.visible_diffuse = False
# ------------------------------------------------------------ keadaan khusus per adegan
def tanah_kosong(B):
    """tanah 15 x 14 sebelum dibangun: dua petak dan jalur tanah padat 2 meter"""
    pt = chao4('terra', ('#8A6440', '#A67C50', '#BE9464', '#D2AE7E'), 1.1, racha=0.)
    with grup('tanah'):
        kotak('petak', 0, 6, 0, 14, -.10, .04, pt, 0); kotak('petak', 8, 15, 0, 14, -.10, .04, pt, 0); kotak('jalur', 6, 8, -1.2, 62, -.10, .045, B['padat'], 0)
        for x0, x1 in ((0, 6), (8, 15)):
            for a, b in (((x0, 0), (x1, 0)), ((x1, 0), (x1, 14)), ((x1, 14), (x0, 14)), ((x0, 14), (x0, 0))): caixa('tepi', (abs(b[0] - a[0]) + .12, abs(b[1] - a[1]) + (.12 if a[1] == b[1] else -.12), .10), ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .05), B['batas'], bis=.01)
def pagar_merah(B):
    """dua pagar yang menutup ujung gang"""
    for i, y in enumerate((.35, 13.65)):
        with grup(f'pagar_merah{i+1}'):
            for x in (6.05, 7.95): kotak('tiangp', x - .10, x + .10, y - .10, y + .10, 0, 2.3, B['merah'], .02)
            for k in range(8): kotak('bilah', 6.17 + k * .21, 6.35 + k * .21, y - .05, y + .05, .12, 2.05, B['merah'], .015)
            for z in (.55, 1.6): kotak('palangp', 6.05, 7.95, y - .11, y - .05, z - .07, z + .07, B['garis'], .01)
def rumah_bayangan(B):
    """rumah 7 x 7 tembus pandang: dinding tipis dan garis tepi"""
    x0, x1, y0, y1 = 8.0, 15.0, 5.0, 12.0; d = bening('hantu_dinding', '#BFE0FF', .17); g = mat('hantu_garis', '#FFFFFF', emi=.55); g2 = bening('hantu_garis2', '#FFFFFF', .42, .4)
    with grup('rumah_bayangan'), hantu():
        dinding('hd', 'x', x0, x1, y0, .1, 3.3, d, [(9.0, 10.05, .1, 2.3)], .06); dinding('hd', 'x', x0, x1, y1, .1, 3.3, d, [(12.7, 13.9, .1, 2.3)], .06); dinding('hd', 'y', y0, y1, x0, .1, 3.3, d, (), .06); dinding('hd', 'y', y0, y1, x1, .1, 3.3, d, (), .06)
        C = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
        for a, b in zip(C, C[1:] + C[:1]):
            for z, m, r in ((.10, g, .04), (3.35, g, .04), (6.5, g2, .035)): tubo('hg', [(*a, z), (*b, z)], r, m, 8)
        for c in C: tubo('hg', [(*c, .1), (*c, 3.35)], .04, g, 8); tubo('hg', [(*c, 3.35), (*c, 6.5)], .035, g2, 8)
        for a, b in (((x0, y0), (x0, 8.5)), ((x0, y1), (x0, 8.5)), ((x1, y0), (x1, 8.5)), ((x1, y1), (x1, 8.5))): tubo('hg', [(*a, 6.5), (*b, 7.75)], .035, g2, 8)
        tubo('hg', [(x0, 8.5, 7.75), (x1, 8.5, 7.75)], .035, g2, 8)
        for a, b, y in ((9.0, 10.05, y0), (12.7, 13.9, y1)): tubo('hg', [(a, y, .1), (a, y, 2.3), (b, y, 2.3), (b, y, .1)], .04, g, 8)
def dapur(B):
    """kompor di depan, kulkas di belakang, lorong sempit di tengah"""
    with grup('dapur'):
        kotak('ubin_d', 8.05, 14.95, 5.05, 11.95, .0, .10, mtex('ubin_dapur', 'marmore_x', (.5, .5), rug=.5, tinta='#C89A66', cor_mul=.85), 0)
        kotak('meja_d', 10.7, 14.3, 7.75, 8.45, .1, .92, B['toska'], .02); kotak('meja_a', 10.62, 14.38, 7.68, 8.52, .92, 1.0, B['kayu'], .02); [kotak('laci', x, x + .76, 7.71, 7.75, .22, .84, B['oranye'], .01) for x in (10.8, 11.68, 12.56, 13.44)]
        kotak('kompor', 11.3, 12.5, 7.80, 8.40, 1.0, 1.10, B['hitam'], .02); logam = mat('panci', '#C8CCD4', met=.8, rug=.3)
        for x in (11.6, 12.2): cil('api', .15, .05, (x, 8.10, 1.12), mat('api', '#4AA8FF', emi=1.2), n=18); cil('pancid', .23, .28, (x, 8.10, 1.28), logam, n=24)
        cil('sayur', .20, .02, (11.6, 8.10, 1.425), B['hijau'], n=20); cil('kuahd', .20, .02, (12.2, 8.10, 1.425), B['oranye'], n=20)
        kotak('kulkas', 11.9, 12.95, 10.15, 10.95, .1, 2.15, mat('kulkas', '#8CD0E8', rug=.3, esp=.6), .06); kotak('sela', 11.92, 12.93, 10.12, 10.16, 1.42, 1.46, B['hitam'], 0); [kotak('ggk', 12.02, 12.08, 10.06, 10.13, a, b, B['garis'], .01) for a, b in ((.9, 1.35), (1.55, 1.9))]
        kotak('rakd', 9.9, 11.5, 10.25, 10.95, .1, 1.0, B['kayu'], .02); cil('galon', .22, .5, (10.3, 10.6, 1.27), mat('galon', '#6FB8F0', rug=.15, esp=.8), n=20); [cil('toples', .11, .24, (10.8 + i * .28, 10.6, 1.12), B[m], n=14) for i, m in enumerate(('merah', 'oranye'))]
JALUR_DAPUR = [(7.0, -3.6), (7.0, -.75), (9.52, -.75), (9.52, 9.25), (13.3, 9.25), (13.3, 15.0), (7.0, 15.0), (7.0, 24.0)]
def garis_merah(P, seng='#FF2A22'):
    """jalur memutar: pita tebal di tanah dengan mata panah"""
    m = mat('jalur_merah', seng, emi=.9); w = .17; z = .125
    with grup('garis_merah'):
        for a, b in zip(P, P[1:]): kotak('gm', min(a[0], b[0]) - w, max(a[0], b[0]) + w, min(a[1], b[1]) - w, max(a[1], b[1]) + w, .0, z, m, 0)
        for (x, y), r in (((8.5, -.75), -90), ((9.52, 2.4), 0), ((13.3, 13.5), 0), ((10.2, 15.0), 90)): c, s = math.cos(math.radians(r)), math.sin(math.radians(r)); malha('panah', [(x + c * u - s * v, y + s * u + c * v, z + .03) for u, v in ((-.55, -.35), (.55, -.35), (0, .55))], [(0, 1, 2)], m)
def jembatan_salah(B):
    """bawah 2,2 m: turun dari pintu lantai dua, naik lagi ke atap kontrakan"""
    n = 5; lg_ = .145; h = (3.5 - 2.4) / (n + 1)
    with grup('jembatan_salah'):
        a, b = 6.0 + n * lg_, 8.0 - n * lg_; kotak('lantai_js', a, b, 6.5, 8.0, 2.2, 2.4, B['deck'], .01); kotak('bawah_js', a - .02, b + .02, 6.46, 8.04, 2.18, 2.26, mat('bahaya', '#FF3A30', emi=1.1), .01)
        for i in range(n):
            z = 2.4 + h * (i + 1)
            for x0, x1 in ((a - lg_ * (i + 1), a - lg_ * i), (b + lg_ * i, b + lg_ * (i + 1))): kotak('at_js', x0, x1, 6.5, 8.0, z - .20, z, B['deck'], .01); kotak('pipi_js', x0, x1, 6.46, 6.52, z - .30, z + .02, B['merah'], 0)
        for y in (6.53, 7.97):
            P = [(5.95, y, 4.45), (a, y, 3.35), (b, y, 3.35), (8.05, y, 4.45)]; tubo('rel_js', P, .045, B['oranye'], 10); [cil('tg_js', .03, .95, (x, y, zb + .475), B['oranye'], n=8) for x, zb in ((6.03, 3.45), (6.37, 2.95), (a, 2.4), (b, 2.4), (7.63, 2.95), (7.97, 3.45))]
def papan_harga(x, y, naik, B):
    """papan tanah tanpa angka: hanya panah naik (hijau) atau turun (merah)"""
    w = mat('panah_naik', '#22B455', emi=.55) if naik else mat('panah_turun', '#E8382E', emi=.55); s = 1 if naik else -1; zc = 2.35; d = .75      # d: papan dinaikkan supaya tidak tertutup subtitle
    with grup('papan_harga'):
        for a in (-.8, .8): kotak('kaki_ph', x + a - .06, x + a + .06, y - .05, y + .07, 0, 3.3 + d, B['kayu'], .01)
        kotak('bingkai', x - 1.32, x + 1.32, y - .12, y - .04, 1.25 + d, 3.55 + d, B['kayu'], .03); kotak('muka', x - 1.22, x + 1.22, y - .15, y - .11, 1.35 + d, 3.45 + d, mat('muka_papan', '#FFF8E6', emi=.25), .01); tulisan('HARGA', x, y - .17, 3.12 + d, .50, '#2A2230')
        for dx, k in ((-.42, 1.), (.38, .78), (.86, .55)):
            V = [(-.14, -.55), (.14, -.55), (.14, .05), (.34, .05), (0, .60), (-.34, .05), (-.14, .05)]; V = [(x + dx + u * k, y - .17, 2.16 + d - (1 - k) * .55 * s + s * v * k) for u, v in V]; malha('panah_ph', V, [tuple(range(7)) if naik else tuple(range(6, -1, -1))], w)
def meja_trotoar(B):
    """meja calon pembeli di trotoar depan warung"""
    with grup('meja_trotoar'): meja(1.62, -.84, .07, .95, .46, B, .66); cil('bangku', .19, .42, (.62, -.84, .28), B['plastik'], n=16, r2=.15)
def bangun(malam=False, salah=False):
    """bangunan jadi, dikunci sejak shot 1 disetujui. salah = jembatan versi pertama, atap kontrakan belum jadi taman"""
    B = bahan(); malam and malamkan(B); dasar(malam); kampung(B); gang(B); warung(B); kontrakan(B); parkir(B); rumah(B); taman_belakang(B)
    if salah: jembatan_salah(B); bpy.data.objects.remove(GRUP['tritis1'])      # tritis pintu bertabrakan dengan jembatan rendah
    else: taman_atap(B); jembatan(B)
    malam and lampu_malam(); return B
def A1(): bangun()
def A3():
    B = bahan(); dasar(); B['padat'] = B['paving'] = chao4('padat', ('#7A5638', '#8C6644', '#9C7652', '#B08A62'), 1.6, racha=0.); kampung(B); tanah_kosong(B); pagar_merah(B); rumah_bayangan(B); dapur(B); garis_merah(JALUR_DAPUR)
def A9(): bangun(salah=True)
def A11(): B = bangun(malam=True); papan_harga(12.9, -.55, True, B); luz((12.9, -2.6, 4.0), 45, '#FFE8C0', .15, True); meja_trotoar(B)
