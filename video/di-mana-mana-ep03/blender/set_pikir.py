"""Isi kepala Si Tanda Tanya: awan pikiran dan tanda tanya raksasa."""
exec(open(H + "/set_angkasa.py").read().split('langit("#080B26"')[0])
MIST, EKS = (12, 45, .75, (.36, .2, .55)), .1
langit("#F39BC0", "#4B3A9E", .75, 2.5, "#A86BC8")
from mathutils import noise
aw = [mat(f"awanp{i}", c, .85, noda=.12, skala=3, tonjol=.15) for i, c in enumerate(("#FBEFFA", "#FFD9E6", "#D9D2FF"))]
def awan(x, y, z, s, i):
    for k in range(8):
        a = k / 8 * 6.2832; r = random.uniform(.5, .85); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=r * s, location=(x + math.cos(a) * 1.05 * s, y + random.uniform(-.3, .3) * s, z + math.sin(a) * .42 * s)); o = bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(aw[i % 3])
    bola(x, y, z, .85 * s, aw[i % 3], 40)
AW = [(-2.5, 1, 4.7, .82), (2.4, 1.6, 5.3, .86), (-2.6, 1.4, 1.5, .72), (2.7, .8, 2.7, .74)]
for i, (x, y, z, s) in enumerate(AW): awan(x, y, z, s, i)
for i in range(34): awan(random.uniform(-15, 15), random.uniform(7, 38), random.uniform(-4, 17), random.uniform(.6, 2.4), i)
for i in range(14): awan(-7.2 + i * 1.1, random.uniform(-1, 3), -.95 + random.uniform(-.2, .1), random.uniform(1.1, 1.5), i)
f = bpy.data.fonts.load("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf") if os.path.exists("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf") else None
for i in range(26):
    c = bpy.data.curves.new("q", "FONT"); c.body = "?"; c.extrude = .14; c.bevel_depth = .035; c.align_x = "CENTER"; c.font = f or c.font; o = bpy.data.objects.new("q", c); sc.collection.objects.link(o); c.materials.append((merah, kuning, biru, mat("jingga", "#FB8C3F", .5))[i % 4]); s = random.uniform(.7, 2.2); o.scale = (s,) * 3; o.location = (random.uniform(-8, 8), random.uniform(3.5, 16), random.uniform(.5, 11)); o.rotation_euler = (math.pi / 2 + random.uniform(-.3, .3), random.uniform(-.6, .6), random.uniform(-.5, .5))
lampu("SUN", 0, 0, 10, 2.6, "#FFE2C4", .1, (.8, .4, 0)); lampu("AREA", -5, -8, 6, 300, "#FFB6D9", 5, (1.0, 0, -.5))
