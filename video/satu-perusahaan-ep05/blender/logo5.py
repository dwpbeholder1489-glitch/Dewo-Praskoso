"""Lambang & tulisan yang digambar ulang (izin pemilik 28 Des 2026; ilustrasi, tidak berafiliasi). Ukuran: jari-jari luar = 1."""
def lambang(x, y, z, R, tebal, m, m2=None):
    """cincin terbuka di bawah berujung bulat + titik tengah, tegak menghadap -y"""
    r1, r0 = 1.0, .60; rm, w = (r1 + r0) / 2, (r1 - r0) / 2; c0 = math.radians(28); n = 90; P = []
    for i in range(n + 1): a = -math.pi / 2 + c0 + (2 * math.pi - 2 * c0) * i / n; P.append((r1 * math.cos(a), r1 * math.sin(a)))
    a1 = -math.pi / 2 - c0; P += [(rm * math.cos(a1) + w * math.cos(a1 + math.pi * j / 14), rm * math.sin(a1) + w * math.sin(a1 + math.pi * j / 14)) for j in range(1, 14)]
    for i in range(n + 1): a = -math.pi / 2 - c0 - (2 * math.pi - 2 * c0) * i / n; P.append((r0 * math.cos(a), r0 * math.sin(a)))
    a0 = -math.pi / 2 + c0; P += [(rm * math.cos(a0) + w * math.cos(a0 + math.pi + math.pi * j / 14), rm * math.sin(a0) + w * math.sin(a0 + math.pi + math.pi * j / 14)) for j in range(1, 14)]
    L_ = []
    for Q, mm in ((P, m), ([(.35 * math.cos(i * math.pi / 32), .35 * math.sin(i * math.pi / 32)) for i in range(64)], m2 or m)):
        c = bpy.data.curves.new("lb", "CURVE"); c.dimensions = "2D"; c.fill_mode = "BOTH"; c.extrude = tebal / R / 2; c.bevel_depth = .02; c.bevel_resolution = 3; s = c.splines.new("POLY"); s.points.add(len(Q) - 1); s.use_cyclic_u = True
        for i, (a, b) in enumerate(Q): s.points[i].co = (a, b, 0, 1)
        o = taruh(bpy.data.objects.new("lb", c), mm); o.scale = (R,) * 3; o.rotation_euler.x = math.pi / 2; o.location = (x, y, z); L_.append(o)
    return L_
def tulisan(t, x, y, z, uk, tebal, m, spasi=1.0):
    c = bpy.data.curves.new("tl", "FONT"); c.body = t; c.font = bpy.data.fonts.load(H + "/data/jakarta800.ttf", check_existing=True); c.size = uk; c.extrude = tebal / 2; c.bevel_depth = .012 * uk; c.bevel_resolution = 3; c.align_x = "CENTER"; c.space_character = spasi; o = taruh(bpy.data.objects.new("tl", c), m); o.rotation_euler.x = math.pi / 2; o.location = (x, y, z); return o
