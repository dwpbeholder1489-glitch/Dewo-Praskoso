"""Musik latar "Lampu Sensor" — SELURUHNYA disintesis dari kode (sinus, segitiga, derau), tanpa sampel pihak lain.
Jalankan dari folder proyek: python3 musik/buat_musik.py → public/musik/musik.m4a. Seed tetap → hasil sama.

Bagian (detik, mengikuti src/waktu.ts): hook 0–17 · solusi 17–38 · MASALAHNYAAA 38,5 · kamar mandi 40–69 · kebalik 69–89 · sistem 89–115 · bisnis 115–137 · refleksi Bagian (detik, mengikuti narasi src/waktu.ts): hook 0–17 · Inggris abad 19 17–61 (mimpi 52–56) · model bisnis 61–87 · turun & kompetitor 87–120 · zaman sekarang 120–156 · refleksi 156–195 · penutup 195–209,6 lalu hening. penutup 137–165, lalu hening.
"""
import os, shutil, subprocess, wave
import numpy as np

SR = 44100
DUR = 170.0
N = int(DUR * SR)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "musik")
rng = np.random.default_rng(7)
T = np.zeros(N)

def hz(m): return 440 * 2 ** ((m - 69) / 12)

def nada(t0, dur, midi, vol, kind="pluck", decay=6.0):
    i0 = int(t0 * SR); n = int(dur * SR)
    if i0 >= N: return
    n = min(n, N - i0)
    t = np.arange(n) / SR; f = hz(midi)
    if kind == "pluck":   # klavesin/pluck: harmonik + luruh cepat
        w = np.sin(2*np.pi*f*t) + .5*np.sin(4*np.pi*f*t) + .25*np.sin(6*np.pi*f*t) + .12*np.sin(8*np.pi*f*t)
        env = np.exp(-decay * t)
    elif kind == "bas":
        w = np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t); env = np.exp(-3 * t)
    elif kind == "pad":
        w = sum(np.sin(2*np.pi*f*(1+d)*t) for d in (-.004, 0, .004)) / 3
        a = min(.6, dur/3); env = np.clip(np.minimum(t/a, (dur-t)/a), 0, 1)
    else:
        w = 2*np.abs(2*((f*t) % 1)-1)-1; env = np.exp(-decay*t)
    att = np.clip(t / 0.004, 0, 1)
    T[i0:i0+n] += vol * w * env * att

def perkusi(t0, kind, vol):
    i0 = int(t0 * SR)
    if i0 >= N: return
    n = min(int(.25 * SR), N - i0); t = np.arange(n) / SR
    if kind == "kick": w = np.sin(2*np.pi*(50 + 90*np.exp(-30*t))*t) * np.exp(-9*t)
    elif kind == "hat": w = rng.standard_normal(n) * np.exp(-60*t) * .5
    else: w = rng.standard_normal(n) * np.exp(-18*t) * .7 + np.sin(2*np.pi*190*t)*np.exp(-20*t)*.4
    T[i0:i0+n] += vol * w

