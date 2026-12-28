"""Objek 3D mengilap untuk promo portofolio. Jalankan: blender -b -t 4 -P blender/objek.py -- <folder> <donat|kubus|bola|kapsul|limas>  (Cycles, latar transparan)"""
import bpy, math, sys
O = sys.argv[sys.argv.index('--') + 1]
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.samples = 28; sc.cycles.use_denoising = False; sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = 420; sc.view_settings.view_transform = 'Standard'
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; n = w.node_tree.nodes; bg = n['Background']; g = n.new('ShaderNodeTexGradient'); c = n.new('ShaderNodeTexCoord'); m = n.new('ShaderNodeMapping'); r = n.new('ShaderNodeValToRGB')
m.inputs['Rotation'].default_value = (0, math.radians(90), 0); r.color_ramp.elements[0].color = (.18, .2, .3, 1); r.color_ramp.elements[1].color = (1, 1, 1, 1); l = w.node_tree.links
l.new(c.outputs['Generated'], m.inputs[0]); l.new(m.outputs[0], g.inputs[0]); l.new(g.outputs[0], r.inputs[0]); l.new(r.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .9
def lampu(p, e, s):
    d = bpy.data.lights.new('l', 'AREA'); d.energy = e; d.size = s; o = bpy.data.objects.new('l', d); o.location = p; sc.collection.objects.link(o); o.rotation_euler = (-o.location).to_track_quat('-Z', 'Y').to_euler()
lampu((-3, -3, 5), 420, 2); lampu((4, -2, 1), 160, 1.2); lampu((0, 3, 3), 200, 3)
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); cam.location = (0, -7, 0); cam.rotation_euler = (math.pi / 2, 0, 0); cam.data.lens = 70; sc.camera = cam
def bahan(h, logam=0, kasar=.16):
    t = bpy.data.materials.new(h); t.use_nodes = True; b = t.node_tree.nodes['Principled BSDF']; rgb = [((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4)]
    b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = kasar; b.inputs['Metallic'].default_value = logam; b.inputs['Coat Weight'].default_value = .8; b.inputs['Coat Roughness'].default_value = .04; return t
def pasang(o, warna, nama, frames, awal=(0, 0, 0)):
    if nama != PILIH: bpy.data.objects.remove(o); return
    if o.name not in sc.collection.objects: sc.collection.objects.link(o)
    o.data.materials.append(warna); e = bpy.data.objects.new('e', None); sc.collection.objects.link(e); o.parent = e; o.rotation_euler = awal
    if o.type == 'MESH':
        for q in o.data.polygons: q.use_smooth = True
    for i in range(frames):
        a = i / frames * math.tau; e.rotation_euler = (.35 + .2 * math.sin(a), .3 * math.cos(a), a if frames > 1 else .5); sc.render.filepath = f'{O}/{nama}-{i:02d}.png'; bpy.ops.render.render(write_still=True)
    o.hide_render = True
def mesh(f, **k): f(**k); return bpy.context.object
def bulat(o, w, s=6): b = o.modifiers.new('b', 'BEVEL'); b.width = w; b.segments = s; b.limit_method = 'ANGLE'; return o
F = 75; PILIH = sys.argv[-1]; # nama objek yang dirender
bl = bahan('284FFF'); ku = bahan('FFC02E'); pk = bahan('F0327A'); pu = bahan('F4F5FA'); mt = bahan('8B6CFF')
pasang(mesh(bpy.ops.mesh.primitive_torus_add, major_radius=.95, minor_radius=.4, major_segments=72, minor_segments=36), bl, 'donat', F)
pasang(bulat(mesh(bpy.ops.mesh.primitive_cube_add, size=1.6), .32), ku, 'kubus', F)
pasang(mesh(bpy.ops.mesh.primitive_uv_sphere_add, radius=1.05, segments=64, ring_count=32), pk, 'bola', 1)
k = mesh(bpy.ops.mesh.primitive_cylinder_add, radius=.55, depth=2.5, vertices=64); pasang(bulat(k, .5, 12), mt, 'kapsul', F, (.6, .5, 0))
s = mesh(bpy.ops.mesh.primitive_cone_add, vertices=4, radius1=1.35, depth=1.9); pasang(bulat(s, .2), pu, 'limas', F)
