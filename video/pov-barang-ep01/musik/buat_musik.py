"""Musik latar POV BARANG Ep01 — SELURUHNYA disintesis dari kode (sinus, segitiga, derau), tanpa sampel pihak lain.
Jalankan dari folder proyek: python3 musik/buat_musik.py → public/musik/musik.m4a. Seed tetap → hasil sama.
Waktu bagian dibaca dari src/waktu.ts (id narasi), jadi cukup jalankan ulang setelah waktu rekaman diganti.
Bagian: groovy komedi (awal → "Tapi bentar", berhenti mendadak) · fanfare ironis pelan (omzet) · reflektif (strategi → sebelum kartu akhir).
Volume per bagian diatur di src/Video.tsx (volMusik).
"""
import os, shutil, subprocess, wave
import numpy as np

SR = 44100
DUR = 127.0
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


import json, re
SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "waktu.ts")).read()
W = {}
for m in re.finditer(r'^\s*(\[.*\]),\s*$', SRC, re.M):
    a = json.loads(m.group(1)); W[a[3]] = a[0]
stop = W["bentar"] - 0.3; s6 = W["bangga"] - 0.3; s6b = W["keberatan"] - 0.3; refl = W["strategi"]; nol = W["penasaran"] + 1.3

# 1) groovy komedi 104 bpm (F mayor jenaka), drum masuk saat antre
G = [[65,69,72],[62,65,69],[58,62,65],[60,64,67]]
akor_loop(0.1, stop, 104, G, [0,2,1,2,0,2,1,None], .09, "pluck", 12, 9)
akor_loop(0.1, stop, 104, [[41],[38],[34],[36]], [0,None,0,None,0,None,0,0], .17, "bas")
beat = 60 / 104; t = W["antre"] - 0.3
while t < stop - 0.05:
    perkusi(t, "kick", .2); perkusi(t + beat/2, "hat", .06)
    if int((t - W["antre"]) / beat) % 2 == 1: perkusi(t, "snare", .08)
    t += beat
# 2) omzet naik: fanfare ironis pelan (C mayor, segitiga)
for i, ak in enumerate([[60,64,67],[65,69,72],[67,71,74],[60,64,67]]):
    for m in ak: nada(s6 + i * 2.4, 2.6, m, .05, "tri", 1.2)
akor_loop(s6, s6b, 88, [[60,64,67],[57,60,64],[65,69,72],[67,71,74]], [0,None,2,None,1,None,2,None], .06, "pluck", 12, 7)
# 3) bagian "gue cuma mi" (pelan) lalu reflektif: A minor → C mayor
akor_loop(s6b, refl, 80, [[57,60,64],[53,57,60]], [0,None,None,2,None,None,1,None], .05, "pluck", 12, 6)
for i, ak in enumerate([[57,60,64],[53,57,60],[48,52,55],[55,59,62]] * 8):
    t0 = refl + i * 3.6
    if t0 > nol: break
    for m in ak: nada(t0, 3.9, m, .045, "pad")
akor_loop(refl, nol, 84, [[69,72,76],[65,69,72],[60,64,67],[67,71,74]], [2,None,1,None,0,None,1,None], .05, "pluck", 0, 5)

env = np.ones(N); tt = np.arange(N) / SR
env *= np.clip((nol + 0.3 - tt) / 1.2, 0, 1)
env *= np.clip(tt / 0.4, 0, 1)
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
