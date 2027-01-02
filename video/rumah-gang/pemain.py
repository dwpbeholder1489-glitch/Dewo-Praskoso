# pemain.py : pemain "Rumah yang Dibelah Gang". Dasar (kulit, mata, sandal, kamu) dari Eps Kloset; di sini warga kampung, kucing, dan sepeda.
from pemain_dasar import *
def _peci(c, p):      # peci hitam
    q = pol([(-.36, .02), (-.33, -.29), (.33, -.29), (.36, .02)]); c.drawPath(q, S(E)); c.drawPath(q, F('#2A2A34', 1, gl((-.36, 0), (.36, 0), ['#4A4A58', '#2A2A34', '#16161C'], [0, .45, 1]))); t = el(0, -.29, .33, .065); c.drawPath(t, F('#4A4A58')); c.drawPath(t, S(.020)); c.drawLine(-.34, -.045, .34, -.045, S(.016, '#5E5E6E', .8))
B.HAT['peci'] = _peci; B.YH['peci'] = -.30
def _jilbab(a, b, d):
    def g(c, p):
        luar = cur([(-.50, -.16), (-.36, -.46), (0, -.58), (.36, -.46), (.50, -.16), (.54, .22), (.60, .62), (.34, .84), (0, .90), (-.34, .84), (-.60, .62), (-.54, .22)], True, .9); q = skia.Path(luar)
        if not p.costas: v = (p.vira or 0) * .55; q.addPath(cur([(x + v, y) for x, y in ((-.30, -.22), (0, -.34), (.30, -.22), (.385, .08), (.27, .38), (0, .50), (-.27, .38), (-.385, .08))], True, 1.)); q.setFillType(skia.PathFillType.kEvenOdd)
        c.drawPath(q, F(b, 1, gl((-.5, -.3), (.5, .6), [a, b, d], [0, .5, 1]))); c.drawPath(q, S(.030)); [c.drawPath(cur(P), S(.016, d, .9)) for P in ([(-.38, .46), (-.16, .66), (.10, .68)], [(-.48, .34), (-.42, .56), (-.28, .74)], [(.42, .44), (.30, .62), (.12, .76)])]
    return g
for n, c in dict(ungu=('#C09AE0', '#9A68C8', '#6E4298'), merahmuda=('#FFB0C4', '#F07C9C', '#C04E72')).items(): B.HAT['jilbab_' + n] = _jilbab(*c); B.YH['jilbab_' + n] = 0.
def warga(nama, c, celana, **k): EL[nama] = D(EL['kamu'], roupa=lambda *a: kaos(*a, cor=c), lengan=c[1], celana=celana, **k)
BIRU, KUNING, HIJAU, UNGU, MERAH = ('#8CC8F8', '#3E8EDC', '#2A6CB0', '#184470'), ('#FFE48A', '#F4C02C', '#CC9818', '#8A620A'), ('#9ADC84', '#52AE48', '#388A34', '#1E561E'), ('#D0B0F0', '#9A68C8', '#744A9E', '#452866'), ('#FF9A8A', '#E0483C', '#B2302A', '#701A18')
warga('warga_biru', BIRU, '#6A5040'); warga('warga_hijau', HIJAU, '#3E4A6A', w=(.275, .365), h=.90); warga('warga_merah', MERAH, '#4A4C58', w=(.24, .30), h=.98); warga('anak', KUNING, '#3E6AA8', w=(.235, .29), h=.70)
EL['warga_tua'] = D(EL['tetangga'], roupa=lambda *a: kaos(*a, cor=('#F8E8C4', '#E4C890', '#BC9A60', '#7E6234')), lengan='#E4C890', celana='#5E5A70')
def _baju_rt(c, w, h, t, costas):      # kemeja safari cokelat muda + lencana
    kaos(c, w, h, t, costas, ('#FFFFFF', '#EEF2F8', '#C2CCDC', '#6E7C94'))
    if not costas: c.drawLine(t * .6, .04, t * .6, h, S(.016, '#8C9AB0')); [c.drawCircle(t * .6 + .03, h * y, .015, F('#6E7C94')) for y in (.25, .5, .75)]; q = ret(.10 + t, .24 * h, .22 + t, .44 * h, .02); c.drawPath(q, S(.014, '#8C9AB0')); c.drawPath(ret(.11 + t, .20 * h, .21 + t, .26 * h), F('#D8433A'))
