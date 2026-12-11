"""MASALAHNYAAA… Ep 01 — daftar PLAT (gambar latar per shot) + lembar kontak sudut kamera.

Memakai fungsi set3d.py (tanpa menjalankan main()). Tokoh di lembar kontak = PENANDA posisi/ukuran;
di video final tokoh dirender terpisah berlatar tembus (lapisan Remotion), kecuali shot yang ditandai "dalam set".

  blender -b -t 4 -P blender/plat.py -- [kode ...] [--ukuran 540] [--sampel 24] [--tanpa-tokoh] [--out DIR]
Kode: lihat PLAT di bawah (mis. K01 G04). Tanpa kode = semua.
"""
import math
import os
import sys
import time

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, "set3d.py")).read().rsplit('\nif __name__ == "__main__":', 1)[0]
S = {"__name__": "set3d", "__file__": os.path.join(HERE, "set3d.py")}
exec(compile(src, "set3d.py", "exec"), S)
globals().update({k: v for k, v in S.items() if not k.startswith("__")})

TOKOH_ON = True


def tk(*a, **kw):
    if TOKOH_ON:
        return chibi(*a, **kw)


def atas_bawah():
    """Kamera tepat dari atas: langit-langit & lampu tidak terlihat kamera (cutaway)."""
    sembunyi("Plafon", "LampuPlafon")


RASIO = {}  # kode plat -> lebar/tinggi khusus (bawaan 9/16)


def kamera_atas(kode):
    """Top-down ORTOGRAFIS selebar kamar (3,5 x 3,8 m) -> tanpa pita di luar dinding.
    Gambar tidak 9:16; Remotion memperbesar & menggeser di dalamnya."""
    c = kamera((0.0, -0.05, 6.0), (0.0, -0.05, 0.0))
    c.rotation_euler = (0, 0, 0)
    c.data.type = "ORTHO"
    c.data.ortho_scale = 3.8
    RASIO[kode] = 3.5 / 3.8
    return c


# ---------------------------------------------------------------- KAMAR
def K01():  # 01A full dari pintu, Raka melangkahi baju
    kamar("berantakan"); cahaya_kamar()
    tk("raka", "jalan_a", "senyum", loc=(0.35, -0.95, 0), arah=200)
    kamera((0.95, -1.75, 1.25), (-0.3, 0.6, 0.45), lens=17)


def K02():  # 01A insert kursi penuh baju
    kamar("berantakan"); cahaya_kamar()
    kamera((-0.25, -0.75, 0.85), (-0.98, 0.18, 0.62), lens=32, fstop=4)


def K03():  # 01A kardus di bawah/sekitar kasur, sudut rendah
    kamar("berantakan"); cahaya_kamar()
    kamera((0.15, -0.35, 0.28), (1.0, 0.9, 0.18), lens=26)


def K04():  # 01A makro kabel (high angle, latar kabur)
    kamar("berantakan"); cahaya_kamar()
    kamera((0.32, -0.92, 0.5), (0.52, -0.42, 0.02), lens=50, fstop=2.0)


def K05():  # 02A close-up Raka "menemukan solusi" (latar berantakan kabur)
    kamar("berantakan"); cahaya_kamar()
    tk("raka", "berdiri", "yakin", loc=(0.15, -0.85, 0), arah=5)
    kamera((0.12, -1.72, 0.84), (0.15, -0.85, 0.82), lens=55, fstop=2.2, fokus=(0.15, -1.05, 0.84))


def K06():  # 02A low angle ke arah pintu: lemari baru datang, Raka menyambut
    kamar("berantakan"); cahaya_kamar()
    lemari("LemariBaru", (0.95, -1.42, 0), rot_z=math.radians(180))
    tk("raka", "sambut", "puas", loc=(0.45, -0.95, 0), arah=-30)
    kamera((-1.15, -0.25, 0.22), (0.75, -1.55, 1.05), lens=19)


def K07():  # 03A top-down berantakan (awal time-lapse)
    kamar("berantakan"); cahaya_kamar(); atas_bawah()
    kamera_atas("K07")


def K08():  # 03A top-down rapi (akhir time-lapse)
    kamar("rapi"); cahaya_kamar(); atas_bawah()
    tk("raka", "sambut", "puas", loc=(0.1, -0.25, 0), arah=0)
    kamera_atas("K08")


def _orbit_pose(t):
    """Orbit 3D sungguhan (03A): seperempat putaran mengitari tengah kamar rapi. t = 0..1."""
    a = math.radians(-42 + 84 * t)  # dari kanan-depan ke kiri-depan
    r = 1.55
    cx, cy = 0.0, 0.15
    return (cx + r * math.sin(-a) * -1, cy - r * math.cos(a), 1.35 - 0.15 * t), (cx - 0.15, cy + 0.6, 0.62)


