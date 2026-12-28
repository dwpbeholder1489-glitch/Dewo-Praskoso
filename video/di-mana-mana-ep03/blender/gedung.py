"""Menulis src/gedung.json: letak rumah di depan jalan pada set kota2 (y < -4.6), dipakai src/isi.tsx agar truk tertutup rumah."""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); DEKAT = True
exec(open(H + "/dasar.py").read().replace("__file__", "(H + '/dasar.py')")); GDG_ = []
S_ = open(H + "/set_kota.py").read(); kunci_ = "    e.location = (x, y, tz(x, y)); e.scale"
assert S_.count(kunci_) == 1
exec(S_.replace(kunci_, "    GDG_.append([round(v, 4) for v in (x, y, s, rz, tz(x, y))])\n" + kunci_))
json.dump([g for g in GDG_ if g[1] < -4.6], open(H + "/../src/gedung.json", "w")); print("GEDUNG", len(GDG_))
