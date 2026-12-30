"""Kamar kos kecil: dinding hijau pucat, kasur dengan dua bantal, meja rendah, kulkas mini, jam tanpa angka, satu jendela, barang kecil khas Indonesia."""
from dasar import *
import perabot as F
from alat_masak import logam_

LX, LY, TG = 1.75, 1.55, 2.55      # setengah lebar, jarak dinding belakang, tinggi


def cat_():
    def f(s, b):
        c = s.koor()
        z = s.xyz(s.posisi())[2]
        n1, n2 = s.bising(c, 1.3, 5), s.bising(c, 55, 4)
        w = s.campur(s.peta(n1, .35, .7), "#B9D2AE", "#A9C69F")
        w = s.campur(s.hit("MULTIPLY", s.peta(z, .5, .0), s.peta(n1, .35, .6)), w, "#8FA786")      # bekas lembap di bawah
        s.isi(b.inputs["Base Color"], w)
        b.inputs["Roughness"].default_value = .85
        s.isi(b.inputs["Normal"], s.timbul(n2, .18, .004))
    return bahan("cat_hijau", f)


def ubin_():
    def f(s, b):
        c = s.posisi()
        br = s.N.new("ShaderNodeTexBrick")
        br.offset = 0
        for k, v in (("Color1", hexa("#D9CDB4")), ("Color2", hexa("#CDBFA2")), ("Mortar", hexa("#8C8069")), ("Scale", 1), ("Brick Width", .3), ("Row Height", .3), ("Mortar Size", .003)):
            br.inputs[k].default_value = v
        s.L.new(c, br.inputs["Vector"])
        n = s.bising(c, 9, 6, .7)
        s.isi(b.inputs["Base Color"], s.campur(.5, br.outputs["Color"], s.campur(s.peta(n, .3, .7), "#A89E8E", "#ffffff"), "MULTIPLY"))
        s.isi(b.inputs["Roughness"], s.peta(n, .3, .7, .16, .38))
        s.isi(b.inputs["Normal"], s.timbul(s.hit("SUBTRACT", 1., br.outputs["Fac"]), .6, .004))
    return bahan("ubin", f)


def bantal(p, rot=(0, 0, 0), w="#E9E2D2", seed=0, dua=None):
    n = 22
    v = []
    for sisi in (1, -1):
        for j in range(n + 1):
            for i in range(n + 1):
                x, y = 2 * i / n - 1, 2 * j / n - 1
                t = max(0, (1 - x ** 4) * (1 - y ** 4)) ** .55
                k = 1 - .06 * (1 - t)
                v.append((x * .27 * k * (1 + .05 * abs(y)), y * .18 * k * (1 + .05 * abs(x)), sisi * .062 * t + .010 * noise.noise(Vector((x * 2.3 + seed, y * 2.3, sisi)))))
    m = (n + 1) ** 2
    f = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(n) for i in range(n)]
    o = mesh("bantal", v, f + [tuple(m + q for q in x[::-1]) for x in f], kain("sarung" + w, w, .8, .2, dua), True)
    o.location, o.rotation_euler = p, rot
    return o


def baju_gantung(x, z, w, y):
    """baju di paku dinding"""
    n = 16
    v = []
    for j in range(n + 1):
        for i in range(n + 1):
            u, t = 2 * i / n - 1, j / n
            v.append((u * (.05 + .15 * t ** .7), -.035 - .03 * math.sin(u * 7 + x * 9) * t - .02 * t, -.55 * t))
    o = mesh("baju", v, [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(n) for i in range(n)], kain("baju" + w, w, 1, .4), True)
    o.location = (x, y, z)
    o.modifiers.new("t", "SOLIDIFY").thickness = .006
    bola((x, y - .02, z + .01), .014, logam_())


