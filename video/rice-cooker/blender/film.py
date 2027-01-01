"""python film.py <shot> <folder> [lebar=720] [sampel=6] [fps=24] [detik,.. | i/n]
detik,..: gambar uji. i/n: bagian ke-i dari n (untuk dibagi ke beberapa proses); bingkai yang sudah ada dilewati."""
import sys, os, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dasar as D, render as R
sc = D.mulai()
import adegan, adegan1, adegan2, adegan3
n, fol = sys.argv[1:3]
L, S, fps = (int(sys.argv[i]) if len(sys.argv) > i else d for i, d in ((3, 720), (4, 6), (5, 24)))
mode = sys.argv[6] if len(sys.argv) > 6 else "0/1"
R.siap(sc, L, S, .0, kontras="AgX - Medium High Contrast")
bangun, lama = adegan.SHOT[n]
atur = bangun()
os.makedirs(f"{fol}/{n}", exist_ok=True)
if "/" in mode:
    i, m = map(int, mode.split("/"))
    kerja = [(k / fps, f"{fol}/{n}/{k:04d}.jpg") for k in range(i, round(lama * fps), m)]
else:
    kerja = [(float(q), f"{fol}/{n}_{float(q):.2f}.jpg") for q in mode.split(",")]
for t, fp in kerja:
    if "/" in mode and os.path.exists(fp):
        continue
    t0 = time.time()
    atur(t)
    R.foto(sc, fp)
    print(f"WAKTU {n} {t:.2f} {time.time() - t0:.1f}", flush=True)
