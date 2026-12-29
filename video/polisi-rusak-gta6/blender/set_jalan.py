"""Jalan pantai panjang: papan GTA 5 (2013) di awal, tiap tahun satu tonggak, papan GTA 6 (2026) di ujung."""
MIST, EKS = (22, 110, .25, (1., .75, .6)), .0
langit("#FFC078", "#4A5FC8", .85, 0, "#FF8FA0"); random.seed(5)
mesh("tanah", [(-40, -30, 0), (80, -30, 0), (80, 5, 0), (-40, 5, 0)], [(0, 1, 2, 3)], mat("pasirk", "#F0D6A0", .9, noda=.25, tonjol=.2)); mesh("laut", [(-160, 5, .01), (200, 5, .01), (200, 200, .01), (-160, 200, .01)], [(0, 1, 2, 3)], mat("lautk", "#2A9DB8", .12, noda=.1))
balok(14, -.6, 0, 90, 2.4, .03, mat("aspalm", "#4B4F5E", .8, noda=.3, skala=2, tonjol=.15), 0); [balok(-16 + i * 1.7, -.6, .03, .9, .08, .005, mat("garisj", "#F4EFE2", .7), 0) for i in range(38)]; [balok(14, -.6 + s * 1.28, 0, 90, .16, .07, mat("tepij", "#E6DCC8", .8, noda=.2), .02) for s in (-1, 1)]
for i in range(14): x = i * 2.; ujung = i in (0, 13); papan_nama(str(2013 + i), x, 1.15, .9 if not ujung else 3.0, 1.25, .5, "#1E8E4E" if not ujung else "#FF3E7A", "#FFFFFF", .42) if not ujung else (papan_nama("GTA 5" if i == 0 else "GTA 6", x, 1.5, 1.5, 3.2, 1.15, "#10143A", "#FFD23F", 1.05), papan_nama(str(2013 + i), x, 1.42, .8, 1.25, .5, "#1E8E4E", "#FFFFFF", .42, False))
for i in range(20): palem(-9 + i * 2.6, 3.0 + .6 * (i % 2), 3.4 + .5 * (i % 3), i)
for i in range(9): menara_kaca(12 + i * 4.4, 46 + (i % 3) * 5, 3.4, 16 + (i * 7) % 13 + i)
bola(6, 150, 12, 14, mat("matahari", "#FF9E2E", .5, pancar=1.35), 48)
lampu("SUN", 0, 0, 10, 3.8, "#FFD2A0", .02, (.85, .25, .7)); lampu("SUN", 0, 0, 10, .8, "#CFE0FF", .3, (.9, 0, -.7))
