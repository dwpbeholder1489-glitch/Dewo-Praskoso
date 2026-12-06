"""Musik latar Ep01 "Manusia yang Tidak Pernah Merasa Cukup" — seluruhnya sintesis kode (sinus, derau, amplop),
tanpa sampel/rekaman pihak lain. Mengikuti waktu narasi lewat musik/waktu.json.
Jalankan dari folder proyek (ulang tiap kali waktu narasi berubah):
    npx tsx musik/ekspor_waktu.ts   → musik/waktu.json
    python3 musik/buat_musik.py     → public/musik/musik-ep01.m4a
Suasana (sfx-cue.md):
 A  adegan 1–3  jenaka: bas pizzicato memantul + marimba, 112 BPM, C mayor.
                DIAM mulai 0,5 dtk sebelum "Anjir" sampai adegan 2 dimulai.
 B  adegan 4–5  piano lembut Am–F–C–G; kalimat terakhir adegan 5 makin pelan.
 C  adegan 6     pluck ringan mayor → BERHENTI MENDADAK saat notifikasi NEW PROJECT ("Tapi demi Tuhan").
Musik otomatis turun saat narator bicara (ducking dari waktu potongan).
"""
import json, os, shutil, subprocess, wave
import numpy as np

SR = 44100
DIR = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(DIR, "..", "public", "musik")
W = json.load(open(os.path.join(DIR, "waktu.json")))
AD = W["adegan"]; DUR = W["durasi"]; N = int(DUR * SR)
rng = np.random.default_rng(11)

hz = lambda n: 440.0 * 2 ** ((n - 69) / 12)
tt = lambda d: np.arange(int(d * SR)) / SR
mulai = lambda i: AD[i]["mulai"]
pot = lambda i, k: AD[i]["potongan"][k]

def taruh(buf, x, detik, g=1.0):
    a = int(detik * SR)
    if a >= len(buf) or a < 0: return
    b = min(len(buf), a + len(x)); buf[a:b] += x[: b - a] * g

def pizz(f, d=0.35):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * h * t) * np.exp(-t * (6 + 4 * h)) / h for h in range(1, 5))
    return x * np.minimum(1, t / 0.003)

def marimba(f, d=0.5):
    t = tt(d); x = np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 22)
    return x * np.minimum(1, t / 0.002)

def piano(f, d=2.6, tau=1.4):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1 + h * 0.9) / tau) / h ** 1.4 for h in range(1, 7))
    return x * np.minimum(1, t / 0.004)

def pad(fs, d):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2.003 * t) for f in fs)
    e = np.minimum(1, np.minimum(t / 0.6, (d - t) / 0.6)); return x * e / len(fs)

def tik(d=0.04):
    x = rng.standard_normal(int(d * SR)); x = np.diff(x, prepend=0)  # derau terang
    return x * np.exp(-np.arange(len(x)) / SR * 120)

musik = np.zeros(N)

# ---- A: adegan 1–3 (jenaka) ----
A0, A1 = 0.4, mulai(3)
BEAT = 60 / 112
akord = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])]  # C G Am F
diam = (pot(0, 8)[0] - 0.5, mulai(1))
melodi = [72, None, 76, 74, None, 72, 79, None]  # motif marimba per ketukan setengah
b = 0; t = A0
while t < A1 - 0.2:
    if not (diam[0] <= t < diam[1]):
        bas, nada = akord[(b // 8) % 4]
        if b % 2 == 0: taruh(musik, pizz(hz(bas)), t, 0.55)
        else: taruh(musik, pizz(hz(bas + 12)), t, 0.3)
        m = melodi[b % 8]
        if m and (b // 8) % 2 == 1: taruh(musik, marimba(hz(m)), t, 0.22)
        elif b % 4 == 3: taruh(musik, marimba(hz(nada[(b // 4) % 3] + 12)), t, 0.15)
        taruh(musik, tik(), t + BEAT / 2, 0.05)
    b += 1; t = A0 + b * BEAT / 2  # setengah ketukan
# memudar 1,5 dtk ke adegan 4
fa, fb = int((A1 - 1.5) * SR), int(A1 * SR)
musik[fa:fb] *= np.linspace(1, 0, fb - fa); musik[fb:] = 0

# ---- B: adegan 4–5 (piano lembut) ----
B0, B1 = mulai(3) + 0.3, mulai(5)
prog = [(57, [69, 72, 76]), (53, [69, 72, 77]), (48, [67, 72, 76]), (55, [67, 71, 74])]  # Am F C G
CH = 2.8; i = 0; t = B0
piano_buf = np.zeros(N)
while t < B1 - 0.5:
    bas, nada = prog[i % 4]
    taruh(piano_buf, pad([hz(bas - 12), hz(bas)], CH + 0.6), t, 0.18)
    taruh(piano_buf, piano(hz(bas), 3.2), t, 0.35)
    for j, n in enumerate(nada + [nada[1]]):
        taruh(piano_buf, piano(hz(n), 2.4, 1.0), t + j * CH / 4, 0.2)
    i += 1; t += CH
lembut = np.ones(N)
a, c = int(pot(4, 10)[0] * SR), int(pot(4, 13)[1] * SR)
lembut[a:c] = np.linspace(1, 0.45, c - a); lembut[c:] = 0.45
fa, fb = int((B1 - 1.2) * SR), int(B1 * SR)
lembut[fa:fb] *= np.linspace(1, 0, fb - fa); lembut[fb:] = 0
ma = int(B0 * SR); lembut[:ma] = 0; lembut[ma:ma + int(1.5 * SR)] *= np.linspace(0, 1, int(1.5 * SR))
musik += piano_buf * lembut

# ---- C: adegan 6 (ringan, berhenti mendadak) ----
C0, STOP = mulai(5) + 0.1, pot(5, 3)[0]
b = 0; t = C0
while t < STOP:
    bas, nada = akord[(b // 8) % 4]
    if b % 2 == 0: taruh(musik, pizz(hz(bas)), t, 0.45)
    if b % 2 == 1: taruh(musik, marimba(hz(nada[(b // 2) % 3] + 12)), t, 0.16)
    b += 1; t = C0 + b * BEAT / 2
s = int(STOP * SR); musik[s:s + 400] *= np.linspace(1, 0, 400); musik[s + 400:] = 0

# ---- ducking: turun saat narator bicara ----
bicara = np.zeros(N)
for ad in AD:
    for a, c in ad["potongan"]:
        bicara[int(max(0, a - 0.08) * SR): int((c + 0.1) * SR)] = 1
k = int(0.12 * SR); h = np.convolve(bicara, np.ones(k) / k, mode="same")
musik *= 1 - 0.5 * h

musik = musik / (np.max(np.abs(musik)) + 1e-9) * 0.8
os.makedirs(OUT, exist_ok=True)
wav = os.path.join(OUT, "musik-ep01.wav")
with wave.open(wav, "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((musik * 32767).astype(np.int16).tobytes())
if shutil.which("ffmpeg"):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "aac", "-b:a", "128k", wav[:-4] + ".m4a"], check=True)
    os.remove(wav); print("public/musik/musik-ep01.m4a", DUR, "dtk")
else:
    print(wav)
