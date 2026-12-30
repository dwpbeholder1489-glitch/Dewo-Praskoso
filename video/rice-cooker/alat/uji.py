"""klip uji: gabungkan bagian render + subtitle + suara. python uji.py <folder klip> <suara.wav> <keluar.mp4> 12:s12a,s12b 26:s26 40:s40"""
import sys, os, glob, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from teks import potong, D
from waktu import SHOT
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
fol, wav, out = sys.argv[1:4]
F, W, H = 24, 1080, 1920
ft = ImageFont.truetype(f"{D}/font/PlusJakartaSans-800.ttf", 74)
G = potong()
cad = {}
_l = Image.new("L", (W, 70))
ImageDraw.Draw(_l).text((W / 2, 35), "Ilustrasi, jangan dibongkar", font=ImageFont.truetype(f"{D}/font/PlusJakartaSans-600.ttf", 40), fill=255, anchor="mm")
KET = np.asarray(_l, np.float32)[..., None] / 255 * .9


def tulis(im, t):
    q = next((x for x in G if x[1] <= t < x[2]), None)
    if not q:
        return im
    if q[0] not in cad:
        l = Image.new("L", (W, 150))
        ImageDraw.Draw(l).text((W / 2, 75), q[0], font=ft, fill=255, anchor="mm", stroke_width=1)
        b = np.asarray(l.filter(ImageFilter.GaussianBlur(9)), np.float32) / 255
        cad[q[0]] = (np.asarray(l, np.float32)[..., None] / 255, np.clip(b * 1.9, 0, .75)[..., None])
    a, b = cad[q[0]]
    y = int(H * .70) - 75
    r = im[y:y + 150].astype(np.float32)
    im[y:y + 150] = r * (1 - b) * (1 - a) + 255 * a
    return im


p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(F), "-i", "-", "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", out + ".v.mp4"], stdin=subprocess.PIPE)
S = []
for a in sys.argv[4:]:
    n, k = a.split(":")
    f = [x for g in k.split(",") for x in sorted(glob.glob(f"{fol}/{g}/*.jpg") + glob.glob(f"{fol}/{g}/*.png"))]
    t0 = SHOT[int(n)][0]
    S.append((t0, len(f) / F))
    for i, x in enumerate(f):
        im = cv2.resize(cv2.imread(x), (W, H), interpolation=cv2.INTER_LANCZOS4)
        im = tulis(im.copy(), t0 + i / F)
        if 26 <= int(n) <= 28:       # diminta naskah
            im[190:260] = np.clip(im[190:260] * (1 - .55 * KET) + 235 * KET, 0, 255)
        p.stdin.write(im.tobytes())
p.stdin.close()
p.wait()
fl = ";".join(f"[1]atrim={a}:{a + d},asetpts=N/SR/TB,afade=in:d=0.01,afade=out:st={d - .02}:d=0.02[a{i}]" for i, (a, d) in enumerate(S))
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", out + ".v.mp4", "-i", wav, "-filter_complex", fl + ";" + "".join(f"[a{i}]" for i in range(len(S))) + f"concat=n={len(S)}:v=0:a=1[a]", "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out], check=True)
os.remove(out + ".v.mp4")
