"""Menyusun narasi (dengan jeda), efek, dan musik jadi dua campuran: dengan musik & tanpa musik.
Narasi = pemimpin; musik turun sendiri selama ada suara orang. Rekaman "-" = draf tanpa narasi."""
import json, subprocess, sys
import numpy as np

rek, kerja, keluar = sys.argv[1:4]
SR = 48000
D = json.load(open(f"{kerja}/data.json"))
N = round(D["DURASI"] / D["FPS"] * SR)


def baca(p, kanal=2, laju=1.0):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-af", f"atempo={laju}", "-f", "f32le", "-ac", str(kanal), "-ar", str(SR), "-"], capture_output=True, check=True).stdout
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


ada = rek != "-"
asli = baca(rek, 1, D["LAJU"])[:, 0] if ada else np.zeros(1)
nar = np.zeros(N)
for a, b, t in D["POTONG"] if ada else []:
    x = asli[round(a * SR):round(b * SR)].copy()
    n = round(0.012 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    i = round(t * SR); nar[i:i + len(x)] += x[:N - i]
nar = np.column_stack([nar, nar])
if ada: nar *= 10 ** ((-15.0 - lufs(nar)[0]) / 20)


def gumam(teks, lama, seed):
    """Suara SEMENTARA tokoh yang belum direkam: gumaman kartun, satu bunyi per suku kata (vokal menurut huruf)."""
    g = np.random.default_rng(seed); suku = [c for c in teks.lower() if c in "aiueo"]
    F = dict(a=(850, 1500), i=(330, 2600), u=(370, 900), e=(560, 2100), o=(540, 1050))
    o = np.zeros(round(lama * SR) + SR // 4); langkah = lama * 0.86 / len(suku)
    for i, c in enumerate(suku):
        n = np.arange(round(langkah * 0.86 * SR)); u = n / len(n)
        nada = 235 * 2 ** ((g.uniform(-2.5, 2.5) + (5 if i == len(suku) - 1 else 0) * u) / 12) * (1 + 0.012 * np.sin(2 * np.pi * 6 * n / SR))
        fase = 2 * np.pi * np.cumsum(nada) / SR; y = np.zeros(len(n))
        for h in range(1, 20):
            q = 235 * h; k = sum(a / (1 + ((q - f) / 130) ** 2) for f, a in zip(F[c], (1, .6))) + .05 / h
            y += k * np.sin(h * fase)
        amp = np.minimum(1, np.minimum(u / .12, (1 - u) / .3)); j = round(i * langkah * SR); o[j:j + len(n)] += y * amp
    return o


for k, b in enumerate(D["BARIS"]):
    if ada and not D["REKAMAN"][k]:
        x = gumam(b["teks"], (b["akhir"] - b["mulai"]) / D["FPS"], k); x *= 10 ** (-17 / 20) / np.sqrt((x ** 2).mean())
        i = round(b["mulai"] / D["FPS"] * SR); x = x[:N - i]; nar[i:i + len(x)] += x[:, None]

musik = np.zeros((N, 2))
for w in D["LETAK"]:
    x = baca(f"{kerja}/{w['lagu']}.wav")[round(w["dari"] * SR):]
    i = round(w["mulai"] * SR); j = min(N, i + len(x), round(w["sampai"] * SR))
    x = x[: j - i].copy(); f = round(w.get("pudar", 0.07) * SR); x[-f:] *= np.linspace(1, 0, f)[:, None] ** 1.5
    if w["dari"] > 0: n = round(0.006 * SR); x[:n] *= np.linspace(0, 1, n)[:, None]
    musik[i:j] += x

# suasana buatan kode: hujan (desis + tetes) mengikuti hujan di gambar, angin saat sepi
rng = np.random.default_rng(2)


def saring(x, lo, hi):
    X = np.fft.rfft(x, axis=0); q = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X * (1 / (1 + (lo / np.maximum(q, 1)) ** 4) / (1 + (q / hi) ** 4))[:, None], len(x), axis=0)


t = np.arange(N) / SR
hj = np.interp(t, np.arange(len(D["HUJAN"])) / D["FPS"], D["HUJAN"])[:, None]
hujan = saring(rng.normal(size=(N, 2)), 500, 6500); hujan /= np.sqrt((hujan ** 2).mean())
tetes = np.zeros((N, 2))
for i in rng.integers(0, N - 2400, int(N / SR * 26)):
    n = np.arange(1400); q = rng.uniform(1500, 4200); tetes[i:i + 1400] += (np.sin(2 * np.pi * q * n / SR * (1 + n / 9000)) * np.exp(-n / 170) * rng.uniform(.2, 1))[:, None] * [1 - (p := rng.uniform(0, .8)), .2 + p]
angin = saring(rng.normal(size=(N, 2)), 180, 520); angin /= np.sqrt((angin ** 2).mean()); angin *= (0.65 + 0.35 * np.sin(2 * np.pi * 0.43 * t))[:, None]
ag = np.zeros(N)
for a, b in D["ANGIN"]: ag = np.maximum(ag, np.clip(np.minimum((t - a) / 0.4, (b - t) / 0.15), 0, 1))
suasana = hujan * hj ** 1.5 * 10 ** (-33 / 20) + tetes * hj ** 2 * 10 ** (-31 / 20) + angin * ag[:, None] * 10 ** (-33 / 20)

# mesin motor lewat (buatan kode): ledakan silinder + desis knalpot, nada turun saat menjauh (Doppler), berpindah kiri-kanan
for a, b, k0, k1, hz, db_ in D["MESIN"]:
    n = np.arange(round((b - a) * SR)); u = n / len(n); dekat = 1 / (1 + ((u - .5) * 4.2) ** 2)
    nada = hz * (1.09 - .18 / (1 + np.exp(-(u - .5) * 14))) * (1 + .10 * np.sin(np.pi * u) + .012 * np.sin(2 * np.pi * 5.3 * n / SR)); fase = np.cumsum(nada) / SR
    y = sum(np.sin(2 * np.pi * h * fase + h * h) / h ** .85 for h in range(1, 17)); y *= .75 + .25 * np.sin(np.pi * fase); y += saring(rng.normal(size=(len(n), 1)), 300, 2600)[:, 0] * 1.4 * (.6 + .4 * np.sin(2 * np.pi * fase))
    y = saring(np.tanh(y * .8)[:, None], 70, 2300)[:, 0]; y *= dekat * np.minimum(1, np.minimum(u / .06, (1 - u) / .10)); y *= 10 ** ((-27 + db_) / 20) / np.sqrt((y ** 2).mean()); g_ = (k0 + (k1 - k0) * u + 1) * np.pi / 4
    i = round(a * SR); y = y[:N - i]; suasana[i:i + len(y)] += y[:, None] * np.column_stack([np.cos(g_), np.sin(g_)])[:len(y)]

# bel telepon tua: dua bel dipukul bergantian 22x/detik, pola dering 0,85 dtk bunyi - 0,35 dtk diam
for a, b, db_ in D.get("DERING", []):
    n = np.arange(round((b - a) * SR)); q = n / SR; pukul = (q * 22) % 1; bel = np.floor(q * 22) % 2
    y = sum(k * np.sin(2 * np.pi * np.where(bel, 1180, 1390) * h * q) * np.exp(-pukul * r) for h, k, r in ((1, 1, 2.2), (2.76, .5, 3.5), (5.4, .25, 6)))
    y *= np.clip(np.minimum((q % 1.2) / .01, (.85 - q % 1.2) / .05), 0, 1) * np.minimum(1, (q[-1] - q) / .05); y *= 10 ** ((-29 + db_) / 20) / np.sqrt((y ** 2).mean())
    i = round(a * SR); y = y[:N - i]; suasana[i:i + len(y)] += y[:, None]
# embik kambing: gelombang gergaji bergetar 9 Hz lewat dua forman
for a, db_ in D.get("EMBIK", []):
    n = np.arange(round(.95 * SR)); u = n / len(n); nada = 330 * (1.06 - .16 * u) * (1 + .055 * np.sin(2 * np.pi * 9 * n / SR)); fase = 2 * np.pi * np.cumsum(nada) / SR
    y = sum((1 / (1 + ((330 * h - 850) / 260) ** 2) + .7 / (1 + ((330 * h - 1900) / 330) ** 2) + .03) * np.sin(h * fase) for h in range(1, 16))
    y *= (.62 + .38 * np.sin(2 * np.pi * 9 * n / SR + 1)) * np.minimum(1, np.minimum(u / .06, (1 - u) / .25)); y *= 10 ** ((-23 + db_) / 20) / np.sqrt((y ** 2).mean())
    i = round(a * SR); y = y[:N - i]; suasana[i:i + len(y)] += y[:, None] * [.6, 1.]

# ada suara? RMS 5 ms → 0/1 → halus
blok = SR // 200
r = np.sqrt((nar[: N // blok * blok, 0].reshape(-1, blok) ** 2).mean(1))
bicara = halus((r > 10 ** (-38 / 20)).astype(float), 0.05, 0.42)
kurva = np.interp(np.arange(N), np.arange(len(bicara)) * blok, bicara)[:, None]
DASAR, TURUN = (-3.5, 8.5) if ada else (-3.0, 0)  # dB: musik saat hening; tambahan turun saat orang bicara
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


g = selesai(nar + ef + suasana + musik, "campuran")
selesai(nar + ef + suasana, "tanpa-musik")
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
s = kurva[:, 0] > 0.9
if ada: print(f"saat bicara: narasi {db(nar[s]):.1f} dB, musik {db(musik[s]):.1f} dB, efek {db(ef[s]):.1f} dB | musik saat hening {db(musik[kurva[:,0]<.1]):.1f} dB")
for t in D["tempat"]:
    e = D["EFEK"][t["i"]]; i, j = round(t["awal"] * SR), min(N, round((t["awal"] + 0.5) * SR))
    lain = nar[i:j] + musik[i:j]
    print(f"  {e['f']/30:7.2f}  {e['untuk'][:44]:44} efek {db(ef[i:j]):6.1f}  lain {db(lain):6.1f}")
