"""python contoh_motor.py <keluar> <sudut kamera derajat> [lebar] [sampel] [jenis] [warna] [aksen] : foto studio satu motor (0 = dari kanan depan motor)"""
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); AR = sys.argv[1:]; __file__ = H + "/dasar.py"; exec(open(H + "/dasar.py").read()); exec(open(H + "/motor.py").read())
sc.view_layers[0].layer_collection.children["toko"].exclude = True
OUT, SUD = AR[0], math.radians(float(AR[1])); LB = int(AR[2]) if len(AR) > 2 else 720; M_ = MOTOR[AR[4] if len(AR) > 4 else "matic"](*(AR[5:7] if len(AR) > 6 else ())); gerak(M_, standar=True)
sc.world = bpy.data.worlds.new("w"); sc.world.use_nodes = True; sc.world.node_tree.nodes.clear(); N = sc.world.node_tree; b = N.nodes.new("ShaderNodeBackground"); b.inputs[0].default_value = hexa("#CFE4F5"); b.inputs[1].default_value = .7; N.links.new(b.outputs[0], N.nodes.new("ShaderNodeOutputWorld").inputs[0])
balok(0, 0, -.1, 30, 30, .1, mat("lantaist", "#9DB7C9", .5, noda=.15, skala=2)); 
for a, w, u, r in ((SUD - .9, 130, 1.6, 2.6), (SUD + 1.1, 60, 1.2, 2.8), (SUD + 3.0, 110, 1.5, 2.6)):
    d = bpy.data.lights.new("l", "AREA"); d.energy = w; d.size = u; o = bpy.data.objects.new("l", d); o.location = (r*math.cos(a), r*math.sin(a), 2.3); o.rotation_euler = (Vector((0, 0, .5)) - o.location).to_track_quat("-Z", "Y").to_euler(); sc.collection.objects.link(o)
c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); c.lens = 62; o.location = (4.0*math.cos(SUD), 4.0*math.sin(SUD), 1.25); o.rotation_euler = (Vector((-.13, 0, .56)) - o.location).to_track_quat("-Z", "Y").to_euler(); sc.collection.objects.link(o); sc.camera = o
sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = int(AR[3]) if len(AR) > 3 else 16; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; sc.render.resolution_x = LB; sc.render.resolution_y = LB * 3 // 4
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.render.image_settings.file_format = "JPEG"; sc.render.image_settings.quality = 93; sc.render.filepath = OUT; bpy.ops.render.render(write_still=True); print("JADI", OUT)
