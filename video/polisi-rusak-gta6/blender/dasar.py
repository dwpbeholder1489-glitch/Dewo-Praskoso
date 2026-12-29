"""Alat bersama + bangunan toko (kumpulan `toko`, bisa disalin). Dijalankan lewat render.py, bukan langsung.
Butuh `pip install bpy==5.3.1` (Blender resmi sebagai modul Python 3.13, sudah membawa penghilang bintik).
Satuan meter. Muka toko di y=0 menghadap -Y; trotoar y -5..0; jalan y < -5.2."""
import bpy, math, random, sys, os
from mathutils import Vector
D = os.path.dirname(os.path.abspath(__file__)) + "/tekstur/"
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

