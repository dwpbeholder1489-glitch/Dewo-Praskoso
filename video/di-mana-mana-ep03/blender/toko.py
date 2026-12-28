"""Set 3D "Indomaret malam hujan" (Episode 03). Pakai: python toko.py -- keluaran.png [lebar] [sampel] [kamera] [pagi|malam]
Butuh `pip install bpy==5.3.1` (Blender resmi sebagai modul Python 3.13, sudah membawa penghilang bintik).
Satuan meter. Muka toko di y=0 menghadap -Y; trotoar y -5..0; jalan y < -5.2."""
import bpy, math, random, sys, os
from mathutils import Vector
D = os.path.dirname(os.path.abspath(__file__)) + "/tekstur/"
A = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else ["/tmp/x.png"]
OUT, LEBAR, SPL = A[0], int(A[1]) if len(A) > 1 else 540, int(A[2]) if len(A) > 2 else 48
SUDUT = A[3] if len(A) > 3 else "utama"
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------- bahan ----------
def hexa(h):
    h = h.lstrip("#"); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (1,)
_m = {}
def usang(t, b, h, kasar, noda, skala, tonjol, dari=None, alir=.35):
    """lapisan usang: bercak, bintik, aliran air hujan, kotoran di sela (AO), goresan & tekstur timbul"""
    N, L = t.nodes, t.links; c = N.new("ShaderNodeTexCoord"); o = N.new("ShaderNodeObjectInfo"); ad = N.new("ShaderNodeVectorMath"); L.new(c.outputs["Object"], ad.inputs[0]); ac = N.new("ShaderNodeVectorMath"); ac.operation = "SCALE"; ac.inputs[0].default_value = (37, 19, 53); L.new(o.outputs["Random"], ac.inputs["Scale"]); L.new(ac.outputs[0], ad.inputs[1])
    def bising(sk, det, geser=None, kas=.6):
        z = N.new("ShaderNodeTexNoise"); z.inputs["Scale"].default_value = sk; z.inputs["Detail"].default_value = det; z.inputs["Roughness"].default_value = kas
        if geser: m = N.new("ShaderNodeMapping"); m.inputs["Scale"].default_value = geser; L.new(ad.outputs[0], m.inputs[0]); L.new(m.outputs[0], z.inputs["Vector"])
        else: L.new(ad.outputs[0], z.inputs["Vector"])
        return z.outputs[0]
    def peta(x, a, b_, c_, d):
        r = N.new("ShaderNodeMapRange"); [setattr(r.inputs[k], "default_value", v) for k, v in {"From Min": a, "From Max": b_, "To Min": c_, "To Max": d}.items()]; L.new(x, r.inputs["Value"]); return r.outputs[0]
    def kali(x, y):
        q = N.new("ShaderNodeMath"); q.operation = "MULTIPLY"; L.new(x, q.inputs[0]); L.new(y, q.inputs[1]); return q.outputs[0]
    besar, halus, garis = bising(skala * .5, 6), bising(70, 6, kas=.75), bising(9, 4, (1.6, 1.6, .09))
    ao = N.new("ShaderNodeAmbientOcclusion"); ao.samples = 4; ao.inputs["Distance"].default_value = .22
    f = kali(kali(peta(besar, .32, .62, 1 - noda, 1.04), peta(halus, .3, .6, 1 - noda * .9, 1.05)), kali(peta(garis, .36, .56, 1 - noda * alir * 2, 1), peta(ao.outputs["AO"], .15, .85, .38, 1)))
    mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 1; q = [i for i in mx.inputs if i.type == "RGBA"]
    if dari: L.new(dari, q[0])
    else: q[0].default_value = h
    L.new(f, q[1]); hasil = [i for i in mx.outputs if i.type == "RGBA"][0]; L.new(hasil, b.inputs["Base Color"])
    L.new(peta(halus, .3, .7, max(.03, kasar - .16), min(1, kasar + .22)), b.inputs["Roughness"])
    u = N.new("ShaderNodeBump"); u.inputs["Strength"].default_value = min(1, tonjol * 2.4); u.inputs["Distance"].default_value = .012; L.new(halus, u.inputs["Height"]); u2 = N.new("ShaderNodeBump"); u2.inputs["Strength"].default_value = tonjol; u2.inputs["Distance"].default_value = .03; L.new(besar, u2.inputs["Height"]); L.new(u2.outputs[0], u.inputs["Normal"]); L.new(u.outputs[0], b.inputs["Normal"]); return f
