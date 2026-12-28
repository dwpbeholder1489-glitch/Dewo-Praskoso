"""python contoh_gerak.py <folder> [jenis] [lebar] [sampel] : klip bukti gerak (roda berputar, setang belok, badan miring), 24 fps"""
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); AR = sys.argv[1:]; __file__ = H + "/dasar.py"; exec(open(H + "/dasar.py").read()); exec(open(H + "/motor.py").read())
sc.view_layers[0].layer_collection.children["toko"].exclude = True
OUT = AR[0]; os.makedirs(OUT, exist_ok=True); m = MOTOR[AR[1] if len(AR) > 1 else "matic"](); LB = int(AR[2]) if len(AR) > 2 else 540
sc.world = bpy.data.worlds.new("w"); sc.world.use_nodes = True; b = sc.world.node_tree.nodes["Background"]; b.inputs[0].default_value = hexa("#BFE0F7"); b.inputs[1].default_value = .8
balok(6, 0, -.12, 60, 5.2, .1, mat("aspalm", "#565A66", .8, noda=.4, skala=14, tonjol=.3)); balok(6, 0, -.13, 60, 60, .1, mat("rumputm", "#6FA652", .9, noda=.4, skala=6))
for i in range(40): balok(-14 + i*1.2, 0, -.02, .6, .10, .004, putih, 0)
for y in (-2.7, 2.7): [balok(-14 + i*.8, y, -.02, .78, .22, .16, putih if i % 2 else hitam, .02) for i in range(56)]
lampu("SUN", 0, 0, 10, 4., "#FFF0D8", .04, (.7, -.45, -.4)); c = bpy.data.cameras.new("c"); k = bpy.data.objects.new("c", c); c.lens = 46; sc.collection.objects.link(k); sc.camera = k
sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = int(AR[3]) if len(AR) > 3 else 8; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.max_bounces = 5; sc.render.use_persistent_data = True; sc.render.resolution_x = LB; sc.render.resolution_y = LB * 5 // 4; sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .35
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.render.image_settings.file_format = "JPEG"; sc.render.image_settings.quality = 92
N = 72; dt = 1 / 24; v = 2.6; x = y = th = d = 0.; WB = 1.25
for f in range(-1, N + 2):  # model sepeda: arah berubah menurut sudut setang, miring menurut gaya belok
    t = max(0, f) / N; u = .30 * math.sin(2 * math.pi * t); gerak(m, d, u, .85 * u * (v / 2.6), frame=f); m.location = (x, y, 0); m.rotation_euler.z = th
    m.keyframe_insert("location", frame=f); m.keyframe_insert("rotation_euler", frame=f); k.location = (x + 2.75 - 1.1*t, y*.4 - 2.2 + 4.0*t, .95); k.rotation_euler = (Vector((x, y, .58)) - k.location).to_track_quat("-Z", "Y").to_euler(); k.keyframe_insert("location", frame=f); k.keyframe_insert("rotation_euler", frame=f)
    x += v*dt*math.cos(th); y += v*dt*math.sin(th); th += v*dt*math.tan(u)/WB; d += v*dt
for f in range(N):
    p = f"{OUT}/{f:03d}.jpg"
    if os.path.exists(p): continue
    sc.frame_set(f); sc.render.filepath = p; bpy.ops.render.render(write_still=True); print("G", f, flush=True)
print("GERAK BERES")
