"""Tabel waktu rekaman Ep01 → REKAMAN di src/ep01/naskah.ts (ditulis langsung).
Sumber: narasi CapCut dari pemilik (6 Des 2026, 124,3 dtk). Batas ruas = jeda suara
(ffmpeg silencedetect −36 dB, d=0,12) dicocokkan dengan teks CapCut di video.
Potongan di dalam satu ruas dibagi sebanding jumlah kata, kecuali BATAS (didengar manual).
Jalankan: python3 alat/rekaman.py"""
import re

RUAS = [
    [(0.13, 1.64, [0]), (1.94, 5.50, [1, 2]), (5.74, 8.45, [3]), (8.85, 12.53, [4, 5]), (12.84, 15.69, [6, 7]), (15.95, 18.35, [8])],
    [(18.70, 21.14, [0]), (21.63, 24.67, [1, 2]), (24.91, 26.11, [3]), (26.39, 29.99, [4, 5]), (30.44, 32.19, [6]), (32.63, 36.05, [7, 8]), (36.40, 36.93, [9]), (37.26, 39.78, [10, 11])],
    [(40.00, 44.87, [0, 1]), (45.01, 48.91, [2, 3]), (49.29, 53.06, [4, 5]), (53.31, 57.20, [6, 7]), (57.42, 60.41, [8, 9]), (60.86, 63.62, [10])],
    [(64.10, 66.52, [0]), (66.90, 68.42, [1]), (68.86, 71.15, [2]), (71.31, 72.39, [3]), (72.68, 75.04, [4]), (75.29, 78.08, [5]), (78.57, 79.06, [6]), (79.39, 80.31, [7]), (80.83, 81.59, [8]), (81.98, 82.88, [9]), (83.06, 85.01, [10])],
    [(85.45, 87.17, [0]), (87.46, 90.91, [1, 2]), (91.23, 95.11, [3, 4]), (95.47, 98.40, [5, 6]), (98.79, 102.26, [7]), (102.60, 105.72, [8, 9]), (106.07, 109.96, [10, 11]), (110.24, 112.94, [12, 13])],
    [(113.45, 115.36, [0]), (115.77, 117.31, [1]), (117.59, 118.95, [2]), (119.50, 121.33, [3]), (121.71, 124.04, [4])],
]
BATAS = {(0, 4): 10.3, (1, 4): 27.61, (4, 10): 107.4, (4, 12): 111.8}  # akhir potongan (adegan, k)

path = "src/ep01/naskah.ts"
src = open(path).read()
blok = re.search(r"export const NASKAH: string\[\]\[\] = \[(.*?)\n\];", src, re.S).group(1)
adegan = [re.findall(r'"((?:[^"\\]|\\.)*)"', b) for b in re.split(r"\n  // \d", blok)[1:]]
kata = lambda t: len(t.replace("*", "").split())

hasil = []
for ai, ruas in enumerate(RUAS):
    baris = [None] * len(adegan[ai])
    for a, b, ks in ruas:
        tot = sum(kata(adegan[ai][k]) for k in ks)
        t = a
        for i, k in enumerate(ks):
            akhir = b if i == len(ks) - 1 else BATAS.get((ai, k), t + (b - a) * kata(adegan[ai][k]) / tot)
            baris[k] = (round(t, 2), round(akhir, 2))
            t = akhir + 0.04
    assert all(baris), (ai, baris)
    hasil.append(baris)

isi = "[\n" + "".join("  [" + ", ".join(f"[{a}, {b}]" for a, b in r) + "],\n" for r in hasil) + "]"
src = re.sub(r"export const REKAMAN: \[number, number\]\[\]\[\] \| null = [^;]*;",
             "export const REKAMAN: [number, number][][] | null = " + isi + ";", src, flags=re.S)
open(path, "w").write(src)
print(isi)