def mat(n, warna="#888888", kasar=.5, logam=0, pancar=0, noda=0., skala=6, tonjol=0., kaca=False, bening=1.):
    if n in _m: return _m[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links
    b = N["Principled BSDF"]; b.inputs["Base Color"].default_value = hexa(warna); b.inputs["Roughness"].default_value = kasar; b.inputs["Metallic"].default_value = logam
    if pancar: b.inputs["Emission Color"].default_value = hexa(warna); b.inputs["Emission Strength"].default_value = pancar
    if not kaca and not pancar: usang(t, b, hexa(warna), kasar, max(noda, .12), skala, max(tonjol, .05))
    if kaca:
        N.remove(b); g = N.new("ShaderNodeBsdfGlossy"); g.inputs["Roughness"].default_value = .02; tr = N.new("ShaderNodeBsdfTransparent"); tr.inputs["Color"].default_value = hexa(warna)
        mx = N.new("ShaderNodeMixShader"); mx.inputs["Fac"].default_value = .1; L.new(tr.outputs[0], mx.inputs[1]); L.new(g.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs["Surface"])
    _m[n] = m; return m
def gambar(n, pancar=1.2):
    k = "img" + n
    if k in _m: return _m[k]
    m = bpy.data.materials.new(k); m.use_nodes = True; t = m.node_tree; b = t.nodes["Principled BSDF"]; i = t.nodes.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(D + n + ".png")
    t.links.new(i.outputs["Color"], b.inputs["Base Color"]); t.links.new(i.outputs["Color"], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = pancar
    f = usang(t, b, None, .3, .2, 3, .04, i.outputs["Color"], .5); q = t.nodes.new("ShaderNodeMath"); q.operation = "MULTIPLY"; q.inputs[1].default_value = pancar; t.links.new(f, q.inputs[0]); t.links.new(q.outputs[0], b.inputs["Emission Strength"]); _m[k] = m; return m
def kemasan(tabung):
    k = "kem" + str(tabung)
    if k in _m: return _m[k]
    m = bpy.data.materials.new(k); m.use_nodes = True; t = m.node_tree; b = t.nodes["Principled BSDF"]; i = t.nodes.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(D + "kemasan.png"); t.links.new(i.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .28; _m[k] = m; return m
def warna_objek():
    if "obj" in _m: return _m["obj"]
    m = bpy.data.materials.new("obj"); m.use_nodes = True; t = m.node_tree; o = t.nodes.new("ShaderNodeObjectInfo"); b = t.nodes["Principled BSDF"]
    t.links.new(o.outputs["Color"], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .32; _m["obj"] = m; return m
def lantai(n, a, b_, siar, lebar, tinggi, basah, kasar=.75):
    """bata/ubin: a,b_ warna; siar = nat; basah 0..1 = genangan mengilap"""
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; b = N["Principled BSDF"]
    c = N.new("ShaderNodeTexCoord"); br = N.new("ShaderNodeTexBrick"); br.inputs["Color1"].default_value = hexa(a); br.inputs["Color2"].default_value = hexa(b_); br.inputs["Mortar"].default_value = hexa(siar)
    br.inputs["Scale"].default_value = 1; br.inputs["Brick Width"].default_value = lebar; br.inputs["Row Height"].default_value = tinggi; br.inputs["Mortar Size"].default_value = .012; br.inputs["Bias"].default_value = -.1
    L.new(c.outputs["Object"], br.inputs["Vector"])
    z = N.new("ShaderNodeTexNoise"); z.inputs["Scale"].default_value = 1.1; z.inputs["Detail"].default_value = 6; L.new(c.outputs["Object"], z.inputs["Vector"])
    z2 = N.new("ShaderNodeTexNoise"); z2.inputs["Scale"].default_value = 14; z2.inputs["Detail"].default_value = 8; L.new(c.outputs["Object"], z2.inputs["Vector"])
    mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = .55; L.new(br.outputs["Color"], mx.inputs[6]); L.new(z2.outputs["Fac"], mx.inputs[7]); L.new(mx.outputs[2], b.inputs["Base Color"])
    r = N.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = .62 - .3 * basah; r.inputs["From Max"].default_value = .72 - .3 * basah; r.inputs["To Min"].default_value = kasar; r.inputs["To Max"].default_value = .06 if basah else kasar; L.new(z.outputs["Fac"], r.inputs["Value"]); L.new(r.outputs[0], b.inputs["Roughness"])
    u = N.new("ShaderNodeBump"); u.inputs["Strength"].default_value = .9; u.inputs["Distance"].default_value = .02; u.invert = True; L.new(br.outputs["Fac"], u.inputs["Height"])
    if basah:
        # distorsi tepi bata + pori + retak + lumut di nat
        dv = N.new("ShaderNodeVectorMath"); dz = N.new("ShaderNodeTexNoise"); dz.inputs["Scale"].default_value = 11; dz.inputs["Detail"].default_value = 5; L.new(c.outputs["Object"], dz.inputs["Vector"]); ds = N.new("ShaderNodeVectorMath"); ds.operation = "SCALE"; ds.inputs["Scale"].default_value = .035; L.new(dz.outputs["Color"], ds.inputs[0]); L.new(c.outputs["Object"], dv.inputs[0]); L.new(ds.outputs[0], dv.inputs[1]); L.new(dv.outputs[0], br.inputs["Vector"])
        br.inputs["Mortar Size"].default_value = .016; br.inputs["Mortar Smooth"].default_value = .5; br.inputs["Bias"].default_value = 0
        p = N.new("ShaderNodeTexNoise"); p.inputs["Scale"].default_value = 55; p.inputs["Detail"].default_value = 10; p.inputs["Roughness"].default_value = .8; L.new(c.outputs["Object"], p.inputs["Vector"]); u2 = N.new("ShaderNodeBump"); u2.inputs["Strength"].default_value = .8; u2.inputs["Distance"].default_value = .014; L.new(p.outputs[0], u2.inputs["Height"]); L.new(u.outputs[0], u2.inputs["Normal"]); L.new(u2.outputs[0], b.inputs["Normal"])
        kr = N.new("ShaderNodeMapRange"); kr.inputs["From Min"].default_value = .34; kr.inputs["From Max"].default_value = .62; kr.inputs["To Min"].default_value = .28; kr.inputs["To Max"].default_value = 1.35; L.new(p.outputs[0], kr.inputs["Value"])
        m2 = N.new("ShaderNodeMix"); m2.data_type = "RGBA"; m2.blend_type = "MULTIPLY"; m2.inputs[0].default_value = .85; q = [i for i in m2.inputs if i.type == "RGBA"]; L.new(mx.outputs[2], q[0]); L.new(kr.outputs[0], q[1])
        lz = N.new("ShaderNodeTexNoise"); lz.inputs["Scale"].default_value = 2.3; lz.inputs["Detail"].default_value = 7; L.new(c.outputs["Object"], lz.inputs["Vector"]); lr = N.new("ShaderNodeMapRange"); lr.inputs["From Min"].default_value = .54; lr.inputs["From Max"].default_value = .7; lr.inputs["To Max"].default_value = .75; L.new(lz.outputs[0], lr.inputs["Value"]); lk = N.new("ShaderNodeMath"); lk.operation = "MULTIPLY"; L.new(lr.outputs[0], lk.inputs[0]); ln = N.new("ShaderNodeMapRange"); ln.inputs["To Min"].default_value = .25; L.new(br.outputs["Fac"], ln.inputs["Value"]); L.new(ln.outputs[0], lk.inputs[1])
        m3 = N.new("ShaderNodeMix"); m3.data_type = "RGBA"; q = [i for i in m3.inputs if i.type == "RGBA"]; q[1].default_value = hexa("#3E4A25"); L.new(lk.outputs[0], m3.inputs[0]); L.new([i for i in m2.outputs if i.type == "RGBA"][0], q[0]); L.new([i for i in m3.outputs if i.type == "RGBA"][0], b.inputs["Base Color"])
    else: L.new(u.outputs["Normal"], b.inputs["Normal"])
    return m
def aspal():
    m = bpy.data.materials.new("aspal"); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; b = N["Principled BSDF"]
    c = N.new("ShaderNodeTexCoord"); z = N.new("ShaderNodeTexNoise"); z.inputs["Scale"].default_value = .55; z.inputs["Detail"].default_value = 5; g = N.new("ShaderNodeTexNoise"); g.inputs["Scale"].default_value = 90; g.inputs["Detail"].default_value = 3
    [L.new(c.outputs["Object"], q.inputs["Vector"]) for q in (z, g)]
    r = N.new("ShaderNodeMapRange"); [setattr(r.inputs[k], "default_value", v) for k, v in {"From Min": .4, "From Max": .5, "To Min": .42, "To Max": .035}.items()]; L.new(z.outputs["Fac"], r.inputs["Value"]); L.new(r.outputs[0], b.inputs["Roughness"])
    s = N.new("ShaderNodeMapRange"); [setattr(s.inputs[k], "default_value", v) for k, v in {"From Min": .4, "From Max": .5, "To Min": .5, "To Max": .02}.items()]; L.new(z.outputs["Fac"], s.inputs["Value"])
    u = N.new("ShaderNodeBump"); u.inputs["Distance"].default_value = .01; L.new(s.outputs[0], u.inputs["Strength"]); L.new(g.outputs["Fac"], u.inputs["Height"]); L.new(u.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Base Color"].default_value = hexa("#23263A"); b.inputs["Specular IOR Level"].default_value = .9; return m

# ---------- bentuk ----------
KOL = None
def taruh(o, m=None):
    (KOL or sc.collection).objects.link(o)
    if m: o.data.materials.append(m)
    return o
def mesh(n, v, f, m=None, halus=False):
    d = bpy.data.meshes.new(n); d.from_pydata(v, [], f); d.update()
    if halus: d.polygons.foreach_set("use_smooth", [True] * len(d.polygons))
    return taruh(bpy.data.objects.new(n, d), m)
def balok(x, y, z, w, d, h, m, tumpul=.012, rz=0., warna=None):
    """x,y tengah; z alas"""
    a, b = w / 2, d / 2
    o = mesh("b", [(-a, -b, 0), (a, -b, 0), (a, b, 0), (-a, b, 0), (-a, -b, h), (a, -b, h), (a, b, h), (-a, b, h)], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m)
    o.location = (x, y, z); o.rotation_euler.z = rz
    if tumpul: q = o.modifiers.new("t", "BEVEL"); q.width = tumpul; q.segments = 2
    if warna: o.color = hexa(warna)
    return o
def putar(x, y, z, prof, m, n=28, warna=None, tidur=False):
    """profil [(r,z)] diputar"""
    v = [(r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), h) for r, h in prof for i in range(n)]
    f = [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for k in range(len(prof) - 1) for i in range(n)]
    o = mesh("p", v, f + [tuple(range(n))[::-1], tuple(range((len(prof) - 1) * n, len(prof) * n))], m, True)
    o.data.set_sharp_from_angle(angle=.7); o.location = (x, y, z)
    if tidur: o.rotation_euler.y = math.pi / 2
    if warna: o.color = hexa(warna)
    return o
def papan(x, y, z, w, h, m, rz=0., rx=0.):
    o = mesh("g", [(-w/2, 0, 0), (w/2, 0, 0), (w/2, 0, h), (-w/2, 0, h)], [(0, 1, 2, 3)], m); uv = o.data.uv_layers.new(); [setattr(uv.data[i], "uv", c) for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]
    o.location = (x, y, z); o.rotation_euler = (rx, 0, rz); return o
def kabel(p, tebal, m, turun=.0):
    c = bpy.data.curves.new("k", "CURVE"); c.dimensions = "3D"; c.bevel_depth = tebal; s = c.splines.new("POLY"); a, b = Vector(p[0]), Vector(p[1]); n = 20; s.points.add(n)
    for i in range(n + 1): q = a.lerp(b, i / n); q.z -= turun * 4 * (i / n) * (1 - i / n); s.points[i].co = (*q, 1)
    return taruh(bpy.data.objects.new("k", c), m)
def lampu(jenis, x, y, z, watt, warna, uk=1., rot=(0, 0, 0), uky=None):
    l = bpy.data.lights.new("l", jenis); l.energy = watt; l.color = hexa(warna)[:3]
    if jenis == "AREA": l.size = uk; l.shape = "RECTANGLE"; l.size_y = uky or uk
    else: l.shadow_soft_size = uk
    o = taruh(bpy.data.objects.new("l", l)); o.location = (x, y, z); o.rotation_euler = rot; return o
def daun(x, y, z, r, n, m, gepeng=.75, uk=.2):
    v, f = [], []
    for i in range(n):
        a, b = random.uniform(0, 6.283), math.acos(random.uniform(-1, 1)); q = r * random.uniform(.55, 1) ** .5
        c = Vector((math.sin(b) * math.cos(a), math.sin(b) * math.sin(a), math.cos(b) * gepeng)) * q
        u = Vector([random.gauss(0, 1) for _ in range(3)]).normalized(); w = u.cross(Vector((0, 0, 1)) + u * .3).normalized(); s = uk * random.uniform(.6, 1.2); k = len(v)
        v += [c - u * s, c + w * s * .42, c + u * s, c - w * s * .42]; f.append((k, k+1, k+2, k+3))
    o = mesh("d", v, f, m); o.location = (x, y, z); return o

# ---------- toko (satu kumpulan, bisa disalin) ----------
PRODUK = ["#E63946", "#F4A300", "#FFD23F", "#2A9D5C", "#2F7FD8", "#7B4FC9", "#F58FB0", "#F1EDE4", "#FF7A1A", "#16A3B8", "#B5202E", "#8CC63F"]
toko = bpy.data.collections.new("toko"); sc.collection.children.link(toko); KOL = toko
W, T = 6.6, 4.25
putih, abu, alu = mat("cat", "#F3F1EA", .6, noda=.16, skala=2.2, tonjol=.06), mat("abu", "#5B6070", .55), mat("alu", "#D9DDE4", .28, .85)
besi_, hitam_ = mat("besi", "#C9CED6", .3, .9), mat("hitam", "#171826", .6)
merah, biru, kuning = mat("m", "#D81828", .35), mat("b", "#0A66B2", .35), mat("k", "#FFCB1F", .35)
balok(0, 3.2, 0, W + .3, 6.6, .28, mat("teras", "#8E8C92", .5, noda=.3, skala=5, tonjol=.1))
ubin = lantai("ubin", "#EFEBE2", "#E4DED2", "#B8B0A2", .6, .6, 0, .16); o = mesh("lantai", [(-W/2, 0, .285), (W/2, 0, .285), (W/2, 6, .285), (-W/2, 6, .285)], [(0, 1, 2, 3)], ubin)
balok(-W/2 + .1, 3, .28, .2, 6, T - .28, putih); balok(W/2 - .1, 3, .28, .2, 6, T - .28, putih); balok(0, 5.95, .28, W, .2, T - .28, putih)
balok(0, 3, T - .55, W, 6, .12, putih); balok(0, 3, T - .02, W + .1, 6.1, .12, abu)
for x in (-W/2 + .22, W/2 - .22): balok(x, -.02, .28, .44, .22, T - 1.3, biru); balok(x, -.04, .28, .46, .24, .5, merah)
# papan nama kotak lampu + kanopi
balok(0, -.35, 3.02, W + .5, .9, .98, mat("bingkai", "#E9ECEF", .35)); papan(0, -.805, 3.05, W + .44, .92, gambar("papan", 1.15))
for s in (-1, 1):
    for i, c in enumerate((merah, biru, kuning)): balok(s * (W/2 + .252), -.35, 3.68 - i * .31, .012, .88, .3, c, 0)
balok(0, -.35, 2.96, W + .52, .92, .06, alu); balok(0, -.35, 4.0, W + .52, .94, .06, alu)
for i in range(6): balok(-2.75 + i * 1.1, -.4, 2.945, .5, .1, .02, mat("ds", "#FFF1D2", .5, pancar=14), 0)
# kaca muka + pintu
kaca = mat("kaca", "#EAF6F4", kaca=True)
for x0, x1 in ((-2.85, -1.0), (1.0, 2.85)):
    papan((x0 + x1) / 2, .02, .5, x1 - x0, 2.44, kaca); balok((x0 + x1) / 2, .02, .28, x1 - x0, .1, .24, biru)
    balok((x0 + x1) / 2, .02, 2.42, x1 - x0, .05, .05, alu)
    for x in (x0, (x0 + x1) / 2, x1): balok(x, .02, .28, .06, .09, 2.68, alu)
    for j, c in enumerate((merah, biru, kuning)): papan((x0 + x1) / 2, .012, 1.3 - j * .075, x1 - x0, .07, c)
for s in (-1, 1): papan(s * .5, .02, .3, .94, 2.3, kaca); balok(s * .96, .02, .28, .06, .08, 2.68, alu); balok(s * .03, .02, .28, .045, .06, 2.3, alu); balok(s * .12, -.05, 1.05, .03, .04, .6, alu); papan(s * .5, .008, 1.72, .5, .2, gambar("dorong", .5))
balok(0, .02, 2.58, 1.95, .1, .06, alu); papan(0, .0, 2.65, 1.0, .29, gambar("buka", 1.1))
papan(2.4, .008, 1.5, .62, .86, gambar("poster", .55)); papan(-2.45, .008, 1.55, .5, .72, gambar("poster", .5))
papan(.96 + .3, .006, 1.75, .22, .31, gambar("jam", .2)); papan(-1.2, .006, 1.8, .2, .28, gambar("jam", .2))
# bodi papan nama: sambungan panel, baut, talang, pipa, AC, CCTV, sakelar listrik
for i in range(1, 6): balok(-3.52 + i * 1.173, -.812, 3.05, .008, .008, .92, mat("nat", "#2A2C38", .6), 0)
for i in range(13):
    for z in (3.0, 3.985): putar(-3.45 + i * .575, -.83, z, [(.014, 0), (.014, .012), (.001, .014)], alu, 8)
putar(3.42, -.12, .15, [(.045, 0), (.045, 2.8)], mat("pipa", "#C8CBD0", .5, noda=.35, skala=6), 14); putar(-3.42, -.1, .15, [(.03, 0), (.03, 2.8)], mat("pipa", "#C8CBD0"), 12)
for z in (.7, 1.6, 2.5): balok(3.42, -.1, z, .13, .1, .03, abu, 0)
ac = mat("ac", "#E2E0D8", .5, noda=.35, skala=5, tonjol=.05)
for x in (-1.9, 1.7):
    balok(x, -.05, 4.16, .95, .45, .7, ac, .03); putar(x - .14, -.275, 4.5, [(.25, 0), (.25, .02), (.23, .02), (.001, .02)], mat("kipasac", "#2B2D38", .6), 28).rotation_euler.x = math.pi / 2
    for i in range(6): r = .04 + i * .04; q = putar(x - .14, -.3, 4.5, [(r, 0), (r + .006, .004), (r + .006, .01), (r, .012)], besi_, 28); q.rotation_euler.x = math.pi / 2
    for i in range(6): balok(x + .33, -.282, 4.26 + i * .085, .2, .01, .05, abu, 0)
balok(-2.5, -.86, 2.86, .1, .16, .1, putih); o = putar(-2.5, -.95, 2.84, [(.035, 0), (.04, .16), (.03, .17), (.001, .17)], hitam_, 14); o.rotation_euler.x = 1.9
balok(3.12, -.17, 1.2, .26, .08, .36, abu); kabel(((3.12, -.16, 1.56), (3.12, -.16, 2.95)), .012, hitam_)
balok(0, -.42, .285, 1.5, .62, .018, mat("keset", "#2A3A34", .95, noda=.4, skala=30, tonjol=.4), .004)
# isi toko
rak, ob = mat("rak", "#F4F4F1", .4), warna_objek()
def atlas(o, n, f):
    """UV permukaan → satu kotak atlas"""
    uv = o.data.uv_layers.new(); a, b = n % 8, 7 - n // 8
    for p in o.data.polygons:
        for li in p.loop_indices: u, v = f(o.data.vertices[o.data.loops[li].vertex_index].co, p, li); uv.data[li].uv = ((a + .01 + .98 * u) / 8, (b + .01 + .98 * v) / 8)
def isi(x, y, z, lebar, tegak=.3, arah=0, sisi=1):
    u = -lebar / 2 + .05
    while u < lebar / 2 - .2:
        w = random.uniform(.085, .17); h = random.uniform(.55, .92) * tegak; n = random.randrange(64); jenis = random.random(); c = random.choice(PRODUK)
        for _ in range(random.randint(2, 4)):
            if u + w > lebar / 2 - .03: break
            px, py = (x + u + w / 2, y + random.uniform(-.012, .012)) if not arah else (x + random.uniform(-.012, .012), y + u + w / 2); hh = h * random.uniform(.97, 1.02)
            if jenis < .3:  # botol: badan berlabel + leher + tutup
                o = putar(px, py, z, [(w * .4, .0), (w * .43, .012), (w * .43, hh * .58)], kemasan(1), 14); atlas(o, n, lambda v, p, li: ((math.atan2(v.y, v.x) / 6.2832 * 2) % 1 if len(p.vertices) == 4 else .5, min(1, v.z / (hh * .58))))
                putar(px, py, z + hh * .58, [(w * .43, 0), (w * .38, hh * .1), (w * .17, hh * .26), (w * .16, hh * .34)], ob, 14, c); putar(px, py, z + hh * .92, [(w * .19, 0), (w * .19, hh * .1)], ob, 12, "#F4F4F0")
            elif jenis < .5:  # kaleng
                hh = min(hh, w * 1.7); o = putar(px, py, z, [(w * .4, 0), (w * .44, .012), (w * .44, hh - .015), (w * .39, hh)], kemasan(1), 16); atlas(o, n, lambda v, p, li: ((math.atan2(v.y, v.x) / 6.2832 * 2) % 1 if len(p.vertices) == 4 else .5, v.z / hh)); 
            else:  # dus / bungkus menggembung
                d = .15; b_, t_ = (w * .94, d) if not arah else (d, w * .94); o = balok(px, py, z, b_, t_, hh, kemasan(0), .012 if jenis < .75 else .004)
                atlas(o, n, lambda v, p, li: ((v.x / b_ + .5) if abs(p.normal.y) > .5 else (v.y / t_ + .5) if abs(p.normal.x) > .5 else .5, v.z / hh if abs(p.normal.z) < .5 else .99))
            u += w * 1.01
def gondola(x, y, lebar, tinggi, arah, n):
    if arah: balok(x, y, .29, .06, lebar, tinggi, rak, 0)
    else: balok(x, y + .16, .29, lebar, .05, tinggi, rak, 0)
    for k in range(n):
        z = .4 + k * (tinggi - .1) / n
        for s in ((-1, 1) if arah else (0,)):
            balok(x + s * .18, y, z - .03, *((.34, lebar) if arah else (lebar, .36)), .03, rak, 0); isi(x + s * .2, y - (0 if arah else .06), z, lebar, (tinggi - .1) / n, arah)
            if arah: balok(x + s * .355, y, z - .05, .01, lebar, .05, kuning, 0); papan(x + s * .362, y, z - .048, lebar, .046, gambar("harga", .15), rz=math.pi / 2)
            else: balok(x, y - .185, z - .05, lebar, .01, .05, kuning, 0); papan(x, y - .192, z - .048, lebar, .046, gambar("harga", .15))
gondola(0, 5.55, 6.0, 2.1, 0, 5); gondola(-.35, 3.4, 3.0, 1.45, 1, 4); gondola(1.45, 3.4, 3.0, 1.45, 1, 4)
# lemari pendingin kanan
balok(2.95, 3.2, .29, .5, 3.2, 2.2, mat("kulkas", "#2B4C8C", .3)); balok(2.69, 3.2, .5, .02, 3.0, 1.8, mat("dalamk", "#CFEFFF", .4, pancar=1.1), 0)
for k in range(4): isi(2.66, 3.2, .52 + k * .45, 2.9, .36, 1)
for i, x in enumerate((-.35, 1.45)): papan(x, 1.75, 2.2, .95, .27, gambar(f"gantung{i}", .7)); balok(x - .4, 1.75, 2.46, .01, .01, 1.2, abu, 0); balok(x + .4, 1.75, 2.46, .01, .01, 1.2, abu, 0)
papan(0, 5.3, 3.0, 1.3, .37, gambar("gantung2", .7))
# kasir kiri
balok(-2.1, 1.35, .29, 1.7, .6, .95, mat("meja", "#F6F3EC", .3)); balok(-2.1, 1.04, .4, 1.6, .02, .5, biru, 0); balok(-2.1, 1.03, .92, 1.6, .02, .08, kuning, 0); balok(-2.1, 1.35, 1.24, 1.8, .7, .04, alu)
balok(-2.35, 1.35, 1.28, .4, .3, .06, abu); balok(-2.35, 1.42, 1.38, .4, .04, .28, mat("layar", "#1C2233", .2)); isi(-1.65, 1.2, 1.28, .5, .22)
balok(-2.95, 2.4, .29, .3, 1.9, 2.3, rak, 0)
for k in range(4): isi(-2.76, 2.4, .9 + k * .42, 1.8, .34, 1)
for y in (1.2, 3, 4.8):
    for x in (-1.9, 0, 1.9): balok(x, y, T - .6, 1.2, .16, .03, mat("neon", "#FFF6E0", .5, pancar=7), 0)
lampu("AREA", 0, 2.6, T - .65, 120, "#FFE9C4", 5.6, uky=4.6); lampu("AREA", 0, -.45, 2.9, 90, "#FFE3B0", 6., uky=.4)
KOL = None

# ---------- jalan, trotoar ----------
bata = lantai("bata", "#B4553F", "#8A3F35", "#2E2026", .42, .2, .38)
o = mesh("trotoar", [(-30, -5, .14), (30, -5, .14), (30, 1, .14), (-30, 1, .14)], [(0, 1, 2, 3)], bata)
mesh("tanah", [(-60, .9, .1), (60, .9, .1), (60, 90, .1), (-60, 90, .1)], [(0, 1, 2, 3)], mat("rumput", "#27483A", .9, noda=.5, skala=1.5))
mesh("jalan", [(-40, -30, 0), (40, -30, 0), (40, -5.2, 0), (-40, -5.2, 0)], [(0, 1, 2, 3)], aspal())
for i in range(-9, 10): balok(i * 1.3, -5.1, 0, 1.28, .26, .2, mat("kerbP", "#E8E4DA", .5, noda=.45, skala=7, tonjol=.15) if i % 2 else mat("kerbH", "#22232E", .5, noda=.3, skala=7, tonjol=.15), .03)
for i in range(-4, 5): balok(i * 3.2 + .6, -8.6, 0, 1.7, .14, .004, mat("marka", "#E9E5D8", .45, noda=.4, skala=9), 0)

# ---------- pernak-pernik depan ----------
galonb = mat("galon", "#3E9BE8", .08); galonb.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = .65
G = [(.02, 0), (.13, 0), (.14, .03), (.14, .12), (.128, .14), (.14, .16), (.14, .27), (.128, .29), (.14, .31), (.135, .36), (.06, .44), (.05, .45), (.05, .5), (.001, .5)]
besi = mat("besi", "#C9CED6", .3, .9)
for k in range(3):
    for i in range(3): putar(2.0 + i * .33, -.55, .2 + k * .56, G, galonb, 24); putar(2.0 + i * .33, -.55, .68 + k * .56, [(.055, 0), (.055, .05), (.001, .05)], mat("tutup", "#F7F7F7", .4), 16)
    balok(2.33, -.55, .165 + k * .56, 1.08, .36, .025, besi, 0)
for x in (1.8, 2.86):
    for y in (-.72, -.38): balok(x, y, .14, .03, .03, 1.75, besi, 0)
lg = gambar("galon", .12)
for k in range(3):
    for i in range(3):
        n = 24; r = .1425; o = mesh("lbl", [(r * math.cos(6.2832 * j / n), r * math.sin(6.2832 * j / n), h) for h in (0, .1) for j in range(n)], [(j, (j + 1) % n, n + (j + 1) % n, n + j) for j in range(n)], lg, True); uv = o.data.uv_layers.new(); o.location = (2.0 + i * .33, -.55, .365 + k * .56); o.rotation_euler.z = random.uniform(-.5, .5) + .8
        for p in o.data.polygons:
            for li, (du, dv) in zip(p.loop_indices, ((0, 0), (1, 0), (1, 1), (0, 1))): uv.data[li].uv = ((p.index + du) / n, dv)
gas = mat("gas", "#7BC943", .35, noda=.12, skala=8)
for i, (x, y) in enumerate(((-2.55, -.6), (-2.2, -.72), (-2.38, -.32))): putar(x, y, .15, [(.1, 0), (.12, .03), (.16, .1), (.165, .2), (.13, .29), (.05, .33), (.05, .37), (.001, .37)], gas, 24); putar(x, y, .46, [(.1, 0), (.1, .1), (.085, .1), (.085, 0)], gas, 20)
def pot(x, y, s):
    putar(x, y, .14, [(.13 * s, 0), (.19 * s, .32 * s), (.21 * s, .34 * s), (.21 * s, .38 * s), (.17 * s, .38 * s), (.001, .33 * s)], mat("pot", "#B5603A", .7, noda=.3, skala=9, tonjol=.1), 24)
    for i in range(16):
        a = i * 2.4; l = random.uniform(.5, .95) * s; v = []; n = 7
        for j in range(n + 1): q = j / n; r = l * q * .8; h = .36 * s + l * (1.25 * q - .85 * q * q); w = .075 * s * math.sin(math.pi * min(1, q * .92 + .06)); v += [(r * math.cos(a) - w * math.sin(a), r * math.sin(a) + w * math.cos(a), h), (r * math.cos(a) + w * math.sin(a), r * math.sin(a) - w * math.cos(a), h)]
        o = mesh("daunp", v, [(2*j, 2*j+1, 2*j+3, 2*j+2) for j in range(n)], mat("hijau", "#3F9B4A", .4, noda=.25, skala=5), True); o.location = (x, y, .14)
pot(-3.05, -1.0, 1.15); pot(3.35, -1.0, 1.25)
def serak(n, x0, x1, y0, y1, z, warna_, uk):
    """daun kering/kerikil berserakan"""
    for w_ in warna_:
        v, f = [], []
        for _ in range(n):
            a, s_ = random.uniform(0, 6.28), uk * random.uniform(.6, 1.3); x, y = random.uniform(x0, x1), random.uniform(y0, y1); k = len(v); q = [(-1, 0, .0), (-.3, .42, .012), (.5, .34, .02), (1.1, 0, .004), (.5, -.34, .014), (-.3, -.42, .01)]
            v += [(x + s_ * (p * math.cos(a) - r * math.sin(a)), y + s_ * (p * math.sin(a) + r * math.cos(a)), z + .004 + h * random.uniform(.6, 2.2)) for p, r, h in q]; f.append(tuple(range(k, k + 6)))
        mesh("serak", v, f, mat("s" + w_, w_, .6, noda=.3, skala=30))
serak(34, -6, 6, -4.8, -.5, .145, ["#B8732E", "#8C4A22", "#C99A3A", "#5F7A35"], .05); serak(26, -6, 6, -7.6, -5.3, .003, ["#B8732E", "#8C4A22"], .05); serak(420, -7, 7, -5, 0, .142, ["#4A3A36"], .009)
for i in range(60): daun(random.uniform(-5, 5.2), random.choice((-4.93, -.12)) + random.uniform(-.03, .03), .15, random.uniform(.03, .08), 14, mat("rumputk", "#4E7A36", .6), 1., .035)
def motor(x, y, rz):
    e = bpy.data.objects.new("motor", None); sc.collection.objects.link(e); L_ = []; bd, hj_, kr_ = mat("bodi", "#C8202C", .16), mat("plast", "#1B1C24", .5), besi
    def r(o): L_.append(o); return o
    def bentuk(pts, w, m, tumpul=.03):
        n = len(pts); o = mesh("m", [(px, s * w / 2, pz) for s in (-1, 1) for px, pz in pts], [tuple(range(n)), tuple(range(n, 2 * n))[::-1]] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)], m, True); q = o.modifiers.new("t", "BEVEL"); q.width = tumpul; q.segments = 4; q.limit_method = "ANGLE"; o.data.set_sharp_from_angle(angle=.6); return r(o)
    for wx in (-.62, .62):
        o = putar(wx, .05, .28, [(.2, -.05), (.265, -.045), (.285, 0), (.265, .045), (.2, .05), (.2, -.05)], mat("ban", "#15151A", .85, tonjol=.4), 40); o.rotation_euler.x = math.pi / 2; o.location.y = 0; r(o)
        for i in range(6): q = r(balok(0, 0, 0, .39, .03, .035, kr_, .006)); q.location = (wx, 0, .28); q.rotation_euler.y = i * math.pi / 3
        o = putar(wx, 0, .28, [(.12, 0), (.12, .006), (.05, .006)], kr_, 28); o.rotation_euler.x = math.pi / 2; o.location.y = -.06; r(o)
    bentuk([(-.95, .62), (-.88, .74), (-.3, .72), (-.2, .56), (-.12, .4), (-.3, .33), (-.55, .47), (-.85, .55)], .27, bd, .05)
    bentuk([(-.92, .745), (-.86, .8), (-.5, .83), (-.12, .79), (-.08, .73), (-.3, .71), (-.88, .73)], .27, mat("jok", "#23222B", .75, tonjol=.25), .035)
    bentuk([(-.3, .33), (.3, .3), (.33, .36), (-.12, .42)], .3, hj_, .02); bentuk([(.28, .3), (.36, .34), (.56, .88), (.5, 1.0), (.42, .96), (.24, .42)], .34, bd, .05); bentuk([(.36, .47), (.55, .6), (.8, .57), (.9, .42), (.82, .5), (.62, .53), (.45, .42)], .13, bd, .02)
    bentuk([(.42, .96), (.5, 1.02), (.62, .98), (.6, .88), (.5, .86)], .24, hj_, .03); r(balok(.6, 0, .9, .05, .17, .09, mat("lampum", "#FFF3D0", .1, pancar=.8), .02)); r(balok(-.95, 0, .63, .04, .16, .07, mat("lampub", "#E8202C", .2, pancar=1.2), .01))
    for s_ in (-1, 1):
        r(kabel(((.48, 0, 1.0), (.4, s_ * .32, 1.05)), .014, kr_)); r(kabel(((.41, s_ * .24, 1.045), (.39, s_ * .36, 1.055)), .022, hj_)); r(kabel(((.46, s_ * .2, 1.03), (.5, s_ * .27, 1.24)), .007, hj_)); o = r(balok(.5, s_ * .3, 1.2, .02, .15, .09, hj_, .02)); r(kabel(((.62, s_ * .06, .28), (.5, s_ * .06, .75)), .02, kr_))
    r(kabel(((-.2, -.17, .28), (-.85, -.18, .42)), .045, kr_)); r(balok(-.3, 0, .2, .4, .22, .2, mat("mesin", "#6E727C", .45, .6), .03)); r(kabel(((-.1, -.14, .3), (-.22, -.3, .02)), .013, hj_))
    o = r(papan(-.99, 0, .42, .24, .1, gambar("plat", .1), rz=-math.pi / 2)); 
    for o in L_: o.parent = e
    e.location = (x, y, .14); e.rotation_euler = (.07, 0, rz)
motor(2.35, -2.55, 2.72)
# standing banner promo
papan(-1.62, -1.55, .3, .62, 1.55, gambar("promo", .22), rz=.12, rx=-.06); balok(-1.62, -1.5, .14, .5, .35, .05, abu, rz=.12); balok(-1.63, -1.43, .16, .03, .03, 1.65, besi, 0)
# kerucut & kursi plastik
putar(1.45, -4.35, .15, [(.2, 0), (.2, .04), (.13, .05), (.03, .58), (.001, .58)], mat("kerucut", "#FF6A1F", .45), 24); putar(1.45, -4.35, .38, [(.098, 0), (.072, .14)], mat("strip", "#F7F4EA", .4), 24)
# totem tinggi
tx, ty = -3.05, -2.6
balok(tx, ty, .14, .7, .7, .3, mat("beton", "#A9A6A2", .8, noda=.3, skala=6, tonjol=.2)); balok(tx, ty, .4, .2, .2, 5.6, besi)
balok(tx, ty, 5.3, 1.75, .34, 1.27, putih, .03); papan(tx, ty - .176, 5.35, 1.68, 1.17, gambar("totem", 1.25))
# tiang listrik, kabel, lampu jalan
hitam = mat("hitam", "#171826", .6)
putar(4.6, -3.9, .1, [(.13, 0), (.09, 9), (.001, 9)], mat("tiang", "#4A4650", .8, noda=.3, skala=5, tonjol=.2), 16)
for z in (8.0, 8.5): balok(4.6, -3.9, z, 1.7, .1, .1, hitam)
for i, x in enumerate((3.85, 4.3, 4.9, 5.35)):
    kabel(((x, -3.9, 8.65 - (i % 2) * .5), (x - 16, 3 + i, 9.4 - i * .3)), .014, hitam, 1.1); kabel(((x, -3.9, 8.65), (x + 9, -2, 8.6)), .014, hitam, .5)
balok(3.95, -3.9, 6.5, 1.3, .07, .07, hitam); balok(3.35, -3.9, 6.42, .5, .2, .09, hitam); balok(3.35, -3.9, 6.4, .4, .14, .02, mat("ljalan", "#FFD9A0", .5, pancar=30), 0)
o = lampu("SPOT", 3.35, -3.9, 6.35, 2600, "#FFB05C", .12); o.data.spot_size = 2.1; o.data.spot_blend = .8
# untaian bohlam
a, b = Vector((-3.05, -2.6, 5.0)), Vector((4.55, -3.9, 5.6)); kabel((a, b), .01, hitam, .75)
for i in range(1, 15):
    q = i / 15; p = a.lerp(b, q); p.z -= .75 * 4 * q * (1 - q); putar(p.x, p.y, p.z - .17, [(.001, 0), (.045, .03), (.055, .08), (.025, .14), (.02, .17)], mat("bohlam", "#FFD08A", .4, pancar=22), 12)
# pohon
hj = mat("daun", "#2F6B45", .5, noda=.45, skala=3); putar(5.6, .8, .1, [(.24, 0), (.17, 2.2), (.13, 4.4), (.001, 4.4)], mat("kayu", "#5B4032", .85, noda=.4, skala=7, tonjol=.3), 14)
for x, y, z, r in ((5.5, .6, 5.0, 1.6), (4.6, .2, 5.9, 1.15), (6.5, .9, 5.9, 1.5), (5.4, .9, 6.7, 1.3)): daun(x, y, z, r, 1500, hj, uk=.24)
for i in range(16): daun(-9 + i * 1.25 + random.uniform(-.3, .3), 7.5 + random.uniform(-1, 1), .5, random.uniform(.8, 1.4), 420, hj, uk=.26)

# ---------- latar: rumah + toko lagi, lagi, dan lagi ----------
for i in range(26):
    y = random.uniform(13, 34); x = random.uniform(-1, 1) * (8 + y * .62); w, h = random.uniform(2.6, 4.6), random.uniform(3, 6.4) + y * .06
    c = mat(f"r{i % 5}", ["#5A6C9A", "#6A6590", "#4C6489", "#77688C", "#51759A"][i % 5], .8, noda=.2, skala=1.4); balok(x, y, 0, w, 3, h, c)
    q = w / 2 + .3; o = mesh("atap", [(-q, -1.8, 0), (q, -1.8, 0), (q, 1.8, 0), (-q, 1.8, 0), (-q, 0, 1.3), (q, 0, 1.3)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4)], mat("genting", "#7A3E45", .7, noda=.3, skala=4)); o.location = (x, y, h)
    for k in range(3):
        if random.random() < .55: balok(x - w/2 + .6 + k * (w - 1.2) / 2, y - 1.51, h * random.choice((.3, .62)), .55, .04, .75, mat("jendela", "#FFC46B", .5, pancar=3.2), 0)
bukit = mesh("bukit", [(-60, 40, 0)] + [(-60 + i * 4, 44, 5 + 8.5 * math.exp(-((i - 17.5) / 5) ** 2) + 1.2 * math.sin(i * .8)) for i in range(31)] + [(60, 40, 0)], [tuple(range(33))], mat("bukitm", "#34507A", .95))
def salin(x, y, z, s, rz=0.):
    e = bpy.data.objects.new("salin", None); e.instance_type = "COLLECTION"; e.instance_collection = toko; sc.collection.objects.link(e); e.location = (x, y, z); e.scale = (s,) * 3; e.rotation_euler.z = rz
if SUDUT != "satu": salin(8.2, 15, .1, 1.05, -.25); salin(-9.5, 21, .1, 1.15, .2); salin(10.5, 42, 12.6, 1.0, -.15)

# ---------- cahaya, langit, kamera ----------
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links; bg = N["Background"]
c = N.new("ShaderNodeTexCoord"); s = N.new("ShaderNodeSeparateXYZ"); r = N.new("ShaderNodeValToRGB"); L.new(c.outputs["Generated"], s.inputs[0]); L.new(s.outputs["Z"], r.inputs[0]); L.new(r.outputs[0], bg.inputs[0])
e = r.color_ramp.elements; e[0].position = .0; e[0].color = hexa("#5A5F9E"); e[1].position = .55; e[1].color = hexa("#141B45"); q = e.new(.2); q.color = hexa("#2F3B86"); bg.inputs[1].default_value = .55
o = lampu("SUN", 0, 0, 10, 1.3, "#8FA8FF", .03, (.75, .2, -.5))
bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=3.2, location=(-14, 75, 41)); bpy.context.object.data.materials.append(mat("bulan", "#FFF3D0", .9, pancar=3.2, noda=.12, skala=.6)); bpy.ops.object.shade_smooth()
cam = bpy.data.cameras.new("c"); co = bpy.data.objects.new("c", cam); sc.collection.objects.link(co); sc.camera = co; cam.sensor_fit = "VERTICAL"; cam.sensor_height = 36
KAM = {"rendah": ((1.9, -7.2, .75), (-.35, 0, 2.55), 27), "utama": ((-1.5, -13.2, 2.75), (-.05, 0, 2.75), 33), "dekat": ((2.6, -6.2, 1.2), (-.2, 0, 2.3), 30), "satu": ((0, -12, 2), (0, 0, 2.4), 40)}
p, t, f = KAM[SUDUT]; co.location = p; co.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); cam.lens = f
cam.dof.use_dof = True; cam.dof.focus_distance = (Vector((0, -1, 2)) - Vector(p)).length; cam.dof.aperture_fstop = 5.6