EL['pakrt'] = D(EL['kamu'], chapeu='peci', cab='#4A464E', cab2='#2E2A32', roupa=_baju_rt, lengan='#EEF2F8', celana='#3A4460', w=(.285, .375), h=.94, perna=.12, bigode=('#4A464E', 1.05, 'escova'))
EL['ibu'] = D(EL['kamu'], chapeu='jilbab_merahmuda', roupa=lambda *a: vestido(*a, cor=('#8AD8CC', '#3EA898', '#2C8476', '#17524A')), lengan='#3EA898', celana='#2C8476', w=(.25, .40), h=1.20, perna=.10, sino=1)
EL['mbak'] = D(EL['kamu'], chapeu='jilbab_ungu', roupa=lambda *a: vestido(*a, cor=('#FFD89A', '#F2AE52', '#CC8630', '#84500F')), lengan='#F2AE52', celana='#CC8630', w=(.23, .37), h=1.16, perna=.10, sino=1)
def tas(tangan='D', w='#E8473C'):
    """kantong belanja berisi daun bawang, menggantung di tangan"""
    def g(c, s, q):
        x, y = s.J[tangan]; c.save(); c.translate(x, y); c.rotate(5 * math.sin(q * .42)); traco(c, [(-.12, .22), (0, .02), (.12, .22)], [.03, .03, .03], TR)
        for i, a in enumerate((-.10, -.02, .06)): traco(c, [(a, .30), (a * 1.3, .02), (a * 1.9 + .02, -.16)], [.05, .05, .03], ('#4EA040', '#74C04E', '#3E8A3A')[i])
        q_ = pol([(-.24, .20), (.24, .20), (.20, .66), (-.20, .66)]); c.drawPath(q_, S(E)); c.drawPath(q_, F(w)); c.drawPath(pol([(-.23, .28), (.23, .28), (.22, .36), (-.22, .36)]), F('#FFF2DC')); c.restore()
    return g
# ------------------------------------------------------------ hewan & kendaraan (sprite, asal di kaki, y ke bawah)
def kucing(c, t, arah=1, c0=('#FFC07A', '#F0943C', '#B8641C')):
    """kucing oranye jalan santai, kepala menoleh ke kamera"""
    c.save(); c.scale(arah, 1); L = .11
    for x, f in ((-.34, 0), (.26, math.pi), (-.22, math.pi), (.38, 0)): d = L * math.sin(t * 9 + f); traco(c, [(x, -.34), (x + d * .4, -.16), (x + d, -.02)], [.145, .125, .125], TR); traco(c, [(x, -.34), (x + d * .4, -.16), (x + d, -.02)], [.095, .078, .078], c0[1])
    ek = [(-.48, -.50), (-.70, -.62), (-.74 + .05 * math.sin(t * 5), -.88), (-.60 + .10 * math.sin(t * 5), -1.06)]; traco(c, ek, [.15, .14, .13, .11], TR); traco(c, ek, [.095, .09, .08, .065], c0[1])
    q = cur([(-.54, -.44), (-.40, -.64), (0, -.62), (.38, -.66), (.52, -.46), (.36, -.27), (0, -.25), (-.40, -.26)], True, .9); c.drawPath(q, S(E)); c.drawPath(q, F(c0[1], 1, gl((0, -.66), (0, -.25), [c0[0], c0[1], c0[2]], [0, .5, 1]))); [traco(c, [(x, -.635), (x + .02, -.48)], [.05, .02], c0[2]) for x in (-.28, -.12, .04)]
    c.translate(.54, -.78 + .015 * math.sin(t * 18))
    for s in (-1, 1): q = pol([(s * .25, -.10), (s * .24, -.40), (s * .05, -.24)]); c.drawPath(q, S(E)); c.drawPath(q, F(c0[1]))
    q = el(0, 0, .31, .265); c.drawPath(q, S(E)); c.drawPath(q, F(c0[1], 1, gr((-.08, -.08), .36, [c0[0], c0[1], c0[2]], [0, .6, 1]))); c.drawPath(el(.03, .10, .16, .11), F('#FFF4E4')); [traco(c, [(x, -.25), (x * .8, -.13)], [.045, .02], c0[2]) for x in (-.08, .03, .14)]
    for s in (-1, 1): c.drawPath(el(.02 + s * .125, -.02, .066, .078), F('#FFFFFF')); c.drawPath(el(.02 + s * .125, -.02, .066, .078), S(.016)); c.drawPath(el(.035 + s * .125, -.015, .034, .050), F('#1E1216'))
    c.drawPath(el(.03, .065, .030, .020), F('#C0505A')); c.drawPath(cur([(-.03, .125), (.0, .145), (.03, .115), (.06, .145), (.09, .125)]), S(.016)); c.restore()
