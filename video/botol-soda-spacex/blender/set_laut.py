"""Laut lepas siang hari dengan rakit kayu kecil."""
MIST, EKS = (40, 500, .2, (.62, .8, .93)), .0
langit("#FFF0D2", "#1E78D2", .85, 0, "#8CCBF0"); random.seed(8)
from mathutils import noise as nz_
nx, ny = 170, 230; V = []
for j in range(ny + 1):
    y = -14 + 200 * (j / ny) ** 2.2
    for i in range(nx + 1): x = (i / nx - .5) * (34 + (y + 14) * 1.7); g = 1 / (1 + max(0, y) * .02); V.append((x, y, (.26 * nz_.noise(Vector((x * .32, y * .45, 1))) + .1 * nz_.noise(Vector((x * 1.1, y * 1.5, 4)))) * g))
al = licin("lautm", "#0E6FA8", .08); b = al.node_tree.nodes["Principled BSDF"]; b.inputs["Emission Color"].default_value = hexa("#0A6E9E"); b.inputs["Emission Strength"].default_value = .12; t = al.node_tree; z = t.nodes.new("ShaderNodeTexNoise"); z.inputs["Scale"].default_value = 5; z.inputs["Detail"].default_value = 6; u = t.nodes.new("ShaderNodeBump"); u.inputs["Strength"].default_value = .25; u.inputs["Distance"].default_value = .1; c = t.nodes.new("ShaderNodeTexCoord"); t.links.new(c.outputs["Object"], z.inputs[0]); t.links.new(z.outputs[0], u.inputs["Height"]); t.links.new(u.outputs[0], b.inputs["Normal"])
mesh("laut", V, [(j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i) for j in range(ny) for i in range(nx)], al, True)
ky = mat("kayurakit", "#A8713F", .75, noda=.35, skala=4, tonjol=.25)
for i in range(6): o = putar(-2.9, -6.6 + i * .27, .14, [(.12, 0), (.135, .05), (.135, 2.35), (.12, 2.4)], ky, 14, tidur=True)
for x in (-2.4, -1.05): lengkung([(x, -6.75, .3), (x, -5.9, .31), (x, -5.1, .3)], .035, mat("tali", "#D9B77E", .9))
for i in range(5): kepul(-30 + i * 15 + random.uniform(-3, 3), 150, 26 + random.uniform(-9, 16), random.uniform(7, 11), licin("awan", "#FFFFFF", .95, .4), i + 2, .45, 4)
kepul(26, 120, -1, 9, licin("pulau", "#4E9A4A", .8), 3, .6)
lampu("SUN", 0, 0, 10, 4.2, "#FFF0D2", .02, (.8, .2, .7)); lampu("AREA", -3, -11, 3, 160, "#FFF3E0", 3, (1.2, 0, 0))
