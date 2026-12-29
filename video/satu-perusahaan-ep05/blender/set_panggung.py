"""Ruang gelap untuk pengungkapan nama. NYALA=True: lambang + tulisan menyala hijau. Tokoh di (0; -1,2)."""
exec(open(H + "/logo5.py").read()); NY = globals().get("NYALA", True)
MIST, EKS = (14, 60, .0, (0, 0, 0)), .1
random.seed(2); langit("#04060C", "#010206", .4)
def lantai_hitam():
    m = bpy.data.materials.new("lh"); m.use_nodes = True; t = m.node_tree; b = t.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = hexa("#0B0D14"); z = t.nodes.new("ShaderNodeTexNoise"); z.inputs["Scale"].default_value = 2.2; z.inputs["Detail"].default_value = 8; r = t.nodes.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = .35; r.inputs["From Max"].default_value = .65; r.inputs["To Min"].default_value = .08; r.inputs["To Max"].default_value = .32; t.links.new(z.outputs[0], r.inputs["Value"]); t.links.new(r.outputs[0], b.inputs["Roughness"]); return m
balok(0, 0, -.2, 60, 60, .2, lantai_hitam(), 0)
tr = mat("tiraih", "#12141F", .9, noda=.1, skala=3); n = 200; v = []
for i in range(n + 1): q = i / n; x = -12 + 24 * q; y = 6 + .22 * math.sin(q * 190); v += [(x, y, 0), (x, y, 11)]
mesh("tr", v, [(2*i, 2*i+2, 2*i+3, 2*i+1) for i in range(n)], tr, True)
for s in (-1, 1): [(putar(s * (2.9 + i * .9), 3.6 - i * .3, 0, [(.10, 0), (.10, .03), (.03, .06), (.03, 2.4 + i * .5)], besi, 20), balok(s * (2.9 + i * .9), 3.5 - i * .3, 2.3 + i * .5, .5, .34, .5, hitam, .04)) for i in range(2)]
if NY:
    hj = mat("hjg", "#00AA13", .35, pancar=1.5); pt = mat("ptg", "#FFFFFF", .3, pancar=1.9)
    lambang(0, 2.0, 3.55, 1.25, .34, hj); tulisan("gojek", 0, 1.7, .55, 1.55, .30, pt, .97)
    balok(0, 1.8, 0, 5.2, 1.3, .32, hitam, .05); balok(0, 1.13, .1, 5.0, .02, .05, hj, 0)
    lampu("AREA", 0, .6, 5.5, 160, "#7CFF9A", 3, (0, 0, 0)); [setattr(lampu("SPOT", s * 4, 4.5, .3, 900, "#30FF60", .2, (math.radians(-168), s * .35, 0)).data, "spot_size", .5) for s in (-1, 1)]; lampu("AREA", 0, -7, 4, 160, "#EAFFF0", 4, (1.15, 0, 0))
o = lampu("SPOT", 0, -2.0, 7.5, 5200 if not NY else 900, "#FFF1D0", .15, (0, 0, 0)); o.rotation_euler = (Vector((0, -1.2, 0)) - Vector(o.location)).to_track_quat("-Z", "Y").to_euler(); o.data.spot_size = .42; o.data.spot_blend = .35
lampu("AREA", 0, -8, 3, 40, "#8FB0FF", 5, (1.2, 0, 0))
