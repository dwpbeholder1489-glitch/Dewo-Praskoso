"""Narasi CapCut (kecepatan asli) + efek suara buatan kode -> som/mix.wav. Tanpa musik dan tanpa rekaman orang lain.
Pakai: python som/campur.py      Waktu efek mengikuti frasa narasi (plano.kata), jadi ikut bergeser bila narasi diganti."""
import os, subprocess, sys, tempfile, wave
import numpy as np
A = os.path.dirname(os.path.abspath(__file__)); H = os.path.dirname(A); M = os.path.expanduser('~/.2-5d-skill/engine/motor'); sys.path[:0] = [M + '/som', M, H]
import sons as B, plano
SR = B.SR; W = lambda n, f=1: plano.kata(n, f) / 30; S0 = lambda n: plano.SHOT[n - 1]['q'][0] / 30
def baca(f): return np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.int16).astype(float) / 32768
T_ = tempfile.mkdtemp(); subprocess.run([sys.executable, '-I', H + '/../../sfx/gen.py', T_], check=True, stdout=subprocess.DEVNULL); G = {k: baca(f'{T_}/{k}.wav') for k in ('whoosh', 'pop', 'tik', 'kardus')}
mono = lambda x: x.mean(1) if x.ndim == 2 else x
def deret(x, sela, kali, naik=1.):
    d = int(sela * SR); o = np.zeros(d * (kali - 1) + len(x))
    for i in range(kali): o[i * d:i * d + len(x)] += x * naik ** i
    return o