def kipas(p, hadap):
    g = kosong("kipas", None, p)
    g.rotation_euler.z = math.radians(hadap)
    mp, mb = polos("plastik_kipas", "#EDEDE8", .4), polos("bilah", "#5FA9C9", .3)
    putar([(.13, 0), (.13, .02), (.03, .035), (.018, .05), (.018, .42), (0, .42)], mp, 32, induk=g)
    k = kosong("kepala_kipas", g, (0, 0, .48))
    putar([(.05, 0), (.055, .03), (.04, .12), (0, .125)], mp, 24, rot=(-math.pi / 2, 0, 0), induk=k)
    for r in (.17, .115, .06):
        pipa([(r * math.cos(a), -.07 if r < .16 else -.04, r * math.sin(a)) for a in [i * 2 * math.pi / 40 for i in range(41)]], .0025, mp, k, "ram", 6)
    for i in range(28):
        a = i * 2 * math.pi / 28
        pipa([(.03 * math.cos(a), -.075, .03 * math.sin(a)), (.12 * math.cos(a), -.068, .12 * math.sin(a)), (.17 * math.cos(a), -.04, .17 * math.sin(a))], .0016, mp, k, "jari", 5)
    for i in range(3):
        a = i * 2 * math.pi / 3
        o = bola((.075 * math.cos(a), -.035, .075 * math.sin(a)), (.075, .005, .045), mb, k, 16, 8, "bilah", (.35, -a, 0))
    return g


def galon(p):
    m = polos("galon", "#6FB6DC", .12, kilap=.8, variasi=.04)
    putar([(0, 0), (.12, 0), (.135, .02), (.135, .10), (.128, .115), (.135, .13), (.135, .22), (.128, .235), (.135, .25), (.125, .31), (.05, .36), (.035, .375), (.035, .41), (0, .41)], m, 36, p)
    putar([(.042, .405), (.042, .44), (.02, .47), (0, .47)], polos("pompa", "#F3F3EE", .35), 20, p)
    x, y, z = p
    pipa([(x, y, z + .46), (x, y - .02, z + .50), (x, y - .09, z + .50), (x, y - .10, z + .46)], .008, polos("pompa", "#F3F3EE", .35))


def kulkas(p, hadap=0.):
    g = kosong("kulkas", None, p)
    g.rotation_euler.z = math.radians(hadap)
    m = polos("kulkas", "#DCE6E6", .22, kilap=.6, variasi=.03)
    balok((0, 0, .36), (.46, .46, .70), m, .025, induk=g)
    balok((0, -.245, .36), (.455, .035, .69), m, .014, induk=g)
    balok((.18, -.272, .45), (.016, .020, .20), logam_(), .006, induk=g)
    for i, (x, z, w) in enumerate(((-.12, .56, "#E85D4A"), (-.05, .50, "#F2B632"), (-.13, .44, "#4F9F6E"))):
        bola((x, -.264, z), (.017, .006, .017), polos(f"magnet_kulkas{i}", w, .4), g, 12, 8)
    balok((-.02, -.2635, .60), (.09, .001, .07), polos("catatan", "#FFE98A", .8), 0, (0, .08, 0), g)
    return g


def meja_rendah(p, u=(.92, .56, .30)):
    m = kayu("meja_kos", "#9A6538", "#6B3F1E", (12, 1, 1), .4)
    x, y, z = p
    balok((x, y, z + u[2] - .015), (u[0], u[1], .03), kayu("meja_kos2", "#A56E3E", "#70441F", (1, 12, 12), .38), .008)
    for a in (-1, 1):
        for b in (-1, 1):
            balok((x + a * (u[0] / 2 - .05), y + b * (u[1] / 2 - .05), z + (u[2] - .03) / 2), (.045, .045, u[2] - .03), m, .005)
    return z + u[2]


def piring(p, r=.115, w="#F4F2EC"):
    return putar([(0, 0), (r * .5, 0), (r * .55, .004), (r * .95, .020), (r, .022), (r * .95, .024), (r * .55, .009), (0, .006)], polos("keramik" + w, w, .15, kilap=.7, variasi=.02), 40, p, nama="piring")


