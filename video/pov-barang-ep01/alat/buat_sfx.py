"""Efek suara Episode 01 + 02 (Ep02 menambah: notif, geser, kerumunan, glitch, ketik) — SEMUA disintesis dari kode (gelombang sinus, derau, filter), tanpa rekaman pihak lain.

Jalankan:  python3 sfx/buat_sfx.py      → public/sfx/<nama>.wav (44,1 kHz, mono, 16-bit)
Hanya butuh numpy. Setiap bunyi diberi seed tetap, jadi hasilnya sama setiap kali dijalankan.
Penempatan bunyi di video: src/ep02/efek.ts (mengikuti nomor potongan kalimat rekaman).
"""
import os
import wave

import numpy as np

SR = 44100
KELUAR = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")


# ------------------------------------------------------------------ alat dasar
def waktu(detik):
    return np.arange(int(SR * detik)) / SR


def derau(detik, seed):
    return np.random.default_rng(seed).uniform(-1, 1, int(SR * detik))


def amplop(n, serang, lepas_tau, tahan=0.0):
    """Naik cepat (serang detik), tahan, lalu turun eksponensial (tau detik)."""
    t = np.arange(n) / SR
    a = np.minimum(1, t / max(serang, 1e-4))
    turun = np.where(t > serang + tahan, np.exp(-(t - serang - tahan) / lepas_tau), 1)
    return a * turun


def biquad(x, jenis, f, q=0.707):
    """Filter biquad (rumus RBJ); f boleh berubah per sampel (array) untuk sapuan."""
    f = np.broadcast_to(np.asarray(f, float), x.shape)
    y = np.zeros_like(x)
    x1 = x2 = y1 = y2 = 0.0
    for i in range(len(x)):
        w = 2 * np.pi * min(f[i], SR * 0.45) / SR
        c, s = np.cos(w), np.sin(w)
        al = s / (2 * q)
        if jenis == "lp":
            b0, b1, b2 = (1 - c) / 2, 1 - c, (1 - c) / 2
        elif jenis == "hp":
            b0, b1, b2 = (1 + c) / 2, -(1 + c), (1 + c) / 2
        else:  # bp (puncak 0 dB)
            b0, b1, b2 = al, 0.0, -al
        a0, a1, a2 = 1 + al, -2 * c, 1 - al
        v = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0
        x2, x1, y2, y1 = x1, x[i], y1, v
        y[i] = v
    return y


def nada(frek, detik, fase=0.0):
    """Sinus dengan frekuensi tetap atau berubah (array) — fase diintegrasikan."""
    n = int(SR * detik)
    f = np.broadcast_to(np.asarray(frek, float), (n,))
    return np.sin(2 * np.pi * np.cumsum(f) / SR + fase)


def logam(f0, detik, rasio=(1, 2.76, 5.4, 8.93), tau=0.35, seed=0):
    """Bunyi logam (lonceng kecil): partial tak-harmonis, yang tinggi lebih cepat padam."""
    t = waktu(detik)
    x = np.zeros_like(t)
    rng = np.random.default_rng(seed)
    for i, r in enumerate(rasio):
        x += np.sin(2 * np.pi * f0 * r * t + rng.uniform(0, 6.28)) * np.exp(-t / (tau / (1 + i * 0.8))) / (1 + i * 0.6)
    return x


def taruh(dasar, x, detik):
    i = int(detik * SR)
    j = min(len(dasar), i + len(x))
    dasar[i:j] += x[: j - i]
    return dasar