def sepeda(c, t, arah=1):
    """anak bersepeda, tampak samping"""
    c.save(); c.scale(arah, 1); a = t * 7.5; r = .36; J = [(-.58, -r), (.62, -r)]
    for x, y in J:
        c.drawCircle(x, y, r - .03, S(.085)); c.drawCircle(x, y, r - .075, S(.022, '#D8DCE6'))
        for i in range(6): b = a + i * math.pi / 3; c.drawLine(x, y, x + (r - .07) * math.cos(b), y + (r - .07) * math.sin(b), S(.012, '#AEB4C2'))
    poros = (-.05, -.34); pdl = [(poros[0] + .15 * math.cos(a + k), poros[1] + .15 * math.sin(a + k)) for k in (0, math.pi)]; pgl = (-.20, -1.02); bahu = (.06, -1.58)
    def kaki(p, w): l = np.array(p) - pgl; n = np.hypot(*l); k = math.sqrt(max(.001, .42 ** 2 - (n / 2) ** 2)); m = np.array(pgl) + l / 2 + np.array([-l[1], l[0]]) / n * k * (1 if -l[1] > 0 else -1); traco(c, [pgl, tuple(m), p], [.24, .19, .15], TR); traco(c, [pgl, tuple(m)], [.19, .15], w); traco(c, [tuple(m), p], [.13, .10], KULIT[1]); q = ret(p[0] - .07, p[1] - .03, p[0] + .15, p[1] + .05, .03); c.drawPath(q, F('#2C4E8A')); c.drawPath(q, S(.018))
    kaki(pdl[1], '#2E5288'); rg_ = [[J[0], (-.20, -.80), (.46, -.84), poros, J[0]], [(-.20, -.90), poros], [J[1], (.46, -.84), (.42, -1.02)]]
    for w, k in ((.085, TR), (.050, '#E0483C')): [c.drawPath(pol(P, False), S(w, k)) for P in rg_]
    c.drawPath(ret(-.36, -.97, -.06, -.89, .04), F('#2A2A34')); c.drawLine(.34, -1.05, .46, -1.02, S(.05)); kaki(pdl[0], '#3E6AA8')
    q = cur([(-.34, -1.0), (-.28, -1.36), (-.10, -1.68), (.14, -1.68), (.20, -1.40), (.02, -1.0)], True, .7); c.drawPath(q, S(E)); c.drawPath(q, F(KUNING[1], 1, gl((-.3, 0), (.2, 0), list(KUNING[:3]), [0, .5, 1]))); traco(c, [bahu, (.24, -1.30), (.38, -1.10)], [.19, .15, .13], TR); traco(c, [bahu, (.24, -1.30), (.38, -1.10)], [.13, .095, .085], KULIT[1]); traco(c, [bahu, (.17, -1.42)], [.17, .15], KUNING[1])
    c.translate(.10, -2.06 + .012 * math.sin(a * 2)); c.scale(.92, .92); p = D(q=int(t * 30), vira=.10, cara=dict(B.__dict__.get('CARA', {}).get('feliz', {}), o='ponto', b='aberta' if 0 else 'sorri'), ang=4); B.cabeca(c, EL['anak'], p); c.restore()
# ------------------------------------------------------------ tambahan shot 12, 37, 45
def _rompi(c, w, h, t, costas):      # tukang balon: kaus belang + rompi merah
    kaos(c, w, h, t, costas, ('#FFFFFF', '#FFF4E0', '#D8C8B0', '#8A7A66')); b = w[1]; [c.drawLine(-b * 1.2, y * h, b * 1.2, y * h, S(.045, '#3E8EDC')) for y in (.18, .36, .54, .72, .90)]
    for s in (-1, 1): q = pol([(s * b * 1.3, -.1), (s * .13 + t * .6, -.1), (s * .16 + t * .6, h * 1.2), (s * b * 1.3, h * 1.2)]); c.drawPath(q, F('#D8382E')); c.drawPath(q, S(.018))
