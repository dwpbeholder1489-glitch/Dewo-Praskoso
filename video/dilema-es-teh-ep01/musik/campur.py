"""Menyusun narasi (dengan jeda), efek, dan musik jadi dua campuran: dengan musik & tanpa musik.
Narasi = pemimpin; musik turun sendiri selama ada suara orang."""
import json, subprocess, sys
import numpy as np

rek, kerja, keluar = sys.argv[1:4]
SR = 48000
D = json.load(open(f"{kerja}/data.json"))
N = round(D["DURASI"] / D["FPS"] * SR)


def baca(p, kanal=2):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", str(kanal), "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32).reshape(-1, kanal).astype(np.float64)


def lufs(x):
    p = subprocess.run(["ffmpeg", "-v", "info", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-af", "ebur128=peak=true", "-f", "null", "-"], input=x.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    r = p[p.rindex("Integrated loudness"):]
    return float(r.split("I:")[1].split()[0]), float(r.split("Peak:")[1].split()[0])


def halus(env, naik, turun):
    """amplop dengan waktu serang/lepas (dtk) pada laju 200 Hz"""
    o = np.zeros_like(env); y = 0.0
    ka, kr = np.exp(-1 / (200 * naik)), np.exp(-1 / (200 * turun))
    for i, v in enumerate(env):
        k = ka if v > y else kr
        y = v + (y - v) * k; o[i] = y
    return o


asli = baca(rek, 1)[:, 0]
nar = np.zeros(N)
for a, b, t in D["POTONG"]:
    x = asli[round(a * SR):round(b * SR)].copy()
    n = round(0.012 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    i = round(t * SR); nar[i:i + len(x)] += x[:N - i]
nar = np.column_stack([nar, nar])
nar *= 10 ** ((-15.0 - lufs(nar)[0]) / 20)

musik = np.zeros((N, 2))
for n, w in D["LETAK"].items():
    x = baca(f"{kerja}/{n}.wav")
    i = max(0, round(w["mulai"] * SR)); j = min(N, i + len(x), round(w["sampai"] * SR) if w["sampai"] < 900 else N)
    x = x[:j - i].copy(); f = min(len(x), round((0.9 if n == "teori" else 0.09) * SR)); x[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5
    musik[i:j] += x

# ada suara? RMS 5 ms → 0/1 → halus
blok = SR // 200
r = np.sqrt((nar[: N // blok * blok, 0].reshape(-1, blok) ** 2).mean(1))
bicara = halus((r > 10 ** (-38 / 20)).astype(float), 0.05, 0.42)
kurva = np.interp(np.arange(N), np.arange(len(bicara)) * blok, bicara)[:, None]
DASAR, TURUN = -4.5, 9.5  # dB: musik saat hening; tambahan turun saat orang bicara
musik *= 10 ** ((DASAR - TURUN * kurva) / 20)

# efek: tiap bunyi disetel ke keras yang sama (RMS 50 ms terkeras = -20 dB) + `keras` di src/efek.ts
def puncak50(x):
    n = SR // 20; k = max(1, len(x) // n); y = np.pad(x, ((0, max(0, k * n - len(x))), (0, 0)))[: k * n]
    return np.sqrt((y.reshape(k, n * 2) ** 2).mean(1)).max()


ef = np.zeros((N, 2))
for t in D["tempat"]:
    x = np.fromfile(f"{kerja}/efek-{t['i']}.f32", np.float32).reshape(-1, 2).astype(np.float64)
    x *= 10 ** ((-20 + D["EFEK"][t["i"]]["keras"]) / 20) / max(1e-6, puncak50(x))
    x *= min(1, 0.42 / np.abs(x).max())  # bunyi tajam jangan melewati suara orang
    i = round(t["awal"] * SR); k = max(0, -i); i = max(0, i); j = min(N, i + len(x) - k); ef[i:j] += x[k:k + j - i]
ef *= 10 ** (-1.5 * kurva / 20)


def selesai(x, nama):
    g = 10 ** ((-14.0 - lufs(x)[0]) / 20); x = x * g
    # pembatas puncak: lihat ke depan 4 ms, batas -1,6 dBFS
    batas = 10 ** (-1.6 / 20); p = np.abs(x).max(1)
    b = p[: N // blok * blok].reshape(-1, blok).max(1)
    butuh = np.minimum(1, batas / np.maximum(b, 1e-9))
    geser = np.minimum.reduce([np.roll(butuh, k) for k in (-1, 0, 1)])
    red = 1 - halus(1 - geser, 0.0005, 0.08); red = np.minimum(red, geser)
    x = x * np.interp(np.arange(N), (np.arange(len(red)) + 0.5) * blok, red)[:, None]
    x = np.clip(x, -batas, batas)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", "-c:a", "aac", "-b:a", "256k", f"{keluar}/{nama}.m4a"], input=x.astype(np.float32).tobytes(), check=True)
    i, k = lufs(x); print(f"{nama}: {i:.1f} LUFS, puncak {k:.1f} dBTP, pembatas maks {20*np.log10(red.min()):.1f} dB")
    return g


g = selesai(nar + ef + musik, "campuran")
selesai(nar + ef, "tanpa-musik")
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
s = kurva[:, 0] > 0.9
print(f"saat bicara: narasi {db(nar[s]):.1f} dB, musik {db(musik[s]):.1f} dB, efek {db(ef[s]):.1f} dB | musik saat hening {db(musik[kurva[:,0]<.1]):.1f} dB")
for t in D["tempat"]:
    e = D["EFEK"][t["i"]]; i, j = round(t["awal"] * SR), min(N, round((t["awal"] + 0.5) * SR))
    lain = nar[i:j] + musik[i:j]
    print(f"  {e['f']/30:7.2f}  {e['untuk'][:44]:44} efek {db(ef[i:j]):6.1f}  lain {db(lain):6.1f}")
