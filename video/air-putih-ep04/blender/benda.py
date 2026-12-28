"""Merender benda berputar berlatar transparan → public/benda/<nama>_NN.webp (dipakai src/benda3.tsx).
python benda.py <nama|semua> [sampel]"""
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); exec(open(H + "/botol.py").read().split('if __name__ == "__main__"')[0])
from PIL import Image
def gelas(isi=1.75):
    p = [(.42, 0), (.46, .02), (.5, .12), (.62, 2.3), (.64, 2.33), (.62, 2.36), (.595, 2.33), (.475, .2), (.01, .17)]
    putar(p, bahan("gelas", "#F4FBFF", .01, 1, 1.42)); putar([(.01, .16), (.482, .19), (.482 + .12 * (isi - .2) / 2.13, isi), (.01, isi)], bahan("airg", "#DDF3FF", .0, 1, 1.33))
B = {  # nama: (fungsi, tinggi bingkai, lebar bingkai, gambar per putaran label, sudut label, px tinggi)
    "polos": (lambda **k: botol(lb="polos", **k), 2.36, .86, 14, math.pi, 760), "botol": (botol, 2.36, .86, 14, math.pi, 760), "klasik": (botol_kaca, 2.92, 1.2, 14, math.pi, 1000), "galon": (galon, 5.2, 3.1, 12, math.pi / 2, 900),
    "gelas": (lambda **k: gelas(), 2.5, 1.5, 1, 0, 900), "gelasisa": (lambda **k: gelas(.8), 2.5, 1.5, 1, 0, 900)}
SP = int(sys.argv[2]) if len(sys.argv) > 2 else 24; KELUAR = H + "/../public/benda/"; os.makedirs(KELUAR, exist_ok=True)
for nama in (B if sys.argv[1] == "semua" else [sys.argv[1]]):
    fn, t, l, n, sudut, px = B[nama]
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; fn(rz=0.); benda = list(sc.collection.objects)
    akar = bpy.data.objects.new("akar", None); sc.collection.objects.link(akar)
    for o in benda: o.parent = akar
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes["Background"]; bg.inputs[0].default_value = hexa("#CFE9FF"); bg.inputs[1].default_value = .75
    for x, y, z, e, u, uy, r in ((-3.4, -2.2, 2.4, 260, .9, 5, (math.pi/2, 0, -1.0)), (3.6, -1.6, 2.6, 170, .5, 5, (math.pi/2, 0, 1.15)), (0, -5, 7, 260, 4, 3, (.65, 0, 0)), (0, 5, 3, 300, 5, 5, (-math.pi/2, 0, 0))):
        d = bpy.data.lights.new("l", "AREA"); d.energy = e * (t / 2.4) ** 2; d.shape = "RECTANGLE"; d.size = u * t / 2.4; d.size_y = uy * t / 2.4; o = bpy.data.objects.new("l", d); o.location = (x * t / 2.4, y * t / 2.4, z * t / 2.4); o.rotation_euler = r; o.visible_transmission = False if y > 0 else True; o.visible_camera = False; sc.collection.objects.link(o)
    c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); c.type = "PERSP"; c.lens = 85; c.sensor_fit = "VERTICAL"; c.sensor_height = 24; j = t * 85 / 24; o.location = (0, -j, t * .5 + j * .07); o.rotation_euler = (math.pi / 2 - .07, 0, 0); sc.collection.objects.link(o); sc.camera = o
    sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = SP; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.transmission_bounces = 48; cy.max_bounces = 48; cy.glossy_bounces = 24; cy.caustics_refractive = False
    sc.render.film_transparent = True; sc.render.use_persistent_data = True
    sc.render.resolution_y = px; sc.render.resolution_x = round(px * l / t); sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = .25
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
    for i in range(n):
        f = f"{KELUAR}{nama}_{i:02d}.webp"
        if os.path.exists(f): continue
        akar.rotation_euler.z = -math.pi * (.75 if nama == "galon" else 1) + sudut * i / n; sc.render.filepath = os.environ.get("TMPDIR", "/tmp") + "/benda_" + nama + ".png"; bpy.ops.render.render(write_still=True); Image.open(os.environ.get("TMPDIR", "/tmp") + "/benda_" + nama + ".png").save(f, quality=90, method=4); print("JADI", f, flush=True)
