"""Lapisan motor bergerak (transparan + bayangan) dengan kamera yang sama seperti latar.
python armada.py <shot> <jalur.json> <folder keluar> [lebar] [sampel] [langkah frame] [f awal] [f akhir]
Keluaran: <folder>/<b|d>_<frame>.webp ; b = di belakang tokoh (titik 0,0), d = di depannya. Kosong = tidak ditulis, dicatat di daftar.json oleh alat/daftar.py."""
import sys, os, json
AR = sys.argv[1:]; NAMA, JALUR, OUT = AR[:3]; LB = int(AR[3]) if len(AR) > 3 else 1080; SPL = int(AR[4]) if len(AR) > 4 else 8; LK = int(AR[5]) if len(AR) > 5 else 1
H = os.path.dirname(os.path.abspath(__file__)); __file__ = H + "/dasar.py"
for q in ("dasar", "motor", "pengendara"): exec(open(f"{H}/{q}.py").read())
sc.view_layers[0].layer_collection.children["toko"].exclude = True
SH = next(s for s in json.load(open(JALUR)) if s["nama"] == NAMA); F0, F1 = SH["f0"], SH["f1"]; FA, FB = (int(AR[6]), int(AR[7])) if len(AR) > 7 else (F0, F1)
src = open(f"{H}/set_{SH['set'].replace('gangk', 'gang')}.py").read(); lama = set(bpy.data.objects)  # hanya langit & lampu set yang dipakai
for b in src.split("\n"):
    if b.startswith("MIST"): exec(b)
for b in src.replace("; ", "\n").split("\n"):
    if b.strip().startswith(("langit(", "lampu(")): exec(b.strip())
# ---------- motor contoh, lalu gandakan (mesh dipakai bersama)
CETAK = {
  "kurir": lambda: (matic("#E8E9EC", "#D5202B", "B 1234 KG"), "matic", dict(bawaan=("tas", "#E2502F", "#FFFFFF"))),
  "kurir2": lambda: (matic("#1D2027", "#2FB6E8", "B 2207 MK"), "matic", dict(jaket="#F2A91C", garis="#FFFFFF", helm="#F2A91C", garish="#1D1F26", bawaan=("tas", "#F2A91C", "#1D1F26"))),
  "paket": lambda: (bebek("#1C1E24", "#D5202B", "B 3456 LK"), "bebek", dict(jaket="#2F6FD8", garis="#FFFFFF", helm="#F2F2F0", garish="#2F6FD8", bawaan=("paket", 3))),
  "paket2": lambda: (matic("#C92B3A", "#FFFFFF", "D 4410 XA"), "matic", dict(jaket="#7A4FC9", garis="#FFD23F", helm="#7A4FC9", garish="#FFD23F", celana="#3A3A46", bawaan=("paket", 2))),
  "ojek": lambda: (bongsor("#2B3A55", "#C9CDD6", "B 5678 TR"), "bongsor", dict(jaket="#F2A91C", garis="#1B1D24", helm="#1D1F26", garish="#F2A91C", penumpang=("#C9466B", "#F2A91C", "#4A5568"))),
  "ojek2": lambda: (bebek("#1B4E9B", "#FFFFFF", "F 8812 BD"), "bebek", dict(jaket="#D8442F", garis="#FFFFFF", helm="#F4F4F2", garish="#D8442F", celana="#3B3F4C", penumpang=("#F1EDE2", "#E94F6A", "#6B4A3A"))),
  "belanja": lambda: (bongsor("#8E9299", "#E2502F", "B 9031 SN"), "bongsor", dict(jaket="#22A0B8", garis="#FFFFFF", helm="#22A0B8", bawaan=("belanja",))),
  "sama_o": lambda: (bongsor("#C92B3A", "#FFFFFF", "B 5678 TR"), "bongsor", dict(jaket="#2F6FD8", garis="#FFFFFF", helm="#F2F2F0", garish="#2F6FD8")),
  "sama_t": lambda: (bongsor("#C92B3A", "#FFFFFF", "B 5678 TR"), "bongsor", dict(jaket="#2F6FD8", garis="#FFFFFF", helm="#F2F2F0", garish="#2F6FD8", bawaan=("tas", "#E2502F", "#FFFFFF"))),
  "gang": lambda: (matic("#2E8FD8", "#FFFFFF", "B 6120 PQ"), "matic", dict(jaket="#D8442F", garis="#FFFFFF", helm="#F4F4F2", garish="#D8442F")),
  "polos": lambda: (matic("#2E8FD8", "#FFFFFF", "B 6120 PQ"), "matic", dict(jaket="#6B7280", garis="#D9DBE0", helm="#2A2C33", garish="#D9DBE0")),
  "hijau_": lambda: (matic("#1D2027", "#8A8F99", "B 7741 GO"), "matic", dict(jaket="#00A13A", garis="#111317", helm="#00A13A", garish="#FFFFFF")),
}
_c = {}; sibuk = {}
def ambil_(n):
    if n not in _c: M, j, k = CETAK[n](); naikkan(M, j, **k); _c[n] = M; sibuk[n] = 0
    if not sibuk[n]: sibuk[n] = 1; return _c[n]
    P = {}  # salin seluruh pohon benda
    def turun(o, induk): c = o.copy(); sc.collection.objects.link(c); c.parent = induk; c.matrix_parent_inverse = o.matrix_parent_inverse; P[o] = c; [turun(q, c) for q in o.children]; return c
    A, D = _c[n], DATA[_c[n].name]; Z = turun(A, None); Z["bagian_"] = [P[bpy.data.objects[q]].name for q in A["bagian_"]]
    DATA[Z.name] = {**D, "lengan": [[P[o] for o in q] for q in D["lengan"]], "tgn": [P[o] for o in D["tgn"]]}; return Z
