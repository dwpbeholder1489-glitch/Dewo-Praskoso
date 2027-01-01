"""lembar ekspresi: python uji_rasa.py <keluar> <nama,..>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dasar as D, render as R, math
sc = D.mulai()
from dasar import *
from orang import *
R.siap(sc, 432, 8, .35)
sc.render.resolution_y = 540
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = hexa("#CFE3CE"); w.node_tree.nodes["Background"].inputs[1].default_value = .6
m = polos("latar", "#A9CBA4", .8)
balok((0, 1.3, 1), (9, .05, 9), m, 0); balok((0, 0, -.03), (9, 6, .06), polos("lantai", "#B98A5C", .6), 0)
lampu("AREA", (-1.6, -2.4, 2.8), 130, "#FFE9C8", 1.2, (0, 0, 1.3)); lampu("AREA", (2, -1.6, 1.6), 38, "#BFD8FF", 1.4, (0, 0, 1.3)); lampu("AREA", (.8, 1., 2.6), 60, "#FFFFFF", .6, (0, 0, 1.4))
o = Orang()
T = dict(senang={}, gembira=dict(tk=(-.36, -.10, 1.50), tl=(.36, -.10, 1.50), ark=(-.2, 0, 1), arl=(.2, 0, 1), sk=(-1, .2, -.3), sl=(1, .2, -.3), kepala=(0, 8, 6), gepeng=-.05, jambul=14),
 kaget=dict(tk=(-.24, -.26, 1.22), tl=(.24, -.26, 1.22), ark=(-.3, 0, 1), arl=(.3, 0, 1), gepeng=-.07, kepala=(0, 6, -3), jambul=-18),
 heran=dict(tk=(-.10, -.24, 1.13), ark=(.3, -.1, 1), jk=.8, kepala=(14, 2, 12), tl=(.12, -.2, .98), arl=(-1, -.2, 0)), datar=dict(kepala=(0, -4, 0), bahu=-.6, gepeng=.03),
 cemas=dict(tk=(-.10, -.26, 1.06), tl=(.10, -.26, 1.06), ark=(.4, 0, 1), arl=(-.4, 0, 1), jk=.8, jl=.8, bahu=1., kepala=(-10, -4, -5), lihat=(.6, .1)),
 sombong=dict(tk=(-.30, -.02, .92), tl=(.30, -.02, .92), ark=(1, .1, -.3), arl=(-1, .1, -.3), sk=(-1, .5, 0), sl=(1, .5, 0), jk=.8, jl=.8, kepala=(-14, 12, 7), lihat=(-.5, -.2), condong=-6),
 sedih=dict(kepala=(6, -20, 8), bungkuk=22, bahu=-1., lihat=(0, -.5), jambul=20), kesal=dict(tk=(.12, -.22, 1.02), tl=(-.12, -.24, .98), ark=(1, 0, .2), arl=(-1, 0, .2), kepala=(12, -6, -4), bahu=.6),
 sakit=dict(tk=(-.24, -.10, 1.40), tl=(.24, -.10, 1.40), ark=(.2, .1, 1), arl=(-.2, .1, 1), jk=.7, jl=.7, sk=(-1, 0, -.2), sl=(1, 0, -.2), kepala=(0, -4, 8), bahu=1.),
 lelah=dict(kepala=(10, -10, 16), bungkuk=16, bahu=-1., miring=4), nikmat=dict(kepala=(-8, 12, -8), tk=(-.09, -.26, 1.04), tl=(.09, -.26, 1.04), ark=(.5, 0, 1), arl=(-.5, 0, 1)))
for n in sys.argv[2].split(","):
    o.atur(rasa(n, **T[n]))
    R.bidik((.25, -4.2, 1.42), (0, 0, 1.25), 100, fstop=4, fokus=(0, -.1, 1.4))
    R.foto(sc, f"{sys.argv[1]}/r_{n}.jpg")