def _topi(c, p):      # topi merah tanpa pinggiran lebar, supaya wajah terlihat dari atas
    q = cur([(-.40, .04), (-.38, -.20), (-.18, -.34), (.18, -.34), (.38, -.20), (.40, .04)], False, .9); q.close(); c.drawPath(q, S(E)); c.drawPath(q, F('#E0483C', 1, gl((-.4, 0), (.4, 0), ['#FF8A7A', '#E0483C', '#A82E26'], [0, .45, 1]))); q = cur([(-.34, .02), (0, .13), (.34, .02), (0, -.04)], True, .9); c.drawPath(q, S(.03)); c.drawPath(q, F('#A82E26'))
B.HAT['topi'] = _topi; B.YH['topi'] = -.28
EL['balon'] = D(EL['kamu'], chapeu='topi', roupa=_rompi, lengan='#FFF4E0', celana='#3A4460', w=(.265, .33), h=.96, perna=.12, bigode=('#2B2228', 1.0, 'escova'))
def _kemeja(c, w, h, t, costas):     # calon pembeli: kemeja biru muda + dasi
    kaos(c, w, h, t, costas, ('#E8F4FF', '#B4D4F4', '#86ACD4', '#41618A'))
    if not costas: x = t * .6; q = pol([(x - .05, .02), (x + .05, .02), (x + .075, h * .62), (x, h * .74), (x - .075, h * .62)]); c.drawPath(q, F('#C8342C')); c.drawPath(q, S(.016))
EL['calon'] = D(EL['kamu'], roupa=_kemeja, lengan='#B4D4F4', celana='#4A4050', w=(.28, .36), h=.94)
WARNA_BALON = ('#E8382E', '#FFC928', '#2E8FE0', '#3EAE4E', '#F07CB0', '#F58A2C', '#8E5CD0')
def tali_balon(c, s, q, kena=1.):
    """dua puluh tali lemas di genggaman, ujungnya sisa karet"""
    x, y = s.J['D']; r = np.random.default_rng(4)
    for i in range(20):
        a = (i - 9.5) / 9.5; L = r.uniform(.75, 1.15); g = .05 * math.sin(q * .30 + i); naik = r.uniform(.55, .95); P = [(x, y), (x + a * .20, y - naik * .60), (x + a * .46 + g, y - naik * .52), (x + a * .60 + g, y + L * .25), (x + a * .62 + g * 1.6, y + L * .95)]
        c.drawPath(cur(P, False, .8), S(.050, '#3A3440')); c.drawPath(cur(P, False, .8), S(.026, '#FFFFFF')); u, v = P[-1]; w = WARNA_BALON[i % 7]; k = pol([(u + 1.5 * a_, v + 1.5 * b_) for a_, b_ in ((-.03, -.04), (.05, -.03), (.09, .09), (.03, .05), (.01, .15), (-.04, .06), (-.09, .10))]); c.drawPath(k, S(.026)); c.drawPath(k, F(w))
def balon(c, w, r=.30):
    q = cur([(0, -r * 1.25), (r * .95, -r * .55), (r * .62, r * .55), (0, r), (-r * .62, r * .55), (-r * .95, -r * .55)], True, 1.); c.drawPath(q, S(.035)); c.drawPath(q, F(w)); c.drawPath(el(-r * .35, -r * .55, r * .16, r * .28), F('#FFFFFF', .75))
def letus(c, w, k, sem=0):
    """balon meletus: bintang kuning-putih dan serpihan karet. k 0..1"""
    r = np.random.default_rng(sem); R = .34 + .30 * k; P = [(R * (1 if i % 2 else .48) * math.cos(i * math.pi / 9 + sem), R * (1 if i % 2 else .48) * math.sin(i * math.pi / 9 + sem)) for i in range(18)]; c.drawPath(pol(P), S(.05)); c.drawPath(pol(P), F('#FFE24A')); c.drawPath(pol([(x * .55, y * .55) for x, y in P]), F('#FFFFFF'))
    for i in range(7): a = i * .9 + sem; d = R * 1.35; x, y = d * math.cos(a), d * math.sin(a); c.save(); c.translate(x, y); c.rotate(math.degrees(a)); q = pol([(-.05, -.06), (.09, -.03), (.04, .02), (.11, .06), (-.05, .05)]); c.drawPath(q, S(.028)); c.drawPath(q, F(w)); c.restore()
def serpih(c, sem):
    w = WARNA_BALON[sem % 7]; c.rotate(sem * 47); q = pol([(-.09, -.07), (.05, -.09), (.11, .0), (.03, .03), (.05, .10), (-.07, .06)]); c.drawPath(q, S(.028)); c.drawPath(q, F(w))
