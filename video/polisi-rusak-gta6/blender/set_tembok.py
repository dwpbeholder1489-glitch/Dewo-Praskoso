"""Ujung ruang tamu: tembok yang menghalangi. tembok2 = temboknya berlubang, halaman terlihat."""
MIST, EKS = (12, 60, .1, (.98, .86, .7)), .05
langit("#FFE3B8", "#4F9FE8", .8, 0, "#BFE3F8"); random.seed(6); B_ = SET == "tembok2"
for i in range(40):
    for j in range(7): c = ("#C98B4E", "#BE7F43", "#D29A5C")[(i * 7 + j * 3) % 3]; balok(-10 + i * .52, -19.6 + j * 3.3 + (i % 3) * 1.1 - (1.1 if i % 3 == 2 else 0), -.1, .505, 3.28, .1, mat("lt" + c, c, .32, noda=.3, skala=2.5, tonjol=.05), .008)
tm_ = mat("temb", "#F3C77E", .8, noda=.12, skala=1); lp = mat("lisp", "#FBF6EA", .5)
if B_: [balok(s * 6.6, 2.15, 0, 10.4, .3, 9, tm_, 0) for s in (-1, 1)]; balok(0, 2.15, 2.7, 2.82, .3, 6.3, tm_, 0); [balok(s * 6.65, 1.96, 0, 10.4, .1, .5, lp, .02) for s in (-1, 1)]
else: balok(0, 2.15, 0, 24, .3, 9, tm_, 0); balok(0, 1.96, 0, 24, .1, .5, lp, .02)
for i in range(-9, 10):
    if abs(i) > 1 or not B_: balok(i * 1.0 + .5 * 0, 1.99, .5, .34, .02, 8.4, mat("garist", "#F8D79A", .8), 0)
    else: balok(i * 1.0, 1.99, 2.7, .34, .02, 6.3, mat("garist", "#F8D79A", .8), 0)
for x, z, w, h, c in ((-2.6, 2.5, 1.1, 1.4, "#2F7FD0"), (2.7, 2.7, 1.3, 1.0, "#E8604A")): balok(x, 1.95, z, w + .2, .08, h + .2, mat("bingkai", "#7A4B2E", .5, noda=.2), .02); balok(x, 1.9, z + .1, w, .04, h, mat("lk" + c, c, .7, noda=.4, skala=2), 0)
balok(3.6, 1.2, 0, 1.5, .8, 1.3, mat("lemari", "#8A5A34", .5, noda=.3), .05); [balok(3.6, .78, .2 + i * .52, 1.3, .04, .44, mat("lemari2", "#A06C42", .5, noda=.3), .02) for i in range(2)]; putar(3.6, 1.2, 1.3, [(.12, 0), (.2, .2), (.1, .5), (.14, .55)], mat("vas", "#2F8F8A", .3), 28); kepul(3.6, 1.2, 2.15, .4, licin("daunp", "#4FA83E", .55, .25), 3, .95, 4)
mesh("rumputl", [(-60, 2.3, -.01), (60, 2.3, -.01), (60, 90, -.01), (-60, 90, -.01)], [(0, 1, 2, 3)], mat("rumputk", "#5CA545", .9, noda=.45, skala=.9, tonjol=.25))
for i in range(9): balok(-3 + i * .75, 12, 0, .6, .08, 1.1, lp, .03)
for i in range(5): kepul(-6 + i * 3.2, 17 + i % 2 * 2, 2.0, 2.4, licin("daunp", "#4FA83E", .55, .25), i, .9, 4)
lampu("SUN", 0, 0, 10, 3.2, "#FFE0B0", .03, (.7, .3, .5)); lampu("AREA", -3, -7, 5, 330, "#FFEBD0", 4, (1.0, 0, -.4)); lampu("AREA", 4, -5, 5, 130, "#CFE4FF", 4, (.8, 0, .7))
