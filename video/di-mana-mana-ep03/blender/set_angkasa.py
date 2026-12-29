"""UFO membawa minimarket di atas Bumi."""
MIST, EKS = (60, 200, .25, (.03, .04, .12)), .15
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
langit("#080B26", "#04050F", 1., 9)
bola(5, 62, -27, 34, bumi_mat(), 160)
ufo = bpy.data.collections.new("ufo"); sc.collection.children.link(ufo); KOL = ufo
baja = mat("baja", "#B9C2D6", .22, .85, noda=.35, skala=3, tonjol=.06)
putar(0, 0, 0, [(.2, -.42), (1.5, -.4), (2.6, -.16), (3.35, .06), (3.4, .16), (3.2, .26), (2.3, .5), (1.45, .72), (1.3, .76)], baja, 72)
putar(0, 0, .7, [(1.35, 0), (1.42, .06), (1.36, .12)], mat("cincin", "#D81828", .3), 60); putar(0, 0, .2, [(3.36, -.05), (3.46, 0), (3.36, .05)], mat("cincin2", "#FFCB1F", .3), 72)
kb = mat("kubah", "#7CF0D0", .06); kb.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = .85
putar(0, 0, .8, [(1.32 * math.cos(i / 12 * math.pi / 2) + .001, 1.15 * math.sin(i / 12 * math.pi / 2)) for i in range(13)], kb, 48)
for i in range(18): a = i / 18 * 6.2832; o = putar(2.95 * math.cos(a), 2.95 * math.sin(a), .31, [(.13, 0), (.11, .08), (.001, .11)], mat("lampuu" + str(i % 3), ("#FFD86B", "#FF6B6B", "#7CE0FF")[i % 3], .4, pancar=9), 14)
for i in range(24): a = i / 24 * 6.2832; o = balok(2.15 * math.cos(a), 2.15 * math.sin(a), -.29, .5, .03, .02, abu, 0, a)
putar(0, 0, -.5, [(1.25, 0), (1.25, .1), (1.0, .1)], mat("lubang", "#CFFFE9", .4, pancar=11), 48)
KOL = None
def terbang(x, y, z, s, rz=0., tilt=0.):
    e = bpy.data.objects.new("u", None); e.instance_type = "COLLECTION"; e.instance_collection = ufo; sc.collection.objects.link(e); e.location = (x, y, z); e.scale = (s,) * 3; e.rotation_euler = (tilt, tilt * .5, rz)
    sn = mat("sinar", "#A9FFE0", .5, kaca=True)
    if "Emission" not in [n.name for n in sn.node_tree.nodes]:
        t = sn.node_tree; [t.nodes.remove(n) for n in list(t.nodes) if n.type != "OUTPUT_MATERIAL"]; em = t.nodes.new("ShaderNodeEmission"); em.inputs[0].default_value = hexa("#8CFFD9"); em.inputs[1].default_value = .55; tr = t.nodes.new("ShaderNodeBsdfTransparent"); mx = t.nodes.new("ShaderNodeMixShader"); mx.inputs[0].default_value = .16; t.links.new(tr.outputs[0], mx.inputs[1]); t.links.new(em.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], t.nodes["Material Output"].inputs["Surface"])
    putar(x, y, z - 6.4 * s, [(3.6 * s, 0), (1.15 * s, 6. * s)], sn, 48); lampu("SPOT", x, y, z - .6 * s, 1500 * s * s, "#9CFFE0", .5)
    salin(x, y - 1.75 * s, z - 5.15 * s, .53 * s, .12)
terbang(0, 0, 4.7, 1.); terbang(-8.5, 21, 9.5, 1.05, .4, .1); terbang(10.5, 30, 6, 1.1, 1, -.1); terbang(-13, 44, 0.5, 1.2, 2)
lampu("SUN", 0, 0, 10, 3.4, "#FFF1DA", .02, (.9, .3, .55)); lampu("AREA", -7, -9, 1, 420, "#7FA8FF", 5, (1.2, 0, -.7))
