"""Di atas Bumi: pot melayang, tabung menjauh."""
MIST, EKS = (200, 900, .0, (0, 0, 0)), .1
langit("#0A0E2C", "#04050F", 1., 7); random.seed(9)
def bumi_mat():
    m = bpy.data.materials.new("bumi"); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; b = N["Principled BSDF"]; c = N.new("ShaderNodeTexCoord")
    n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 2.1; n.inputs["Detail"].default_value = 13; n.inputs["Roughness"].default_value = .6; L.new(c.outputs["Generated"], n.inputs["Vector"]); r = N.new("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].position = .0; e[0].color = hexa("#0A3A86"); e[1].position = .9; e[1].color = hexa("#E9E2C8")
    for p, w in ((.5, "#1C78C8"), (.525, "#E4CF8E"), (.54, "#3E9B4A"), (.63, "#2B6B38"), (.72, "#8A6B45")): e.new(p).color = hexa(w)
    L.new(n.outputs[0], r.inputs[0]); aw = N.new("ShaderNodeTexNoise"); aw.inputs["Scale"].default_value = 5; aw.inputs["Detail"].default_value = 14; aw.inputs["Distortion"].default_value = 1.1; L.new(c.outputs["Generated"], aw.inputs["Vector"]); ar = N.new("ShaderNodeMapRange"); ar.inputs["From Min"].default_value = .5; ar.inputs["From Max"].default_value = .68; L.new(aw.outputs[0], ar.inputs["Value"])
    x = N.new("ShaderNodeMix"); x.data_type = "RGBA"; q = [i for i in x.inputs if i.type == "RGBA"]; q[1].default_value = (1, 1, 1, 1); L.new(ar.outputs[0], x.inputs[0]); L.new(r.outputs[0], q[0]); L.new([o for o in x.outputs if o.type == "RGBA"][0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = .5
    lw = N.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = .18; L.new(lw.outputs["Facing"], b.inputs["Emission Strength"]); b.inputs["Emission Color"].default_value = hexa("#5FB4FF"); return m
EB = (4, 95, -66); bola(*EB, 60, bumi_mat(), 220)
# selubung udara: cincin cahaya biru di tepi Bumi
ud = bpy.data.materials.new("kacaudara"); ud.use_nodes = True; t = ud.node_tree; N, L = t.nodes, t.links; [N.remove(q) for q in list(N) if q.type != "OUTPUT_MATERIAL"]
lw = N.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = .5; r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .55; r.color_ramp.elements[0].color = (0, 0, 0, 1); r.color_ramp.elements[1].position = 1; r.color_ramp.elements[1].color = (0, 0, 0, 1); r.color_ramp.elements.new(.83).color = (.75, .75, .75, 1); L.new(lw.outputs["Facing"], r.inputs[0])
e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = hexa("#56B6FF"); e.inputs[1].default_value = 2.2; tr = N.new("ShaderNodeBsdfTransparent"); mx = N.new("ShaderNodeMixShader"); L.new(r.outputs[0], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(e.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs[0]); bola(*EB, 62.3, ud, 200)
pasang(POT, -.2, 0, -.2, 1.5, (.32, .3, .3))
butiran([(random.gauss(.25, .5), random.gauss(-.1, .4), random.gauss(.6, .6), random.choice((.008, .012, .02, .035))) for _ in range(60)], tn, 1)
butiran([(random.gauss(-.1, .75), random.gauss(-.3, .5), random.gauss(.3, .7), random.choice((.012, .02, .03, .05))) for _ in range(24)], licin("tetes", "#BFE6FF", .05, 0, .55), 3)
o = helai((.62, -.35, .78), .8, .3, .2, .05, hj[1]); o = helai((-.82, -.1, -.35), 3.6, 1., .16, .04, hj[0])
pasang(TABUNG, 6.4, 27, 4.4, .6, (.5, -.95, .3))
butiran([(3.8 + random.gauss(0, 1.8), 25 + random.gauss(0, 2), 1.6 + random.gauss(0, 1.3), random.uniform(.03, .11)) for _ in range(30)], bj, 0)
lampu("SUN", 0, 0, 10, 4.6, "#FFF0D8", .02, (1.05, .1, -.95)); lampu("AREA", 3, 3.2, 1.4, 420, "#FFC98A", 1.6, (-1.25, 0, 2.4)); lampu("AREA", -2.6, -2.4, -2.2, 85, "#5FA8FF", 3, (2.3, 0, -.7)); lampu("AREA", -3.0, -4.2, 1.6, 70, "#FFF3E2", 2.4, (1.25, 0, -.6))
