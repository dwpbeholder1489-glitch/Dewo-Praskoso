"""Kamera sinematik untuk Blender (skill `sinematografi`).

Dipakai dari skrip Blender mana pun:
    import sys; sys.path.append("<repo>/.claude/skills/sinematografi/scripts")
    from kamera import Subjek, shot, pasang, gerak, dolly, orbit, crane, fokus

Konsep:
- Subjek  = sekumpulan objek (tokoh/benda) + arah hadapnya. Ukuran & pusat dihitung dari bounding box.
- shot()  = menghitung POSISI kamera untuk satu jenis shot (wide, medium, closeup, low, ots, ...) -> Pose.
- pasang()= menerapkan Pose ke kamera (lokasi, arah, lensa, roll miring, fokus).
- gerak() = keyframe per frame dari Pose awal ke Pose akhir (dolly/orbit/crane memakai ini).
Layar vertikal 9:16: sensor_fit VERTICAL, jadi framing dihitung dari TINGGI gambar.
"""
import math

import bpy
from mathutils import Vector

SENSOR = 36.0  # mm, dipakai sebagai tinggi sensor (sensor_fit VERTICAL)


# ------------------------------------------------------------------ subjek
class Subjek:
    """objs: daftar objek (atau satu Empty induk). arah: derajat hadap (0 = menghadap -Y / ke depan default)."""

    def __init__(self, objs, arah=0.0, nama="subjek"):
        if not isinstance(objs, (list, tuple)):
            objs = [objs]
        semua = []
        for o in objs:
            semua.append(o)
            semua.extend(o.children_recursive)
        pts = []
        for o in semua:
            if o.type in {"MESH", "CURVE", "FONT"}:
                pts.extend(o.matrix_world @ Vector(c) for c in o.bound_box)
        if not pts:
            raise ValueError(f"Subjek {nama}: tidak ada mesh")
        lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
        hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
        self.nama = nama
        self.objs = {o.name for o in semua}
        self.lo, self.hi = lo, hi
        self.pusat = (lo + hi) / 2
        # Poros badan: bila subjek = satu Empty induk (tokoh), pakai titik asalnya, bukan pusat bounding box
        # (tangan yang menunjuk/benda yang dipegang tidak menggeser bidikan wajah).
        if len(objs) == 1 and objs[0].type == "EMPTY":
            p = objs[0].matrix_world.translation
            self.pusat = Vector((p.x, p.y, self.pusat.z))
        self.dasar = Vector((self.pusat.x, self.pusat.y, lo.z))
        self.tinggi = max(hi.z - lo.z, 1e-3)
        self.lebar = max(hi.x - lo.x, hi.y - lo.y, 1e-3)
        self.badan = min(self.lebar, self.tinggi * 0.4)  # lebar badan (tanpa tangan terentang)
        self.arah = math.radians(arah)

    def depan(self, az=0.0):
        """Vektor horizontal dari subjek ke kamera untuk azimut az (derajat; + = memutar ke kiri subjek)."""
        a = self.arah + math.radians(az)
        return Vector((math.sin(a), -math.cos(a), 0.0))

    def titik(self, frac):
        """Titik di sumbu tengah subjek pada ketinggian frac (0 = kaki, 1 = puncak kepala)."""
        return self.dasar + Vector((0, 0, self.tinggi * frac))


# ------------------------------------------------------------------ pose
class Pose:
    def __init__(self, loc, target, lens=50.0, roll=0.0, fokus=None):
        self.loc, self.target, self.lens, self.roll = Vector(loc), Vector(target), lens, roll
        self.fokus = Vector(fokus) if fokus is not None else Vector(target)

    def campur(self, lain, t):
        f = lambda a, b: a + (b - a) * t
        return Pose(self.loc.lerp(lain.loc, t), self.target.lerp(lain.target, t), f(self.lens, lain.lens),
                    f(self.roll, lain.roll), self.fokus.lerp(lain.fokus, t))


