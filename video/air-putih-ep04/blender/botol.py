"""Botol plastik, botol kaca klasik, dan galon (dipakai semua set Episode 04). Satuan desimeter supaya bayangan & kaca halus.
Contoh gambar: python botol.py <keluar.jpg> [lebar] [sampel]"""
import bpy, math, sys, os
D = os.path.dirname(os.path.abspath(__file__)) + "/tekstur/"
def hexa(h):
    c = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (1,)
def bahan(n, warna="#FFFFFF", kasar=.3, tembus=0., ior=1.45, gbr=None, timbul=0.):
    if n in bpy.data.materials: return bpy.data.materials[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; b = t.nodes["Principled BSDF"]
    for k, v in {"Base Color": hexa(warna), "Roughness": kasar, "Transmission Weight": tembus, "IOR": ior}.items(): b.inputs[k].default_value = v
    if gbr: i = t.nodes.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(D + gbr + ".png"); t.links.new(i.outputs[0], b.inputs["Base Color"])
    if timbul:
        z = t.nodes.new("ShaderNodeTexNoise"); z.inputs["Scale"].default_value = 9; u = t.nodes.new("ShaderNodeBump"); u.inputs["Strength"].default_value = timbul; u.inputs["Distance"].default_value = .02
        t.links.new(z.outputs[0], u.inputs["Height"]); t.links.new(u.outputs[0], b.inputs["Normal"])
    return m
def putar(prof, m, x=0, y=0, z=0, n=96, uv=0, rz=0.):
    v = [(r * math.cos(a), r * math.sin(a), h) for r, h in prof for a in (2 * math.pi * i / n for i in range(n))]; k = len(prof)
    f = [(j*n+i, j*n+(i+1) % n, (j+1)*n+(i+1) % n, (j+1)*n+i) for j in range(k-1) for i in range(n)]
    if not uv: f += [tuple(range(n))[::-1], tuple(range((k-1)*n, k*n))]
    me = bpy.data.meshes.new("p"); me.from_pydata(v, [], f); me.materials.append(m)
    if uv:
        u = me.uv_layers.new()
        for q, p in enumerate(me.polygons):
            i, j = q % n, q // n
            for l, (a, b) in zip(p.loop_indices, ((i, j), (i+1, j), (i+1, j+1), (i, j+1))): u.data[l].uv = (a / n * uv, (prof[b][1] - prof[0][1]) / (prof[-1][1] - prof[0][1]))
    for p in me.polygons: p.use_smooth = len(p.vertices) == 4
    o = bpy.data.objects.new("p", me); o.location = (x, y, z); o.rotation_euler[2] = rz; bpy.context.scene.collection.objects.link(o); return o
def halus(t, n=6):
    """profil melengkung (Catmull-Rom) lewat titik-titik t"""
    o = []
    for i in range(len(t) - 1):
        a, b, c, d = t[max(i-1, 0)], t[i], t[i+1], t[min(i+2, len(t)-1)]
        for s in range(n):
            q = s / n; o.append(tuple(.5 * (2*b[k] + (c[k]-a[k])*q + (2*a[k]-5*b[k]+4*c[k]-d[k])*q*q + (3*b[k]-a[k]-3*c[k]+d[k])*q**3) for k in (0, 1)))
    return o + [t[-1]]
def tutup(x, y, z, r, t, warna):
    m = bahan("tutup" + warna, warna, .35); putar([(r*.98, 0), (r, .03), (r, t*.86), (r*.9, t)], m, x, y, z)
    for i in range(36): a = i * math.pi / 18; bpy.ops.mesh.primitive_cube_add(size=1, location=(x + r*math.cos(a), y + r*math.sin(a), z + t*.45)); o = bpy.context.object; o.scale = (.018, .012, t*.7); o.rotation_euler[2] = a; o.data.materials.append(m)
def isi_(prof, atas, x, y, z, warna):
    p = [(max(r - .035, .01), h + (.04 if i == 0 else 0)) for i, (r, h) in enumerate(prof) if h < atas]; putar(p + [(p[-1][0], atas)], bahan("air" + warna, warna, 0, 1, 1.33), x, y, z)
def botol(x=0, y=0, z=0, rz=0.):
    """botol plastik 600 ml: tinggi 2,25"""
    ruas = []
    for i in range(5): h = .16 + i * .125; ruas += [(.325, h), (.306, h + .062)]
    p = [(.2, 0), (.3, .02), (.325, .08)] + ruas + [(.325, .8), (.316, .84), (.316, 1.36), (.326, 1.42), (.32, 1.55), (.26, 1.74), (.16, 1.9), (.135, 1.96), (.135, 2.08)]
    p = p[:2] + halus(p[2:], 5); putar(p, bahan("plastik", "#F2FBFF", .03, 1, 1.12), x, y, z); isi_(p, 1.82, x, y, z, "#E8F7FF")
    putar([(.324, .85), (.324, 1.35)], bahan("label", kasar=.32, gbr="label"), x, y, z, uv=1, rz=rz); tutup(x, y, z + 2.02, .155, .2, "#1E6FC4")
def botol_kaca(x=0, y=0, z=0, rz=0.):
    """botol kaca 950 ml era 1970-an: tinggi 2,75"""
    p = [(.3, 0), (.42, .02), (.45, .09)] + halus([(.45, .1), (.45, 1.5), (.43, 1.68), (.33, 1.95), (.19, 2.2), (.155, 2.4), (.15, 2.55)], 7) + [(.18, 2.56), (.18, 2.63), (.15, 2.65)]
    putar(p, bahan("kaca", "#DDF3EA", .02, 1, 1.3, timbul=.05), x, y, z); isi_(p, 2.1, x, y, z, "#E6F6FF")
    putar([(.456, .5), (.456, 1.2)], bahan("klasik", kasar=.7, gbr="klasik", timbul=.12), x, y, z, uv=1, rz=rz); tutup(x, y, z + 2.6, .19, .15, "#C9CDD2")
def galon(x=0, y=0, z=0, rz=0.):
    """galon guna ulang 19 L: tinggi 4,9"""
    p = [(1.0, 0), (1.28, .04), (1.35, .16)]
    for i in range(3): h = .3 + i * .42; p += [(1.35, h), (1.35, h + .24), (1.27, h + .3), (1.27, h + .36)]
    p += [(1.35, 1.62), (1.33, 1.7), (1.33, 2.95), (1.35, 3.03), (1.35, 3.12), (1.27, 3.2), (1.27, 3.28), (1.35, 3.36), (1.32, 3.6), (1.05, 4.0), (.55, 4.3), (.31, 4.42), (.29, 4.7)]
    p = halus(p, 4); putar(p, bahan("galon", "#8CCBF5", .05, 1, 1.15), x, y, z); isi_(p, 3.95, x, y, z, "#A9DBFA")
    putar([(1.345, 1.75), (1.345, 2.9)], bahan("label", kasar=.32, gbr="label"), x, y, z, uv=2, rz=rz); tutup(x, y, z + 4.6, .33, .34, "#1E6FC4")
if __name__ == "__main__":
    OUT = sys.argv[1]; W = int(sys.argv[2]) if len(sys.argv) > 2 else 540; SP = int(sys.argv[3]) if len(sys.argv) > 3 else 32
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    K = -math.pi  # muka label menghadap kamera (-Y)
    botol_kaca(-1.5, -2.2, 0, K); botol(-.45, -2.9, 0, K); galon(1.05, .2, 0, K / 4 * 3)
    bpy.ops.mesh.primitive_plane_add(size=40); bpy.context.object.data.materials.append(bahan("meja", "#E9EEF2", .35, timbul=.25))
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 9, 0), rotation=(math.pi/2, 0, 0)); bpy.context.object.data.materials.append(bahan("dinding", "#7CC4EE", .8))
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = hexa("#BFE3FF"); w.node_tree.nodes["Background"].inputs[1].default_value = .5
    for x, y, z, e, u, r in ((-5, -5, 8, 700, 3, (.75, 0, -.8)), (5, -2, 7, 380, 2, (.6, 0, 1.1)), (0, 6, 6, 500, 4, (-.7, 0, 0))): l = bpy.data.lights.new("l", "AREA"); l.energy = e; l.size = u; o = bpy.data.objects.new("l", l); o.location = (x, y, z); o.rotation_euler = r; sc.collection.objects.link(o)
    c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); c.lens = 50; o.location = (0, -11.2, 3.1); o.rotation_euler = (math.radians(85.5), 0, 0); sc.collection.objects.link(o); sc.camera = o; c.sensor_fit = "VERTICAL"; c.sensor_height = 36
    sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = SP; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.transmission_bounces = 10; cy.max_bounces = 12; cy.caustics_refractive = False
    sc.render.resolution_x, sc.render.resolution_y = W, W; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = .3
    sc.render.image_settings.file_format = "JPEG"; sc.render.filepath = OUT; bpy.ops.render.render(write_still=True)