def lintas(fn, dt=1/30):
    """fn(t detik) → (x, y); arah, sudut setang, miring, dan putaran roda dihitung dari lintasan."""
    def di(t):
        p = [Vector((*fn(t + k * .04), 0)) for k in (-1, 0, 1)]; v = (p[2] - p[0]) / .08; a = (p[2] - 2 * p[1] + p[0]) / .0016; V = max(v.length, 1e-3)
        th = math.atan2(v.y, v.x) if V > .05 else None; k = (v.x * a.y - v.y * a.x) / max(V, .4) ** 3; k = max(-1.2, min(1.2, k)); return p[1], th, k, V
    return di
def garis_(x0, y0, arah_, v, goy=.0, w=1.6, ph=0., t0=0.):  # lurus dengan goyangan kecil menyalip
    c, s = math.cos(arah_), math.sin(arah_); return lambda t: (lambda u, o: (x0 + u * c - o * s, y0 + u * s + o * c))(v * (t - t0), goy * math.sin(w * t + ph))
def lingkar(r, ph, v, goy=0.): return lambda t: (lambda R, a: (R * math.cos(a), R * math.sin(a)))(r + goy * math.sin(1.7 * t + ph * 3), ph + v / r * t)
def rem_(x0, y0, x1, y1, t0, t1):  # datang lalu berhenti halus
    return lambda t: (lambda e: (x0 + (x1 - x0) * e, y0 + (y1 - y0) * e))(1 - (1 - min(1, max(0, (t - t0) / (t1 - t0)))) ** 2.2)