def K09a():
    kamar("rapi"); cahaya_kamar()
    tk("raka", "sambut", "puas", loc=(0.15, -0.15, 0), arah=0)
    loc, tgt = _orbit_pose(0.0); kamera(loc, tgt, lens=20)


def K09b():
    kamar("rapi"); cahaya_kamar()
    tk("raka", "sambut", "puas", loc=(0.15, -0.15, 0), arah=0)
    loc, tgt = _orbit_pose(1.0); kamera(loc, tgt, lens=20)


def K10():  # 03A "kursi kembali menjalankan tugasnya" (DALAM SET: Raka duduk)
    kamar("rapi", kursi_arah=40); cahaya_kamar()
    chibi("raka", "duduk", "puas", loc=(-0.92, 0.15, 0.0), arah=40)
    kamera((0.75, -1.5, 0.95), (-0.52, 0.55, 0.75), lens=20)


def K11():  # 03A/04A close-up Raka puas, latar lemari tertutup kabur
    kamar("rapi"); cahaya_kamar()
    tk("raka", "berdiri", "puas", loc=(0.0, -0.3, 0), arah=-8)
    kamera((0.08, -1.2, 0.86), (0.0, -0.3, 0.82), lens=55, fstop=2.2, fokus=(0.0, -0.5, 0.84))


def K12():  # 04A OTS dari belakang Raka membuka lemari penuh
    kamar("penuh"); cahaya_kamar()
    tk("raka", "buka", "kaget", loc=(-0.15, 0.55, 0), arah=185)
    kamera((0.35, -0.55, 1.05), (-0.3, 1.35, 0.9), lens=26, fstop=4, fokus=(-0.25, 1.25, 0.9))


def K13():  # 04A crash zoom reaksi Raka (kaget), lemari penuh di belakang
    kamar("penuh"); cahaya_kamar()
    for i, (x, y) in enumerate(((-0.55, 0.85), (0.1, 0.95), (-0.25, 0.7))):
        kardus(f"Jatuh{i}", (0.22, 0.18, 0.16), (x, y, 0), 0.4 * i)
    tk("raka", "berdiri", "kaget", loc=(-0.2, 0.35, 0), arah=0)
    kamera((-0.12, -0.55, 0.86), (-0.2, 0.35, 0.82), lens=45, fstop=2.4, fokus=(-0.2, 0.15, 0.84))


def K14():  # 05A side tracking: tempat sampah → lemari (plat lebar untuk geser)
    kamar("penuh"); cahaya_kamar()
    tempat_sampah("TempatSampah", (-1.05, 1.45, 0))
    tk("raka", "pegang_kardus", "datar", loc=(-0.7, 0.95, 0), arah=120)
    kamera((-0.3, -0.75, 0.8), (-0.4, 1.3, 0.62), lens=24)


def K15():  # 05A/05B insert rak lemari (celah kosong), rack focus
    kamar("penuh"); cahaya_kamar()
    kamera((-0.15, 0.55, 0.98), (-0.3, 1.35, 0.85), lens=35, fstop=2.4, fokus=(-0.3, 1.3, 0.85))


def K16():  # 05B fantasi pahlawan: low angle Raka (latar diganti grafis di Remotion; plat = tokoh saja)
    cahaya_kamar()
    tk("raka", "pahlawan", "yakin", loc=(0, 0, 0), arah=15)
    kamera((0.25, -1.25, 0.22), (0, 0, 0.75), lens=24)


def K17():  # 06A dolly out: rak → seluruh lemari penuh (frontal)
    kamar("penuh"); cahaya_kamar()
    tk("raka", "pegang_kardus", "datar", loc=(0.35, 0.6, 0), arah=-140)
    kamera((-0.25, -1.1, 1.0), (-0.25, 1.4, 0.85), lens=22)


def K18():  # 06B wide dua lemari
    kamar("dua_lemari"); cahaya_kamar()
    _lorong_sempit()
    kamera((0.95, -1.75, 1.3), (-0.55, 0.3, 0.65), lens=17)


def _lorong_sempit():
    """Tumpukan kardus di samping kasur → lorong sempit antara lemari kedua dan kardus."""
    for i in range(5):
        y = -1.0 + i * 0.36
        h = 0
        for k in range(3 if i % 2 else 2):
            kardus(f"Dinding{i}{k}", (0.42, 0.34, 0.3), (-0.12, y, h), 0.05 * ((i + k) % 3 - 1))
            h += 0.3


def K19():  # 06B side tracking di lorong sempit
    kamar("dua_lemari"); cahaya_kamar()
    _lorong_sempit()
    tk("raka", "samping", "bingung", loc=(-0.72, -0.4, 0), arah=90)
    kamera((-0.7, -1.8, 0.85), (-0.7, 0.6, 0.7), lens=26)


