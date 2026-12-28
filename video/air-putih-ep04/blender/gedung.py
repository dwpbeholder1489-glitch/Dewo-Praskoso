"""Menulis src/gedung.json: letak semua rumah di set kota5, dipakai src/halang.tsx untuk menutupi truk yang lewat di belakang gedung."""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); __file__ = H + "/dasar.py"
MIST, EKS, MUKA = (15, 60, .42, (.1, .1, .3)), .2, False
exec(open(H + "/dasar.py").read()); asli, GDG_ = rumah, []
def rumah(x, y, s, warna, rz=0., tgk=1, papan_=None, atap="#C4513A"): GDG_.append([round(v, 4) for v in (x, y, s, rz, 2.3 * tgk)] + [1 if atap else 0]); return asli(x, y, s, warna, rz, tgk, papan_, atap)
exec(open(H + "/set_kota5.py").read())
json.dump(GDG_, open(H + "/../src/gedung.json", "w")); print("GEDUNG", len(GDG_))
