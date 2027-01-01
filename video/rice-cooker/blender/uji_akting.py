"""klip akting: python uji_akting.py <folder> <mulai> <akhir> <langkah>  (24 bingkai/detik)"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dasar as D, render as R, math
sc = D.mulai()
from dasar import *
from orang import *
from gerak import Main
from kambing import Kambing
R.siap(sc, 432, 6, .35)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = hexa("#CFE3CE"); w.node_tree.nodes["Background"].inputs[1].default_value = .6
m = polos("latar", "#A9CBA4", .8)
balok((0, 1.5, 2), (12, .05, 9), m, 0); balok((0, 0, -.03), (12, 8, .06), polos("lantai", "#B98A5C", .6), 0)
lampu("AREA", (-1.8, -2.6, 3), 150, "#FFE9C8", 1.2, (0, 0, 1)); lampu("AREA", (2, -1.8, 1.8), 45, "#BFD8FF", 1.4, (0, 0, 1)); lampu("AREA", (.8, 1.2, 2.8), 60, "#FFFFFF", .6, (0, 0, 1.2))
o, k = Orang(), Kambing(False)
jongkok = dict(pinggul=(0, .05, .60), condong=22, tk=(-.30, .16, .62), tl=(.30, .16, .62), ark=(-.2, .6, -.6), arl=(.2, .6, -.6), gepeng=.07)
sorak = dict(tk=(-.38, -.10, 1.56), tl=(.38, -.10, 1.56), ark=(-.25, 0, 1), arl=(.25, 0, 1), sk=(-1, .2, -.3), sl=(1, .2, -.3), kepala=(0, 10, 0), pinggul=(0, 0, .82), gepeng=-.07)
K = [(0, rasa("senang", kepala=(0, 0, 5), pinggul=(-.02, 0, .80), lihat=(0, 0))),
     (.45, rasa("senang", **jongkok, kepala=(0, -8, 0), alis=-.2)),                                    # ancang-ancang
     (.70, rasa("gembira", **sorak)),                                                                  # lompat
     (1.12, rasa("gembira", **{**sorak, "pinggul": (0, .03, .66), "gepeng": .08, "tk": (-.40, -.08, 1.34), "tl": (.40, -.08, 1.34)})),   # mendarat
     (1.30, rasa("gembira", **{**sorak, "miring": 7, "kepala": (0, 8, 14)})),
     (1.62, rasa("gembira", **{**sorak, "miring": -7, "kepala": (0, 8, -14)})),
     (2.05, rasa("heran", kepala=(24, -2, 14), lihat=(.6, -.5), putar=10, tk=(-.34, -.06, 1.20), tl=(.34, -.06, 1.16), ark=(-.4, -.2, .9), arl=(.4, -.2, .9), pinggul=(.03, 0, .79))),   # senyum membeku, melirik
     (2.75, rasa("cemas", kepala=(20, -10, 10), lihat=(.5, -.7), condong=12, tk=(-.12, -.28, 1.04), tl=(.14, -.30, 1.00), ark=(.4, -.2, 1), arl=(-.4, -.2, 1), jk=.8, jl=.8, bahu=.8, pinggul=(.03, .03, .74))),
     (3.25, rasa("kaget", kepala=(6, 8, -4), lihat=(.2, -.3), condong=-10, tk=(-.30, -.20, 1.36), tl=(.30, -.20, 1.36), ark=(-.3, 0, 1), arl=(.3, 0, 1), sk=(-1, .1, -.2), sl=(1, .1, -.2), bahu=1.2, gepeng=-.09, pinggul=(-.03, .04, .82))),
     (3.95, rasa("sakit", kepala=(0, -6, 0), tk=(-.21, -.08, 1.44), tl=(.21, -.08, 1.44), ark=(.4, .1, 1), arl=(-.4, .1, 1), jk=.6, jl=.6, sk=(-1, 0, -.2), sl=(1, 0, -.2), bahu=1., pinggul=(0, 0, .74), gepeng=.03)),
     (4.75, rasa("sedih", kepala=(0, -22, 6), bungkuk=26, condong=8, bahu=-1.2, lihat=(0, -.4), tk=(-.24, -.16, .66), tl=(.24, -.16, .66), pinggul=(0, .04, .72), gepeng=.05)),
     (5.55, rasa("datar", kepala=(0, -8, 9), bungkuk=20, condong=6, bahu=-1.1, tk=(-.24, -.14, .67), tl=(.24, -.14, .67), pinggul=(0, .04, .73), gepeng=.03))]
A = Main(K, kedip=(.3, 2.0, 2.6, 5.6, 6.1), lompat=((.74, .40, .20),))
a, b, L = (int(x) for x in sys.argv[2:5])
for f in range(a, b, L):
    t = f / 24
    o.atur(A(t))
    lir = halus(2.2, 2.45, t) - halus(3.3, 3.5, t) + halus(5.0, 5.3, t) if "halus" in globals() else 0
    k.atur((.70, -.10, 0), -26 + 0 * t, kepala=(-24 * lir, 4 * math.sin(t * 9), 5 * math.sin(t * 4.5)), rahang=.5 + .5 * math.sin(t * 9), mata=.45 - .4 * (abs((t % 2.9) - 1.5) < .06), lihat=(-.6 * lir, 0), telinga=8 * math.sin(t * 3) + 30 * math.exp(-((t - 1.15) * 9) ** 2), ekor=18 * math.sin(t * 7), badan=(0, 0, .50 + .006 * math.sin(t * 9)))
    z = 1.02 + .02 * math.sin(t)
    R.bidik((.30 - .05 * t, -4.6 + .10 * t, z + .12), (.22, 0, z - .06), 52, fstop=4, fokus=(0, -.1, 1.3))
    R.foto(sc, f"{sys.argv[1]}/{f:04d}.jpg")
