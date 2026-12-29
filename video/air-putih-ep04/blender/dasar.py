"""Alat bersama (dari Episode 03). Dijalankan lewat render.py, bukan langsung.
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

# ---------- bahan umum ----------
PRODUK = ["#E63946", "#F4A300", "#FFD23F", "#2A9D5C", "#2F7FD8", "#7B4FC9", "#F58FB0", "#F1EDE4", "#FF7A1A", "#16A3B8", "#B5202E", "#8CC63F"]
toko = bpy.data.collections.new("toko"); sc.collection.children.link(toko)  # wadah benda induk (disembunyikan render.py), dipakai lewat salinan
putih, abu, alu = mat("cat", "#F3F1EA", .6, noda=.16, skala=2.2, tonjol=.06), mat("abu", "#5B6070", .55), mat("alu", "#D9DDE4", .28, .85)
besi, hitam = mat("besi", "#C9CED6", .3, .9), mat("hitam", "#171826", .6); besi_, hitam_ = besi, hitam
merah, biru, kuning, hijau = mat("m", "#D8322C", .35), mat("b", "#0A66B2", .35), mat("k", "#FFCB1F", .35), mat("hj", "#1F8A5A", .4)
rak, ob = mat("rak", "#F4F4F1", .4), warna_objek(); kaca = mat("kaca", "#EAF6F4", kaca=True)
kayu, kayutua = mat("kayu1", "#A8703F", .7, noda=.4, skala=2.5, tonjol=.35), mat("kayu2", "#6B4228", .8, noda=.45, skala=4, tonjol=.4)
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
def gondola(x, y, lebar, tinggi, arah, n, z0=0.):
    if arah: balok(x, y, z0, .06, lebar, tinggi, rak, 0)
    else: balok(x, y + .16, z0, lebar, .05, tinggi, rak, 0)
    for k in range(n):
        z = z0 + .11 + k * (tinggi - .1) / n
        for s in ((-1, 1) if arah else (0,)):
            balok(x + s * .18, y, z - .03, *((.34, lebar) if arah else (lebar, .36)), .03, rak, 0); isi(x + s * .2, y - (0 if arah else .06), z, lebar, (tinggi - .1) / n, arah)
            if arah: balok(x + s * .355, y, z - .05, .01, lebar, .05, kuning, 0); papan(x + s * .362, y, z - .048, lebar, .046, gambar("harga", .15), rz=math.pi / 2)
            else: balok(x, y - .185, z - .05, lebar, .01, .05, kuning, 0); papan(x, y - .192, z - .048, lebar, .046, gambar("harga", .15))

def langit(bawah, atas, terang, bintang=0, tengah=None):
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links; bg = N["Background"]; c = N.new("ShaderNodeTexCoord"); s = N.new("ShaderNodeSeparateXYZ"); r = N.new("ShaderNodeValToRGB")
    L.new(c.outputs["Generated"], s.inputs[0]); L.new(s.outputs["Z"], r.inputs[0]); e = r.color_ramp.elements; e[0].color = hexa(bawah); e[1].color = hexa(atas); e[1].position = .6
    if tengah: e.new(.18).color = hexa(tengah)
    out = r.outputs[0]
    if bintang:
        v = N.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = 90; L.new(c.outputs["Generated"], v.inputs["Vector"]); m = N.new("ShaderNodeMapRange"); [setattr(m.inputs[k], "default_value", q) for k, q in {"From Min": .0, "From Max": .085, "To Min": bintang, "To Max": 0}.items()]; L.new(v.outputs["Distance"], m.inputs["Value"])
        nz = N.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 2.4; nz.inputs["Detail"].default_value = 7; L.new(c.outputs["Generated"], nz.inputs["Vector"]); nr = N.new("ShaderNodeValToRGB"); nr.color_ramp.elements[0].position = .48; nr.color_ramp.elements[0].color = (0, 0, 0, 1); nr.color_ramp.elements[1].position = .78; nr.color_ramp.elements[1].color = hexa("#5B3FA8"); L.new(nz.outputs[0], nr.inputs[0])
        a = N.new("ShaderNodeVectorMath"); L.new(out, a.inputs[0]); L.new(m.outputs[0], a.inputs[1]); b = N.new("ShaderNodeVectorMath"); L.new(a.outputs[0], b.inputs[0]); L.new(nr.outputs[0], b.inputs[1]); out = b.outputs[0]
    L.new(out, bg.inputs[0]); bg.inputs[1].default_value = terang
def bola(x, y, z, r, m, seg=96):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=r, location=(x, y, z)); o = bpy.context.object; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
def bumi_mat():
    m = bpy.data.materials.new("bumi"); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; b = N["Principled BSDF"]; c = N.new("ShaderNodeTexCoord")
    n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 1.5; n.inputs["Detail"].default_value = 12; n.inputs["Roughness"].default_value = .58; L.new(c.outputs["Generated"], n.inputs["Vector"]); r = N.new("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].position = .0; e[0].color = hexa("#0B3E8F"); e[1].position = .9; e[1].color = hexa("#E9E2C8")
    for p, w in ((.49, "#1C78C8"), (.515, "#E4CF8E"), (.53, "#3E9B4A"), (.62, "#2B6B38"), (.72, "#8A6B45")): e.new(p).color = hexa(w)
    L.new(n.outputs[0], r.inputs[0]); aw = N.new("ShaderNodeTexNoise"); aw.inputs["Scale"].default_value = 3.4; aw.inputs["Detail"].default_value = 12; aw.inputs["Distortion"].default_value = .8; L.new(c.outputs["Generated"], aw.inputs["Vector"]); ar = N.new("ShaderNodeMapRange"); ar.inputs["From Min"].default_value = .52; ar.inputs["From Max"].default_value = .68; L.new(aw.outputs[0], ar.inputs["Value"])
    x = N.new("ShaderNodeMix"); x.data_type = "RGBA"; q = [i for i in x.inputs if i.type == "RGBA"]; q[1].default_value = (1, 1, 1, 1); L.new(ar.outputs[0], x.inputs[0]); L.new(r.outputs[0], q[0]); L.new([o for o in x.outputs if o.type == "RGBA"][0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .55
    lw = N.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = .22; L.new(lw.outputs["Facing"], b.inputs["Emission Strength"]); b.inputs["Emission Color"].default_value = hexa("#5FB4FF"); return m
def pot(x, y, s):
    putar(x, y, .14, [(.13 * s, 0), (.19 * s, .32 * s), (.21 * s, .34 * s), (.21 * s, .38 * s), (.17 * s, .38 * s), (.001, .33 * s)], mat("pot", "#B5603A", .7, noda=.3, skala=9, tonjol=.1), 24)
    for i in range(16):
        a = i * 2.4; l = random.uniform(.5, .95) * s; v = []; n = 7
        for j in range(n + 1): q = j / n; r = l * q * .8; h = .36 * s + l * (1.25 * q - .85 * q * q); w = .075 * s * math.sin(math.pi * min(1, q * .92 + .06)); v += [(r * math.cos(a) - w * math.sin(a), r * math.sin(a) + w * math.cos(a), h), (r * math.cos(a) + w * math.sin(a), r * math.sin(a) - w * math.cos(a), h)]
        o = mesh("daunp", v, [(2*j, 2*j+1, 2*j+3, 2*j+2) for j in range(n)], mat("hijau", "#3F9B4A", .4, noda=.25, skala=5), True); o.location = (x, y, .14)
def serak(n, x0, x1, y0, y1, z, warna_, uk):
    """daun kering/kerikil berserakan"""
    for w_ in warna_:
        v, f = [], []
        for _ in range(n):
            a, s_ = random.uniform(0, 6.28), uk * random.uniform(.6, 1.3); x, y = random.uniform(x0, x1), random.uniform(y0, y1); k = len(v); q = [(-1, 0, .0), (-.3, .42, .012), (.5, .34, .02), (1.1, 0, .004), (.5, -.34, .014), (-.3, -.42, .01)]
            v += [(x + s_ * (p * math.cos(a) - r * math.sin(a)), y + s_ * (p * math.sin(a) + r * math.cos(a)), z + .004 + h * random.uniform(.6, 2.2)) for p, r, h in q]; f.append(tuple(range(k, k + 6)))
        mesh("serak", v, f, mat("s" + w_, w_, .6, noda=.3, skala=30))

# ---------- botol & galon asli (botol.py, dm → m) sebagai kumpulan yang bisa disalin ----------
_ns = {"__file__": H + "/botol.py", "__name__": "botol"}; exec(open(H + "/botol.py").read(), _ns)
def kumpulan(nama, buat):
    k = bpy.data.collections.new(nama); toko.children.link(k); ada = set(sc.collection.objects); buat()
    for o in set(sc.collection.objects) - ada: sc.collection.objects.unlink(o); k.objects.link(o)
    return k
_k = {}
def salin(nama, x, y, z, s=.1, rz=0., miring=0.):
    if nama not in _k: _k[nama] = kumpulan(nama, {"botol": lambda: _ns["botol"](rz=0), "klasik": lambda: _ns["botol_kaca"](rz=0), "galon": lambda: _ns["galon"](rz=-math.pi * .75 + math.pi)}[nama])
    e = bpy.data.objects.new("s", None); e.instance_type = "COLLECTION"; e.instance_collection = _k[nama]; sc.collection.objects.link(e); e.location = (x, y, z); e.scale = (s,) * 3; e.rotation_euler = (0, miring, rz + math.pi); return e
def rumah(x, y, s, warna, rz=0., tgk=1, papan_=None, atap="#C4513A"):
    """bangunan kecil; s = 1 → lebar 3 m"""
    e = bpy.data.objects.new("rm", None); sc.collection.objects.link(e); h = 2.3 * tgk; L_ = [balok(0, 0, 0, 3, 2.6, h, mat("rm" + warna, warna, .8, noda=.25, skala=2), .04), balok(0, -1.36, 0, .7, .08, 1.7 if tgk > .8 else 1.2, mat("pintur", "#6E4630", .6, noda=.3), .01), balok(0, 0, 0, 3.2, 2.8, .12, mat("fondasi", "#9A9790", .8, noda=.4), .02)]
    for t in range(math.ceil(tgk)):
        for q in (-.98, .98): L_ += [balok(q, -1.33, .8 + t * 2.1, .72, .06, .8, putih, .01), balok(q, -1.37, .86 + t * 2.1, .6, .03, .68, mat("kacar", "#8FD0EE", .12), 0), balok(q, -1.4, .86 + t * 2.1, .03, .02, .68, putih, 0)]
    if atap: q = 1.75; o = mesh("at", [(-q, -1.6, 0), (q, -1.6, 0), (q, 1.6, 0), (-q, 1.6, 0), (-q, 0, 1.25), (q, 0, 1.25)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0)], mat("gt" + atap, atap, .8, noda=.4, skala=5, tonjol=.4)); o.location.z = h; L_.append(o)
    else: L_.append(balok(0, 0, h, 3.2, 2.8, .18, abu, .02))
    if papan_: L_.append(papan(0, -1.72, 1.9 if tgk <= 1 else h - .1, 2.9, 2.9 * papan_[1], gambar(papan_[0], .45))); L_.append(balok(0, -1.66, 1.88 if tgk <= 1 else h - .12, 2.96, .08, 2.9 * papan_[1] + .04, hitam, .01))
    for o in L_: o.parent = e
    e.location = (x, y, 0); e.scale = (s,) * 3; e.rotation_euler.z = rz; return e
def pohon(x, y, s, z=0.):
    putar(x, y, z, [(.2 * s, 0), (.14 * s, 1.6 * s), (.1 * s, 2.6 * s), (.001, 2.7 * s)], kayutua, 12)
    for a, b, c, r in ((0, 0, 3.1, 1.15), (-.7, .1, 2.7, .8), (.75, -.1, 2.8, .85), (.1, .2, 3.9, .8)): daun(x + a * s, y + b * s, z + c * s, r * s, 700, mat("daun", "#4E9A3F", .6, noda=.45, skala=3), uk=.2 * s)
def awan(x, y, z, s):
    for i in range(7): o = bola(x + (i - 3) * .8 * s, y + random.uniform(-.4, .4) * s, z + (.5 - abs(i - 3) * .16) * s, (1.15 - abs(i - 3) * .2) * s * random.uniform(.85, 1.1), mat("awan", "#FFFFFF", .95, noda=.02), 32); o.scale.z = .8
