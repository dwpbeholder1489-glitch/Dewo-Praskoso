"""Penyusun akhir 1080x1920 30 fps: tempel daerah bergerak, haluskan gerak, kamera, cuaca, grading, subtitle.
python susun.py <folder render> <suara.wav> <keluar.mp4> [shot,shot] [skala=1]"""
import sys, os, json, math, subprocess
from concurrent.futures import ProcessPoolExecutor
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
DI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, DI + "/../blender")
from waktu import T, SHOT, AKHIR, JEDA
cv2.setNumThreads(1)
W, H, FPS = 1080, 1920, 30
SRC = sys.argv[1]
SH = {n: (a, b) for n, a, b in SHOT}
NM = [n for n, _, _ in SHOT]
ORN, KUN = (255, 138, 52), (255, 205, 64)


def hal(a, b, x):
    t = min(1, max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


# ------------------------------------------------------------------ teks
NARASI = [(0, "Umur dua lima,| gaji numpang lewat,| harga rumah *naik terus*"), (4.02, "Ya udah, kamu *gali lubang* di bukit"), (6.61, "Akhirnya, *punya rumah*"),
          (8.62, "Baru lima menit rebahan,| tanahnya *runtuh*"), (11.29, "Emang nggak boleh| lihat orang *istirahat*"), (13.33, "Jadi, kamu pasang| *tiang dan atap kayu* datar"),
          (16.59, "Terus *hujan* turun,| pas kamu baru *jemur baju*"), (19.60, "Tanah basah makin *berat*,| atapnya *nggak kuat*"), (22.50, "Jadi, kamu ganti dengan| bentuk *lengkung*| yang *membagi beban* ke samping"),
          (26.77, "Andai *beban hidup*| bisa gitu juga"), (29.16, "Udah kuat, tapi *bocor*"), (31.20, "Kamu taruh ember,| bocornya *pindah*"), (33.56, "Jadi, kamu tambah| *lapisan kedap air*,| *kerikil*, dan *pipa* pembuangan"),
          (38.37, "Tapi tanah di atasnya *hanyut*,| secepat *gaji tanggal lima*"), (42.76, "Jadi, kamu tanam *rumput*"), (44.54, "Orang *Islandia* sudah pakai| cara ini sejak abad *kesembilan*"),
          (48.28, "Eh, ada *kambing* datang"), (50.20, "Katanya *numpang semalam*"), (51.77, "Kokoh, tapi *gelap*"), (53.57, "Jari kelingkingmu langsung| ketemu *kaki meja*"),
          (56.29, "Jadi, kamu buka bagian depan| untuk *jendela* dan *pintu bundar*"), (60.62, "Tapi pintu bundar| susah dipasangi *engsel*"), (63.13, "Kamu bilang, nggak usah| panggil tukang, *bisa sendiri*"), (66.55, "Ya, *gitu hasilnya*"),
          (68.16, "Jadi, kamu pakai| *engsel panjang* yang kuat"), (71.44, "Pintu ditutup,| udaranya *pengap*"), (73.55, "Ada yang *kentut*,| tapi nggak ada yang ngaku"), (76.02, "Jadi, kamu buat *cerobong*| sampai ke atas bukit"),
          (78.60, "Di luar *panas* banget,| di dalam tetap *adem*"), (81.86, "Di *Coober Pedy*, Australia,| sekitar *separuh warganya*| tinggal di *bawah tanah*,"), (86.39, "dengan suhu hampir selalu| *dua puluh tiga derajat*"),
          (89.39, "Kamu pun *tidur nyenyak*,| tanpa mikirin *token listrik*"), (92.93, "Terakhir, kamu tanam *pohon*| biar bagus difoto"), (96.50, "Di lokasi film,| pohonnya *palsu*"), (98.67, "Ribuan daunnya dipasang| *satu per satu*,| padahal cuma tampil| *sebelas detik*"),
          (103.72, "*Mirip kamu*"), (105.03, "Dandan dua jam,| acaranya *batal*"), (107.43, "Selamat, rumah| ala *hobbit*-mu jadi"), (110.21, "Malah lebih *asli*| daripada di film,| karena di sana kebanyakan| cuma *bagian depannya*"), (115.31, "Dan kambing yang katanya| *numpang semalam*?"),
          (117.61, "Sekarang *dia* yang nanya,| \"*kok baru pulang?*\"")]
# akhir ucapan tiap kalimat (detik rekaman) = awal kalimat berikut - jeda; yang diikuti hening tambahan lebih awal
SUB = []
for i, (a, s) in enumerate(NARASI):
    b = NARASI[i + 1][0] - .14 if i + 1 < len(NARASI) else 119.15
    pt = [p.strip() for p in s.split("|")]
    # gabungkan potongan pendek menjadi satu tampilan 2 baris
    bg = []
    for p in pt:
        if bg and len(bg[-1]) == 1 and len(bg[-1][0]) + len(p) < 48:
            bg[-1].append(p)
        else:
            bg.append([p])
    w = [sum(len(x) for x in g) + 5 for g in bg]
    t, tot = a, sum(w)
    for g, k in zip(bg, w):
        u = t + (b - a) * k / tot
        SUB.append((T(t) if t > 0 else 0., T(u) + (.10 if g is bg[-1] else 0), g))
        t = u
FAKTA = [(T(44.9), T(48.0), "Rumah berumput Islandia sudah ada sejak abad ke-9"), (T(82.1), 90.05, "Coober Pedy, Australia. Suhu di dalam hampir selalu 23°C"), (T(98.9), T(103.3), "Ribuan daun palsu, tampil hanya 11 detik")]
JUDUL = (0.12, 3.7)


def huruf(sz, w=800):
    return ImageFont.truetype(f"{DI}/../font/PlusJakartaSans-{w}.ttf", sz)


def baris_kaya(d, y, s, f, x0=None, garis=9):
    """satu baris dengan *kata kunci* berwarna, rata tengah di area aman (x 80..930)"""
    bag = s.split("*")
    L = sum(d.textlength(b, f) for b in bag)
    x = (80 + 930) / 2 + 15 - L / 2 if x0 is None else x0
    for lap in (0, 1):
        q = x
        for i, b in enumerate(bag):
            if lap == 0:
                d.text((q, y + 5), b, font=f, fill=(0, 0, 0, 150), stroke_width=garis + 2, stroke_fill=(0, 0, 0, 120))
                d.text((q, y), b, font=f, fill=(24, 18, 14, 255), stroke_width=garis, stroke_fill=(24, 18, 14, 255))
            else:
                d.text((q, y), b, font=f, fill=(KUN if i % 2 else (255, 255, 255)) + (255,))
            q += d.textlength(b, f)


_c = {}


def lapisan(k, buat):
    if k not in _c:
        if len(_c) > 6:
            _c.clear()
        im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        buat(ImageDraw.Draw(im), im)
        a = np.asarray(im).astype(np.float32)
        bb = im.getbbox() or (0, 0, 1, 1)
        x0, y0, x1, y1 = bb
        _c[k] = (a[y0:y1, x0:x1, 2::-1], a[y0:y1, x0:x1, 3:] / 255, x0, y0)
    return _c[k]


def tempel(im, lp, al=1., dx=0, dy=0, sk=1.):
    c, a, x, y = lp
    if al <= 0:
        return
    if sk != 1.:
        h, w = a.shape[:2]
        nw, nh = max(1, round(w * sk)), max(1, round(h * sk))
        x, y = x + (w - nw) / 2, y + (h - nh) / 2
        c, a = cv2.resize(c, (nw, nh), interpolation=cv2.INTER_AREA if sk < 1 else cv2.INTER_LINEAR), cv2.resize(a, (nw, nh))[..., None]
    x, y = round(x + dx), round(y + dy)
    h, w = a.shape[:2]
    X0, Y0, X1, Y1 = max(0, x), max(0, y), min(W, x + w), min(H, y + h)
    if X1 <= X0 or Y1 <= Y0:
        return
    s = (slice(Y0 - y, Y1 - y), slice(X0 - x, X1 - x))
    A = a[s] * al
    r = im[Y0:Y1, X0:X1]
    r[:] = r * (1 - A) + c[s] * A


def bungkus(d, s, f, lebar):
    o, k = [], ""
    for w in s.split():
        if d.textlength((k + " " + w).strip(), f) > lebar:
            o.append(k)
            k = w
        else:
            k = (k + " " + w).strip()
    return o + [k]


def teks(im, tf):
    for i, (a, b, g) in enumerate(SUB):
        if a <= tf < b:
            def buat(d, _):
                sz = 62
                while max(d.textlength(x.replace("*", ""), huruf(sz)) for x in g) > 830:
                    sz -= 2
                for k, x in enumerate(g):
                    baris_kaya(d, 1388 + k * 80 - (len(g) - 1) * 22, x, huruf(sz))
            u = min(1, (tf - a) / .13)
            tempel(im, lapisan(("s", i), buat), min(1, u * 1.6), 0, 0, 1 - .10 * (1 - u) ** 2 if u < 1 else 1.)
    for i, (a, b, s) in enumerate(FAKTA):
        if a <= tf < b:
            def buat(d, _):
                f = huruf(38, 600)
                br = bungkus(d, s, f, 480 if i == 2 else 700)
                hh = 74 + 52 * len(br) + 30
                w = max(max(d.textlength(x, f) for x in br) + 80, 330)
                x0 = 505 + 15 - w / 2 if i < 2 else 1020 - w  # yang ketiga ke kanan: jangan menutup wajah
                d.rounded_rectangle((x0 + 3, 250 + 8, x0 + w + 3, 250 + hh + 8), 30, fill=(0, 0, 0, 70))
                d.rounded_rectangle((x0, 250, x0 + w, 250 + hh), 30, fill=(255, 250, 240, 246))
                d.rounded_rectangle((x0 + 32, 250 + 24, x0 + 32 + 138, 250 + 24 + 44), 22, fill=ORN + (255,))
                d.text((x0 + 32 + 69, 250 + 46), "FAKTA", font=huruf(27), fill=(255, 255, 255, 255), anchor="mm")
                for k, x in enumerate(br):
                    d.text((x0 + 36, 250 + 80 + k * 52), x, font=f, fill=(38, 28, 22, 255))
            u, v = hal(a, a + .35, tf), hal(b - .25, b, tf)
            tempel(im, lapisan(("f", i), buat), u * (1 - v), 0, -60 * (1 - u))
    a, b = JUDUL
    if a <= tf < b:
        def buat(d, _):
            baris_kaya(d, 205, "Dari *lubang*", huruf(92), garis=12)
            baris_kaya(d, 311, "jadi *rumah di dalam bukit*", huruf(60), garis=10)
        u, v = hal(a, a + .3, tf), hal(b - .3, b, tf)
        tempel(im, lapisan("j", buat), u * (1 - v), 0, -30 * (1 - u))


# ------------------------------------------------------------------ gambar dasar
class Shot:
    def __init__(s, n):
        s.n, (s.a, s.b) = n, SH[n]
        s.d = json.load(open(f"{SRC}/{n}/data.json"))
        s.lat = cv2.imread(f"{SRC}/{n}/latar.jpg") if os.path.exists(f"{SRC}/{n}/latar.jpg") else None
        s.w, s.h, s.p = s.d["w"], s.d["h"], s.d["pilihan"]
        s.c, s.al = {}, {}
        R = np.random.default_rng(5)
        s.tetes = np.c_[R.uniform(-.1, 1.1, 620), R.uniform(0, 1, 620), R.uniform(.35, 1., 620)]
        s.biji = R.integers(1, 9999)

    def asli(s, i):
        i = max(0, min(s.d["n"] - 1, i))
        if i not in s.c:
            if len(s.c) > 3:
                s.c.pop(next(iter(s.c)))
            k = s.d["pot"][str(i)]
            im = cv2.imread(f"{SRC}/{s.n}/{i:04d}.jpg") if k else None
            if k and s.lat is not None:
                x0, y0, x1, y1 = k
                im = im[:y1 - y0, :x1 - x0]
                h, w = im.shape[:2]
                g = 14
                m = np.ones((h, w), np.float32)
                r = np.linspace(0, 1, g + 2)[1:-1].astype(np.float32)
                if w > 2 * g and h > 2 * g:
                    if x0 > 0: m[:, :g] *= r
                    if x0 + w < s.w: m[:, -g:] *= r[::-1]
                    if y0 > 0: m[:g] *= r[:, None]
                    if y0 + h < s.h: m[-g:] *= r[::-1, None]
                o = s.lat.copy()
                q = o[y0:y0 + h, x0:x0 + w]
                q[:] = (q * (1 - m[..., None]) + im * m[..., None] + .5).astype(np.uint8)
                im = o
            elif im is None:
                im = s.lat.copy()
            s.c[i] = im
        return s.c[i]

    def antara(s, i):
        """bingkai di antara i dan i+1 lewat aliran optik; daerah yang alirannya tidak cocok memakai bingkai terdekat"""
        if i not in s.al:
            if len(s.al) > 2:
                s.al.pop(next(iter(s.al)))
            A, B = s.asli(i), s.asli(i + 1)
            bd = cv2.absdiff(A, B).max(2) > 6
            if not bd.any() or i + 1 >= s.d["n"]:
                s.al[i] = A
                return A
            ys, xs = np.where(bd)
            y0, y1, x0, x1 = max(0, ys.min() - 24), min(s.h, ys.max() + 24), max(0, xs.min() - 24), min(s.w, xs.max() + 24)
            a, b = A[y0:y1, x0:x1], B[y0:y1, x0:x1]
            ga, gb = cv2.cvtColor(a, 6), cv2.cvtColor(b, 6)
            D = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
            if min(ga.shape) < 24:
                s.al[i] = A
                return A
            f, g = D.calc(ga, gb, None), D.calc(gb, ga, None)
            h, w = ga.shape
            X, Y = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
            wa = cv2.remap(a, X - f[..., 0] / 2, Y - f[..., 1] / 2, 1, borderMode=1).astype(np.float32)
            wb = cv2.remap(b, X - g[..., 0] / 2, Y - g[..., 1] / 2, 1, borderMode=1).astype(np.float32)
            bg = cv2.GaussianBlur(np.abs(wa - wb).max(2), (0, 0), 3)
            k = np.clip((bg - 9) / 14, 0, 1)[..., None]      # tidak cocok -> pakai bingkai A apa adanya
            m = (wa + wb) / 2 * (1 - k) + a * k
            o = A.copy()
            o[y0:y1, x0:x1] = np.clip(m + .5, 0, 255)
            s.al[i] = o
        return s.al[i]

    def zoom(s, t):
        z0, z1, cx, cy = s.d["zoom"]
        u = t / (s.b - s.a)
        u = u * .5 + .5 * u * u * (3 - 2 * u)
        z = z0 + (z1 - z0) * u
        k = W / s.w * z
        ox, oy = cx * W - cx * s.w * k, cy * H - cy * s.h * k
        return k, ox, oy

    def ly(s, p, t):
        k, ox, oy = s.zoom(t)
        return p[0] * s.w * k + ox, p[1] * s.h * k + oy

    def bingkai(s, t):
        f = s.d["fps"]
        x = t * f + 1e-4
        i = int(x)
        im = s.antara(i) if f < 30 and x - i >= .45 else s.asli(i)
        k, ox, oy = s.zoom(t)
        if "terik" in s.p:
            X, Y = np.meshgrid(np.arange(s.w, dtype=np.float32), np.arange(s.h, dtype=np.float32))
            dx = 1.5 * np.sin(Y * .16 + t * 13) + .9 * np.sin(Y * .37 - t * 19 + X * .02)
            if s.p["terik"] == "luar":
                g = np.interp(np.arange(s.w), [p[0] * s.w for p in s.d["garis"]], [p[1] * s.h for p in s.d["garis"]])
                m = np.clip((g[None, :] - Y + 6) / 30, 0, 1)
            else:
                m = np.clip((s.h * .72 - Y) / (s.h * .25), .0, 1) * (X > s.w * .34 if False else 1)
                m = m * np.clip((X - s.w * .32) / 40, 0, 1) if True else m
            im = cv2.remap(im, X + (dx * m).astype(np.float32), Y, 1, borderMode=1)
        o = cv2.warpAffine(im, np.float32([[k, 0, ox], [0, k, oy]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=1).astype(np.float32)
        o += .36 * (o - cv2.GaussianBlur(o, (0, 0), 1.5))
        s.efek(o, t)
        return s.warna(o, t)

    # ------------------------------------------------- efek
    def efek(s, o, t):
        p = s.p
        if "bau" in p:
            L = np.zeros((H // 4, W // 4), np.float32)
            for j in range(6):
                x0 = (.50 + .085 * j + .01 * math.sin(j * 5)) * W / 4
                u = (t * .22 + j * .19) % 1.
                pts = [(x0 + (9 + 7 * q) * math.sin(q * 5.5 + t * 2.2 + j * 2), (H * .60 - q * H * .34) / 4 - 0) for q in np.linspace(0, 1, 40)]
                for (a, b), (c, d), q in zip(pts, pts[1:], np.linspace(0, 1, 40)):
                    v = math.sin(math.pi * q) * (.5 + .5 * math.sin(6.28 * (q * 1.3 - u * 1.3)))
                    cv2.line(L, (int(a * 16), int(b * 16)), (int(c * 16), int(d * 16)), float(max(0, v)), 7, cv2.LINE_AA, 4)
            L = cv2.resize(cv2.GaussianBlur(L, (0, 0), 3.5), (W, H))[..., None] * .30 * hal(.2, 1.2, t)
            o[:] = o * (1 - L) + np.float32([90, 205, 172]) * L
        if "asap" in s.d:
            t0 = s.d["asap_t"]
            i = min(len(s.d["asap"]) - 1, int(t * s.d["fps"]))
            cx, cy = s.ly(s.d["asap"][i], t)
            L = np.zeros((H // 4, W // 4), np.float32)
            for j in range(int((t - t0) / .11) + 1 if t > t0 else 0):
                u = t - t0 - j * .11
                if not 0 <= u < 3.2:
                    continue
                q = math.sin(j * 12.9) * .5
                x = cx + 75 * u * (.55 + .3 * q) + 22 * q * u ** .5 * 2
                y = cy - 128 * u + 8 * u * u
                r = 20 + 46 * u ** .8
                K = np.zeros_like(L)
                x4, y4, r4 = x / 4, y / 4, r / 4
                X0, X1, Y0, Y1 = int(max(0, x4 - r4 * 2)), int(min(W // 4, x4 + r4 * 2)), int(max(0, y4 - r4 * 2)), int(min(H // 4, y4 + r4 * 2))
                if X1 <= X0 or Y1 <= Y0:
                    continue
                yy, xx = np.mgrid[Y0:Y1, X0:X1]
                g = np.exp(-(((xx - x4) ** 2 + (yy - y4) ** 2) / (r4 * .75) ** 2)) * .42 * min(1, u / .15) * (1 - u / 3.2) ** 1.3
                L[Y0:Y1, X0:X1] = 1 - (1 - L[Y0:Y1, X0:X1]) * (1 - g)
            L = cv2.resize(L, (W, H))[..., None]
            o[:] = o * (1 - L) + (np.float32([225, 232, 240]) if s.n == "cerobong" else np.float32([178, 200, 235])) * L
        if "panah" in p and t > p["panah"][0]:
            u = hal(0, .9, t - p["panah"][0])
            P = np.array([s.ly(q, t) for q in s.d["luar"]])
            c = np.array([(P[0, 0] + P[-1, 0]) / 2, P[1, 1]])
            P = c + (P - c) * 1.13
            n = len(P)
            L = np.zeros((H, W), np.uint8)
            for sd in (-1, 1):
                k1 = n // 2 + sd * 2
                kn = 2 if sd < 0 else n - 3
                Q = P[k1:kn - 1 if kn > 1 else None:sd]
                Q = Q[:max(3, int(np.sum((Q[:, 0] > 85) & (Q[:, 0] < W - 85))))]
                m = max(2, int(len(Q) * u))
                Q = Q[:m]
                cv2.polylines(L, [np.int32(Q * 16)], False, 255, 17, cv2.LINE_AA, 4)
                d = (Q[-1] - Q[-2]) / (np.linalg.norm(Q[-1] - Q[-2]) + 1e-6)
                nn = np.array([-d[1], d[0]])
                e = Q[-1] + d * 10
                cv2.fillPoly(L, [np.int32(np.array([e + d * 42, e + nn * 34, e - nn * 34]) * 16)], 255, cv2.LINE_AA, 4)
            v = .5 + .5 * math.sin(t * 7)
            A = L.astype(np.float32)[..., None] / 255
            G = cv2.resize(cv2.GaussianBlur(cv2.resize(L, (W // 4, H // 4)), (0, 0), 7), (W, H)).astype(np.float32)[..., None] / 255
            o += G * np.float32([20, 110, 190]) * (.7 + .4 * v)
            o[:] = o * (1 - A * .94) + np.float32([72, 196, 255]) * A * .94
        if "debu" in p:
            k = hal(2.1, 3.2, t)
            if k > 0:
                L = np.zeros((H // 2, W // 2), np.float32)
                for x, y, z in s.tetes[:110]:
                    xx = (x + .02 * math.sin(t * .8 + y * 30) + t * .008) % 1. * W / 2
                    yy = (y - t * .02 * z) % 1. * H / 2
                    cv2.circle(L, (int(xx * 16), int(yy * 16)), int(16 * (.7 + 1.6 * z)), float(.35 + .65 * abs(math.sin(t * 1.3 + x * 40))), -1, cv2.LINE_AA, 4)
                L = cv2.resize(cv2.GaussianBlur(L, (0, 0), .9), (W, H))[..., None] * k
                o += L * np.float32([120, 175, 215]) * .55
        if "zz" in s.d:
            for j, q in enumerate(s.d["zz"]):
                x, y = s.ly(q, t)
                for i in range(3):
                    u = ((t + j * .8 + .4) / 2.6 + i / 3) % 1.
                    if t + j * .8 + .4 < i * 0:
                        continue
                    lp = lapisan(("z", i % 3), lambda d, _: d.text((540, 960), "z", font=huruf(84), fill=(255, 255, 255, 255), anchor="mm", stroke_width=6, stroke_fill=(40, 50, 80, 255)))
                    tempel(o, lp, math.sin(math.pi * u) ** .7 * .95, x - 540 + 46 * u + 14 * math.sin(u * 9), y - 960 - 170 * u, .42 + .62 * u)
        if "hujan" in p:
            jn, h0 = p["hujan"]
            k = hal(h0, h0 + .5, t)
            if k > 0:
                L = np.zeros((H, W), np.uint8)
                gx = [q[0] for q in s.d["garis"]]
                gy = [q[1] for q in s.d["garis"]]
                for j, (x, f, z) in enumerate(s.tetes[:int(620 * k)]):
                    v = 1.9 + 1.5 * z
                    q = f + (t + 3) * v
                    y = (q % 1.12 - .06) * H
                    x = (x + .37 * int(q / 1.12)) % 1.2 - .1
                    pj = 46 + 66 * z
                    cv2.line(L, (int((x * W) * 16), int(y * 16)), (int((x * W - pj * .13) * 16), int((y + pj) * 16)), int(85 + 120 * z), 1 if z < .75 else 2, cv2.LINE_AA, 4)
                A = L.astype(np.float32) / 255
                if jn == "langit":
                    kk, ox, oy = s.zoom(t)
                    bt = np.interp(np.arange(W), [g * s.w * kk + ox for g in gx], [g * s.h * kk + oy for g in gy])
                    Y = np.arange(H, dtype=np.float32)[:, None]
                    A *= np.clip((bt[None] - Y) / 14, 0, 1)
                    rr = np.random.default_rng(int(t * 30) // 2)
                    for _ in range(46):
                        x = rr.uniform(0, W - 1)
                        cv2.ellipse(A, (int(x), int(bt[int(x)] + rr.uniform(-4, 10))), (int(rr.uniform(4, 10)), 3), 0, 180, 360, float(rr.uniform(.3, .7)), 1, cv2.LINE_AA)
                A = A[..., None] * .55
                o[:] = o * (1 - A) + np.float32([238, 228, 218]) * A

    # ------------------------------------------------- grading
    def warna(s, o, t):
        G = GRADE.get(s.n, ST)
        sat, kon, dgn, tr, sh = G
        if "gelap" in s.p:
            k = hal(s.p["gelap"] - .25, s.p["gelap"] + .55, t)
            g = o.mean(2, keepdims=True)
            o = o * (1 - .42 * k) + g * .42 * k
            o *= 1 - k * (1 - np.float32([.96, .90, .84]))
        x = np.clip(o / 255, 0, 1.2)
        l = (x @ np.float32([.114, .587, .299]))[..., None]
        x = l + (x - l) * sat
        x = x * dgn
        x = np.clip(x, 0, 1)
        x = x + kon * (x * x * (3 - 2 * x) - x)
        x = x * (1 + (1 - l) * 0) + (np.float32(tr) * l * l + np.float32(sh) * (1 - l) ** 3)
        x *= VIG
        rr = np.random.default_rng(int((s.a + t) * 30))
        g = rr.standard_normal((H // 2, W // 2)).astype(np.float32)
        x += cv2.resize(g, (W, H))[..., None] * .011
        return np.clip(x * 255, 0, 255)


yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
VIG = (1 - .20 * np.clip((((xx / W - .5) / .75) ** 2 + ((yy / H - .46) / .80) ** 2), 0, 1.3) ** 1.5)[..., None]
# (jenuh, kontras, pengali, sorotan BGR, bayangan BGR)
ST = (1.12, .22, 1.10, (-.012, .006, .022), (.016, .004, -.004))
HJ = (.98, .22, 1.22, (.012, .004, -.006), (.022, .008, .0))
DL = (1.08, .20, 1.15, (-.022, .004, .024), (.010, .002, .004))
SJ = (1.12, .22, 1.08, (-.028, .004, .030), (.026, .004, .002))
GRADE = {"lendut": HJ, "lengkung": HJ, "beban": (1.04, .2, 1.32, (-.01, .004, .014), (.014, .004, .002)), "ember": (1.04, .2, 1.28, (-.016, .004, .02), (.012, .004, .002)), "hanyut": HJ, "gelap": (1., 0., 1., (0, 0, 0), (.012, .005, .002)), "buka": DL, "pengap": (1.0, .2, 1.08, (-.03, .018, .016), (.0, .010, .004)),
         "panas": (1.12, .2, 1.14, (-.075, .012, .055), (.0, .004, .010)), "adem": ST, "suhu": (1.05, .2, 1.12, (.012, .004, -.004), (.022, .008, .0)), "tidur": (1.05, .2, 1.30, (.004, .004, .004), (.022, .008, .0)), "jadi": SJ, "pulang": SJ, "tanya": SJ, "akhir": SJ}
SAPU = {"lengkung": "lendut", "lapis": "ember", "tumbuh": "hanyut", "cerobong": "pengap"}


def kerja(a):
    n, fp, f0, f1 = a
    s = Shot(n)
    lama = None
    if n in SAPU and os.path.exists(f"{SRC}/{SAPU[n]}/data.json"):
        q = Shot(SAPU[n])
        lama = q.bingkai(q.b - q.a - 1 / 30)
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", "30", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "12", "-threads", "1", "-pix_fmt", "yuv420p", fp], stdin=subprocess.PIPE)
    for f in range(f0, f1):
        t = f / 30 - s.a
        im = s.bingkai(max(0, t))
        if lama is not None and t < .42:        # sapuan sebelum -> sesudah
            x = int(W * hal(0, .40, t + .03))
            im[:, x:] = lama[:, x:]
            im[:, max(0, x - 5):x + 5] = (235, 250, 255)
        teks(im, f / 30)
        if f / 30 > AKHIR - .45:
            im *= 1 - hal(AKHIR - .45, AKHIR - .03, f / 30)
        p.stdin.write(np.clip(im + .5, 0, 255).astype(np.uint8).tobytes())
    p.stdin.close()
    p.wait()
    print("OK", n, flush=True)


if __name__ == "__main__":
    pil = sys.argv[4].split(",") if len(sys.argv) > 4 and sys.argv[4] else NM
    pil = [n for n in NM if n in pil and os.path.exists(f"{SRC}/{n}/data.json")]
    tm = sys.argv[3] + ".bagian"
    os.makedirs(tm, exist_ok=True)
    J = []
    for n in pil:
        a, b = SH[n]
        f0, f1 = math.ceil(a * 30 - 1e-6), math.ceil(b * 30 - 1e-6)
        J.append((n, f"{tm}/{n}.mp4", f0, f1))
    baru = [j for j in J if not (os.environ.get("LANJUT") and os.path.exists(j[1]))]  # LANJUT=1: pakai bagian yang sudah ada
    with ProcessPoolExecutor(int(os.environ.get("KERJA", 4))) as ex:
        list(ex.map(kerja, sorted(baru, key=lambda j: j[2] - j[3])))
    open(f"{tm}/daftar.txt", "w").write("".join(f"file '{os.path.abspath(j[1])}'\n" for j in J))
    lengkap = len(J) == len(NM)
    au = ["-ss", str(J[0][2] / 30), "-i", sys.argv[2]]
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", f"{tm}/daftar.txt", *au, "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "slow", "-crf", "19", "-maxrate", "14M", "-bufsize", "28M", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", *(["-shortest"] if not lengkap else []), sys.argv[3]], check=True)
    print("SELESAI", sys.argv[3])