def kecap(p):
    """botol kecap polos, tanpa merek"""
    g = kosong("kecap", None, p)
    putar([(0, 0), (.030, 0), (.033, .004), (.033, .115), (.028, .135), (.013, .160), (.012, .185), (0, .185)], polos("kaca_kecap", "#1E0D07", .06, kilap=.9), 32, induk=g)
    putar([(.0338, .03), (.0338, .10)], polos("label_kecap", "#D9482B", .55), 32, induk=g)
    putar([(.0342, .055), (.0342, .075)], polos("label_kecap2", "#F2C84B", .55), 32, induk=g)
    putar([(.0145, .175), (.0145, .200), (.008, .206), (0, .206)], polos("tutup_kecap", "#C62F1E", .35), 24, induk=g)
    return g


def kamar(waktu="siang", kosong_=False):
    """kembalikan lampu-lampu utama (untuk timelapse) + 'jam'"""
    ct = cat_()
    balok((0, 0, -.03), (2 * LX, 2 * LY + 3, .06), ubin_(), 0)
    balok((0, LY + .05, TG / 2), (2 * LX + .2, .1, TG), ct, 0)
    balok((LX + .05, 0, TG / 2), (.1, 2 * LY + 3, TG), ct, 0)
    # dinding kiri berjendela
    jy, jz, jw, jh = .35, 1.45, .80, .85
    for p, u in (((-LX - .05, 0, (jz - jh / 2) / 2), (.1, 2 * LY + 3, jz - jh / 2)), ((-LX - .05, 0, (TG + jz + jh / 2) / 2), (.1, 2 * LY + 3, TG - jz - jh / 2)),
                 ((-LX - .05, (jy + jw / 2 + LY) / 2, jz), (.1, LY - jy - jw / 2, jh)), ((-LX - .05, (jy - jw / 2 - 3) / 2, jz), (.1, 3 + jy - jw / 2, jh))):
        balok(p, u, ct, 0)
    kj = kayu("kusen", "#E9E4D6", "#CFC7B4", (1, 1, 12), .45)
    for z in (-1, 1):
        balok((-LX, jy, jz + z * jh / 2), (.13, jw + .1, .05), kj, .006)
    for y in (-1, 0, 1):
        balok((-LX, jy + y * jw / 2, jz), (.13 if y else .05, .05 if y else .03, jh), kj, .006)
    for i in range(4):
        balok((-LX - .03, jy, jz - jh / 2 + (i + 1) * jh / 5), (.012, jw, .012), polos("teralis", "#4A4F52", .5, .6), .002)
    balok((0, 0, TG + .03), (2 * LX, 2 * LY + 3, .06), polos("plafon", "#ECE8DC", .9), 0)
    balok((0, LY - .012, .04), (2 * LX, .024, .08), polos("plint", "#7E8F74", .6), .004)
    balok((LX - .012, 0, .04), (.024, 2 * LY + 3, .08), polos("plint", "#7E8F74", .6), .004)
    # kasur + dua bantal
    kx, ky = .95, .72
    o = balok((kx, ky, .055), (1.25, 1.45, .11), kain("kasur", "#6E8FB8", .7, .4, None), .045)
    balok((kx, ky, .008), (1.32, 1.52, .012), kain("tikar", "#C9A05A", .5), .004)
    bantal((kx - .30, ky + .50, .165), (.10, 0, .05), "#F0E8D8", 1)
    bantal((kx + .30, ky + .50, .165), (.12, 0, -.07), "#F0E8D8", 5)
    kulkas((-LX + .30, LY - .28, 0), 0)
    galon((-LX + .73, LY - .19, 0))
    global JAM
    JAM = F.jam((-.25, LY - .03, 1.95), 11.8)
    for x, w in ((.55, "#F2F0EA"), (.86, "#3F6FA8"), (1.17, "#C8443A")):
        baju_gantung(x, 1.86, w, LY)
    balok((.86, LY - .012, 1.88), (.95, .02, .05), kayu("papan_gantung", "#8A5A33", "#5A3519", (1, 12, 12)), .004)
    kipas((-.32, LY - .24, 0), 12)
    # rak kecil di atas kulkas & dinding
    m = kayu("rak_kos", "#A97544", "#7A4E28", (1, 12, 12), .45)
    balok((-1.15, LY - .11, 1.36), (.85, .20, .022), m, .004)
    R = random.Random(4)
    x = -1.52
    for i in range(7):
        t, h = R.uniform(.022, .04), R.uniform(.16, .22)
        balok((x + t / 2, LY - .10, 1.371 + h / 2), (t, .14, h), polos(f"buku{i}", R.choice(["#C8443A", "#2F6E73", "#E2A93B", "#3E5C8A", "#7A4E8A", "#E9E2D2"]), .6), .002, (0, R.uniform(-.03, .03), 0))
        x += t + .003
    for i, (dx, w) in enumerate(((-1.10, "#E9B23C"), (-.98, "#5FA06B"), (-.86, "#D9D5CB"))):
        putar([(0, 0), (.036, 0), (.040, .09), (.037, .09), (.034, .005), (0, .005)], polos(f"gelas{i}", w, .25), 24, (dx, LY - .10, 1.371))
    # tanaman kecil di gelas
    for i in range(9):
        a = i * 2.4
        pipa([(-.86, LY - .10, 1.44), (-.86 + .03 * math.cos(a), LY - .10 + .03 * math.sin(a), 1.52), (-.86 + .09 * math.cos(a), LY - .10 + .07 * math.sin(a), 1.55 - .02 * (i % 3))], [.003, .009, .001], polos("daun_kecil", "#4E8F4A", .5, variasi=.25), nama="daun")
    # kabel rol & sandal & sapu
    balok((-.62, LY - .035, .30), (.12, .03, .07), polos("stopkontak", "#F1EFE8", .35), .008)
    pipa([(-.62, LY - .06, .29), (-.60, LY - .12, .10), (-.50, LY - .22, .012), (-.30, LY - .55, .010), (-.12, LY - .85, .012)], .0045, polos("kabel", "#22201E", .5), nama="kabel")
    pipa([(LX - .10, LY - .10, .25), (LX - .04, LY - .06, 1.35)], .011, kayu("gagang_sapu", "#C98F4C", "#9A6530", (12, 12, 1)), nama="sapu")
    sp = polos("ijuk", "#3A2A1C", .9)
    for i in range(46):
        a = R.uniform(-1, 1)
        pipa([(LX - .10, LY - .10, .27), (LX - .11 + a * .06, LY - .11 + R.uniform(-.02, .02), .14), (LX - .12 + a * .11, LY - .12 + R.uniform(-.03, .03), .005)], .003, sp, nama="ijuk", n=5)
    F.lampu_gantung((0, .2, TG), .45, 0, waktu != "siang")
    return cahaya(waktu)


