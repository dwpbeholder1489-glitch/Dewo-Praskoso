"""Musik latar "Nanas & Barang Viral" — SELURUHNYA disintesis dari kode (sinus, segitiga, derau), tanpa sampel pihak lain.
Jalankan dari folder proyek: python3 musik/buat_musik.py → public/musik/musik.m4a. Seed tetap → hasil sama.

Bagian (detik, mengikuti narasi src/waktu.ts):
  0–52     pesta bangsawan: arpeggio gaya klavesin (D mayor), jenaka
  52–86    zaman berubah: pluck modern ringan + bas
  86–114   toko & barang viral: groove cepat, makin ramai sampai "feeling"
  114–133  sebulan kemudian: melambat, minor, sepi (museum)
  133–157  reflektif: pad lembut
  157–178  "coba lihat lagi": progresi mayor tumbuh
  178–184.3 tegang (pertanyaan) → memudar; hening di layar penutup
"""
import os, shutil, subprocess, wave
import numpy as np

SR = 44100
DUR = 189.5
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

D = [[62,66,69],[67,71,74],[69,73,76],[62,66,69]]          # D G A D
# 1) pesta bangsawan (klavesin)
akor_loop(0.3, 52.0, 100, D, [0,1,2,3,2,1,0,1], .10, "pluck", 12, 7)
akor_loop(0.3, 52.0, 100, [[50],[43],[45],[50]], [0,None,None,None,0,None,None,None], .16, "bas")
# 2) zaman berubah
C2 = [[60,64,67],[57,60,64],[65,69,72],[67,71,74]]          # C Am F G
akor_loop(52.2, 86.3, 108, C2, [0,None,2,1,None,2,0,None], .09, "pluck", 12, 9)
akor_loop(52.2, 86.3, 108, [[48],[45],[41],[43]], [0,None,None,0,None,None,0,None], .17, "bas")
# 3) toko viral: groove makin ramai
E3 = [[64,68,71],[61,64,68],[69,73,76],[71,75,78]]
akor_loop(86.5, 114.2, 120, E3, [0,1,2,1,0,2,1,2], .085, "pluck", 12, 10)
akor_loop(86.5, 114.2, 120, [[40],[37],[45],[47]], [0,None,0,None,0,None,0,0], .17, "bas")
beat = 60 / 120; t = 90.6
while t < 114.2:
    perkusi(t, "kick", .22); perkusi(t + beat/2, "hat", .07)
    if int((t - 90.6) / beat) % 2 == 1: perkusi(t, "snare", .10)
    t += beat
# 4) sebulan kemudian: minor, lambat
Am = [[57,60,64],[53,57,60],[52,55,59],[57,60,64]]
akor_loop(114.4, 133.0, 72, Am, [0,None,None,2,None,None,1,None], .08, "pluck", 0, 3)
for i, m in enumerate([45, 41, 40, 45, 45]):
    nada(114.4 + i * 3.7, 3.8, m, .09, "pad")
# 5) reflektif
for i, ak in enumerate([[57,60,64],[53,57,60],[48,52,55],[55,59,62],[57,60,64],[53,57,60]]):
    for m in ak: nada(133.0 + i * 4.1, 4.4, m, .05, "pad")
akor_loop(135.6, 157.4, 80, [[69,72,76],[65,69,72],[60,64,67],[67,71,74]], [2,None,None,None,1,None,None,None], .05, "pluck", 0, 4)
# 6) coba lihat lagi: mayor tumbuh
G6 = [[67,71,74],[64,67,71],[60,64,67],[62,66,69]]
akor_loop(157.6, 178.2, 100, G6, [0,None,1,None,2,None,1,None], .08, "pluck", 0, 6)
akor_loop(165.0, 178.2, 100, G6, [None,2,None,1,None,0,None,2], .06, "pluck", 12, 8)
akor_loop(157.6, 178.2, 100, [[43],[40],[36],[38]], [0,None,None,None,0,None,0,None], .15, "bas")
# 7) pertanyaan: tegang
for m in (50, 57, 62): nada(178.4, 6.2, m, .06, "pad")
akor_loop(178.4, 184.0, 120, [[62,65,69]], [0,2,0,2,1,2,1,2], .05, "pluck", 12, 12)

# selubung: bagian kecil saat narasi; memudar sebelum "Komen satu kata"
env = np.ones(N); tt = np.arange(N) / SR
env *= np.clip((184.3 - tt) / 1.2, 0, 1)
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