def simpan(nama, x, puncak=0.89):
    x = x - np.mean(x)
    m = np.max(np.abs(x)) or 1
    x = x / m * puncak
    # pudar 5 ms di ujung agar tidak ada bunyi klik
    k = int(0.005 * SR)
    x[:k] *= np.linspace(0, 1, k)
    x[-k:] *= np.linspace(1, 0, k)
    os.makedirs(KELUAR, exist_ok=True)
    with wave.open(os.path.join(KELUAR, nama + ".wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())
    print(f"{nama:14s} {len(x) / SR:5.2f} dtk")


# ------------------------------------------------------------------ bunyi
def kaching():
    """Mesin kasir: 'klik' tuas, laci meluncur, lalu bel dua nada."""
    d = 1.1
    x = np.zeros(int(SR * d))
    klik = biquad(derau(0.012, 1), "hp", 2500) * amplop(int(SR * 0.012), 0.0005, 0.003)
    taruh(x, klik * 0.8, 0.0)
    laci = biquad(derau(0.16, 2), "bp", np.linspace(900, 500, int(SR * 0.16)), 1.2) * amplop(int(SR * 0.16), 0.01, 0.06, 0.05)
    taruh(x, laci * 0.9, 0.03)
    taruh(x, biquad(derau(0.02, 3), "lp", 600) * amplop(int(SR * 0.02), 0.001, 0.006) * 0.9, 0.2)  # laci mentok
    taruh(x, logam(2093, 0.9, tau=0.5, seed=4) * 0.55, 0.09)
    taruh(x, logam(2637, 0.85, tau=0.45, seed=5) * 0.5, 0.17)
    return x


def whoosh():
    """Angin lewat: derau disaring dengan frekuensi yang naik lalu turun."""
    d = 0.55
    n = int(SR * d)
    f = 300 + 2400 * np.sin(np.linspace(0, np.pi, n)) ** 2
    x = biquad(derau(d, 10), "bp", f, 0.9)
    return x * np.sin(np.linspace(0, np.pi, n)) ** 1.5


def hantam():
    """Pukulan berat (smash cut / teks besar): sinus turun 110→38 Hz + derau tumbuk."""
    d = 1.3
    t = waktu(d)
    bass = nada(38 + 72 * np.exp(-t / 0.07), d) * np.exp(-t / 0.35)
    tumbuk = biquad(derau(d, 20), "lp", 1800) * np.exp(-t / 0.03)
    ekor = biquad(derau(d, 21), "lp", 300) * np.exp(-t / 0.4) * 0.25
    return bass * 1.0 + tumbuk * 0.6 + ekor


def cap():
    """Stempel 'cap' di atas kertas: buk rendah + tepukan kertas."""
    d = 0.4
    t = waktu(d)
    buk = nada(70 + 90 * np.exp(-t / 0.02), d) * np.exp(-t / 0.08)
    kertas = biquad(derau(d, 30), "bp", 1500, 0.7) * np.exp(-t / 0.025)
    return buk + kertas * 0.7


def pop():
    """Pil/gelembung muncul: 'blup' kecil yang naik nadanya."""
    d = 0.14
    t = waktu(d)
    return nada(420 + 900 * (1 - np.exp(-t / 0.03)), d) * amplop(len(t), 0.003, 0.035)


def scratch():
    """Piringan hitam digores (freeze frame): derau beresonansi yang disapu maju-mundur cepat."""
    d = 0.55
    n = int(SR * d)
    t = np.arange(n) / SR
    gerak = np.concatenate([np.linspace(0, 1, n // 3), np.linspace(1, -0.6, n - n // 3)])
    f = 500 + 2600 * np.abs(gerak) ** 1.3
    x = biquad(derau(d, 40), "bp", f, 5) * 3
    x += nada(120 + 600 * np.abs(gerak), d) * 0.25
    return np.tanh(x * 1.5) * np.minimum(1, t / 0.01) * np.exp(-np.maximum(0, t - 0.35) / 0.06)


def retak():
    """Kaca retak: rentetan 'kretek' acak bernada tinggi + dentang kaca."""
    d = 0.9
    x = np.zeros(int(SR * d))
    rng = np.random.default_rng(50)
    for k in range(28):
        mulai = 0.35 * (k / 28) ** 1.7 + rng.uniform(0, 0.02)
        n = int(SR * rng.uniform(0.004, 0.015))
        s = biquad(rng.uniform(-1, 1, n), "hp", rng.uniform(2500, 6000)) * amplop(n, 0.0003, n / SR / 4)
        taruh(x, s * rng.uniform(0.4, 1), mulai)
    taruh(x, logam(3100, 0.7, rasio=(1, 1.71, 2.9, 4.1), tau=0.25, seed=51) * 0.35, 0.02)
    return x


def tik():
    """Detak jam."""
    d = 0.06
    t = waktu(d)
    return biquad(derau(d, 60), "bp", 3200, 3) * np.exp(-t / 0.006) * 2 + nada(1800, d) * np.exp(-t / 0.01) * 0.3


def detak_jam():
    """Delapan detak jam (tik-tok) 2 per detik — hitung mundur stok."""
    x = np.zeros(int(SR * 4.2))
    for i in range(8):
        s = tik() * (1 if i % 2 == 0 else 0.7)
        if i % 2:
            s = biquad(s, "lp", 2200)
        taruh(x, s, i * 0.5)
    return x


def mundur():
    """Kaset diputar mundur: cicit bernada tinggi yang berulang dan melambat."""
    d = 1.0
    n = int(SR * d)
    t = np.arange(n) / SR
    lfo = np.sin(2 * np.pi * (14 - 8 * t) * t)
    f = 1400 + 900 * lfo + 600 * (1 - t)
    x = nada(f, d) * 0.5 + biquad(derau(d, 70), "bp", f * 1.5, 3) * 0.6
    return x * np.minimum(1, t / 0.03) * np.minimum(1, (d - t) / 0.15)


def alarm():
    """Alarm (lampu darurat): tiga bip dua nada, cukup pelan untuk di bawah narasi."""
    x = np.zeros(int(SR * 0.95))
    for i in range(3):
        b = (nada(988, 0.14) + 0.4 * nada(1976, 0.14)) * amplop(int(SR * 0.14), 0.004, 0.2, 0.08)
        b2 = (nada(784, 0.14) + 0.4 * nada(1568, 0.14)) * amplop(int(SR * 0.14), 0.004, 0.2, 0.08)
        taruh(x, b, i * 0.32)
        taruh(x, b2, i * 0.32 + 0.15)
    return x


def ricuh():
    """Tiga alarm bertumpuk & sedikit sumbang — 'PUSING!'."""
    x = np.zeros(int(SR * 1.5))
    for j, (f, g) in enumerate([(988, 0.0), (1046, 0.11), (880, 0.21)]):
        for i in range(4):
            b = (nada(f, 0.1) + 0.3 * nada(f * 2.01, 0.1)) * amplop(int(SR * 0.1), 0.003, 0.2, 0.05)
            taruh(x, b, g + i * 0.29)
    return x * np.linspace(1, 0.5, len(x))


def ding():
    """Layar sistem muncul: lonceng lembut dua nada naik (E6 → A6)."""
    d = 1.2
    x = np.zeros(int(SR * d))
    for k, (f, dt) in enumerate([(1319, 0.0), (1760, 0.11)]):
        t = waktu(d - dt)
        s = (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 2 * t) + 0.08 * np.sin(2 * np.pi * f * 3 * t)) * amplop(len(t), 0.004, 0.32)
        taruh(x, s * (0.8 if k == 0 else 1), dt)
    return x


def data():
    """Jejak data mengalir: arpeggio digital singkat yang naik."""
    x = np.zeros(int(SR * 0.45))
    for i, f in enumerate([880, 1175, 1480, 1760]):
        s = (nada(f, 0.07) + 0.2 * nada(f * 3, 0.07)) * amplop(int(SR * 0.07), 0.002, 0.02)
        taruh(x, s, i * 0.06)
    return x


def centang():
    """Chip/centang aktif: klik lembut bernada."""
    d = 0.09
    t = waktu(d)
    return nada(2200, d) * np.exp(-t / 0.012) + biquad(derau(d, 80), "hp", 4000) * np.exp(-t / 0.003) * 0.4


def naik():
    """Ketegangan menanjak ('Tapi tunggu…'): derau + nada naik 1,6 dtk."""
    d = 1.6
    n = int(SR * d)
    t = np.arange(n) / SR
    f = 200 * 2 ** (2.5 * t / d)
    x = biquad(derau(d, 90), "bp", f * 4, 2) * 0.6 + (nada(f, d) + 0.5 * nada(f * 1.5, d)) * 0.35
    return x * (t / d) ** 2


def kertas():
    """Kalender lembar demi lembar: lima kibasan kertas cepat."""
    x = np.zeros(int(SR * 0.9))
    for i in range(5):
        n = int(SR * 0.07)
        s = biquad(derau(0.07, 100 + i), "bp", np.linspace(2500, 1200, n), 0.8) * amplop(n, 0.006, 0.02)
        taruh(x, s * (0.7 + 0.3 * (i % 2)), i * 0.15)
    return x


def tanya():
    """Pertanyaan penutup: dentang rendah yang lama dan menggantung (akord sus)."""
    d = 3.0
    t = waktu(d)
    x = np.zeros_like(t)
    for f, g in [(110, 1), (164.8, 0.6), (246.9, 0.45), (293.7, 0.3), (440, 0.15)]:
        x += g * np.sin(2 * np.pi * f * t) * np.exp(-t / 1.1)
    return x * np.minimum(1, t / 0.01) + biquad(derau(d, 110), "lp", 400) * np.exp(-t / 0.05) * 0.4


def notif():
    """Notifikasi HP: dua nada pendek lembut (naik)."""
    x = np.zeros(int(SR * 0.45))
    for i, f in enumerate((1318.5, 1760.0)):
        t = waktu(0.25)
        taruh(x, np.sin(2 * np.pi * f * t) * np.exp(-t / 0.07) * (1 if i else 0.8), i * 0.09)
    return x


def geser():
    """Swipe layar: desis pendek yang menyapu dari rendah ke tinggi."""
    d = 0.32
    n = int(SR * d)
    return biquad(derau(d, 120), "bp", np.linspace(700, 4200, n), 1.2) * np.sin(np.linspace(0, np.pi, n)) ** 2


def kerumunan():
    """Kerumunan berlari: derap langkah acak + gemuruh rendah (tanpa suara manusia)."""
    d = 2.2
    rng = np.random.default_rng(130)
    x = biquad(derau(d, 131), "lp", 220) * 0.35 * np.sin(np.linspace(0, np.pi, int(SR * d)))
    for _ in range(46):
        tt = rng.uniform(0, d - 0.1)
        n = int(SR * 0.06)
        s = biquad(derau(0.06, int(tt * 1000)), "bp", rng.uniform(150, 400), 1.0) * amplop(n, 0.002, 0.018)
        taruh(x, s * rng.uniform(0.4, 1.0), tt)
    return x


def glitch():
    """Gangguan digital singkat (potongan dengung + derau terpotong-potong)."""
    d = 0.5
    t = waktu(d)
    x = np.sign(np.sin(2 * np.pi * 90 * t)) * 0.3 + derau(d, 140) * 0.5
    gerbang = (np.floor(t * 40) % 3 != 0).astype(float)
    return biquad(x * gerbang, "lp", 3000) * np.exp(-t / 0.25)


def ketik():
    """Ketukan layar/hitung cepat: rentetan klik kecil."""
    x = np.zeros(int(SR * 1.2))
    for i in range(14):
        n = int(SR * 0.02)
        taruh(x, biquad(derau(0.02, 150 + i), "hp", 2500) * amplop(n, 0.001, 0.005), i * 0.08)
    return x


# --- Episode Knocker-Upper (12 Des 2026)
def ketuk():
    """Galah mengetuk kaca jendela: dua ketukan kayu-kaca."""
    x = np.zeros(int(SR * 0.7))
    for k, t0 in enumerate((0.0, 0.18)):
        n = int(SR * 0.12)
        dentum = biquad(derau(0.12, 400 + k), "bp", 1800, 3.0) * amplop(n, 0.001, 0.02)
        kaca = logam(2600, 0.12, tau=0.05, seed=k) * 0.25
        taruh(x, dentum + kaca, t0)
    return x


def tiup():
    """Tiupan pipa peniup kacang: hembusan pendek 'fup'."""
    n = int(SR * 0.3)
    return biquad(derau(0.3, 410), "bp", np.linspace(900, 500, n), 1.2) * amplop(n, 0.01, 0.06)


def mimpi():
    """Kilau mimpi: arpeggio lonceng naik."""
    x = np.zeros(int(SR * 1.6))
    for i, f in enumerate((880, 1109, 1319, 1760)):
        taruh(x, logam(f, 1.0, rasio=(1, 2.0, 3.0), tau=0.5, seed=i) * 0.5, i * 0.12)
    return x


def kaca():
    """Kacang kena kaca: 'tak' tajam beruntun."""
    x = np.zeros(int(SR * 0.8))
    for i, t0 in enumerate((0.0, 0.11, 0.2, 0.33)):
        n = int(SR * 0.08)
        taruh(x, (biquad(derau(0.08, 420 + i), "hp", 3000) * amplop(n, 0.0005, 0.01) + logam(3200 + i * 150, 0.08, tau=0.03, seed=i) * 0.4), t0)
    return x


def dengkur():
    """Dengkur lucu: derau berdenyut nada rendah."""
    d = 1.6
    t = waktu(d)
    goyang = 0.5 + 0.5 * np.sin(2 * np.pi * 34 * t)
    x = biquad(derau(d, 430), "lp", 500) * goyang + nada(np.linspace(110, 90, len(t)), d) * 0.2
    return x * np.sin(np.pi * t / d) ** 2


# Ep02 tidak memakai scratch/detak_jam/mundur (fungsinya tetap ada untuk episode lain)
def saklar():
    """Saklar/relai lampu: dua klik plastik rapat + dengung 50 Hz singkat (lampu menyala)."""
    d = 0.35
    x = np.zeros(int(SR * d))
    for k, (t0, f) in enumerate(((0.0, 2600), (0.018, 1900))):
        n = int(0.03 * SR)
        k_ = biquad(derau(0.03, 70 + k), "bp", f, 2.5) * np.exp(-np.arange(n) / SR / 0.004) * 2
        taruh(x, k_, t0)
    t = waktu(d)
    x += (nada(100, d) * 0.5 + nada(150, d) * 0.25) * np.exp(-t / 0.12) * np.minimum(1, t / 0.02) * 0.3
    return x


def padam():
    """Lampu padam: klik relai lalu dengung turun cepat."""
    d = 0.5
    t = waktu(d)
    x = nada(np.linspace(220, 60, len(t)), d) * np.exp(-t / 0.15) * 0.5
    n = int(0.03 * SR)
    taruh(x, biquad(derau(0.03, 81), "bp", 2200, 2.5) * np.exp(-np.arange(n) / SR / 0.004) * 2, 0.0)
    return x


def sorak():
    """'Ta-da' kecil: tiga nada naik (bangga)."""
    d = 0.9
    x = np.zeros(int(SR * d))
    for i, f in enumerate((523, 659, 784)):
        dd = 0.5 if i < 2 else 0.8
        tt = waktu(dd)
        taruh(x, (nada(f, dd) + 0.4 * nada(f * 2, dd)) * np.exp(-tt / 0.2) * 0.4, i * 0.09)
    return x


# ---- POV BARANG Ep01
def conveyor():
    """Ban berjalan pabrik: dengung motor rendah + ketukan rol berulang."""
    d = 2.4
    t = waktu(d)
    x = (nada(55, d) * 0.5 + nada(110, d) * 0.2) * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * t))
    for k in np.arange(0.05, d, 0.18):
        taruh(x, biquad(derau(0.03, int(k * 100)), "bp", 1800, 3) * amplop(int(0.03 * SR), 0.001, 0.008) * 1.5, k)
    return x * np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.3)


def kardus():
    """Mi masuk kardus: 'bluk' tumpul + gesekan karton."""
    d = 0.45
    t = waktu(d)
    x = nada(90 * np.exp(-t / 0.08) + 60, d) * amplop(len(t), 0.002, 0.07)
    x += biquad(derau(d, 77), "bp", 900, 1.2) * amplop(len(t), 0.004, 0.06) * 0.8
    return x


def bip():
    """Bip pemindai kasir: nada 2,8 kHz pendek dan bersih."""
    d = 0.16
    t = waktu(d)
    return (nada(2800, d) + 0.2 * nada(5600, d)) * np.minimum(1, t / 0.003) * np.where(t < 0.11, 1, np.exp(-(t - 0.11) / 0.01))


def gelembung():
    """Air mendidih di panci: beberapa 'blup' acak."""
    d = 1.2
    x = np.zeros(int(SR * d))
    rng = np.random.default_rng(12)
    for k in sorted(rng.uniform(0, d - 0.15, 9)):
        dd = 0.09
        tt = waktu(dd)
        f0 = rng.uniform(260, 520)
        taruh(x, nada(f0 + 700 * (1 - np.exp(-tt / 0.02)), dd) * amplop(len(tt), 0.002, 0.025) * rng.uniform(.4, 1), k)
    return x


def fanfare():
    """Terompet parodi 'tetereeet' (sintesis gergaji teredam), sedikit fals."""
    d = 1.6
    x = np.zeros(int(SR * d))
    for i, (f, mulai, dd) in enumerate([(392, 0, .16), (392, .17, .16), (523.3, .34, .22), (659.3, .58, .9)]):
        tt = waktu(dd)
        ff = f * (1 + 0.012 * np.sin(2 * np.pi * 6 * tt)) * (0.985 if i == 3 else 1)
        saw = sum(nada(ff * h, dd) / h for h in range(1, 8))
        taruh(x, biquad(saw, "lp", 2600) * amplop(len(tt), 0.02, 0.6 if i == 3 else 0.12) * 0.5, mulai)
    return x


BUNYI = dict(conveyor=conveyor, kardus=kardus, bip=bip, gelembung=gelembung, fanfare=fanfare, scratch=scratch, saklar=saklar, padam=padam, sorak=sorak, notif=notif, geser=geser, kerumunan=kerumunan, glitch=glitch, ketik=ketik, kaching=kaching, whoosh=whoosh, hantam=hantam, cap=cap, pop=pop, retak=retak,
             alarm=alarm, ricuh=ricuh, ding=ding, data=data,
             centang=centang, naik=naik, kertas=kertas, tanya=tanya, ketuk=ketuk, tiup=tiup, mimpi=mimpi, kaca=kaca, dengkur=dengkur)

if __name__ == "__main__":
    import sys
    pilih = sys.argv[1:]
    for nama, f in BUNYI.items():
        if pilih and nama not in pilih:
            continue
        simpan(nama, f())
