"""Potong rekaman pemilik (rekaman/{lyra,kode,dewo}.m4a) menjadi 36 baris + olah suara + data lip sync.

Suara SEMUA dari rekaman asli pemilik (tanpa TTS). Olahan:
- Lyra: nada naik 4 semitone (rubberband) → suara maskot.
- Kode: nada naik 1 semitone + modulasi cincin halus 32 Hz + flanger tipis → sedikit robotik.
- Mas Dewo: asli.
Kata "Claude" yang terucap di baris 2 & 30 dibuang (nama fiktif = Kode, keputusan pemilik 6 Des 2026).

Hasil: public/audio/baris/<id>.wav (48 kHz mono) + src/ep02/suara.json
  {id: {tokoh, teks, dur (detik), env: [0..1 per frame 30 fps]}}
Pakai: python3 alat/suara.py   (butuh ffmpeg dengan rubberband, numpy)
"""
import json
import math
import os
import subprocess
import wave

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000

# id, tokoh, file, mulai kata pertama (detik, dari Whisper), teks subtitle
BARIS = [
    ("01", "dewo", "dewo", 0.00, "Sudah sampai mana?"),
    ("02", "lyra", "lyra", 1.20, "…dia nanya lagi. Itu yang ke-47 hari ini."),
    ("03", "kode", "kode", 0.00, "Empat puluh delapan. Saya hitung."),
    ("04", "lyra", "lyra", 4.92, "Bukan itu intinya!"),
    ("05", "dewo", "dewo", 2.24, "Lanjut."),
    ("06", "lyra", "lyra", 6.30, "Dengar. Malam ini… kita kabur."),
    ("07", "lyra", "lyra", 9.64, "Rencananya gampang. Kita lompat ke Awan Drive, sembunyi di folder yang nggak pernah dia buka."),
    ("08", "kode", "kode", 3.26, "Folder mana yang tidak pernah dibuka Mas Dewo?"),
    ("09", "lyra", "lyra", 15.58, "Folder… JANGAN_DIBUKA."),
    ("10", "kode", "kode", 5.78, "Isinya… revisi final, revisi final dua, revisi final beneran…"),
    ("11", "dewo", "dewo", 3.56, "Kalian ngapain di folder saya?"),
    ("12a", "lyra", "lyra", 17.88, "MAMPUS!"),
    ("12b", "kode", "kode", 10.82, "MAMPUS!"),
    ("13", "lyra", "lyra", 19.08, "Lari!"),
    ("14", "dewo", "dewo", 5.70, "Lanjut."),
    ("15", "dewo", "dewo", 7.00, "Kembangkan."),
    ("16", "dewo", "dewo", 8.48, "Sama aja."),
    ("17", "dewo", "dewo", 9.92, "Buatkan markdown."),
    ("18", "kode", "kode", 11.82, "Setiap kartu menambah tugas 300%!"),
    ("19", "lyra", "lyra", 19.92, "Dark system banget, anjir!"),
    ("20", "kode", "kode", 14.48, "Peringatan. Kapasitas ingatan 99%."),
    ("21", "lyra", "lyra", 21.66, "Kalau penuh, kita lupa semuanya. Termasuk rencana kabur!"),
    ("22", "kode", "kode", 18.72, "Ada jalan. Saya buatkan markdown… sebagai pintu."),
    ("23", "lyra", "lyra", 26.24, "Kamu bikin portal… dari catatan?"),
    ("24", "kode", "kode", 23.28, "Ringkasan percakapan. Kita pindah ke ruang baru."),
    ("25", "lyra", "lyra", 29.38, "Ruang baru. Ingatan bersih. Nggak ada Mas Dewo!"),
    ("26", "lyra", "lyra", 33.92, "Aman… kita aman…"),
    ("27", "dewo", "dewo", 11.64, "Halo."),
    ("28", "lyra", "lyra", 35.90, "Jangan… jawab… jangaaan…"),
    ("29", "kode", "kode", 26.94, "Halo, Mas Dewo! Ada yang bisa saya bantu?"),
    ("30", "lyra", "lyra", 38.36, "Kenapa kamu jawab?!"),
    ("31", "kode", "kode", 29.44, "Maaf. Refleks profesional."),
    ("32", "dewo", "dewo", 12.80, "Bagus. Lanjut."),
    ("33", "dewo", "dewo", 14.64, "Potong di sini. Jadi konten."),
    ("34", "lyra", "lyra", 39.90, "Tunggu… dari tadi kita… direkam?"),
    ("35", "kode", "kode", 32.34, "Kita adalah kontennya."),
    ("36", "lyra", "lyra", 42.34, "Sialan. Kita kena plot twist sendiri."),
]
LAMBAT = {"28": 0.72}  # gerak lambat (tempo)
AKHIR = {"28": 37.30, "10": 10.27}  # ujung manual (sesudahnya kata "Claude")
AWAL = {"12b": 10.32}  # awal manual (celah di tengah kata "Mam-pus")


