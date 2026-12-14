"""Musik latar "Knocker-Upper" — SELURUHNYA disintesis dari kode (sinus, segitiga, derau), tanpa sampel pihak lain.
Jalankan dari folder proyek: python3 musik/buat_musik.py → public/musik/musik.m4a. Seed tetap → hasil sama.

Bagian (detik, mengikuti narasi src/waktu.ts): hook 0–17 · Inggris abad 19 17–61 (mimpi 52–56) · model bisnis 61–87 · turun & kompetitor 87–120 · zaman sekarang 120–156 · refleksi 156–195 · penutup 195–209,6 lalu hening.
"""
import os, shutil, subprocess, wave
import numpy as np

SR = 44100
DUR = 214.5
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

# 1) hook (0–17.4): pluck jenaka C mayor
C1 = [[60,64,67],[57,60,64],[65,69,72],[67,71,74]]
akor_loop(0.2, 17.3, 112, C1, [0,1,2,1,0,2,1,2], .09, "pluck", 12, 9)
akor_loop(0.2, 17.3, 112, [[48],[45],[41],[43]], [0,None,None,0,None,None,0,None], .16, "bas")
# 2) Inggris abad ke-19 (17.4–52.3): kotak musik gaya klasik, D minor, 3 ketuk
Dm = [[62,65,69],[58,62,65],[57,61,64],[62,65,69]]
akor_loop(17.5, 52.3, 96, Dm, [0,2,1,2,0,2], .09, "pluck", 12, 6)
akor_loop(17.5, 52.3, 96, [[50],[46],[45],[50]], [0,None,None,0,None,None], .15, "bas")
# 2b) mimpi (52.4–56.3): pad lembut + kilau; terputus saat jendela ditembak
for m in (65, 69, 72, 76): nada(52.4, 3.9, m, .045, "pad")
akor_loop(52.6, 56.3, 140, [[77,81,84]], [0,1,2,1], .035, "pluck", 0, 5)
# 2c) kapitalisme dimulai (57.9–61): akor tegas
for m in (48, 55, 60, 64): nada(59.55, 1.4, m, .07, "tri", 2.5)
# 3) model bisnis (61.1–87.5): groove ceria 116 bpm
F3 = [[65,69,72],[62,65,69],[58,62,65],[60,64,67]]
akor_loop(61.2, 87.5, 116, F3, [0,1,2,1,0,2,1,2], .085, "pluck", 12, 10)
akor_loop(61.2, 87.5, 116, [[41],[38],[46],[48]], [0,None,0,None,0,None,0,0], .16, "bas")
beat = 60 / 116; t = 64.6
while t < 87.4:
    perkusi(t, "kick", .2); perkusi(t + beat/2, "hat", .06)
    if int((t - 64.6) / beat) % 2 == 1: perkusi(t, "snare", .09)
    t += beat
# 4) turun & kompetitor (87.7–120.5): minor melambat, tegang di 106
Am = [[57,60,64],[53,57,60],[52,55,59],[57,60,64]]
akor_loop(87.8, 106.0, 84, Am, [0,None,2,None,1,None,2,None], .075, "pluck", 0, 4)
akor_loop(87.8, 106.0, 84, [[45],[41],[40],[45]], [0,None,None,None,0,None,None,None], .14, "bas")
for m in (45, 52, 56): nada(106.6, 8.0, m, .06, "pad")
akor_loop(106.6, 114.4, 128, [[64,67,71]], [0,2,1,2], .045, "pluck", 12, 12)
for i, m in enumerate([45, 41, 40]): nada(114.6 + i * 2.0, 2.2, m, .08, "pad")
# 5) bisnis zaman sekarang (120.7–155.8): groove modern ringan
G5 = [[67,71,74],[64,67,71],[60,64,67],[62,66,69]]
akor_loop(120.7, 155.8, 104, G5, [0,None,2,1,None,2,0,None], .08, "pluck", 12, 9)
akor_loop(120.7, 155.8, 104, [[43],[40],[36],[38]], [0,None,None,0,None,None,0,None], .15, "bas")
beat = 60 / 104; t = 127.6
while t < 155.6:
    perkusi(t, "kick", .16); perkusi(t + beat/2, "hat", .05)
    t += beat
# 6) refleksi (156–195): pad lembut, tumbuh di 184
for i, ak in enumerate([[57,60,64],[53,57,60],[48,52,55],[55,59,62],[57,60,64],[53,57,60],[48,52,55],[55,59,62],[57,60,64]]):
    for m in ak: nada(156.1 + i * 4.3, 4.6, m, .05, "pad")
akor_loop(163.6, 195.0, 80, [[69,72,76],[65,69,72],[60,64,67],[67,71,74]], [2,None,None,None,1,None,None,None], .05, "pluck", 0, 4)
akor_loop(184.2, 195.0, 100, [[45],[41],[36],[43]], [0,None,None,None,0,None,0,None], .12, "bas")
# 7) penutup (195.2–209.6): mayor menguat, lalu memudar
C7 = [[60,64,67],[55,59,62],[57,60,64],[53,57,60]]
akor_loop(195.2, 209.6, 100, C7, [0,None,1,None,2,None,1,None], .08, "pluck", 0, 6)
akor_loop(201.4, 209.6, 100, C7, [None,2,None,1,None,0,None,2], .06, "pluck", 12, 8)
akor_loop(195.2, 209.6, 100, [[48],[43],[45],[41]], [0,None,None,None,0,None,0,None], .14, "bas")

# selubung: bagian kecil saat narasi; memudar sebelum "Komen satu kata"
env = np.ones(N); tt = np.arange(N) / SR
env *= np.clip((210.2 - tt) / 1.0, 0, 1)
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