sc.render.engine = "CYCLES"; cy = sc.cycles; cy.samples = SPL; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .008; cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 3; cy.transparent_max_bounces = 12; cy.sample_clamp_indirect = 3; cy.sample_clamp_direct = 12; cy.caustics_reflective = cy.caustics_refractive = False; cy.blur_glossy = .6
sc.render.resolution_x = LEBAR; sc.render.resolution_y = LEBAR * 16 // 9; sc.render.filepath = OUT; sc.render.threads_mode = "AUTO"
sc.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in sc.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"
try: sc.view_settings.look = "AgX - Very High Contrast"
except TypeError: pass
sc.view_settings.exposure = .2
# kabut (jarak) + pendar lampu
vl = sc.view_layers[0]; vl.use_pass_mist = True; w.mist_settings.start = 15; w.mist_settings.depth = 60; w.mist_settings.falloff = "LINEAR"
t = bpy.data.node_groups.new("akhir", "CompositorNodeTree"); sc.compositing_node_group = t; N, L = t.nodes, t.links
t.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor"); ke = N.new("NodeGroupOutput"); rl = N.new("CompositorNodeRLayers")
mr = N.new("ShaderNodeMapRange"); mr.inputs["To Max"].default_value = .42; L.new(rl.outputs["Mist"], mr.inputs["Value"])
mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; W_ = [q for q in mx.inputs if q.type == "RGBA"]; W_[1].default_value = (.115, .14, .36, 1); L.new(mr.outputs[0], mx.inputs[0]); hl = N.new("ShaderNodeMix"); hl.data_type = "RGBA"; hq = [q for q in hl.inputs if q.type == "RGBA"]; hl.inputs[0].default_value = .1; L.new(rl.outputs["Image"], hq[0]); L.new(rl.outputs["Noisy Image"], hq[1])
L.new([q for q in hl.outputs if q.type == "RGBA"][0], W_[0])
g = N.new("CompositorNodeGlare"); g.inputs["Type"].default_value = "Bloom"; g.inputs["Quality"].default_value = "High"; g.inputs["Threshold"].default_value = 1.; g.inputs["Strength"].default_value = .55; g.inputs["Size"].default_value = .62
L.new([q for q in mx.outputs if q.type == "RGBA"][0], g.inputs["Image"]); L.new(g.outputs["Image"], ke.inputs[0])
bpy.ops.render.render(write_still=True)