def jarak_untuk(tinggi_bingkai, lens):
    """Jarak kamera agar tinggi_bingkai (meter) pas setinggi layar."""
    fov = 2 * math.atan(SENSOR / 2 / lens)
    return (tinggi_bingkai / 2) / math.tan(fov / 2)


# Jenis shot: (tinggi bingkai x tinggi subjek, titik bidik 0..1, tinggi kamera 0..1, lensa, keterangan)
JENIS = {
    "extreme_wide": (4.0, 0.45, 0.9, 24, "suasana/tempat; tokoh kecil"),
    "wide":         (2.2, 0.5, 0.75, 28, "establishing: memperkenalkan tempat"),
    "full":         (1.25, 0.5, 0.6, 35, "seluruh badan"),
    "medium":       (0.62, 0.72, 0.85, 50, "pinggang ke atas: bicara/menjelaskan"),
    "closeup":      (0.36, 0.84, 0.86, 85, "wajah: emosi"),
    "extreme_closeup": (0.13, 0.9, 0.9, 100, "mata/detail: ketegangan"),
    "low":          (1.35, 0.55, 0.12, 24, "dari bawah: kuat/berkuasa"),
    "high":         (1.4, 0.45, 2.3, 35, "dari atas: kecil/kalah"),
    "top":          (1.6, 0.0, 3.2, 35, "tegak dari atas: rapi/menjelaskan"),
    "dutch":        (0.7, 0.7, 0.8, 35, "miring: kacau/panik"),
    "profil":       (0.7, 0.72, 0.85, 50, "samping: berpikir/berjalan"),
}


def shot(jenis, s, az=0.0, lens=None, skala=1.0, roll=None):
    """Pose kamera untuk satu subjek. az = memutar kamera mengitari subjek (derajat)."""
    if jenis not in JENIS:
        raise ValueError(f"jenis shot tidak dikenal: {jenis} (pilihan: {', '.join(JENIS)})")
    k_bingkai, bidik, tinggi_kam, l, _ = JENIS[jenis]
    lens = lens or l
    if jenis == "profil" and az == 0.0:
        az = 90.0
    target = s.titik(bidik)
    bingkai = max(s.tinggi * k_bingkai, s.badan * k_bingkai * 16 / 9 * 0.5) * skala
    d = jarak_untuk(bingkai, lens)
    if jenis == "top":
        loc = s.pusat + Vector((0, -0.02, 0)) + Vector((0, 0, d))  # sedikit miring agar tidak gimbal
        target = s.titik(0.5)
    else:
        z = s.dasar.z + s.tinggi * tinggi_kam
        datar = s.depan(az)
        # jarak horizontal agar jarak total ~d
        dz = z - target.z
        h = math.sqrt(max(d * d - dz * dz, (d * 0.35) ** 2))
        loc = target + datar * h
        loc.z = z
    if roll is None:
        roll = 15.0 if jenis == "dutch" else 0.0
    return Pose(loc, target, lens, roll)


def dua(a, b, jenis="two", sisi=1, lens=None):
    """Shot dua subjek dengan ATURAN 180 DERAJAT: sisi (+1/-1) = di sisi mana garis A-B kamera berada.
    Pakai sisi yang SAMA untuk semua shot satu percakapan.
    jenis: two (keduanya), ots_a (dari balik bahu A ke wajah B), ots_b, pov_a (mata A melihat B), pov_b."""
    garis = (b.pusat - a.pusat)
    garis.z = 0
    garis.normalize()
    normal = Vector((-garis.y, garis.x, 0)) * sisi
    if jenis == "two":
        lens = lens or 35
        tengah = (a.titik(0.7) + b.titik(0.7)) / 2
        lebar = (b.pusat - a.pusat).length + max(a.badan, b.badan) * 2.2
        tinggi = max(a.tinggi, b.tinggi) * 0.9
        bingkai = max(tinggi, lebar * 16 / 9 * 0.62)
        loc = tengah + normal * jarak_untuk(bingkai, lens)
        loc.z = tengah.z + 0.05
        return Pose(loc, tengah, lens)
    dari, ke = (a, b) if jenis.endswith("_a") else (b, a)
    arah = (ke.pusat - dari.pusat)
    arah.z = 0
    arah.normalize()
    if jenis.startswith("ots"):
        lens = lens or 50
        bahu = dari.titik(0.82)
        lb = dari.badan
        loc = bahu - arah * (lb * 1.8) + normal * (lb * 1.0)
        loc.z = dari.titik(0.84).z
        return Pose(loc, ke.titik(0.84), lens, fokus=ke.titik(0.86))
    if jenis.startswith("pov"):
        lens = lens or 28
        mata = dari.titik(0.86) + arah * (dari.badan * 0.5)
        return Pose(mata, ke.titik(0.72), lens)
    raise ValueError(f"jenis dua subjek tidak dikenal: {jenis}")


