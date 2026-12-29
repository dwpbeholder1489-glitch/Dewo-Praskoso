"""Kota yang sama, dilihat dari gerbang yang dibuka."""
exec(open(H + "/set_kampung.py").read()); kd = mat("kardus0", "#C99A62", .85, noda=.4, skala=2, tonjol=.15)
for s in (-1, 1): balok(s * 4.1, -9, 0, 1.36, .9, 5.3, kd, .03); balok(s * 4.1, -9, 5.3, 1.6, 1.2, .25, kd, .03); balok(s * 9.6, -9, 0, 10, .3, 3.5, kd, .02)
balok(0, -21, 0, 80, 24, .012, mat("tanahp", "#B08A6A", .9, noda=.4, skala=1.2, tonjol=.3), 0); lampu("AREA", 0, -9.6, 3.2, 90, "#FFE0C8", 3, (1.2, 0, 0)); lampu("AREA", 0, -20, 6, 500, "#FFE0C8", 5, (1.1, 0, 0))
