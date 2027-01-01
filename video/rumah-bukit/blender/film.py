"""Merender satu shot.  python film.py <shot> <folder> [lebar=720] [spl=10] [fps=15] [detik,detik,.. | a-b/n]
Hasil: latar.jpg (benda diam) + potongan 0000.jpg yang hanya berisi daerah bergerak, dicatat di data.json.
Dengan daftar detik: gambar utuh uji_<detik>.jpg untuk lembar pratinjau."""
import sys, os, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, math
from mathutils import Vector
import dasar as D
import render as RR
from bpy_extras.object_utils import world_to_camera_view as wcv

A_ = sys.argv[1:]
nama, out = A_[0], A_[1]
W = int(A_[2]) if len(A_) > 2 else 720
SPL = int(A_[3]) if len(A_) > 3 else 10
FPS = int(A_[4]) if len(A_) > 4 else 15
UJI = A_[5] if len(A_) > 5 else None
os.makedirs(out, exist_ok=True)
sc = D.mulai()
import alam, rumah
import adegan
from waktu import SHOT
a, b = next((x, y) for n, x, y in SHOT if n == nama)
s = adegan.susun(nama)
RR.siap(sc, W, max(2, round(SPL * s.get("spl", 1.))), .65 + s.get("eks", 0.))
RR.bidik(*s["kam"])
FPS = max(FPS, s.get("fps", 0)) if not UJI else FPS
H = W * 16 // 9
n = math.ceil((b - a) * FPS - 1e-6)
sun = next((o for o in sc.objects if o.name.startswith("matahari")), None)


def layar(p):
    q = wcv(sc, RR.cam, Vector(p))
    return (q.x, 1 - q.y)


def daerah(objs):
    """kotak layar (0..1) benda bergerak + bayangannya"""
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    xs, ys = [], []
    arah = sun.matrix_world.to_quaternion() @ Vector((0, 0, -1)) if sun and not sun.hide_render else None
    for o in objs:
        if o.hide_render:
            continue
        e = o.evaluated_get(dg)
        for c in e.bound_box:
            p = e.matrix_world @ Vector(c)
            P = [p]
            if arah is not None:
                k = max(0, min((p.z - (0 if p.z < 3.5 else 3.6)) / max(.05, -arah.z), 2.5))
                P.append(p + arah * k)
            for q in P:
                x, y = layar(q)
                xs.append(x), ys.append(y)
    if not xs:
        return None
    m = .022
    x0, x1, y0, y1 = max(0, min(xs) - m), min(1, max(xs) + m), max(0, min(ys) - m), min(1, max(ys) + m)
    return (x0, y0, x1, y1) if x1 > x0 and y1 > y0 else None


def atur(t):
    if "kamera" in s:
        RR.bidik(*s["kamera"](t))
    s["gerak"](t)


if UJI:
    for t in [float(x) for x in UJI.split(",")]:
        atur(t)
        RR.foto(sc, f"{out}/uji_{nama}_{t:05.2f}.jpg")
    print("SELESAI", nama, flush=True)
    sys.exit()

data = dict(nama=nama, fps=FPS, n=n, w=W, h=H, pot={}, zoom=s.get("zoom", (1, 1, .5, .5)), pilihan={k: s[k] for k in ("hujan", "gelap", "panah", "debu", "bau", "terik") if k in s})
penuh = s.get("penuh", False)
atur(0)
if "asap" in s:
    data["asap"] = [([layar(s["asap"][0]) if not RR.bidik(*(s["kamera"](i / FPS) if "kamera" in s else s["kam"])) and not bpy.context.view_layer.update() else 0][0]) for i in range(n + 1)]
    data["asap_t"] = s["asap"][1]
    RR.bidik(*s["kam"])
bpy.context.view_layer.update()
if "zz" in s:
    data["zz"] = [layar(p) for p in s["zz"]]
data["garis"] = [layar((x / 5, 0, alam.tinggi(x / 5, .001, False) + .12)) for x in range(-45, 46)]
data["ruang"] = [layar((x, 0, z)) for x, z in rumah.profil("lengkung")]
data["luar"] = [layar((x, 0, z)) for x, z in rumah.profil("lengkung_luar")]
if not penuh:
    fp = f"{out}/latar.jpg"
    ob = s["obj"]()
    if not os.path.exists(fp):
        sbl = {o: o.hide_render for o in ob}
        for o in ob:
            o.hide_render = True
        q = sc.cycles.samples
        sc.cycles.samples = q * 3
        RR.foto(sc, fp)
        sc.cycles.samples = q
        for o, h in sbl.items():
            o.hide_render = h
r = sc.render
for i in range(n):
    fp = f"{out}/{i:04d}.jpg"
    t0 = time.time()
    atur(i / FPS)
    if penuh:
        kt = (0, 0, W, H)
        r.use_border = False
    else:
        ob = s["obj"]()
        k = daerah(ob)
        if k is None:
            data["pot"][i] = None
            continue
        kt = (int(k[0] * W), int(k[1] * H), min(W, math.ceil(k[2] * W)), min(H, math.ceil(k[3] * H)))
        r.use_border = r.use_crop_to_border = True
        r.border_min_x, r.border_max_x = kt[0] / W, kt[2] / W
        r.border_min_y, r.border_max_y = 1 - kt[3] / H, 1 - kt[1] / H
    data["pot"][i] = kt
    if not os.path.exists(fp):
        RR.foto(sc, fp + ".tmp.jpg")
        os.replace(fp + ".tmp.jpg", fp)
        print("F", nama, i, n, round((kt[2] - kt[0]) * (kt[3] - kt[1]) / W / H, 2), round(time.time() - t0, 1), flush=True)
json.dump(data, open(f"{out}/data.json", "w"))
print("SELESAI", nama, flush=True)