def sisipan(obj_atau_subjek, az=20.0, elev=35.0, lens=85, skala=1.3):
    """Insert shot benda (dus, nota, HP): dekat, sedikit dari atas."""
    s = obj_atau_subjek if isinstance(obj_atau_subjek, Subjek) else Subjek(obj_atau_subjek)
    target = s.pusat
    ukuran = max(s.tinggi, s.lebar) * skala
    d = jarak_untuk(ukuran, lens)
    e = math.radians(elev)
    datar = s.depan(az)
    loc = target + datar * (d * math.cos(e)) + Vector((0, 0, d * math.sin(e)))
    return Pose(loc, target, lens)


# ------------------------------------------------------------------ cek halangan
def halangan(p, s):
    """Nama objek yang menghalangi pandangan kamera ke subjek s (None = bersih).
    Menangkap kamera yang tertanam di dinding atau benda/tokoh lain yang menutupi wajah."""
    dg = bpy.context.evaluated_depsgraph_get()
    arah = (p.target - p.loc)
    jarak = arah.length
    hit, _loc, _n, _i, obj, _m = bpy.context.scene.ray_cast(dg, p.loc, arah.normalized(), distance=jarak)
    if not hit or obj is None:
        return None
    o = obj.original if hasattr(obj, "original") else obj
    return None if o.name in s.objs else o.name


LATAR = ("Lantai", "Dinding", "Nat", "List", "Jalan", "Trotoar", "Bangunan", "Langit", "PenangkapBayangan")


def penghalang_depan(cam, s, grid=(6, 10), latar=LATAR):
    """Porsi bingkai (0..1) yang tertutup benda/tokoh LAIN di depan subjek (mis. kepala tokoh lain di pojok).
    Benda latar (lantai, dinding, ...) diabaikan. Kamera harus sudah dipasang (pasang())."""
    sc = bpy.context.scene
    dg = bpy.context.evaluated_depsgraph_get()
    mw = cam.matrix_world
    pojok = [mw @ v for v in cam.data.view_frame(scene=sc)]  # kanan-atas, kanan-bawah, kiri-bawah, kiri-atas
    asal = mw.translation
    jarak_subjek = (s.titik(0.6) - asal).length
    kena, total = 0, 0
    for i in range(grid[0]):
        for j in range(grid[1]):
            u, v = (i + 0.5) / grid[0], (j + 0.5) / grid[1]
            atas = pojok[3].lerp(pojok[0], u)
            bawah = pojok[2].lerp(pojok[1], u)
            titik = atas.lerp(bawah, v)
            arah = (titik - asal).normalized()
            total += 1
            hit, loc, _n, _i, obj, _m = sc.ray_cast(dg, asal, arah, distance=jarak_subjek * 0.85)
            if hit and obj is not None:
                o = obj.original if hasattr(obj, "original") else obj
                if o.name not in s.objs and not o.name.startswith(latar):
                    kena += 1
    return kena / max(total, 1)


def bersih(buat, s, pilihan_az=(0, 25, -25, 45, -45, 70, -70), cam=None, maks_depan=0.06):
    """Coba beberapa azimut sampai pandangan ke subjek bersih. buat(az) -> Pose. Mengembalikan (Pose, az).
    Dengan cam=: juga menolak sudut yang bingkainya tertutup benda/tokoh lain di depan (> maks_depan)."""
    for az in pilihan_az:
        p = buat(az)
        if halangan(p, s) is not None:
            continue
        if cam is not None:
            pasang(cam, p)
            bpy.context.view_layer.update()
            if penghalang_depan(cam, s) > maks_depan:
                continue
        return p, az
    print(f"PERINGATAN: semua sudut ke {s.nama} terhalang; periksa adegan")
    return buat(pilihan_az[0]), pilihan_az[0]