def K20():  # 06B crane up → bird's eye wilayah kekuasaan
    kamar("dua_lemari"); cahaya_kamar(); atas_bawah()
    _lorong_sempit()
    tk("raka", "samping", "bingung", loc=(-0.72, -0.4, 0), arah=90)
    kamera_atas("K20")


def K21():  # 07A miniatur kamar (diorama, tanpa plafon & dinding depan)
    kamar("dua_lemari"); cahaya_kamar()
    _lorong_sempit()
    sembunyi("Plafon", "LampuPlafon", "DindingDepan", "KusenPintu", "DindingKanan", "LisKanan")
    kamera((4.2, -5.6, 6.0), (0.0, 0.1, 0.4), lens=30, fstop=1.2, fokus=(0.0, 0.1, 0.4))


def K22():  # 07A → 08A match cut: pintu lemari tertutup, gagang di tengah
    kamar("rapi"); cahaya_kamar()
    kamera((-0.25, 0.25, 0.93), (-0.25, 1.3, 0.93), lens=30)


# ---------------------------------------------------------------- GUDANG
def G01():  # 08A pintu gudang dari luar (komposisi = K22), tertutup
    gudang("baru", pintu_buka=0.0); cahaya_gudang(); _cahaya_luar()
    kamera((0.0, -6.2, 1.36), (0.0, -2.8, 1.36), lens=30)


def G02():  # 08A pintu terbuka, pemilik masuk (back tracking)
    gudang("baru", pintu_buka=1.0); cahaya_gudang(); _cahaya_luar()
    tk("pemilik", "jalan_a", "senyum", loc=(0.15, -2.0, 0), arah=175)
    kamera((0.0, -5.0, 1.25), (0.0, 0.5, 1.0), lens=24)


def _cahaya_luar():
    bpy.ops.object.light_add(type="SUN", location=(2, -8, 6))
    s = bpy.context.active_object
    s.data.energy = 2.2
    s.data.color = lin("#FFE9C9")[:3]
    s.rotation_euler = (math.radians(55), 0, math.radians(-20))
    bpy.context.scene.world.node_tree.nodes["Background"].inputs[0].default_value = lin("#CFE2EA")
    bpy.context.scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.6


def G03():  # 08A gudang lama penuh (sempit), pemilik terjepit
    gudang("penuh"); cahaya_gudang()
    tk("pemilik", "berdiri", "bingung", loc=(0.0, -0.9, 0), arah=0)
    kamera((0.2, -1.95, 1.0), (0.0, 0.2, 0.8), lens=22)


def G04():  # 08A gudang baru luas, pemilik optimis (pan rak)
    gudang("baru"); cahaya_gudang()
    tk("pemilik", "sambut", "puas", loc=(0.0, -1.2, 0), arah=0)
    kamera((0.35, -2.55, 1.2), (0, 2.5, 1.1), lens=18)


P_POS, S_POS = (-0.35, 0.2), (0.3, 0.6)  # garis 180°: semua kamera percakapan di sisi selatan (−y)


def G05():  # 08B OTS dari bahu pemilik → sales menawarkan kardus
    gudang("baru"); cahaya_gudang()
    chibi("pemilik", "berdiri", "senyum", loc=(*P_POS, 0), arah=122)
    chibi("sales", "tawar", "senyum", loc=(*S_POS, 0), arah=-58)
    kamera((-0.69, -0.3, 0.98), (S_POS[0], S_POS[1], 0.82), lens=35, fstop=2.8, fokus=(S_POS[0], S_POS[1], 0.82))


def G06():  # 08B reverse OTS dari bahu sales → pemilik mengangguk (sisi garis sama)
    gudang("baru"); cahaya_gudang()
    chibi("pemilik", "angguk", "puas", loc=(*P_POS, 0), arah=122)
    chibi("sales", "tawar", "senyum", loc=(*S_POS, 0), arah=-58)
    kamera((0.9, 0.68, 0.98), (P_POS[0], P_POS[1], 0.84), lens=35, fstop=2.8, fokus=(P_POS[0], P_POS[1], 0.84))


def G07():  # 08B insert kardus penawaran (label diskon dari Remotion, tanpa angka)
    gudang("baru"); cahaya_gudang()
    chibi("sales", "tawar", "senyum", loc=(*S_POS, 0), arah=-58)
    kamera((-0.15, 0.05, 0.72), (0.05, 0.42, 0.6), lens=40, fstop=2.4, fokus=(0.08, 0.42, 0.6))


def G08():  # 08B kardus masuk rak (tracking)
    gudang("terisi"); cahaya_gudang()
    kamera((0.3, -0.3, 1.05), (1.6, 0.85, 0.95), lens=28)