def akor_loop(a, b, bpm, prog, pola, vol, kind="pluck", oktaf=0, decay=6.0):
    beat = 60 / bpm; t = a; k = 0
    while t < b - 1e-6:
        akor = prog[(k // len(pola)) % len(prog)]
        step = pola[k % len(pola)]
        if step is not None:
            nada(t, beat * 1.2, akor[step % len(akor)] + 12 * (step // len(akor)) + oktaf, vol, kind, decay)
        t += beat / 2; k += 1

# 1) hook (0–17.2): pluck jenaka C mayor, sedikit "ngedumel"
C1 = [[60,64,67],[57,60,64],[65,69,72],[67,71,74]]
akor_loop(0.2, 17.1, 112, C1, [0,1,2,1,0,2,1,2], .09, "pluck", 12, 9)
akor_loop(0.2, 17.1, 112, [[48],[45],[41],[43]], [0,None,None,0,None,None,0,None], .16, "bas")
# 2) solusi & bangga (17.3–38.4): groove cerah G mayor 118 bpm, drum masuk di 25.9
G2 = [[67,71,74],[64,67,71],[60,64,67],[62,66,69]]
akor_loop(17.3, 38.4, 118, G2, [0,1,2,1,0,2,1,2], .085, "pluck", 12, 10)
akor_loop(17.3, 38.4, 118, [[43],[40],[36],[38]], [0,None,0,None,0,None,0,0], .16, "bas")
beat = 60 / 118; t = 25.95
while t < 38.3:
    perkusi(t, "kick", .2); perkusi(t + beat/2, "hat", .06)
    if int((t - 25.95) / beat) % 2 == 1: perkusi(t, "snare", .09)
    t += beat
for m in (55, 62, 67, 71): nada(36.4, 1.8, m, .07, "tri", 2.5)
# 3) MASALAHNYAAA (38.5): hening + hentakan rendah
for m in (36, 43, 46): nada(38.62, 1.7, m, .1, "tri", 1.8)
# 4) kamar mandi & semua penghuni (40.5–69): D minor jenaka 100 bpm (pizzicato)
Dm = [[62,65,69],[58,62,65],[57,61,64],[62,65,69]]
akor_loop(40.6, 69.0, 100, Dm, [0,None,2,1,None,2,0,None], .08, "pluck", 12, 12)
akor_loop(40.6, 69.0, 100, [[38],[34],[33],[38]], [0,None,None,0,None,None,0,None], .15, "bas")
beat = 60 / 100; t = 51.6
while t < 68.9:
    perkusi(t, "kick", .14); perkusi(t + beat/2, "hat", .05)
    t += beat
# 5) kebalik & filosofi (69.1–89): pad + pluck pelan A minor, hentakan di 81.3
for i, ak in enumerate([[57,60,64],[53,57,60],[48,52,55],[55,59,62]]):
    for m in ak: nada(69.2 + i * 3.0, 3.3, m, .05, "pad")
akor_loop(69.2, 81.2, 84, [[69,72,76],[65,69,72],[60,64,67],[67,71,74]], [2,None,1,None,0,None,1,None], .05, "pluck", 0, 5)
for m in (45, 52, 57, 60): nada(81.32, 1.4, m, .09, "tri", 2.2)
akor_loop(82.6, 89.0, 92, [[57,60,64],[53,57,60]], [0,None,2,None,1,None,2,None], .06, "pluck", 12, 6)
# 6) sistem & aturan (89–115): E minor ringan 96 bpm
Em = [[64,67,71],[60,64,67],[62,66,69],[59,62,66]]
akor_loop(89.1, 115.0, 96, Em, [0,2,1,2,0,2,1,2], .07, "pluck", 12, 9)
akor_loop(89.1, 115.0, 96, [[40],[36],[38],[35]], [0,None,None,0,None,None,0,None], .14, "bas")
# 7) bisnis zaman sekarang (115.1–137.4): groove modern 104 bpm
F7 = [[65,69,72],[62,65,69],[58,62,65],[60,64,67]]
akor_loop(115.1, 137.4, 104, F7, [0,None,2,1,None,2,0,None], .08, "pluck", 12, 9)
akor_loop(115.1, 137.4, 104, [[41],[38],[34],[36]], [0,None,None,0,None,None,0,None], .15, "bas")
beat = 60 / 104; t = 121.4
while t < 137.3:
    perkusi(t, "kick", .16); perkusi(t + beat/2, "hat", .05)
    t += beat
# 8) refleksi lalu menguat (137.5–165): pad, mayor naik di 153
for i, ak in enumerate([[57,60,64],[53,57,60],[48,52,55],[55,59,62]]):
    for m in ak: nada(137.6 + i * 3.9, 4.2, m, .05, "pad")
akor_loop(143.5, 153.0, 80, [[69,72,76],[65,69,72],[60,64,67],[67,71,74]], [2,None,None,None,1,None,None,None], .05, "pluck", 0, 4)
C8 = [[60,64,67],[55,59,62],[57,60,64],[53,57,60]]
akor_loop(153.2, 165.0, 100, C8, [0,None,1,None,2,None,1,None], .08, "pluck", 0, 6)
akor_loop(156.0, 165.0, 100, C8, [None,2,None,1,None,0,None,2], .06, "pluck", 12, 8)
akor_loop(153.2, 165.0, 100, [[48],[43],[45],[41]], [0,None,None,None,0,None,0,None], .14, "bas")

# selubung: bagian kecil saat narasi; memudar sebelum "Komen satu kata"
env = np.ones(N); tt = np.arange(N) / SR
env *= np.clip((165.3 - tt) / 0.8, 0, 1)
env *= np.clip(tt / 0.6, 0, 1)
TRACK = T * env
TRACK /= max(1e-9, np.abs(TRACK).max())
TRACK *= 0.5
os.makedirs(OUT, exist_ok=True)
wavp = os.path.join(OUT, "musik.wav")
with wave.open(wavp, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((TRACK * 32767).astype("<i2").tobytes())
if shutil.which("ffmpeg"):
    subprocess.run(["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", wavp, "-c:a", "aac", "-b:a", "128k", os.path.join(OUT, "musik.m4a")], check=True)
    os.remove(wavp); print("public/musik/musik.m4a", DUR)