def cahaya(w):
    wd = bpy.data.worlds.new("langit")
    sc_().world = wd
    wd.use_nodes = True
    b = wd.node_tree.nodes["Background"]
    warna, kuat = dict(siang=("#DDEBFF", 1.1), sore=("#FFB877", .8), malam=("#1C2B52", .30))[w]
    b.inputs[0].default_value, b.inputs[1].default_value = hexa(warna), kuat
    if w == "malam":
        return dict(dunia=b, bohlam=lampu("POINT", (0, .2, 1.95), 42, "#FFC07A", .06), jendela=lampu("AREA", (-1.7, .35, 1.5), 14, "#7FA6FF", .8, (0, .2, .5)),
                    isi=lampu("AREA", (.3, -2.6, 2.0), 16, "#FFD2A0", 1.8, (0, .3, .7)))
    else:
        s, a = dict(siang=("#FFF1D6", 4.2), sore=("#FF9A4A", 4.6))[w]
        l = lampu("SUN", (-4, -.6, 4), a, s, .02)
        l.rotation_euler = (Vector((.6, .25, .15)) - Vector((-LX, .35, 1.55))).to_track_quat("-Z", "Y").to_euler()
        return dict(dunia=b, sun=l, jendela=lampu("AREA", (-LX + .05, .35, 1.45), 26, s, .8, (0, .3, .6)),
                    isi=lampu("AREA", (.2, -2.6, 2.2), 58, "#FFEFD8", 1.8, (0, .3, .7)))      # isi lembut dari sisi kamera


def sc_():
    import dasar
    return dasar.sc