# ------------------------------------------------------------------ terapkan
def kamera_baru(nama="Kamera"):
    data = bpy.data.cameras.new(nama)
    data.sensor_fit = "VERTICAL"
    data.sensor_height = SENSOR
    data.clip_start = 0.01
    cam = bpy.data.objects.new(nama, data)
    bpy.context.scene.collection.objects.link(cam)
    bpy.context.scene.camera = cam
    return cam


def _rotasi(p):
    d = p.target - p.loc
    q = d.to_track_quat("-Z", "Y")
    if p.roll:
        from mathutils import Quaternion
        q = q @ Quaternion((0, 0, 1), math.radians(p.roll))
    return q.to_euler()


def pasang(cam, p, fstop=None):
    """Terapkan Pose. fstop (mis. 2.0) = latar blur; None = tanpa depth of field."""
    cam.location = p.loc
    cam.rotation_euler = _rotasi(p)
    cam.data.lens = p.lens
    fokus(cam, p.fokus, fstop)
    return cam


def fokus(cam, titik, fstop=None):
    cam.data.dof.use_dof = fstop is not None
    if fstop is not None:
        cam.data.dof.focus_distance = (Vector(titik) - cam.location).length
        cam.data.dof.aperture_fstop = fstop


def halus(t):
    """Ease in-out (gerak kamera profesional: mulai & berhenti pelan)."""
    return t * t * (3 - 2 * t)


def gerak(cam, fungsi, f0, f1, fstop=None, ease=halus):
    """Keyframe setiap frame dari f0 ke f1. fungsi(t: 0..1) -> Pose."""
    prev = None
    for f in range(f0, f1 + 1):
        t = ease((f - f0) / max(f1 - f0, 1))
        p = fungsi(t)
        cam.location = p.loc
        rot = _rotasi(p)
        if prev is not None:
            rot.make_compatible(prev)  # cegah lompatan 360 derajat
        prev = rot
        cam.rotation_euler = rot
        cam.data.lens = p.lens
        fokus(cam, p.fokus, fstop)
        cam.keyframe_insert("location", frame=f)
        cam.keyframe_insert("rotation_euler", frame=f)
        cam.data.keyframe_insert("lens", frame=f)
        if fstop is not None:
            cam.data.dof.keyframe_insert("focus_distance", frame=f)


def dolly(cam, awal, akhir, f0, f1, fstop=None):
    """Dolly/push-in/pull-out: kamera berpindah dari Pose awal ke Pose akhir."""
    gerak(cam, lambda t: awal.campur(akhir, t), f0, f1, fstop)


def orbit(cam, s, jenis, az0, az1, f0, f1, fstop=None):
    """Mengitari subjek dari azimut az0 ke az1 (derajat) dengan jenis shot tetap.
    Mencetak PERINGATAN bila di tengah jalan kamera menembus/terhalang benda lain (cek 11 titik)."""
    for k in range(11):
        az = az0 + (az1 - az0) * k / 10
        h = halangan(shot(jenis, s, az=az), s)
        if h:
            print(f"PERINGATAN orbit {s.nama}: di az={az:.0f} terhalang oleh {h}")
    gerak(cam, lambda t: shot(jenis, s, az=az0 + (az1 - az0) * t), f0, f1, fstop)


def crane(cam, s, jenis, naik0, naik1, f0, f1, az=0.0, fstop=None):
    """Kamera naik/turun (meter) sambil tetap membidik subjek."""
    def f(t):
        p = shot(jenis, s, az=az)
        p.loc = p.loc + Vector((0, 0, naik0 + (naik1 - naik0) * t))
        return p
    gerak(cam, f, f0, f1, fstop)