E = [  # detik, bunyi, volume, keterangan
 (.05, deret(B.passo(1, 190), .30, 6), .12, 'langkah warga lewat'), (S0(2) + .1, G['pop'], .18, 'gang menyala'), (S0(3) + .1, G['pop'], .18, 'warung menyala'), (S0(4) + .1, G['pop'], .18, 'rumah menyala'), (S0(5) + .1, G['pop'], .18, 'jembatan menyala'),
 (S0(6), mono(B.passa(.9, .6, 1800, 300, .7, 5)), .26, 'bangunan masuk tanah'), (S0(7) + .33, G['kardus'], .30, 'papan harga jatuh'), (W(7, 2) + .1, deret(G['tik'], .3, 3), .20, 'panah turun'),
 (W(8) + .95, mono(B.passa(.3, .12, 900, 2600, .6, 3)), .14, 'garis ukur gang'), (S0(9) + .22, deret(B.baque(.25, 90, 2), .2, 2), .28, 'dua roti mendarat'), (S0(10) + .4, deret(G['tik'], .55, 3), .16, 'kotak kosong berkedip'),
 (W(11, 2) + .22, deret(B.madeira(190, .4, 3), .17, 2), .36, 'dua pagar jatuh'), (S0(12) + .1, G['whoosh'], .18, 'dapur muncul'), (W(12, 2) - .25, deret(B.passo(4, 210), .16, 8), .16, 'satu kampung masuk dapur'), (W(13) + 1.0, B.tinido(1900, .4, 2), .16, 'sendok kena panci'),
 (W(14, 2) - .1, mono(B.passa(.6, .35, 400, 1900, .7, 2)), .22, 'pagar terangkat'), (W(15) + .1, deret(B.madeira(420, .18, 4), .11, 8), .16, 'paving terpasang'), (W(15, 2) + .2, deret(B.tinido(1500, .3, 5), .17, 4), .15, 'lampu tertancap'), (W(15, 3) + .1, deret(B.madeira(260, .2, 6), .09, 7), .15, 'tutup selokan'),
 (W(16), deret(B.passo(7, 200), .25, 6), .14, 'jalan berirama'), (W(17) + .95, B.gemido(.55, 78, .8, 3), .20, 'perut bunyi'), (W(18, 2) + .25, B.baque(.5, 58, 3), .32, 'warung mendarat'), (S0(19) + .05, mono(B.passa(.5, .3, 400, 1600, .7, 6)), .18, 'atap diangkat'),
 (W(20) + .1, G['pop'], .18, 'sisi jalan'), (W(20, 2) + .1, G['pop'], .18, 'sisi gang'), (W(20, 2) + .7, B.boing(.4, 210), .16, 'dua pembeli tabrakan'), (W(21) + 2.45, B.tinido(2300, .5, 2), .14, 'senyum dua muka'),
 (W(22, 2) - .08, deret(B.baque(.4, 62, 5), .3, 2), .28, 'dua kontrakan mendarat'), (W(23) + .2, mono(B.passa(.5, .3, 500, 2000, .7, 8)), .15, 'panah dari pintu'), (W(24) + .9, deret(B.madeira(300, .2, 9), .16, 3), .24, 'tok tok tok'), (W(24, 2) + 1.45, B.papel(.25, 4), .16, 'tirai bergerak'),
 (S0(25) + .2, deret(G['pop'], .23, 3), .16, 'tiga zona'), (W(26) + .35, B.freada(.5, 3), .07, 'mobil parkir'), (W(26, 2) + .2, deret(B.passo(3, 300), .25, 3), .16, 'motor berjajar'), (S0(27) + .15, B.baque(.45, 60, 7), .26, 'lantai satu'), (W(27) + 1.2, B.baque(.45, 66, 8), .26, 'lantai dua'), (W(27, 2) + .35, B.madeira(240, .3, 5), .24, 'atap mendarat'),
 (S0(28) + .2, B.capim(.4, 3), .16, 'taman tumbuh'), (W(29) + .1, deret(B.estalo(500, 700, .1), .3, 2), .18, 'jendela salah'), (W(30, 3) - .2, deret(G['tik'], .9, 2), .16, 'sendok berhenti'), (W(31), deret(G['tik'], .25, 8), .18, 'jam berputar'), (W(32, 2) + .05, mono(B.passa(.7, .45, 350, 1300, .6, 4)), .20, 'jendela naik'),
 (W(33) - .1, B.tinido(2600, .6, 2), .14, 'cahaya masuk'), (W(35) + .9, deret(B.madeira(330, .2, 2), .14, 7), .18, 'papan jembatan'), (S0(36) + .2, B.estalo(260, 150, .25), .22, 'terlalu rendah'),
 (W(37) + .75, deret(B.estalo(900, 300, .07), .11, 6), .34, 'balon meletus'), (W(38) + .1, mono(B.passa(.7, .45, 350, 1500, .6, 9)), .22, 'jembatan naik'), (W(39) + .1, deret(B.passo(5, 210), .26, 5), .13, 'rombongan lewat'), (S0(40) + .15, deret(B.madeira(280, .2, 3), .13, 6), .17, 'papan taman'),
 (S0(41) + .2, deret(G['pop'], .24, 4), .15, 'isi taman'), (W(42, 2) + .05, deret(B.clique(.08, 900, 6000, .004, 2), .25, 4), .24, 'lampu gang satu per satu'), (W(43, 2) + .1, B.vapor(.7, 3, .1, .35), .10, 'soto mengebul'), (S0(44) + .2, G['kardus'], .22, 'papan murah muncul lagi'), (W(45) + .1, deret(B.estalo(400, 900, .1), .16, 3, 1.15), .24, 'panah harga naik')]
if __name__ == '__main__':
    N = round(plano.NQ / 30 * SR); v = baca(A + '/narasi.m4a'); v = np.pad(v, (0, max(0, N - len(v))))[:N]; e = np.zeros(N + 5 * SR); E.sort(key=lambda x: x[0])
    for t, x, vol, k in E:
        x = np.asarray(mono(np.asarray(x)), float); x = x / (np.abs(x).max() + 1e-9) * vol * .7; f = min(len(x) // 2, int(.01 * SR)); x[-f:] *= np.linspace(1, 0, f); i = int(t * SR); e[i:i + len(x)] += x
    e = e[:N]; r = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); print(len(E), 'efek; narasi %.1f dB, efek %.1f dB' % (r(v), r(e))); jarak = [(round(b[0] - a[0], 2), a[3], b[3]) for a, b in zip(E, E[1:]) if b[0] - a[0] < .25]; print('terlalu rapat:', jarak)
    x = v + e; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'volume=6dB,alimiter=limit=0.84:level=disabled:attack=3:release=60', '-ar', '48000', '-ac', '2', A + '/mix.wav'], input=(np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
    open(A + '/legendas.tsv', 'w').close()      # subtitle sudah digambar di cena2d.py
