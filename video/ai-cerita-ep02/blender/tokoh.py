"""Tiga tokoh chibi 3D (fiktif) untuk Ep02 "Operasi Kabur dari Mas Dewo".

- lyra(): maskot hijau-putih, kepala besar, headphone, wajah sarkas.
- kode(): robot krem-oranye, wajah = layar digital (ekspresi menyala).
- dewo(): "Mas Dewo" versi kartun fiktif (bukan wajah asli): hoodie hitam aksen hijau, senyum licik.

Setiap fungsi mengembalikan rig: {akar, dada, kepala, mulut: {tutup, buka, lebar}, mata: [...], lengan: {-1, 1}, ...}
Depan tokoh = -Y, atas = +Z. Tinggi ±1,4 (kepala ±45% tinggi badan).
"""
import math

import bpy
from mathutils import Vector

from dasar import bola, garis, kotak, mat, tabung

RIG = {}


def _poros(nama, loc):
    o = bpy.data.objects.new(nama, None)
    o.location = loc
    o.empty_display_size = 0.1
    bpy.context.collection.objects.link(o)
    return o


def _anak(o, p):
    bpy.context.view_layer.update()
    o.parent = p
    o.matrix_parent_inverse = p.matrix_world.inverted()


def _di_elips(c, ax, yaw, pitch, k=1.0):
    """Titik di permukaan elipsoid (pusat c, jari-jari ax): yaw + = kanan tokoh (+X), pitch + = atas."""
    a, b = math.radians(yaw), math.radians(pitch)
    d = Vector((math.sin(a) * math.cos(b), -math.cos(a) * math.cos(b), math.sin(b)))
    p = Vector((d.x * ax[0], d.y * ax[1], d.z * ax[2])) * k
    n = Vector((d.x / ax[0], d.y / ax[1], d.z / ax[2])).normalized()
    return Vector(c) + p, n


def _tempel(nama, c, ax, yaw, pitch, skala, m, k=1.0, lvl=1, putar=0.0):
    pos, n = _di_elips(c, ax, yaw, pitch, k)
    o = bola(nama, tuple(pos), skala, m, lvl=lvl)
    q = n.to_track_quat("-Y", "Z")
    o.rotation_euler = q.to_euler()
    o.rotation_euler.rotate_axis("Y", math.radians(putar))
    return o


def _kurva_wajah(nama, c, ax, titik, r, m, k=1.015):
    """titik = [(yaw, pitch), ...] di permukaan kepala → garis lengkung (mulut/alis)."""
    pts = [tuple(_di_elips(c, ax, y, p, k)[0]) for y, p in titik]
    return garis(nama, pts, r, m)


def _lengan(nama, bahu, siku, tangan, r, m_lengan, m_tangan, rt):
    lg = garis(nama, [bahu, siku, tangan], r, m_lengan)
    tg = bola("Tangan" + nama, tangan, (rt, rt, rt), m_tangan)
    return lg, tg


def _rakit(nama, akar, dada, kepala, bagian_badan, bagian_kepala):
    for o in bagian_kepala:
        _anak(o, kepala)
    _anak(kepala, dada)
    for o in bagian_badan:
        _anak(o, dada)
    _anak(dada, akar)


def _mulut_varian(c, ax, nama, m_dalam, m_bibir, lebar, tinggi, yaw0=0.0, pitch0=-28.0, senyum=0.4, miring=0.0):
    """Tiga varian mulut (tutup/buka/lebar) di tempat sama; lip sync = menyalakan salah satunya."""
    var = {}
    # tutup: garis senyum (miring = senyum licik/sarkas, satu ujung naik)
    pts = []
    for i in range(5):
        u = (i / 4) * 2 - 1
        pts.append((yaw0 + u * lebar, pitch0 + senyum * 4 * (u * u) - senyum * 2 + miring * u * 3))
    var["tutup"] = _kurva_wajah(nama + "Tutup", c, ax, pts, 0.012, m_bibir)
    for jenis, h in (("buka", tinggi), ("lebar", tinggi * 1.8)):
        o = _tempel(nama + jenis.capitalize(), c, ax, yaw0, pitch0 - 1, (lebar * 0.012 * (0.85 if jenis == "buka" else 1.0), 0.02, h), m_dalam, k=0.985)
        var[jenis] = o
    return var


