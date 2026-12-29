"""Ruang tamu dari sudut pandang mainan: lantai kayu, karpet, sofa, balok mainan, cahaya jendela."""
MIST, EKS = (12, 60, .12, (.98, .86, .7)), .1
langit("#FFE3B8", "#7FC4F2", .5, 0, "#CFE8F8"); random.seed(6)
for i in range(40):
    for j in range(7): c = ("#C98B4E", "#BE7F43", "#D29A5C")[(i * 7 + j * 3) % 3]; balok(-10 + i * .52, -11 + j * 3.3 + (i % 3) * 1.1, -.1, .505, 3.28, .1, mat("lt" + c, c, .32, noda=.3, skala=2.5, tonjol=.05), .008)
tm_ = mat("temb", "#F3C77E", .8, noda=.12, skala=1); balok(0, 7.2, 0, 24, .3, 18, tm_, .02); balok(0, 7.0, 0, 24, .14, .55, mat("lisp", "#FBF6EA", .5), .03); balok(-7.6, 0, 0, .3, 20, 18, tm_, .02)
for i in range(16): balok(-7.2 + i * 1.0, 7.03, .55, .34, .02, 17, mat("garist", "#F8D79A", .8), 0)
# jendela terang + tirai
balok(-3.6, 7.0, 3.1, 3.2, .16, 3.6, mat("lisp", "#FBF6EA", .5), .04); balok(-3.6, 6.94, 3.3, 2.8, .14, 3.2, mat("kacanyala", "#DDF1FF", .3, pancar=2.2), 0); balok(-3.6, 6.88, 3.3, .1, .14, 3.2, mat("lisp", "#FBF6EA", .5), 0); balok(-3.6, 6.88, 4.8, 2.8, .14, .1, mat("lisp", "#FBF6EA", .5), 0)
for s in (-1, 1): mesh("tirai", [(-3.6 + s * (1.45 + .9 * i / 24), 6.75 + .1 * math.sin(i * 1.6), z) for i in range(25) for z in (2.5, 7.1)], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(24)], licin("tirai", "#E8604A", .85, .2), True).modifiers.new("t", "SOLIDIFY").thickness = .03
# sofa raksasa & meja
sf = mat("sofa", "#2F8F8A", .85, noda=.2, skala=6, tonjol=.12); balok(4.6, 5.0, .55, 6.4, 2.9, 1.5, sf, .3); balok(4.6, 6.2, 1.6, 6.4, 1.0, 2.6, sf, .4); balok(1.6, 5.0, .55, 1.0, 3.0, 2.5, sf, .35); balok(5.0, 4.8, 2.0, 3.6, 2.4, .6, mat("sofab", "#3BA59F", .85, noda=.2, skala=6, tonjol=.12), .26); [putar(x, 3.9, 0, [(.13, 0), (.2, .56)], mat("kakis", "#6E4526", .5, noda=.3), 20) for x in (1.8, 7)]
o = balok(2.75, 4.6, 2.3, 1.5, .5, 1.4, mat("bantal", "#F5BE35", .85, noda=.15, skala=6), .24); o.rotation_euler = (-.3, .15, .1)
# karpet jalan mainan
kp = mat("karpet", "#E8D9BC", .95, noda=.2, skala=9, tonjol=.25); balok(0, .6, 0, 7.6, 6.2, .02, kp, .01); balok(0, .6, .0, 7.2, 5.8, .024, mat("karpet2", "#D9705C", .95, noda=.2, skala=9, tonjol=.25), .01); balok(0, .6, .0, 6.7, 5.3, .028, kp, .01)
# balok susun, bola, kerucut
W_ = ["#E8432E", "#2F7FD0", "#F5BE35", "#3FA66B", "#8A5CC8"]
for i, (x, y, z, r) in enumerate(((-2.7, 2.2, 0, .1), (-1.85, 2.5, 0, .5), (-2.35, 2.35, .72, .3), (2.5, 2.6, 0, .4), (3.3, 1.6, 0, .9), (-3.2, -.2, 0, .7))): o = balok(x, y, .03 + z, .7, .7, .7, mat("blk" + W_[i % 5], W_[i % 5], .45, noda=.25, skala=4), .06); o.rotation_euler.z = r
bola(2.55, .75, .42, .4, mat("bolam", "#F47A1C", .3, noda=.2), 40); putar(-3.4, 3.4, .03, [(.62, 0), (.62, .22), (.5, .22), (.5, .44), (.38, .44), (.38, .66), (.12, .66), (.12, .95)], mat("blk#2F7FD0", "#2F7FD0"), 40)
lampu("SUN", 0, 0, 10, 3.6, "#FFE0B0", .03, (.85, .35, .5)); lampu("AREA", -3, -7, 5, 260, "#FFEBD0", 4, (1.0, 0, -.4)); lampu("AREA", 4, -4, 5, 90, "#CFE4FF", 4, (.8, 0, .7))
