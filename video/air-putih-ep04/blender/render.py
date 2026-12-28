"""Merender gambar kunci + jarak (depth) untuk satu set.
python render.py <set> <jalur.json> <folder keluar> [lebar] [sampel] [saringan nama shot]
jalur.json dibuat `alat/jalur.mjs` dari src/jalur.ts (kamera yang sama dipakai Remotion)."""
import sys, os, json
AR = [a for a in sys.argv[1:] if a != "--"]; SET, JALUR, OUT = AR[:3]; LEBAR = int(AR[3]) if len(AR) > 3 else 1080; SPL = int(AR[4]) if len(AR) > 4 else 8; SARING = AR[5] if len(AR) > 5 else ""
H = os.path.dirname(os.path.abspath(__file__)); __file__ = H + "/dasar.py"
MIST, EKS, MUKA = (15, 60, .42, (.115, .14, .36)), .2, False
exec(open(H + "/dasar.py").read()); exec(open(f"{H}/set_{SET}.py").read())
if not MUKA: sc.view_layers[0].layer_collection.children["toko"].exclude = True
if "ufo" in bpy.data.collections: sc.view_layers[0].layer_collection.children["ufo"].exclude = True
cam = bpy.data.cameras.new("c"); co = bpy.data.objects.new("c", cam); sc.collection.objects.link(co); sc.camera = co; cam.sensor_fit = "VERTICAL"; cam.sensor_height = 36; cam.clip_end = 2000; cam.clip_start = .02
sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = SPL; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .008; cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 3; cy.transparent_max_bounces = 12; cy.sample_clamp_indirect = 3; cy.sample_clamp_direct = 12; cy.caustics_reflective = cy.caustics_refractive = False; cy.blur_glossy = .6
sc.render.resolution_x = LEBAR; sc.render.resolution_y = LEBAR * 16 // 9; sc.render.threads_mode = "AUTO"
sc.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in sc.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"
try: sc.view_settings.look = "AgX - Very High Contrast"
except TypeError: pass
sc.view_settings.exposure = EKS
# kabut (jarak) + pendar lampu
cy.adaptive_threshold = .02; sc.render.use_persistent_data = True; cy.seed = 3
vl = sc.view_layers[0]; vl.use_pass_mist = vl.use_pass_z = True; w = sc.world; w.mist_settings.start, w.mist_settings.depth = MIST[:2]; w.mist_settings.falloff = "LINEAR"
def pohon_akhir(jarak):
    t = bpy.data.node_groups.new("jarak" if jarak else "akhir", "CompositorNodeTree"); N, L = t.nodes, t.links; t.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor"); ke = N.new("NodeGroupOutput"); rl = N.new("CompositorNodeRLayers")
    if jarak: L.new(rl.outputs["Depth"], ke.inputs[0]); return t
    mr = N.new("ShaderNodeMapRange"); mr.inputs["To Max"].default_value = MIST[2]; L.new(rl.outputs["Mist"], mr.inputs["Value"])
    mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; W_ = [q for q in mx.inputs if q.type == "RGBA"]; W_[1].default_value = (*MIST[3], 1); L.new(mr.outputs[0], mx.inputs[0]); L.new(rl.outputs["Image"], W_[0])
    g = N.new("CompositorNodeGlare"); [setattr(g.inputs[k], "default_value", v) for k, v in {"Type": "Bloom", "Quality": "High", "Threshold": 1., "Strength": .55, "Size": .62}.items()]
    L.new([q for q in mx.outputs if q.type == "RGBA"][0], g.inputs["Image"]); L.new(g.outputs["Image"], ke.inputs[0]); return t
T1, T2 = pohon_akhir(False), pohon_akhir(True)
bening = [o for o in bpy.data.objects if o.type == "MESH" and o.data.materials and o.data.materials[0] and o.data.materials[0].name in ("kaca", "sinar")]
os.makedirs(OUT, exist_ok=True); I = sc.render.image_settings; asli = (sc.view_settings.view_transform, sc.view_settings.look)
kunci = [(s["nama"], q) for s in json.load(open(JALUR)) if s["set"] == SET and SARING in s["nama"] for q in s["kunci"]]
def render(fp):
    sc.render.filepath = fp + ".tmp"; bpy.ops.render.render(write_still=True); e = ".jpg" if I.file_format == "JPEG" else ".exr"
    os.replace(next(p for p in (fp + ".tmp", fp + ".tmp" + e) if os.path.exists(p)), fp)
for tahap in ((0,) if os.environ.get("WARNA") else (0, 1)):  # semua warna dulu, lalu semua jarak (data adegan dipakai ulang)
    sc.compositing_node_group = T2 if tahap else T1
    for o in bening: o.hide_render = bool(tahap)
    if tahap: I.file_format = "OPEN_EXR"; I.color_mode = "RGB"; I.color_depth = "32"; cy.samples = 1; cy.use_denoising = False; cy.max_bounces = 0; cy.use_adaptive_sampling = False; cy.pixel_filter_type = "BOX"
    else: I.file_format = "JPEG"; I.quality = 96; I.color_mode = "RGB"
    for nama, q in kunci:
        fp = f"{OUT}/{nama}_{q['f']:05d}" + (".exr" if tahap else ".jpg")
        if os.path.exists(fp): continue
        co.location = q["p"]; co.rotation_euler = (Vector(q["t"]) - Vector(q["p"])).to_track_quat("-Z", "Y").to_euler(); cam.lens = q["lens"]; render(fp); print("KUNCI", fp, flush=True)
print("SELESAI", flush=True)
