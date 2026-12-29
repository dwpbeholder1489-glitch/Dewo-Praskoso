"""Merender latar satu set dengan kamera dari src/jalur.ts (kamera yang sama dipakai Remotion). Mesin dari Ep 03 "Lho, Kok Gitu?".
python render.py <set> <jalur.json> <folder keluar> [lebar] [sampel] [frame]
Tanpa [frame]: gambar kunci + jarak (depth) untuk alat/antara.py. Dengan [frame]: satu gambar <frame>.jpg untuk pratinjau diam.
Dengan "gerak" <shot> [awal-akhir]: benda bergerak tiap frame sebagai PNG tembus pandang."""
import sys, os, json
AR = [a for a in sys.argv[1:] if a != "--"]; SET, JALUR, OUT = AR[:3]; LEBAR = int(AR[3]) if len(AR) > 3 else 1080; SPL = int(AR[4]) if len(AR) > 4 else 8; TEPAT = int(AR[5]) if len(AR) > 5 and AR[5].isdigit() else None; LAPIS = AR[6] if len(AR) > 6 and AR[5] == "gerak" else None
H = os.path.dirname(os.path.abspath(__file__)); __file__ = H + "/dasar.py"
MIST, EKS = (15, 60, .42, (.115, .14, .36)), .2
exec(open(H + "/dasar.py").read()); exec(open(H + "/benda.py").read()); exec(open(H + "/kendaraan.py").read()); exec(open(f"{H}/set_{SET}.py").read()); STATIS = set(bpy.data.objects); exec(open(H + "/aksi.py").read())
cam = bpy.data.cameras.new("c"); co = bpy.data.objects.new("c", cam); sc.collection.objects.link(co); sc.camera = co; cam.sensor_fit = "VERTICAL"; cam.sensor_height = 36; cam.clip_end = 2000; cam.clip_start = .02
sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = SPL; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .02; cy.max_bounces = 8; cy.diffuse_bounces = 3; cy.glossy_bounces = 3; cy.transmission_bounces = 8; cy.transparent_max_bounces = 16; cy.sample_clamp_indirect = 3; cy.sample_clamp_direct = 12; cy.caustics_reflective = cy.caustics_refractive = False; cy.blur_glossy = .6; cy.seed = 3
sc.render.resolution_x = LEBAR; sc.render.resolution_y = LEBAR * 16 // 9; sc.render.threads_mode = "AUTO"; sc.render.use_persistent_data = True
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Very High Contrast"; sc.view_settings.exposure = EKS
# kabut (jarak) + pendar lampu
vl = sc.view_layers[0]; vl.use_pass_mist = vl.use_pass_z = True; w = sc.world; w.mist_settings.start, w.mist_settings.depth = MIST[:2]; w.mist_settings.falloff = "LINEAR"
def pohon_akhir(jarak):
    t = bpy.data.node_groups.new("jarak" if jarak else "akhir", "CompositorNodeTree"); N, L = t.nodes, t.links; t.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor"); ke = N.new("NodeGroupOutput"); rl = N.new("CompositorNodeRLayers")
    if jarak: L.new(rl.outputs["Depth"], ke.inputs[0]); return t
    mr = N.new("ShaderNodeMapRange"); mr.inputs["To Max"].default_value = MIST[2]; L.new(rl.outputs["Mist"], mr.inputs["Value"])
    mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; W_ = [q for q in mx.inputs if q.type == "RGBA"]; W_[1].default_value = (*MIST[3], 1); L.new(mr.outputs[0], mx.inputs[0]); L.new(rl.outputs["Image"], W_[0])
    g = N.new("CompositorNodeGlare"); [setattr(g.inputs[k], "default_value", v) for k, v in {"Type": "Bloom", "Quality": "High", "Threshold": 1., "Strength": .5, "Size": .6}.items()]
    L.new([q for q in mx.outputs if q.type == "RGBA"][0], g.inputs["Image"]); L.new(g.outputs["Image"], ke.inputs[0]); return t