def kucing_duduk(c, t, kaget=False, c0=('#FFC07A', '#F0943C', '#B8641C'), lihat=0.):
    """kucing oranye duduk menghadap kamera; kaget = bulu berdiri"""
    tl = [(.20, -.08), (.46, -.10), (.56 + .03 * math.sin(t * 4), -.30), (.46, -.44)] if not kaget else [(.18, -.12), (.44, -.34), (.42, -.70), (.50, -1.05)]
    for w, k in ((.15 if not kaget else .26, TR), (.10 if not kaget else .20, c0[1])): traco(c, tl, [w, w, w, w * .8], k)
    q = cur([(-.28, -.02), (-.30, -.30), (-.17, -.62), (.17, -.62), (.30, -.30), (.28, -.02)], True, .8); c.drawPath(q, S(E)); c.drawPath(q, F(c0[1], 1, gl((-.3, 0), (.3, 0), list(c0), [0, .5, 1]))); c.drawPath(el(0, -.30, .13, .20), F('#FFF4E4'))
    for s in (-1, 1): e = el(s * .12, -.045, .10, .06); c.drawPath(e, S(.035)); c.drawPath(e, F('#FFF4E4'))
    c.translate(0, -.84)
    if kaget: P = [((.44 if i % 2 else .33) * math.cos(i * math.pi / 11), (.38 if i % 2 else .28) * math.sin(i * math.pi / 11)) for i in range(22)]; c.drawPath(pol(P), S(E)); c.drawPath(pol(P), F(c0[1]))
    for s in (-1, 1): q = pol([(s * .28, -.10), (s * .28, -.42), (s * .06, -.25)]); c.drawPath(q, S(E)); c.drawPath(q, F(c0[1]))
    q = el(0, 0, .33, .28); kaget or c.drawPath(q, S(E)); c.drawPath(q, F(c0[1], 1, gr((-.08, -.08), .38, list(c0), [0, .6, 1]))); c.drawPath(el(0, .10, .17, .12), F('#FFF4E4')); [traco(c, [(x, -.26), (x * .7, -.13)], [.045, .02], c0[2]) for x in (-.11, 0, .11)]; k = 1.25 if kaget else 1.
    for s in (-1, 1): e = el(s * .13, -.02, .072 * k, .082 * k); c.drawPath(e, F('#FFFFFF')); c.drawPath(e, S(.016)); c.drawPath(el(s * .13 + lihat * .03, -.01, .036 / k, .052 / k), F('#1E1216'))
    c.drawPath(el(0, .065, .030, .020), F('#C0505A')); c.drawPath(cur([(-.06, .115), (-.03, .14), (0, .115), (.03, .14), (.06, .115)]), S(.016))
def mangkuk_tumpah(c, s, q):
    """mangkuk soto miring di tangan kanan; kuahnya mengucur ke arah luar"""
    x, y = s.J['D']; c.save(); c.translate(x, y); c.scale(-1, 1)
    p = cur([(-.20, .02), (-.34, .16), (-.38, .48), (-.34, .78), (-.27, .78), (-.24, .46), (-.14, .18)], True, .8); c.drawPath(p, S(.045)); c.drawPath(p, F('#F7B733'))
    for a, b, r in ((-.52, .40, .05), (-.16, .62, .045), (-.50, .66, .035), (-.44, .10, .04)): c.drawCircle(a, b, r, S(.030)); c.drawCircle(a, b, r, F('#F7B733'))
    c.rotate(-34); q_ = cur([(-.30, -.06), (-.22, .14), (0, .20), (.22, .14), (.30, -.06)], False, .9); q_.close(); c.drawPath(q_, S(.045)); c.drawPath(q_, F('#FFFFFF')); c.drawLine(-.24, .05, .24, .05, S(.030, '#2E8FE0')); e = el(0, -.06, .30, .075); c.drawPath(e, S(.035)); c.drawPath(e, F('#F2A92A')); c.restore()
def asap(c, t, sem=0, a=.8):
    """uap soto"""
    for i in range(4):
        u = (t * .45 + i / 4 + sem * .13) % 1; x = .16 * math.sin(u * 6 + sem + i); y = -1.7 * u; r = .10 + .20 * u; k = a * math.sin(math.pi * min(1, u * 1.05 + .05)); c.drawCircle(x, y, r, F('#FFFFFF', .55 * k)); c.drawCircle(x + r * .6, y + r * .4, r * .62, F('#FFFFFF', .45 * k))
