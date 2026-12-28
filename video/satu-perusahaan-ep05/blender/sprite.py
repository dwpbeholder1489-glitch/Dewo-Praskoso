"""Motor mini untuk kota ponsel: 4 jenis × 24 arah, transparan + bayangan. python sprite.py <folder keluar> [elevasi derajat]
Kamera ortografis; 256 px = 3,2 m; titik (0,0,0) tanah ada di tengah gambar mendatar, 62% dari atas."""
import sys, os
OUT = sys.argv[1]; EL = float(sys.argv[2]) if len(sys.argv) > 2 else 48; H = os.path.dirname(os.path.abspath(__file__)); __file__ = H + "/dasar.py"
for q in ("dasar", "motor", "pengendara"): exec(open(f"{H}/{q}.py").read())
sc.view_layers[0].layer_collection.children["toko"].exclude = True; langit("#FFF1DC", "#8CCBF5", .95, 0, "#CFEAFF"); lampu("SUN", 0, 0, 10, 5.6, "#FFE3B5", .04, (.62, .36, -.5))
HJ = dict(jaket="#00A13A", garis="#111317", helm="#00A13A", garish="#FFFFFF")
J = [(lambda: bongsor("#2B3A55", "#C9CDD6", "B 5678 TR"), "bongsor", dict(HJ, penumpang=("#F2A91C", "#00A13A", "#4A5568"))), (lambda: matic("#E8E9EC", "#D5202B", "B 1234 KG"), "matic", dict(HJ, bawaan=("tas", "#D8202C", "#FFFFFF"))), (lambda: bebek("#1C1E24", "#D5202B", "B 3456 LK"), "bebek", dict(HJ, bawaan=("paket", 3))), (lambda: matic("#2E8FD8", "#FFFFFF", "B 6120 PQ"), "matic", dict(HJ, bawaan=("belanja",)))]
def pohon_(o): return [o] + [q for c in o.children for q in pohon_(c)]
M_ = []
for b, j, k in J: M = b(); naikkan(M, j, **k); jalankan(M, 0, 0, 0); M_.append((M, [o for o in pohon_(M) if o.type != "EMPTY" and not o.hide_render]))
bay = balok(0, 0, -.1, 60, 60, .1, putih, 0); bay.is_shadow_catcher = True
c = bpy.data.cameras.new("c"); k = bpy.data.objects.new("c", c); sc.collection.objects.link(k); sc.camera = k; c.type = "ORTHO"; c.ortho_scale = 3.2; e = math.radians(EL); d = 20; k.location = (0, -d * math.cos(e), d * math.sin(e)); k.rotation_euler = (math.pi / 2 - e, 0, 0); c.shift_y = .12
sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = 24; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.max_bounces = 4
R_ = sc.render; R_.use_persistent_data = True; R_.film_transparent = True; R_.resolution_x = R_.resolution_y = 256; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Very High Contrast"; sc.view_settings.exposure = .15
I = R_.image_settings; I.file_format = "WEBP"; I.color_mode = "RGBA"; I.quality = 90; os.makedirs(OUT, exist_ok=True)
for n, (M, L_) in enumerate(M_):
    for _, q in M_: [setattr(o, "hide_render", True) for o in q]
    for o in L_: o.hide_render = False
    for a in range(24):
        fp = f"{OUT}/m{n}_{a:02d}.webp"
        if os.path.exists(fp): continue
        M.rotation_euler.z = a * math.pi / 12; R_.filepath = fp; bpy.ops.render.render(write_still=True); print("SPRITE", fp, flush=True)
print("SPRITE BERES", flush=True)