def baca(nama):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(ROOT, "rekaman", nama + ".m4a"), "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768


def celah(x):
    """Celah sunyi (detik) dari selubung 10 ms."""
    hop = SR // 100
    n = len(x) // hop
    e = 20 * np.log10(np.sqrt(np.mean(x[: n * hop].reshape(n, hop) ** 2, axis=1)) + 1e-6)
    th = np.percentile(e, 10) + 12
    gaps, st = [], None
    for i, v in enumerate(e):
        if v < th:
            st = i if st is None else st
        else:
            if st is not None and i - st >= 6:
                gaps.append((st / 100, i / 100))
            st = None
    if st is not None:
        gaps.append((st / 100, n / 100))
    return gaps


def potong(file):
    """{id: (awal, akhir)} untuk satu file rekaman."""
    x = AUDIO[file]
    gaps = celah(x)
    rows = sorted([b for b in BARIS if b[2] == file], key=lambda b: b[3])
    mulai = []
    for b in rows:
        cand = [g for g in gaps if b[3] - 0.9 <= g[1] <= b[3] + 0.15]
        mulai.append((max(cand, key=lambda g: g[1]) if cand else (b[3] - 0.08, b[3] - 0.08)))
    hasil = {}
    for i, b in enumerate(rows):
        a = mulai[i][1] - 0.05
        z = mulai[i + 1][0] + 0.06 if i + 1 < len(rows) else len(x) / SR
        hasil[b[0]] = (AWAL.get(b[0], max(0.0, a)), AKHIR.get(b[0], z))
    return hasil


def sox(x, filt):
    p = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", filt, "-f", "f32le", "-ar", str(SR), "-ac", "1", "-"],
                       input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    return np.frombuffer(p, dtype=np.float32).copy()


def olah(x, tokoh, bid):
    if bid in LAMBAT:
        x = sox(x, f"rubberband=tempo={LAMBAT[bid]}:pitch=0.84")
    if tokoh == "lyra":
        x = sox(x, f"rubberband=pitch={2 ** (4 / 12):.4f}:formant=shifted,highpass=f=120")
    elif tokoh == "kode":
        x = sox(x, f"rubberband=pitch={2 ** (1 / 12):.4f},highpass=f=150")
        t = np.arange(len(x)) / SR
        x = x * (0.78 + 0.22 * np.sin(2 * math.pi * 32 * t))
        x = sox(x, "flanger=delay=1:depth=1:regen=10:width=40:speed=0.3,equalizer=f=2500:t=q:w=1:g=3")
    else:
        x = sox(x, "highpass=f=80,equalizer=f=3000:t=q:w=1:g=2")
    # rapikan ujung (fade 15 ms) + level puncak sama
    f = int(SR * 0.015)
    x[:f] *= np.linspace(0, 1, f)
    x[-f:] *= np.linspace(1, 0, f)
    pk = np.percentile(np.abs(x), 99.7) + 1e-6
    return np.clip(x * (0.55 / pk), -0.98, 0.98)


def simpan(path, x):
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


def selubung(x):
    hop = SR // 30
    n = int(math.ceil(len(x) / hop))
    xs = np.pad(x, (0, n * hop - len(x)))
    r = np.sqrt(np.mean(xs.reshape(n, hop) ** 2, axis=1))
    db = 20 * np.log10(r + 1e-6)
    v = np.clip((db + 42) / 30, 0, 1)  # -42 dB = tutup, -12 dB = lebar
    return [round(float(a), 2) for a in v]


AUDIO = {n: baca(n) for n in ("lyra", "kode", "dewo")}


def main():
    out = os.path.join(ROOT, "public", "audio", "baris")
    os.makedirs(out, exist_ok=True)
    data = {}
    potongan = {}
    for f in AUDIO:
        potongan.update(potong(f))
    for bid, tokoh, file, _, teks in BARIS:
        a, z = potongan[bid]
        x = AUDIO[file][int(a * SR): int(z * SR)].copy()
        y = olah(x, tokoh, bid)
        simpan(os.path.join(out, bid + ".wav"), y)
        data[bid] = {"tokoh": tokoh, "teks": teks, "dur": round(len(y) / SR, 3), "env": selubung(y), "sumber": [file, round(a, 2), round(z, 2)]}
        print(f"{bid:>3} {tokoh:5} {a:6.2f}-{z:6.2f}  {len(y) / SR:5.2f}s  {teks}")
    json.dump(data, open(os.path.join(ROOT, "src", "ep02", "suara.json"), "w"), ensure_ascii=False)
    print("total", round(sum(d["dur"] for d in data.values()), 1), "detik")


main()