T1, T2 = pohon_akhir(False), pohon_akhir(True)
# benda statis yang bening tidak ikut peta jarak; TAHAN = benda statis yang harus menutupi benda bergerak di lapisan "gerak"
bening = [o for o in STATIS if o.type == "MESH" and o.data.materials and o.data.materials[0] and o.data.materials[0].name.startswith(("kaca", "api"))]
TAHAN = {}.get(SET, ()); TANAH = {"ruang": .002, "tembok": .002, "tembok2": .002, "halaman": .002, "halaman2": .031, "halaman3": .031, "kampung": .006, "buka": .006, "pagar": .002, "pagarb": .002, "atas": None, "studio": .002, "jalan": .031}.get(SET)
os.makedirs(OUT, exist_ok=True); I = sc.render.image_settings
SH = [s for s in json.load(open(JALUR)) if s["set"] == SET]; MODE = "diam" if TEPAT is not None else "gerak" if LAPIS else "kunci"
if MODE == "diam": s = next(s for s in SH if s["f0"] <= TEPAT < s["f1"]); kerja = [(f"{OUT}/{TEPAT:05d}", s["semua"][TEPAT - s["f0"]])]; AKSI[s["nama"]](s)(TEPAT)
elif MODE == "kunci": kerja = [(f"{OUT}/{s['nama']}_{q['f']:05d}", q) for s in SH for q in s["kunci"]]
def render(fp):
    sc.render.filepath = fp + ".tmp"; bpy.ops.render.render(write_still=True); e = ".jpg" if I.file_format == "JPEG" else ".exr"
    os.replace(next(p for p in (fp + ".tmp", fp + ".tmp" + e) if os.path.exists(p)), fp)
def bidik(q): co.location = q["p"]; co.rotation_euler = (Vector(q["t"]) - Vector(q["p"])).to_track_quat("-Z", "Y").to_euler(); cam.lens = q["lens"]
if MODE == "gerak":  # benda bergerak saja, latar tembus pandang
    s = next(s for s in SH if s["nama"] == LAPIS); sc.compositing_node_group = None; sc.render.film_transparent = True; vl.use_pass_mist = vl.use_pass_z = False
    for o in STATIS:
        if o.type in ("MESH", "CURVE") and not any(c.name in vl.layer_collection.children and vl.layer_collection.children[c.name].exclude for c in o.users_collection):
            if o.name.startswith(TAHAN) and TAHAN: o.is_holdout = True
            else: o.hide_render = True
    if TANAH is not None: o = mesh("tanahtahan", [(-60, -40, TANAH), (60, -40, TANAH), (60, 70, TANAH), (-60, 70, TANAH)], [(0, 1, 2, 3)], mat("betonb", "#888888")); o.is_holdout = True
    g = AKSI[LAPIS](s)
    for m_ in bpy.data.materials:
        for n_ in m_.node_tree.nodes if m_.node_tree else ():
            if n_.type == "AMBIENT_OCCLUSION": n_.samples = 1; n_.only_local = True
    cy.denoising_quality = "FAST"; cy.denoising_prefilter = "FAST"; cy.max_bounces = 4; cy.diffuse_bounces = 2; cy.glossy_bounces = 2; cy.transmission_bounces = 4; cy.adaptive_min_samples = 0
    I.file_format = "PNG"; I.color_mode = "RGBA"; I.color_depth = "8"; I.compression = 30; N0, N1 = (int(x) for x in (AR[7].split("-") if len(AR) > 7 else (0, 99999)))
    for f in range(max(N0, s["f0"]), min(N1, s["f1"])):
        fp = f"{OUT}/{f:05d}.png"
        if os.path.exists(fp): continue
        _t = __import__("time").time(); bidik(s["semua"][f - s["f0"]]); g(f); _u = __import__("time").time(); sc.render.filepath = fp + ".tmp"; bpy.ops.render.render(write_still=True); os.replace(next(p for p in (fp + ".tmp", fp + ".tmp.png") if os.path.exists(p)), fp); print("G", f, round(_u - _t, 2), round(__import__("time").time() - _u, 2), flush=True)
    print("SELESAI", LAPIS, flush=True); sys.exit()
for tahap in (0, 1) if TEPAT is None else (0,):
    sc.compositing_node_group = T2 if tahap else T1
    for o in bening: o.hide_render = bool(tahap)
    if tahap: I.file_format = "OPEN_EXR"; I.color_mode = "RGB"; I.color_depth = "32"; cy.samples = 1; cy.use_denoising = False; cy.max_bounces = 0; cy.use_adaptive_sampling = False; cy.pixel_filter_type = "BOX"
    else: I.file_format = "JPEG"; I.quality = 96; I.color_mode = "RGB"
    for fp, q in kerja:
        fp += ".exr" if tahap else ".jpg"
        if os.path.exists(fp) and TEPAT is None: continue
        bidik(q); render(fp); print("KUNCI", fp, flush=True)
print("SELESAI", flush=True)