def G09():  # 09A crane down: gudang penuh, high angle
    gudang("penuh"); cahaya_gudang()
    tk("pemilik", "berdiri", "kaget", loc=(0.0, -0.9, 0), arah=0)
    kamera((0.0, -2.4, 3.05), (0.0, 1.1, 0.25), lens=19)


def G10():  # 09A makro kardus (→ simbol rupiah terkunci di Remotion)
    gudang("penuh"); cahaya_gudang()
    kamera((1.05, -0.9, 0.85), (1.75, -0.6, 0.75), lens=40, fstop=2.0)


def G11():  # 09B pemilik memandang rak, lorong (rack focus)
    gudang("penuh"); cahaya_gudang()
    tk("pemilik", "renung", "renung", loc=(0.2, 0.2, 0), arah=110)
    kamera((-0.55, -1.15, 0.98), (0.1, 1.1, 0.85), lens=32, fstop=3.2, fokus=(0.2, 0.2, 0.85))


def G12():  # 10A close-up pemilik reflektif → fade ke hitam
    gudang("penuh"); cahaya_gudang()
    tk("pemilik", "berdiri", "renung", loc=(0.0, 0.0, 0), arah=-5)
    kamera((0.05, -0.9, 0.9), (0.0, 0.0, 0.86), lens=55, fstop=2.2, fokus=(0.0, -0.2, 0.88))


PLAT = {
    "K01": ("01A · Full dari pintu · eye", K01), "K02": ("01A · Insert kursi · eye", K02),
    "K03": ("01A · Kardus kolong · low", K03), "K04": ("01A · Makro kabel · high", K04),
    "K05": ("02A · CU Raka · eye", K05), "K06": ("02A · Lemari datang · low", K06),
    "K07": ("03A · Top-down awal", K07), "K08": ("03A · Top-down rapi", K08),
    "K09a": ("03A · ORBIT 3D awal", K09a), "K09b": ("03A · ORBIT 3D akhir", K09b),
    "K10": ("03A · Medium duduk · eye", K10), "K11": ("03A/04A · CU puas", K11),
    "K12": ("04A · OTS buka lemari", K12), "K13": ("04A · CU kaget", K13),
    "K14": ("05A · Samping sampah→lemari", K14), "K15": ("05A/B · Insert rak", K15),
    "K16": ("05B · Pahlawan · low", K16), "K17": ("06A · Dolly out lemari", K17),
    "K18": ("06B · Wide dua lemari", K18), "K19": ("06B · Lorong sempit", K19),
    "K20": ("06B · Bird's eye", K20), "K21": ("07A · Miniatur", K21),
    "K22": ("07A→08A · Pintu lemari (match)", K22),
    "G01": ("08A · Pintu gudang (match)", G01), "G02": ("08A · Pintu terbuka", G02),
    "G03": ("08A · Gudang lama penuh", G03), "G04": ("08A · Gudang baru luas", G04),
    "G05": ("08B · OTS pemilik→sales", G05), "G06": ("08B · OTS sales→pemilik", G06),
    "G07": ("08B · Insert kardus", G07), "G08": ("08B · Kardus ke rak", G08),
    "G09": ("09A · Gudang penuh · high", G09), "G10": ("09A · Makro kardus", G10),
    "G11": ("09B · Pemilik & lorong", G11), "G12": ("10A · CU pemilik", G12),
}


def main():
    global TOKOH_ON
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    ukuran, sampel, kode, out = 540, 24, [], os.path.normpath(os.path.join(HERE, "..", "out", "kontak"))
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--ukuran": ukuran = int(argv[i + 1]); i += 2
        elif a == "--sampel": sampel = int(argv[i + 1]); i += 2
        elif a == "--out": out = argv[i + 1]; i += 2
        elif a == "--tanpa-tokoh": TOKOH_ON = False; i += 1
        else: kode.append(a); i += 1
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "label.txt"), "a") as lab:
        for k in kode or list(PLAT):
            judul, fn = PLAT[k]
            sc = reset(k == "K16")
            S["_MAT"].clear()
            fn()
            sc = bpy.context.scene
            tinggi = int(ukuran * 16 / 9)
            lebar = int(tinggi * RASIO[k]) if k in RASIO else ukuran
            sc.render.resolution_x, sc.render.resolution_y = lebar, tinggi
            sc.cycles.samples = sampel
            sc.render.filepath = os.path.join(out, k + ".png")
            t0 = time.time()
            bpy.ops.render.render(write_still=True)
            print(f"SELESAI {k} {time.time() - t0:.1f} dtk")
            lab.write(f"{k}\t{judul}\n")


if __name__ == "__main__":
    main()