# ------------------------------------------------------------------------ LYRA
def lyra(x=0.0, y=0.0, putar=0.0):
    putih = mat("LyraPutih", (0.93, 0.95, 0.94, 1), rough=0.32, coat=0.4, sss=0.05)
    hijau = mat("LyraHijau", (0.06, 0.62, 0.38, 1), rough=0.35, coat=0.35)
    hijau_tua = mat("LyraHijauTua", (0.02, 0.27, 0.17, 1), rough=0.4, coat=0.3)
    mint = mat("LyraMint", (0.55, 1.0, 0.8, 1), emis=(0.35, 1.0, 0.7, 1), estr=2.5)
    hitam = mat("LyraMata", (0.012, 0.02, 0.025, 1), rough=0.08, coat=0.8)
    kilau = mat("LyraKilau", (1, 1, 1, 1), emis=(1, 1, 1, 1), estr=6)
    pipi = mat("LyraPipi", (1.0, 0.45, 0.5, 1), rough=0.6, coat=0.0)
    dalam = mat("LyraMulut", (0.35, 0.03, 0.06, 1), rough=0.5, coat=0.0)
    bibir = mat("LyraBibir", (0.08, 0.05, 0.05, 1), rough=0.5, coat=0.0)

    akar = _poros("LyraAkar", (0, 0, 0))
    dada = _poros("LyraDada", (0, 0, 0.12))
    kep = _poros("LyraKepala", (0, 0, 0.66))
    badan, kepala = [], []
    # kaki & sepatu
    kaki = {}
    for sx in (-1, 1):
        kaki[sx] = [bola(f"LyraSepatu{sx}", (0.12 * sx, -0.03, 0.06), (0.1, 0.13, 0.065), hijau_tua),
                    tabung(f"LyraKaki{sx}", (0.11 * sx, 0, 0.08), (0.1 * sx, 0, 0.22), 0.055, putih)]
    for v in kaki.values():
        badan += v
    # badan: hoodie hijau + perut putih
    badan.append(bola("LyraBadan", (0, 0, 0.38), (0.24, 0.2, 0.25), hijau, lvl=2))
    badan.append(bola("LyraPerut", (0, -0.12, 0.35), (0.15, 0.09, 0.15), putih))
    badan.append(garis("LyraKerah", [(-0.12, -0.12, 0.58), (0, -0.17, 0.55), (0.12, -0.12, 0.58)], 0.025, putih))
    lengan = {}
    for sx in (-1, 1):
        lg, tg = _lengan(f"Lyra{sx}", (0.2 * sx, 0, 0.53), (0.3 * sx, -0.03, 0.42), (0.34 * sx, -0.05, 0.3), 0.055, hijau, putih, 0.065)
        badan += [lg, tg]
        lengan[sx] = (lg, tg)
    # kepala
    c, ax = (0, 0, 1.05), (0.5, 0.45, 0.44)
    kepala.append(bola("LyraKepalaBola", c, ax, putih, lvl=2))
    rambut = bola("LyraRambut", (0, 0.07, 1.15), (0.53, 0.47, 0.41), hijau, lvl=2)
    kepala.append(rambut)
    for i, (yw, pt, s) in enumerate(((-30, 30, 0.2), (-8, 34, 0.22), (14, 33, 0.21), (34, 27, 0.18))):
        kepala.append(_tempel(f"LyraPoni{i}", c, ax, yw, pt, (s, 0.09, 0.13), hijau, k=0.98, putar=-yw * 0.6))
    # kuncir kecil belakang
    kepala.append(bola("LyraKuncir", (0.0, 0.43, 1.0), (0.16, 0.14, 0.2), hijau))
    # mata besar + kilau (sarkas: kelopak sedikit turun)
    mata, kilap, kelopak = [], [], []
    for sx in (-1, 1):
        e = _tempel(f"LyraMata{sx}", c, ax, 21 * sx, -6, (0.085, 0.04, 0.11), hitam, k=0.99)
        mata.append(e)
        k1 = _tempel(f"LyraKilau{sx}", c, ax, 21 * sx - 4, 0, (0.024, 0.012, 0.03), kilau, k=1.075)
        k2 = _tempel(f"LyraKilauB{sx}", c, ax, 21 * sx + 3, -12, (0.012, 0.008, 0.014), kilau, k=1.075)
        kilap += [k1, k2]
        kel = _tempel(f"LyraKelopak{sx}", c, ax, 21 * sx, 3, (0.1, 0.045, 0.055), putih, k=1.0)
        kelopak.append(kel)
        kepala += [e, k1, k2, kel]
        kepala.append(_tempel(f"LyraPipi{sx}", c, ax, 34 * sx, -20, (0.06, 0.015, 0.035), pipi, k=1.0))
    # alis: kiri naik (sarkas)
    kepala.append(_kurva_wajah("LyraAlisKi", c, ax, [(-31, 14), (-21, 19), (-11, 17)], 0.014, hijau_tua))
    kepala.append(_kurva_wajah("LyraAlisKa", c, ax, [(11, 13), (21, 14), (31, 12)], 0.014, hijau_tua))
    mulut = _mulut_varian(c, ax, "LyraMulut", dalam, bibir, 8, 0.035, pitch0=-27, senyum=0.5, miring=0.6)
    kepala += list(mulut.values())
    # headphone
    band = garis("LyraBando", [(-0.5, 0.06, 1.08), (-0.42, 0.05, 1.45), (0, 0.05, 1.6), (0.42, 0.05, 1.45), (0.5, 0.06, 1.08)], 0.035, putih)
    kepala.append(band)
    for sx in (-1, 1):
        cup = tabung(f"LyraCup{sx}", (0.47 * sx, 0.05, 1.03), (0.6 * sx, 0.05, 1.03), 0.16, hijau_tua, lvl=1)
        tutup = tabung(f"LyraCupTutup{sx}", (0.59 * sx, 0.05, 1.03), (0.63 * sx, 0.05, 1.03), 0.12, putih, lvl=1)
        cincin = tabung(f"LyraCupCahaya{sx}", (0.6 * sx, 0.05, 1.03), (0.635 * sx, 0.05, 1.03), 0.07, mint, lvl=1)
        kepala += [cup, tutup, cincin]
    _rakit("Lyra", akar, dada, kep, badan, kepala)
    akar.location = (x, y, 0)
    akar.rotation_euler = (0, 0, math.radians(putar))
    r = {"akar": akar, "dada": dada, "kepala": kep, "mulut": mulut, "mata": mata, "kilap": kilap, "kelopak": kelopak, "lengan": lengan, "kaki": kaki, "kepala_c": c}
    RIG["lyra"] = r
    return r