PI = math.pi; T_ = (F1 - F0) / 30
def arus(n, benih, v=5.2, jalur=(-4.1, -2.9, -1.75), awal=-26, buang=0):
    """arus padat dari empat arah; persimpangan dibagi menurut jalur kiri (Indonesia)"""
    r = random.Random(benih); L_ = []; N_ = ["kurir", "paket", "ojek", "kurir2", "belanja", "paket2", "ojek2", "polos"]
    for i in range(n): q = i % 4; a = q * PI / 2; j = jalur[(i // 4) % len(jalur)]; u = awal + (i // 4) * 2.9 + r.uniform(-.5, .5); c, s = math.cos(a), math.sin(a); L_.append((N_[(i * 3 + i // 4) % 8], garis_(u * c - (-j) * s, u * s + (-j) * c, a, v * r.uniform(.92, 1.1), .10, 1.5, i)))
    lolos = []  # buang yang akan bertabrakan selama shot (jarak pusat < 1,75 m) atau menembus bundaran
    for z in L_:
        J_ = [z[1](k * .1) for k in range(int(T_ * 10) + 2)]
        if min(math.hypot(*p) for p in J_) < 13 and all(math.hypot(*p) > 1.75 for p in J_) and all(math.dist(p, q) > 1.75 for _, K_ in lolos for p, q in zip(J_, K_)): lolos.append((z, J_))
    print("arus", len(lolos), "dari", n); return [z for z, _ in lolos]
GP_ = next(((F0 - s["f0"]) / 30 for s in json.load(open(JALUR)) if s["nama"] == "geprek"), 0)
ADEGAN = {
  "curiga": lambda: [(n, lingkar(2.15 if i % 2 else 3.0, i * PI / 4.5, 3.8 if i % 2 else 5.0, .08)) for i, n in enumerate(["kurir", "paket", "ojek", "kurir2", "belanja", "ojek2", "paket2", "polos", "kurir"])],
  "keluar": lambda: [("kurir", garis_(-4.6, 2.0, -.02, 6.8, .1)), ("paket", garis_(5.4, 3.3, PI, 6.2, .1)), ("ojek", garis_(-2.0, 8.5, -PI / 2 - .05, 6.6, .12)), ("kurir2", garis_(3.7, -7.6, PI / 2, 7.4, .1, ph=1)), ("belanja", garis_(-8.6, 3.5, 0, 6.6, .1)), ("paket2", garis_(-3.3, 14, -PI / 2, 7.4, .1, ph=2)), ("polos", garis_(9.8, 2.0, PI, 7, .1)), ("ojek2", garis_(6.2, -2.0, PI, 6.4, .1, ph=2)), ("kurir", garis_(-9.5, -2.2, 0, 7.6, .1, ph=1))],
  "makanan": lambda: [("kurir", garis_(-3.9, -1.95, .02, 4.4, .14, 3.2)), ("kurir2", garis_(-7.6, 2.0, 0, 5.6, .1)), ("polos", garis_(8, 3.3, PI, 5, .1)), ("belanja", garis_(12, 2.2, PI, 5.4, .1, ph=1))],
  "barang": lambda: [("paket", garis_(3.6, -1.85, PI - .02, 4.6, .14, 3.4)), ("paket2", garis_(7.4, 2.2, PI, 5.4, .1)), ("kurir", garis_(-8, 3.6, 0, 5.2, .1)), ("ojek2", garis_(-11, 2.4, 0, 6, .1, ph=2))],
  "orang": lambda: [("ojek", (lambda t: (1.75 + .15 * math.sin(1.5 * t + .4), 7.0 - 4.9 * t))), ("ojek2", garis_(-2.6, 13, -PI / 2, 5.6, .14, ph=1)), ("polos", garis_(-9, 3.2, 0, 5, .1)), ("kurir2", garis_(2.9, 17, -PI / 2, 5.6, .1))],
  "lah": lambda: arus(120, 7, 4.6),
  "aneh": lambda: [(n, rem_(x + .3, 13 + (i % 3) * 1.2, x, y, 0, 1.5 + .1 * (i % 3))) for i, (n, x, y) in enumerate([("kurir", -3.6, 2.4), ("ojek", -2.35, 2.8), ("paket", -1.1, 2.4), ("belanja", 1.1, 2.5), ("kurir2", 2.35, 2.8), ("ojek2", 3.6, 2.4), ("polos", -3.0, 5.2), ("paket2", -1.7, 5.4), ("kurir", -.3, 5.0), ("paket", 1.6, 5.3), ("polos", 2.95, 5.2)])],
  "geprek": lambda: [("sama_o", lambda t: (12 + 4.6 * t, -1.9 + .06 * math.sin(1.4 * t))), ("polos", garis_(40, 2.2, PI, 5.0, .1)), ("paket", garis_(27, 3.3, PI, 5.6, .1, ph=2))],
  "geprek2": lambda: [("sama_t", lambda t: (12 + 4.6 * (t + GP_), -1.9 + .06 * math.sin(1.4 * (t + GP_)))), ("belanja", garis_(37, 2.4, PI, 5.0, .1)), ("ojek2", garis_(47, 3.3, PI, 5.6, .1, ph=2))],
  "jodoh": lambda: [("gang", rem_(3.4, .5, -1.9, -.2, .25, 1.9))],
  "motor": lambda: [("polos", rem_(-6.5, -1.9, -.12, -2.0, -.05, .5))],
}
if os.path.exists(H + "/armada2.py"): exec(open(H + "/armada2.py").read())
M_ = [(ambil_(n), lintas(fn)) for n, fn in ADEGAN[NAMA]()]; SAMP = {}
for M, fn in M_:  # panggang gerak ke kunci
    s = 0.; seb = None; th0 = None; arah0 = None
    for f in range(F0 - 2, F1 + 3):
        t = (f - F0) / 30; p, th, k, v = fn(t); th = th0 if th is None else th
        if th is None: th = next((x for x in (fn(t + j * .1)[1] for j in range(1, 40)) if x is not None), 0)
        if th0 is not None: th = th0 + (th - th0 + PI) % (2 * PI) - PI
        th0 = th; s += (p - seb).length if seb else 0; seb = p
        goy = .012 * math.sin(t * 9 + s) * min(1, v / 3)
        jalankan(M, s, max(-.6, min(.6, math.atan(1.25 * k))) + goy, max(-.30, min(.30, math.atan(v * v * k / 9.8) * .62)) + goy, v < .02 and False, f)
        M.location = (p.x, p.y, .004 * math.sin(t * 31 + s * 5) * min(1, v / 3)); M.rotation_euler.z = th; M.keyframe_insert("location", frame=f); M.keyframe_insert("rotation_euler", frame=f); SAMP[(M.name, f)] = (p.x, p.y)
bpy.context.view_layer.update()
def pohon_(o): return [o] + [q for c in o.children for q in pohon_(c)]
ISI = {M.name: [o for o in pohon_(M) if o.type != "EMPTY" and not o.hide_render] for M, _ in M_}
for n, M in _c.items():
    if not sibuk[n]: [setattr(o, "hide_render", True) for o in pohon_(M)]
bay = balok(0, 0, -.1, 120, 120, .1, putih, 0); bay.is_shadow_catcher = True
if SH["set"] == "raya": tutup = putar(0, 0, 0, [(1.13, 0), (1.13, .32), (1.0, .42), (.62, .44), (.62, .60), (.001, .62)], putih, 64); tutup.is_holdout = True  # bundaran menutupi motor di belakangnya
c = bpy.data.cameras.new("c"); k = bpy.data.objects.new("c", c); sc.collection.objects.link(k); sc.camera = k; c.sensor_fit = "VERTICAL"; c.sensor_height = 36; c.clip_start = .05; c.clip_end = 400
for i, q in enumerate(SH["semua"]):  # kamera per frame
    f = F0 + i; k.location = q["p"]; k.rotation_mode = "QUATERNION"; k.rotation_quaternion = (Vector(q["t"]) - Vector(q["p"])).to_track_quat("-Z", "Y"); c.lens = q["lens"]; k.keyframe_insert("location", frame=f); k.keyframe_insert("rotation_quaternion", frame=f); c.keyframe_insert("lens", frame=f)
sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = SPL; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.max_bounces = 4; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .03; cy.sample_clamp_indirect = 3; cy.caustics_reflective = cy.caustics_refractive = False
R_ = sc.render; R_.use_persistent_data = True; R_.film_transparent = True; R_.resolution_x = LB; R_.resolution_y = LB * 16 // 9; R_.use_motion_blur = True; R_.motion_blur_shutter = .26; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Very High Contrast"; sc.view_settings.exposure = EKS
I = R_.image_settings; I.file_format = "WEBP"; I.color_mode = "RGBA"; I.quality = 92; os.makedirs(OUT, exist_ok=True)
from bpy_extras.object_utils import world_to_camera_view as wcv
print("SIAP", NAMA, len(M_), "motor", flush=True)
for f in range(FA, FB, LK):
    sc.frame_set(f); cx, cyy = SH["semua"][f - F0]["p"][:2]; n2 = cx * cx + cyy * cyy
    for lap in "bd":
        fp = f"{OUT}/{lap}_{f:05d}.webp"
        if os.path.exists(fp) or os.path.exists(fp + ".kosong"): continue
        ada = []
        for M, _ in M_:
            x, y = SAMP[(M.name, f)]; depan = {"motor": True, "geprek": False, "geprek2": False, "jodoh": False}.get(NAMA, (x * cx + y * cyy) / n2 > .02); q = [wcv(sc, k, Vector((x + a, y + b, z))) for a in (-1.1, 1.1) for b in (-1.1, 1.1) for z in (0, 1.75)]
            tampak = depan == (lap == "d") and any(v.z > .1 for v in q) and min(v.x for v in q if v.z > .1) < 1 and max(v.x for v in q if v.z > .1) > 0 and min(v.y for v in q if v.z > .1) < 1 and max(v.y for v in q if v.z > .1) > 0
            for o in ISI[M.name]: o.hide_render = not tampak
            if tampak: ada += [(min(max(v.x, 0), 1), min(max(v.y, 0), 1)) if v.z > .1 else (round(v.x < 0), 0) for v in q]; ada += [(0, 0), (1, 1)] if any(v.z <= .1 for v in q) else []
        if not ada: open(fp + ".kosong", "w").close(); continue
        R_.use_border = True; R_.use_crop_to_border = False; R_.border_min_x = max(0, min(a for a, _ in ada) - .06); R_.border_max_x = min(1, max(a for a, _ in ada) + .06); R_.border_min_y = max(0, min(b for _, b in ada) - .03); R_.border_max_y = min(1, max(b for _, b in ada) + .03)
        R_.filepath = fp[:-5] + ".tmp.webp"; bpy.ops.render.render(write_still=True); os.replace(fp[:-5] + ".tmp.webp", fp); print("MOTOR", fp, flush=True)
print("ARMADA BERES", NAMA, flush=True)