# ------------------------------------------------------------------------ KODE (robot)
def kode(x=0.0, y=0.0, putar=0.0, wajah2d=False):
    """wajah2d = layar kosong (wajah digambar Remotion mengikuti titik sudut layar)."""
    krem = mat("KodeKrem", (0.95, 0.88, 0.74, 1), rough=0.3, coat=0.5)
    oranye = mat("KodeOranye", (1.0, 0.42, 0.08, 1), rough=0.3, coat=0.5)
    abu = mat("KodeAbu", (0.45, 0.43, 0.42, 1), rough=0.35, metal=0.4)
    layar = mat("KodeLayar", (0.01, 0.012, 0.016, 1), rough=0.05, coat=1.0)
    nyala = mat("KodeNyala", (1.0, 0.6, 0.2, 1), emis=(1.0, 0.55, 0.12, 1), estr=9)

    akar = _poros("KodeAkar", (0, 0, 0))
    dada = _poros("KodeDada", (0, 0, 0.1))
    kep = _poros("KodeKepala", (0, 0, 0.66))
    badan, kepala = [], []
    kaki = {}
    for sx in (-1, 1):
        kaki[sx] = [kotak(f"KodeKaki{sx}", (0.12 * sx, -0.03, 0.06), (0.15, 0.22, 0.1), oranye, bevel=0.04, lvl=1),
                    tabung(f"KodeTungkai{sx}", (0.12 * sx, 0, 0.1), (0.12 * sx, 0, 0.24), 0.045, abu)]
        badan += kaki[sx]
    badan.append(kotak("KodeBadan", (0, 0, 0.42), (0.46, 0.36, 0.38), krem, bevel=0.1, lvl=2))
    badan.append(kotak("KodePanel", (0, -0.17, 0.43), (0.24, 0.04, 0.18), oranye, bevel=0.03, lvl=1))
    for i, sx in enumerate((-0.06, 0, 0.06)):
        badan.append(bola(f"KodeTombol{i}", (sx, -0.2, 0.45), (0.022, 0.015, 0.022), nyala if i == 1 else krem))
    lengan = {}
    for sx in (-1, 1):
        lg, tg = _lengan(f"Kode{sx}", (0.22 * sx, 0, 0.52), (0.32 * sx, -0.02, 0.42), (0.35 * sx, -0.04, 0.3), 0.04, abu, oranye, 0.07)
        badan += [lg, tg]
        lengan[sx] = (lg, tg)
    badan.append(tabung("KodeLeher", (0, 0, 0.58), (0, 0, 0.7), 0.07, abu))
    # kepala = TV bulat
    c = (0, 0, 1.0)
    kepala.append(kotak("KodeKepalaKotak", c, (0.86, 0.66, 0.66), krem, bevel=0.16, lvl=2))
    layar_o = kotak("KodeLayarKotak", (0, -0.3, 1.0), (0.68, 0.08, 0.5), layar, bevel=0.1, lvl=2)
    kepala.append(layar_o)
    for sx in (-1, 1):
        kepala.append(tabung(f"KodeTelinga{sx}", (0.42 * sx, 0, 1.0), (0.5 * sx, 0, 1.0), 0.1, oranye))
    kepala.append(tabung("KodeAntena", (0, 0, 1.32), (0.03, 0, 1.52), 0.018, abu))
    kepala.append(bola("KodeAntenaBola", (0.035, 0, 1.56), (0.05, 0.05, 0.05), oranye))
    # wajah layar (menyala) — di depan layar (y = -0.345)
    yf = -0.35
    mata = []
    for sx in (-1, 1):
        e = kotak(f"KodeMata{sx}", (0.14 * sx, yf, 1.05), (0.07, 0.01, 0.14), nyala, bevel=0.03, lvl=1)
        mata.append(e)
        kepala.append(e)
    mulut = {}
    mulut["tutup"] = garis("KodeMulutTutup", [(-0.09, yf, 0.9), (0, yf, 0.86), (0.09, yf, 0.9)], 0.012, nyala)
    mulut["buka"] = kotak("KodeMulutBuka", (0, yf, 0.88), (0.12, 0.01, 0.05), nyala, bevel=0.02, lvl=1)
    mulut["lebar"] = kotak("KodeMulutLebar", (0, yf, 0.875), (0.15, 0.01, 0.09), nyala, bevel=0.03, lvl=1)
    kepala += list(mulut.values())
    if wajah2d:
        for o in mata + list(mulut.values()):
            o.hide_render = True
    # empat sudut muka layar (untuk wajah 2D): kiri-atas, kanan-atas, kanan-bawah, kiri-bawah
    sudut = []
    for i, (sx, sz) in enumerate(((-1, 1), (1, 1), (1, -1), (-1, -1))):
        e = _poros(f"KodeSudut{i}", (0.3 * sx, yf, 1.0 + 0.215 * sz))
        sudut.append(e)
        kepala.append(e)
    _rakit("Kode", akar, dada, kep, badan, kepala)
    akar.location = (x, y, 0)
    akar.rotation_euler = (0, 0, math.radians(putar))
    r = {"akar": akar, "dada": dada, "kepala": kep, "mulut": mulut, "mata": [], "kilap": [], "kelopak": [], "lengan": lengan, "kaki": kaki, "sudut": sudut}
    RIG["kode"] = r
    return r


# ------------------------------------------------------------------------ MAS DEWO (kartun fiktif)
def dewo(x=0.0, y=0.0, putar=0.0, siluet=False):
    """siluet=True: penjahat bayangan hitam; mata, alis, senyum & aksen hoodie menyala hijau."""
    if siluet:
        gelap = mat("DewoSiluet", (0.004, 0.004, 0.006, 1), rough=0.85, coat=0.0)
        bsdf = gelap.node_tree.nodes["Principled BSDF"]
        for k in ("Specular IOR Level", "Specular"):
            if k in bsdf.inputs:
                bsdf.inputs[k].default_value = 0.12
                break
        nyala = mat("DewoNyala", (0.05, 0.9, 0.3, 1), rough=0.3, coat=0.0, emis=(0.02, 1.0, 0.12, 1), estr=2.2)
        kulit = hoodie = celana = putih = rambut_m = gelap
        hitam = dalam = bibir = alis_m = nyala
        kilau = nyala
        hijau = mat("DewoHijau", (0.05, 0.8, 0.3, 1), rough=0.3, coat=0.0, emis=(0.02, 0.95, 0.12, 1), estr=1.4)
    else:
        kulit = mat("DewoKulit", (0.72, 0.47, 0.32, 1), rough=0.45, coat=0.2, sss=0.08)
        hoodie = mat("DewoHoodie", (0.035, 0.038, 0.042, 1), rough=0.55, coat=0.1)
        hijau = mat("DewoHijau", (0.1, 0.85, 0.45, 1), rough=0.3, emis=(0.1, 0.9, 0.45, 1), estr=0.6)
        celana = mat("DewoCelana", (0.09, 0.1, 0.12, 1), rough=0.6, coat=0.0)
        putih = mat("DewoPutih", (0.92, 0.92, 0.9, 1), rough=0.4)
        rambut_m = alis_m = mat("DewoRambut", (0.03, 0.025, 0.025, 1), rough=0.45, coat=0.3)
        hitam = mat("DewoMata", (0.015, 0.012, 0.012, 1), rough=0.08, coat=0.8)
        kilau = mat("DewoKilau", (1, 1, 1, 1), emis=(1, 1, 1, 1), estr=5)
        dalam = mat("DewoMulut", (0.3, 0.04, 0.05, 1), rough=0.5, coat=0.0)
        bibir = mat("DewoBibir", (0.22, 0.08, 0.06, 1), rough=0.5, coat=0.0)

    akar = _poros("DewoAkar", (0, 0, 0))
    dada = _poros("DewoDada", (0, 0, 0.12))
    kep = _poros("DewoKepala", (0, 0, 0.7))
    badan, kepala = [], []
    kaki = {}
    for sx in (-1, 1):
        kaki[sx] = [bola(f"DewoSepatu{sx}", (0.12 * sx, -0.03, 0.06), (0.1, 0.14, 0.065), putih),
                    bola(f"DewoSol{sx}", (0.12 * sx, -0.03, 0.03), (0.105, 0.145, 0.03), hijau),
                    tabung(f"DewoKaki{sx}", (0.11 * sx, 0, 0.08), (0.1 * sx, 0, 0.24), 0.07, celana)]
        badan += kaki[sx]
    badan.append(bola("DewoBadan", (0, 0, 0.42), (0.27, 0.22, 0.28), hoodie, lvl=2))
    badan.append(bola("DewoTudung", (0, 0.14, 0.62), (0.24, 0.12, 0.1), hoodie, lvl=2))
    badan.append(kotak("DewoSaku", (0, -0.2, 0.33), (0.26, 0.04, 0.1), hoodie, bevel=0.03, lvl=1))
    badan.append(garis("DewoSakuGaris", [(-0.13, -0.225, 0.38), (0, -0.23, 0.385), (0.13, -0.225, 0.38)], 0.008, hijau))
    for sx in (-1, 1):  # tali hoodie hijau
        badan.append(garis(f"DewoTali{sx}", [(0.05 * sx, -0.19, 0.6), (0.06 * sx, -0.22, 0.52), (0.055 * sx, -0.225, 0.44)], 0.01, hijau))
        badan.append(bola(f"DewoTaliUjung{sx}", (0.055 * sx, -0.226, 0.43), (0.015, 0.015, 0.025), hijau))
    badan.append(garis("DewoKerah", [(-0.15, -0.1, 0.63), (0, -0.18, 0.6), (0.15, -0.1, 0.63)], 0.022, hijau))
    lengan = {}
    for sx in (-1, 1):
        lg, tg = _lengan(f"Dewo{sx}", (0.22 * sx, 0, 0.56), (0.32 * sx, -0.03, 0.45), (0.33 * sx, -0.06, 0.32), 0.065, hoodie, kulit, 0.06)
        badan += [lg, tg]
        lengan[sx] = (lg, tg)
    c, ax = (0, 0, 1.06), (0.44, 0.41, 0.44)
    kepala.append(bola("DewoKepalaBola", c, ax, kulit, lvl=2))
    for sx in (-1, 1):
        kepala.append(_tempel(f"DewoTelinga{sx}", c, ax, 88 * sx, -4, (0.06, 0.04, 0.09), kulit, k=0.98))
    # rambut hitam: tudung belakang + jambul depan
    kepala.append(bola("DewoRambut", (0, 0.06, 1.17), (0.465, 0.43, 0.38), rambut_m, lvl=2))
    for i, (yw, pt, s, rot) in enumerate(((-28, 32, 0.17, 20), (-6, 38, 0.2, 0), (16, 37, 0.19, -15), (34, 28, 0.15, -30))):
        kepala.append(_tempel(f"DewoJambul{i}", c, ax, yw, pt, (s, 0.1, 0.12), rambut_m, k=0.99, putar=rot))
    kepala.append(bola("DewoJambulAtas", (0.04, -0.12, 1.47), (0.18, 0.14, 0.09), rambut_m))
    # mata licik: setengah tertutup kelopak kulit
    mata, kilap, kelopak = [], [], []
    for sx in (-1, 1):
        if siluet:  # celah mata sipit miring (ujung dalam turun) = wajah jahat
            e = _tempel(f"DewoMata{sx}", c, ax, 19 * sx, -3, (0.085, 0.03, 0.03), hitam, k=0.995, putar=-18 * sx)
        else:
            e = _tempel(f"DewoMata{sx}", c, ax, 20 * sx, -5, (0.07, 0.035, 0.085), hitam, k=0.99)
        k1 = _tempel(f"DewoKilau{sx}", c, ax, 20 * sx - 3, -6, (0.018, 0.01, 0.018), kilau, k=1.075)
        kel = _tempel(f"DewoKelopak{sx}", c, ax, 20 * sx, 2.5, (0.085, 0.045, 0.06), kulit, k=1.0, putar=-8 * sx)
        if siluet:
            k1.hide_render = kel.hide_render = True
        mata.append(e)
        kelopak.append(kel)
        kilap.append(k1)
        kepala += [e, k1, kel]
    # alis tebal: kiri turun ke dalam, kanan naik (licik)
    if siluet:  # alis "V" tajam, mendekat ke mata
        kepala.append(_kurva_wajah("DewoAlisKi", c, ax, [(-33, 17), (-21, 13), (-9, 7)], 0.022, alis_m))
        kepala.append(_kurva_wajah("DewoAlisKa", c, ax, [(9, 7), (21, 13), (33, 17)], 0.022, alis_m))
    else:
        kepala.append(_kurva_wajah("DewoAlisKi", c, ax, [(-31, 11), (-21, 12), (-10, 8)], 0.02, alis_m))
        kepala.append(_kurva_wajah("DewoAlisKa", c, ax, [(10, 10), (21, 15), (31, 15)], 0.02, alis_m))
    mulut = _mulut_varian(c, ax, "DewoMulut", dalam, bibir, 9, 0.03, yaw0=3, pitch0=-27, senyum=0.25, miring=1.0)
    kepala += list(mulut.values())
    _rakit("Dewo", akar, dada, kep, badan, kepala)
    akar.location = (x, y, 0)
    akar.rotation_euler = (0, 0, math.radians(putar))
    r = {"akar": akar, "dada": dada, "kepala": kep, "mulut": mulut, "mata": mata, "kilap": kilap, "kelopak": kelopak, "lengan": lengan, "kaki": kaki, "kepala_c": c}
    RIG["dewo"] = r
    return r


def mulut_ke(rig, jenis, f=None):
    """Nyalakan satu varian mulut (tutup/buka/lebar); f = keyframe."""
    for k, o in rig["mulut"].items():
        o.hide_render = k != jenis
        o.hide_viewport = k != jenis
        if f is not None:
            o.keyframe_insert("hide_render", frame=f)
